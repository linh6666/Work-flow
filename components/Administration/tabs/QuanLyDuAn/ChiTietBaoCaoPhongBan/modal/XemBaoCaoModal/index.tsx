"use client";

import React, { useState, useEffect, useRef } from 'react';
import { IconCalendar, IconHistory, IconX, IconPencil, IconTrash, IconPhotoPlus } from '@tabler/icons-react';
import { getTaskById } from '@/api/apiGetTask';
import { createWorkReport, deleteDeptWorkReport, getDeptWorkReports, getDeptWorkReportById, DeptWorkReportItem, updateDeptWorkReport } from '@/api/apiWorkReport';
import { NotificationExtension } from '@/common/extension/NotificationExtension';
import SuaBaoCaoModal from './SuaBaoCaoModal';
import XoaBaoCaoModal from './XoaBaoCaoModal';

export interface XemBaoCaoModalProps {
  isOpen: boolean;
  projectId?: string;
  projectName?: string;
  formId?: string;
  department?: string;
  taskId?: string;
  taskTitle: string;
  taskData?: {
    status?: string;
    assignee?: string;
    plannedHours?: string | number;
    actualHours?: string | number;
    klDk?: string | number;
    klDp?: string | number;
    qtyReal?: string | number;
    qtyBackup?: string | number;
    klTt?: string | number;
    date?: string;
    deadline?: string;
  } | null;
  onClose: () => void;
  onReportCreated?: () => Promise<void> | void;
}

function formatReportTimestamp(value?: string): string {
  if (!value) return '-';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('vi-VN');
}
function getCurrentReportTimestamp(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}
function formatDateWithTime(val: string | undefined, defaultTime: string): string {
  if (!val || val === '—') return '';
  const trimmed = val.trim();
  if (trimmed.includes('T') || /^\d{4}-\d{2}-\d{2}\s+\d{1,2}:\d{2}/.test(trimmed)) {
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      const dd = String(parsed.getDate()).padStart(2, '0');
      const mm = String(parsed.getMonth() + 1).padStart(2, '0');
      const yyyy = parsed.getFullYear();
      const hh = String(parsed.getHours()).padStart(2, '0');
      const min = String(parsed.getMinutes()).padStart(2, '0');
      return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
    }
  }
  if (/\d{1,2}:\d{2}/.test(trimmed)) return trimmed;
  const iso = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return `${iso[3]}/${iso[2]}/${iso[1]} ${defaultTime}`;
  return `${trimmed} ${defaultTime}`;
}
function formatInputNumber(value: string | number | undefined): string {
  if (value === undefined || value === '') return '';
  const number = Number(value);
  return Number.isFinite(number) ? String(number) : String(value);
}
function toIsoDateTime(val: string | undefined): string | undefined {
  if (!val || val === '—') return undefined;
  const trimmed = val.trim();
  const dmy = trimmed.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if (dmy) {
    const [, dd, mm, yyyy, hh = '00', min = '00', sec = '00'] = dmy;
    const parsed = new Date(Number(yyyy), Number(mm) - 1, Number(dd), Number(hh), Number(min), Number(sec));
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}
export default function XemBaoCaoModal({ isOpen, projectId, projectName, formId, department, taskId, taskTitle, taskData, onClose, onReportCreated }: XemBaoCaoModalProps) {
  const [title, setTitle] = useState(taskTitle || '');
  const [status, setStatus] = useState(taskData?.status || '');
  const [assignee, setAssignee] = useState(taskData?.assignee || '');
  const [plannedHours, setPlannedHours] = useState(taskData?.plannedHours !== undefined ? formatInputNumber(String(taskData.plannedHours).replace(/h$/i, '')) : '');
  const [actualHours, setActualHours] = useState(taskData?.actualHours !== undefined ? formatInputNumber(String(taskData.actualHours).replace(/h$/i, '')) : '');
  const initialDkDp = (Number(taskData?.klDk) || 0) + (Number(taskData?.klDp) || 0);
  const [slDkDp, setSlDkDp] = useState(taskData ? String(initialDkDp) : '');
  const [slTt, setSlTt] = useState(taskData?.klTt !== undefined ? formatInputNumber(taskData.klTt) : '');
  const [startDate, setStartDate] = useState(formatDateWithTime(taskData?.date, '08:00'));
  const [endDate, setEndDate] = useState(formatDateWithTime(taskData?.deadline, '17:30'));
  const [dailyPercent, setDailyPercent] = useState('0');
  const [reportTimestamp, setReportTimestamp] = useState(getCurrentReportTimestamp);
  const [evaluation, setEvaluation] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attachments, setAttachments] = useState<{ name: string; url: string }[]>([]);
  const [previousReports, setPreviousReports] = useState<DeptWorkReportItem[]>([]);
  const [reportLookupComplete, setReportLookupComplete] = useState(false);
  const [activeReportAction, setActiveReportAction] = useState<'edit' | 'delete' | null>(null);
  const [isReportActionLoading, setIsReportActionLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isReportLoading = Boolean(projectId && taskId && !reportLookupComplete);
  const isCreateMode = !isReportLoading && previousReports.length === 0;

  const populateFormFromReport = React.useCallback((report: DeptWorkReportItem) => {
    setTitle(report.task_name || taskTitle || '');
    setStatus(taskData?.status || (Number(report.task_progress) >= 100 ? 'Hoàn thành' : report.task_status) || '');
    setAssignee(report.task_assignee || report.reporter_name || taskData?.assignee || '');
    if (report.task_planned_hours !== undefined) setPlannedHours(formatInputNumber(report.task_planned_hours));
    if (report.actual_hours !== undefined) setActualHours(formatInputNumber(report.actual_hours));
    if (report.quantity_done !== undefined) setSlTt(formatInputNumber(report.quantity_done));
    setStartDate(formatDateWithTime(report.task_start_date || taskData?.date, '08:00'));
    setEndDate(formatDateWithTime(report.task_end_date || taskData?.deadline, '17:30'));
    if (report.task_progress !== undefined) setDailyPercent(formatInputNumber(report.task_progress));
    if (report.report_datetime) setReportTimestamp(formatReportTimestamp(report.report_datetime));
    setEvaluation(report.quality_rating || '');
    setNote(report.description || '');

    let photoUrls: string[] = [];
    if (Array.isArray(report.photo_urls)) {
      photoUrls = report.photo_urls;
    } else if (typeof report.photo_urls === 'string' && report.photo_urls.trim()) {
      try {
        const parsed: unknown = JSON.parse(report.photo_urls);
        photoUrls = Array.isArray(parsed)
          ? parsed.filter((url): url is string => typeof url === 'string')
          : typeof parsed === 'string' ? [parsed] : [];
      } catch {
        photoUrls = report.photo_urls.split(',').map((url) => url.trim()).filter(Boolean);
      }
    }
    setAttachments(photoUrls.map((url, index) => ({ name: `Image ${index + 1}`, url })));
  }, [taskData, taskTitle]);

  const refreshReports = React.useCallback(async () => {
    if (!projectId || !taskId) return;
    const reports = await getDeptWorkReports(projectId);
    const taskReports = reports
      .filter((report) => String(report.task_uid || '') === taskId)
      .sort((a, b) => Date.parse(String(b.report_datetime || '')) - Date.parse(String(a.report_datetime || '')));
    const detailedReports = await Promise.all(taskReports.map(async (report) => {
      const id = report.id || report.DeptWorkReport_id || report._id;
      if (!id) return report;
      try {
        return { ...report, ...await getDeptWorkReportById(String(id)) };
      } catch (error) {
        console.warn('Could not load report details:', error);
        return report;
      }
    }));
    setPreviousReports(detailedReports);
    if (detailedReports[0]) populateFormFromReport(detailedReports[0]);
    return detailedReports;
  }, [projectId, taskId, populateFormFromReport]);

  const handleSaveReportChanges = async (report: DeptWorkReportItem, values: { actual_hours: number; quantity_done: number; task_progress: number; quality_rating: string; description: string; task_notes: string; photo_urls: string }) => {
    const reportId = report?.id || report?.DeptWorkReport_id || report?._id;
    if (!reportId) {
      NotificationExtension.Fails('Không tìm thấy ID báo cáo để cập nhật.');
      return;
    }
    setIsReportActionLoading(true);
    try {
      await updateDeptWorkReport(String(reportId), values);
      await refreshReports();
      await onReportCreated?.();
      setActiveReportAction(null);
      NotificationExtension.Success('Đã cập nhật báo cáo.');
    } catch (error) {
      NotificationExtension.Fails(error instanceof Error ? error.message : 'Không thể cập nhật báo cáo.');
    } finally {
      setIsReportActionLoading(false);
    }
  };

  const handleDeleteReport = async () => {
    const report = previousReports[0];
    const reportId = report?.id || report?.DeptWorkReport_id || report?._id;
    if (!reportId) {
      NotificationExtension.Fails('Không tìm thấy ID báo cáo để xóa.');
      return;
    }
    setIsReportActionLoading(true);
    try {
      await deleteDeptWorkReport(String(reportId));
      const remaining = await refreshReports();
      if (!remaining?.length) setActiveReportAction(null);
      await onReportCreated?.();
      NotificationExtension.Success('Đã xóa báo cáo.');
    } catch (error) {
      NotificationExtension.Fails(error instanceof Error ? error.message : 'Không thể xóa báo cáo.');
    } finally {
      setIsReportActionLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const isBackendId =
      !!taskId &&
      (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(taskId) ||
        /^\d+$/.test(taskId));
    if (!isBackendId) return;

    let cancelled = false;
    getTaskById(taskId).then((data) => {
      if (cancelled || !data) return;
      if (data.title || data.name) setTitle(data.title || data.name || taskTitle);
      if (data.status) setStatus(data.status);
      if (data.assignee_name || data.assignee) setAssignee(data.assignee_name || data.assignee || '');
      if (data.planned_hours !== undefined) setPlannedHours(formatInputNumber(data.planned_hours));
      if (data.actual_hours !== undefined) setActualHours(formatInputNumber(data.actual_hours));
      if (data.kl_dk !== undefined || data.kl_dp !== undefined) {
        setSlDkDp(String((Number(data.kl_dk) || 0) + (Number(data.kl_dp) || 0)));
      }
      if (data.kl_tt !== undefined) setSlTt(formatInputNumber(data.kl_tt));
      if (data.start_date) setStartDate(formatDateWithTime(data.start_date, '08:00'));
      if (data.end_date || data.deadline) setEndDate(formatDateWithTime(data.end_date || data.deadline, '17:30'));
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen, taskId, taskTitle]);


  useEffect(() => {
    if (!isOpen || !projectId || !taskId) return;

    let cancelled = false;
    getDeptWorkReports(projectId)
      .then(async (reports) => {
        if (cancelled) return;
        const taskReports = reports
          .filter((report) => String(report.task_uid || '') === taskId)
          .sort((a, b) => Date.parse(String(b.report_datetime || '')) - Date.parse(String(a.report_datetime || '')));
        const detailedReports = await Promise.all(taskReports.map(async (report) => {
          const reportId = report.id || report.DeptWorkReport_id || report._id;
          if (!reportId) return report;
          try {
            return { ...report, ...await getDeptWorkReportById(String(reportId)) };
          } catch (error) {
            console.warn('Could not load report details:', error);
            return report;
          }
        }));
        setPreviousReports(detailedReports);
        if (detailedReports[0]) populateFormFromReport(detailedReports[0]);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        console.error('Could not load reports:', error);
      })
      .finally(() => {
        if (!cancelled) setReportLookupComplete(true);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, projectId, taskId, populateFormFromReport]);
  const handleSubmitReport = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const now = new Date();
      const pct = Math.min(100, Math.max(0, Number(dailyPercent) || 0));
      const computedStatus =
        pct >= 100 ? 'Hoàn thành' : pct > 0 ? 'Đang thực hiện' : 'Chưa bắt đầu';

      await createWorkReport({
        form_id: formId || '',
        project_id: projectId || '',
        project_name: projectName || undefined,
        department: department || '',
        task_uid: taskId || undefined,
        task_name: title || undefined,
        reporter_name: assignee || undefined,
        report_datetime: now.toISOString(),
        actual_hours: Number(actualHours) || 0,
        quantity_done: Number(slTt) || 0,
        quality_rating: evaluation.trim() || undefined,
        description: note.trim() || undefined,
        photo_urls: attachments.length > 0 ? JSON.stringify(attachments.map((a) => a.url)) : undefined,
        status: 'Chờ duyệt',
        task_status: computedStatus,
        task_progress: pct,
        task_assignee: assignee || undefined,
        task_planned_hours: Number(plannedHours) || 0,
        task_start_date: toIsoDateTime(startDate),
        task_end_date: toIsoDateTime(endDate),
      });
      await onReportCreated?.();
      NotificationExtension.Success('Gửi báo cáo thành công!');
      onClose();
    } catch (err: unknown) {
      NotificationExtension.Fails(err instanceof Error ? err.message : 'Report submit failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-2 sm:p-3">
      <style>{`.field-control{margin-top:3px;width:100%;height:24px;border-radius:4px;border:1px solid rgba(148,163,184,.28);background:#fff;padding:0 7px;font-size:11px;color:#334155;outline:none}.field-control:focus{border-color:#64748b;box-shadow:0 0 0 1px rgba(100,116,139,.15)}.field-control[readonly],input[readonly]:not([type=file]){caret-color:transparent}`}</style>
      <div className="flex max-h-[calc(100dvh-1rem)] w-full max-w-[680px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-[#f5f8fc] shadow-2xl sm:max-h-[calc(100dvh-1.5rem)]">
        <div className="flex shrink-0 items-start justify-between px-3 pb-1 pt-2.5 sm:px-4">
          <div className="min-w-0 pr-2">
            <h3 className="text-xs font-semibold text-slate-800">Báo cáo thực tế — thiết kế báo cáo</h3>
            <p className="mt-0.5 max-w-[calc(100vw-120px)] truncate text-[10px] text-slate-500 sm:max-w-[350px]">{title}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button type="button" className="inline-flex items-center gap-1 text-[10px] text-slate-500 hover:text-slate-700">
              <IconHistory size={12} /> <span className="hidden sm:inline">Lịch sử thay đổi</span>
            </button>
            <button type="button" onClick={onClose} className="rounded p-0.5 text-slate-500 hover:bg-slate-200" aria-label="Đóng modal">
              <IconX size={14} />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3 pb-3 pt-1.5 sm:px-4">
          <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
            <Summary label="Tổng giờ KH" value={`${plannedHours}h`} />
            <Summary label="Tổng giờ TT" value={`${actualHours}h`} tone="yellow" />
            <Summary label="Tổng KL DK+DP" value={slDkDp} tone="blue" />
            <Summary label="Tổng KL đã thực hiện" value={slTt} tone="green" />
          </div>


          <section className="rounded-md border border-slate-200 bg-[#f8fafc] p-2.5 sm:p-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-slate-700">Cập nhật báo cáo thực tế</h4>
              {previousReports.length > 0 && (
                <div className="flex items-center gap-1">
                  <button type="button" title="Sửa báo cáo" aria-label="Sửa báo cáo" onClick={() => setActiveReportAction('edit')} className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200">
                    <IconPencil size={13} />
                  </button>
                  <button type="button" title="Xóa báo cáo" aria-label="Xóa báo cáo" onClick={() => setActiveReportAction('delete')} className="flex h-6 w-6 items-center justify-center rounded-md bg-rose-100 text-rose-700 hover:bg-rose-200">
                    <IconTrash size={13} />
                  </button>
                </div>
              )}
            </div>
            <p className="mt-1 text-[10px] text-slate-500">Các ô màu là nội dung cần báo cáo. Ô xám là thông tin kế hoạch (chỉ xem).</p>

            <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <Field label="Trạng thái" tone="blue">
                <input value={status} readOnly className="field-control cursor-default" />
              </Field>
              <Field label="Nhân sự" tone="purple">
                <input value={assignee} readOnly className="field-control cursor-default" />
              </Field>
              <div className="sm:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <Field label="SL DK+DP" tone="gray"><input value={slDkDp} readOnly className="field-control" /></Field>
                <Field label="SL TT" required tone="green"><input type={isCreateMode ? 'number' : 'text'} min="0" step="any" value={slTt} onChange={(e) => setSlTt(e.target.value)} readOnly={!isCreateMode} tabIndex={isCreateMode ? undefined : -1} onFocus={isCreateMode ? undefined : (event) => event.currentTarget.blur()} className={`field-control ${isCreateMode ? '' : 'cursor-default'}`} /></Field>
                <Field label="Giờ DK" tone="gray"><input value={plannedHours} readOnly className="field-control" /></Field>
                <Field label="Giờ TT" required tone="yellow"><input type={isCreateMode ? 'number' : 'text'} min="0" step="0.1" value={actualHours} onChange={(e) => setActualHours(e.target.value)} readOnly={!isCreateMode} tabIndex={isCreateMode ? undefined : -1} onFocus={isCreateMode ? undefined : (event) => event.currentTarget.blur()} className={`field-control ${isCreateMode ? '' : 'cursor-default'}`} /></Field>
              </div>
              <div className="sm:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <Field label="Bắt đầu" required tone="blue"><input value={startDate} onChange={(e) => setStartDate(e.target.value)} readOnly={!isCreateMode} className="field-control" /></Field>
                <Field label="Kết thúc" required tone="blue"><input value={endDate} onChange={(e) => setEndDate(e.target.value)} readOnly={!isCreateMode} className="field-control" /></Field>
                <Field label="%HT trong ngày" required tone="purple"><input type={isCreateMode ? 'number' : 'text'} min="0" max="100" value={dailyPercent} onChange={(e) => setDailyPercent(e.target.value)} readOnly={!isCreateMode} tabIndex={isCreateMode ? undefined : -1} onFocus={isCreateMode ? undefined : (event) => event.currentTarget.blur()} className={`field-control ${isCreateMode ? '' : 'cursor-default'}`} /></Field>
                <Field label="% HT Lũy tiến" tone="purple"><input value={`${Math.min(100, Math.max(0, Number(dailyPercent) || 0))}%`} readOnly className="field-control text-center" /></Field>
              </div>
            </div>

            <div className="mt-2 rounded-md border border-[#f1c84b] bg-[#fffdf0] p-2">
              <label className="block text-[10px] font-semibold text-[#bd6b00]">Thời gian thực tế báo cáo</label>
              <div className="relative mt-1">
                <input value={reportTimestamp} disabled className="w-full rounded-md border border-[#f1c84b] bg-[#fffbea] px-2 py-1.5 text-[11px] text-slate-600 cursor-not-allowed outline-none" />
                <IconCalendar size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#bd6b00]" />
              </div>
              <p className="mt-1 text-[10px] text-[#c47712]">Tự động ghi nhận thời điểm báo cáo trên hệ thống (không thể thay đổi)</p>
            </div>

            <div className="mt-2 rounded-md border border-[#ff9ba2] bg-[#fff2f3] p-2">
              <label className="block text-[10px] font-semibold text-[#d9485f]">Đánh giá chất lượng &amp; tiến độ</label>
              <input value={evaluation} onChange={(e) => setEvaluation(e.target.value)} readOnly={!isCreateMode} tabIndex={isCreateMode ? undefined : -1} onFocus={isCreateMode ? undefined : (event) => event.currentTarget.blur()} placeholder="Đánh giá..." className={`mt-1 w-full rounded-md border border-[#ffb8bd] bg-[#fff8f8] px-2 py-1.5 text-[11px] outline-none placeholder:text-slate-400 ${isCreateMode ? '' : 'cursor-default'}`} />
            </div>

            <div className="mt-2 rounded-md border border-slate-300 bg-slate-50 p-2">
              <label className="block text-[10px] font-semibold text-slate-600">Ghi chú</label>
              <input value={note} onChange={(e) => setNote(e.target.value)} readOnly={!isCreateMode} tabIndex={isCreateMode ? undefined : -1} onFocus={isCreateMode ? undefined : (event) => event.currentTarget.blur()} placeholder="Ghi chú..." className={`mt-1 w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-[11px] outline-none placeholder:text-slate-400 ${isCreateMode ? '' : 'cursor-default'}`} />
            </div>

            <div className="mt-2">
              <p className="text-[10px] font-semibold text-slate-700">Ảnh đính kèm</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                {attachments.map((img, idx) => (
                  <div key={`${img.name}-${idx}`} className="relative h-16 w-16 rounded-md border border-slate-200 overflow-hidden bg-white">
                    <img src={img.url} alt={img.name} className="h-full w-full object-cover" />
                    {isCreateMode && (
                      <button
                        type="button"
                        aria-label="Xóa ảnh"
                        onClick={() => setAttachments((current) => current.filter((_, index) => index !== idx))}
                        className="absolute right-0.5 top-0.5 rounded-full bg-slate-800/80 p-0.5 text-white hover:bg-slate-900"
                      >
                        <IconX size={10} />
                      </button>
                    )}
                  </div>
                ))}
                {isCreateMode && (
                  <>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-300 text-slate-500 hover:bg-slate-100"
                    >
                      <IconPhotoPlus size={16} />
                      <span className="text-[10px]">Ảnh</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(event) => {
                        const files = Array.from(event.target.files || []);
                        Promise.all(
                          files.map(
                            (file) =>
                              new Promise<{ name: string; url: string }>((resolve, reject) => {
                                const reader = new FileReader();
                                reader.onload = () =>
                                  typeof reader.result === 'string'
                                    ? resolve({ name: file.name, url: reader.result })
                                    : reject(new Error('Không thể đọc ảnh'));
                                reader.onerror = () => reject(new Error('Không thể đọc ảnh'));
                                reader.readAsDataURL(file);
                              })
                          )
                        )
                          .then((loaded) => setAttachments((current) => [...current, ...loaded]))
                          .catch(() => undefined);
                        event.target.value = '';
                      }}
                    />
                  </>
                )}
              </div>
            </div>
          </section>
        </div>

        <div className="flex shrink-0 justify-end gap-2 px-3 pb-3 sm:px-4">
          {isReportLoading ? (
            <button type="button" disabled className="rounded-md bg-slate-300 px-3 py-1.5 text-[11px] font-semibold text-white">Đang tải...</button>
          ) : previousReports.length > 0 ? (
            <button type="button" onClick={onClose} className="rounded-md bg-[#406c89] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm hover:bg-[#345a73]">Đóng</button>
          ) : (
            <>
              <button type="button" onClick={onClose} className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-700 shadow-sm hover:bg-slate-50">Hủy</button>
              <button type="button" disabled={isSubmitting} onClick={handleSubmitReport} className="rounded-md bg-[#406c89] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm hover:bg-[#345a73] disabled:opacity-50 cursor-pointer">{isSubmitting ? 'Đang gửi...' : 'Gửi báo cáo'}</button>
            </>
          )}
        </div>
      </div>
      <SuaBaoCaoModal
        isOpen={activeReportAction === 'edit'}
        report={previousReports[0] || null}
        taskData={taskData}
        isSaving={isReportActionLoading}
        onReportLoaded={(details) => setPreviousReports((current) => current.map((item, index) => index === 0 ? details : item))}
        onClose={() => !isReportActionLoading && setActiveReportAction(null)}
        onSave={handleSaveReportChanges}
      />
      <XoaBaoCaoModal
        isOpen={activeReportAction === 'delete'}
        report={previousReports[0] || null}
        isDeleting={isReportActionLoading}
        onClose={() => !isReportActionLoading && setActiveReportAction(null)}
        onConfirm={handleDeleteReport}
      />
    </div>
  );
}

function Summary({ label, value, tone = 'slate' }: { label: string; value: string; tone?: 'slate' | 'yellow' | 'blue' | 'green' }) {
  const toneClass = { slate: 'border-slate-200 bg-slate-50 text-slate-700', yellow: 'border-[#f2d66c] bg-[#fffdf0] text-[#b45309]', blue: 'border-[#b9d0ff] bg-[#f0f5ff] text-[#4f46e5]', green: 'border-[#9ce7ca] bg-[#effcf7] text-[#059669]' }[tone];
  return <div className={`rounded-md border px-2 py-1.5 ${toneClass}`}><p className="text-[10px] text-slate-500">{label}</p><p className="text-base font-bold leading-5">{value}</p></div>;
}

function Field({ label, required, tone, children }: { label: string; required?: boolean; tone: 'blue' | 'purple' | 'gray' | 'green' | 'yellow'; children: React.ReactNode }) {
  const toneClass = { blue: 'border-[#9fc1ff] bg-[#f1f6ff] text-[#315fce]', purple: 'border-[#cda8ff] bg-[#faf5ff] text-[#7e22ce]', gray: 'border-slate-200 bg-slate-100 text-slate-500', green: 'border-[#8ee0bf] bg-[#effdf7] text-[#16865b]', yellow: 'border-[#f1c84b] bg-[#fffbea] text-[#b45309]' }[tone];
  return <label className={`rounded-md border p-1 ${toneClass}`}><span className="block text-[10px] font-medium">{label}{required && <b className="ml-0.5">*</b>}</span>{children}</label>;
}
