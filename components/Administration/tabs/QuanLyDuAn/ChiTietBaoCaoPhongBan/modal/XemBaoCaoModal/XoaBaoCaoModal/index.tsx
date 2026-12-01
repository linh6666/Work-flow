"use client";

import React from 'react';
import { IconAlertTriangle, IconTrash, IconX } from '@tabler/icons-react';
import { DeptWorkReportItem } from '@/api/apiWorkReport';

interface Props {
  isOpen: boolean;
  report: DeptWorkReportItem | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

export default function XoaBaoCaoModal({ isOpen, report, isDeleting, onClose, onConfirm }: Props) {
  if (!isOpen || !report) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 p-3">
      <div className="w-full max-w-sm space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-700"><IconAlertTriangle size={19} /><h3 className="font-semibold">Xóa báo cáo?</h3></div>
          <button type="button" onClick={onClose} aria-label="Đóng" className="rounded p-1 text-slate-500 hover:bg-slate-100"><IconX size={18} /></button>
        </div>
        <p className="text-sm text-slate-600">Bạn có chắc muốn xóa báo cáo của <strong>{report.reporter_name || report.task_assignee || 'nhân sự'}</strong>? Thao tác này không thể hoàn tác.</p>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700">Hủy</button>
          <button type="button" disabled={isDeleting} onClick={() => void onConfirm()} className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"><IconTrash size={15} />{isDeleting ? 'Đang xóa...' : 'Xóa báo cáo'}</button>
        </div>
      </div>
    </div>
  );
}
