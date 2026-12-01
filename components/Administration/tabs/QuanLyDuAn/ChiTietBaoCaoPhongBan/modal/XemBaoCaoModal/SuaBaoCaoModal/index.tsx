"use client";

import React, { useEffect, useRef, useState } from 'react';
import { IconPhotoPlus, IconX } from '@tabler/icons-react';
import { DeptWorkReportItem, getDeptWorkReportById } from '@/api/apiWorkReport';
import { getTaskById, getTaskList } from '@/api/apiGetTask';

function normalizeNumber(value: unknown): string {
  if (value === null || value === undefined || value === '') return '';
  const number = Number(value);
  return Number.isFinite(number) ? String(number) : String(value);
}

interface Props {
  isOpen: boolean;
  report: DeptWorkReportItem | null;
  taskData?: { klDk?: string | number; klDp?: string | number; qtyReal?: string | number; qtyBackup?: string | number } | null;
  isSaving: boolean;
  onReportLoaded?: (report: DeptWorkReportItem) => void;
  onClose: () => void;
  onSave: (report: DeptWorkReportItem, values: { actual_hours: number; quantity_done: number; task_progress: number; quality_rating: string; description: string; task_notes: string; photo_urls: string }) => void | Promise<void>;
}

export default function SuaBaoCaoModal({ isOpen, report, taskData, isSaving, onReportLoaded, onClose, onSave }: Props) {
  const [loadState, setLoadState] = useState<{ reportId?: string; report: DeptWorkReportItem | null; status: 'idle' | 'loading' | 'loaded' | 'error'; error?: string }>({ report: null, status: 'idle' });
  const [hours, setHours] = useState('');
  const [quantity, setQuantity] = useState('');
  const [progress, setProgress] = useState('');
  const [quality, setQuality] = useState('');
  const [description, setDescription] = useState('');
  const [plannedQuantity, setPlannedQuantity] = useState('');
  const [newImages, setNewImages] = useState<{ name: string; url: string }[]>([]);
  const [removedExistingImages, setRemovedExistingImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const reportId = report?.id || report?.DeptWorkReport_id || report?._id;

  useEffect(() => {
    if (!isOpen || !reportId) return;
    let cancelled = false;
    getDeptWorkReportById(String(reportId))
      .then((details) => {
        if (cancelled) return;
        const fullReport = { ...report, ...details };
        setLoadState({ reportId: String(reportId), report: fullReport, status: 'loaded' });
        setHours(normalizeNumber(fullReport.actual_hours));
        setQuantity(normalizeNumber(fullReport.quantity_done));
        setProgress(normalizeNumber(fullReport.task_progress));
        setQuality(fullReport.quality_rating ?? '');
        setDescription(fullReport.description ?? '');
        const storedPlannedQuantity = fullReport.task_planned_quantity ?? fullReport.quantity_planned;
        setPlannedQuantity(normalizeNumber(storedPlannedQuantity));
        onReportLoaded?.(fullReport);
        const taskUid = String(fullReport.task_uid || '');
        const taskId = taskUid && !taskUid.startsWith('tuid_') ? taskUid : '';
        const taskByIdPromise = taskId ? getTaskById(taskId) : Promise.resolve(null);
        const taskListPromise = fullReport.project_id
          ? getTaskList(1000, fullReport.project_id)
          : Promise.resolve([]);
        Promise.all([taskByIdPromise, taskListPromise]).then(([taskById, tasks]) => {
          if (cancelled) return;
          const linkedTask = taskById || tasks.find((task) => task.id === taskUid || task.task_id_ext === taskUid);
          if (!linkedTask) return;
          const qtyReal = Number(linkedTask.qty_real ?? linkedTask.quantity_planned ?? linkedTask.klDk);
          const qtyBackup = Number(linkedTask.qty_backup ?? linkedTask.klDp) || 0;
          if (Number.isFinite(qtyReal)) setPlannedQuantity(normalizeNumber(qtyReal + qtyBackup));
        });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setLoadState({ reportId: String(reportId), report: null, status: 'error', error: error instanceof Error ? error.message : 'Không thể tải dữ liệu báo cáo.' });
      })
    return () => { cancelled = true; };
  }, [isOpen, reportId]);

  if (!isOpen || !report) return null;
  const currentLoad = loadState.reportId === String(reportId) ? loadState : null;
  const isLoading = isOpen && !!reportId && currentLoad?.status !== 'loaded' && currentLoad?.status !== 'error';
  const loadError = currentLoad?.status === 'error' ? currentLoad.error : '';
  const formReport = currentLoad?.report || report;
  const plannedHours = normalizeNumber(formReport.task_planned_hours);
  const rowPlanned = Number(taskData?.klDk ?? taskData?.qtyReal);
  const rowBackup = Number(taskData?.klDp ?? taskData?.qtyBackup);
  const plannedQuantityValue = Number.isFinite(rowPlanned)
    ? rowPlanned + (Number.isFinite(rowBackup) ? rowBackup : 0)
    : plannedQuantity;
  const progressValue = Math.min(100, Math.max(0, Number(progress) || 0));
  const timestamp = formReport.report_datetime ? new Date(formReport.report_datetime).toLocaleString('en-US') : '';
  const parseDate = (value?: string) => {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value.slice(0, 10) : date.toISOString().slice(0, 10);
  };
  let photoUrls: string[] = [];
  if (Array.isArray(formReport.photo_urls)) photoUrls = formReport.photo_urls;
  else if (typeof formReport.photo_urls === 'string' && formReport.photo_urls) {
    try {
      const parsed: unknown = JSON.parse(formReport.photo_urls);
      photoUrls = Array.isArray(parsed) ? parsed.filter((url): url is string => typeof url === 'string') : [];
    } catch {
      photoUrls = formReport.photo_urls.split(',').map((url) => url.trim()).filter(Boolean);
    }
  }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onSave(formReport, {
      actual_hours: Number(hours) || 0,
      quantity_done: Number(quantity) || 0,
      task_progress: Math.min(100, Math.max(0, Number(progress) || 0)),
      quality_rating: quality.trim(),
      description: description.trim(),
      task_notes: formReport.task_notes || '',
      photo_urls: JSON.stringify([...photoUrls.filter((url) => !removedExistingImages.includes(url)), ...newImages.map((image) => image.url)]),
    });
  };

  return (
    <div key={reportId || report.report_datetime || report.task_uid} className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 p-3">
      <form onSubmit={submit} className="flex max-h-[min(800px,calc(100dvh-24px))] w-full max-w-[500px] flex-col overflow-hidden border border-slate-300 bg-[#f5f6f8] shadow-2xl sm:rounded-xl">
        <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-slate-300 bg-[#f5f6f8] px-5">
          <h3 className="text-[15px] font-semibold text-slate-900">Chỉnh sửa báo cáo</h3>
          <button type="button" onClick={onClose} aria-label="Đóng" className="rounded p-1 text-slate-500 hover:bg-slate-200"><IconX size={18} /></button>
        </div>
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-3 text-[12px] text-slate-700">
          {isLoading && <p className="rounded-md bg-blue-50 px-3 py-2 text-blue-700">Đang tải dữ liệu báo cáo...</p>}
          {loadError && <p role="alert" className="rounded-md bg-rose-50 px-3 py-2 text-rose-700">{loadError}</p>}
          <div className="grid grid-cols-2 gap-2 rounded border border-slate-300 p-2">
            <label>Trạng thái<select value={formReport.task_status || ''} disabled className="edit-control"><option>{formReport.task_status || '—'}</option></select></label>
            <label>Nhân sự<select value={formReport.task_assignee || formReport.reporter_name || ''} disabled className="edit-control"><option>{formReport.task_assignee || formReport.reporter_name || '—'}</option></select></label>
          </div>
          <div className="grid grid-cols-4 gap-2 rounded border border-slate-300 p-2">
            <label>SL ĐK+DP<input value={plannedQuantityValue === '' ? '' : String(plannedQuantityValue)} readOnly className="edit-control" /></label>
            <label>SL TT<input type="number" min="0" step="any" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="edit-control" /></label>
            <label>Giờ ĐK<input value={plannedHours} readOnly className="edit-control bg-slate-100 text-slate-400" /></label>
            <label>Giờ TT<input type="number" min="0" step="0.1" value={hours} onChange={(e) => setHours(e.target.value)} className="edit-control" /></label>
          </div>
          <div className="grid grid-cols-4 gap-2 rounded border border-slate-300 p-2">
            <label>Bắt đầu<input type="date" value={parseDate(formReport.task_start_date)} readOnly className="edit-control" /></label>
            <label>Kết thúc<input type="date" value={parseDate(formReport.task_end_date)} readOnly className="edit-control" /></label>
            <label>%HT trong ngày<input type="number" min="0" max="100" value={progress} onChange={(e) => setProgress(normalizeNumber(e.target.value))} className="edit-control" /></label>
            <label>% HT Lũy tiến<input value={`${progressValue}%`} readOnly className="edit-control text-center font-semibold" /></label>
          </div>
          <label className="block pt-1">Thời gian thực tế báo cáo<input value={timestamp} readOnly className="edit-control mt-1 bg-slate-100" /><span className="mt-1 block text-[11px] text-slate-500">Thời điểm lập báo cáo trên hệ thống (không thể thay đổi)</span></label>
          <label className="block pt-1">Đánh giá chất lượng &amp; tiến độ<textarea value={quality} onChange={(e) => setQuality(e.target.value)} placeholder="Đánh giá..." rows={2} className="edit-control mt-2 resize-y py-2" /></label>
          <label className="block pt-1">Ghi chú<input value={formReport.task_notes || ''} readOnly placeholder="Ghi chú..." className="edit-control mt-2" /></label>
          <label className="block pt-1">Mô tả<textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Mô tả công việc..." rows={3} className="edit-control mt-2 resize-y py-2" /></label>
          <div className="pt-1">Ảnh đính kèm<div className="mt-2 flex flex-wrap gap-2">{[...photoUrls.filter((url) => !removedExistingImages.includes(url)).map((url) => ({ url, existing: true })), ...newImages.map((image) => ({ url: image.url, existing: false }))].map((image, index) => <div key={`${image.url}-${index}`} className="relative h-16 w-16"><img src={image.url} alt={`Ảnh đính kèm ${index + 1}`} className="h-full w-full rounded-md border border-slate-300 object-cover" /><button type="button" aria-label="Xóa ảnh" onClick={() => image.existing ? setRemovedExistingImages((current) => [...current, image.url]) : setNewImages((current) => current.filter((item) => item.url !== image.url))} className="absolute -right-1 -top-1 rounded-full bg-slate-800 p-0.5 text-white"><IconX size={12} /></button></div>)}<button type="button" onClick={() => fileInputRef.current?.click()} className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-300 text-slate-500 hover:bg-slate-100"><IconPhotoPlus size={17} /><span className="text-[10px]">Ảnh</span></button><input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(event) => { const files = Array.from(event.target.files || []); Promise.all(files.map((file) => new Promise<{ name: string; url: string }>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => typeof reader.result === 'string' ? resolve({ name: file.name, url: reader.result }) : reject(new Error('Không thể đọc ảnh')); reader.onerror = () => reject(new Error('Không thể đọc ảnh')); reader.readAsDataURL(file); }))).then((loaded) => setNewImages((current) => [...current, ...loaded])).catch(() => undefined); event.target.value = ''; }} /></div></div>
        </div>
        <div className="flex shrink-0 justify-end gap-2 border-t border-slate-300 bg-[#f5f6f8] px-5 py-3">
          <button type="button" onClick={onClose} className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs text-slate-700 shadow-sm">Hủy</button>
          <button type="submit" disabled={isSaving || isLoading || !!loadError} className="rounded-md bg-[#406c89] px-3.5 py-2 text-xs font-semibold text-white shadow-sm disabled:opacity-50">{isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}</button>
        </div>
        <style>{`.edit-control{display:block;margin-top:4px;width:100%;height:29px;border-radius:6px;border:1px solid #d5dbe3;background:#fff;padding:0 8px;font-size:12px;color:#334155;outline:none}.edit-control:focus{border-color:#406c89;box-shadow:0 0 0 1px #406c89}.edit-control:disabled,.edit-control:read-only{background:#f3f5f7}`}</style>
      </form>
    </div>
  );
}
