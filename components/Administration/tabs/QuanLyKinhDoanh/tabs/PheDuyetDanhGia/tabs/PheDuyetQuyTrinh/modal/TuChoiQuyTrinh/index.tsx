"use client";

import React, { useState } from 'react';
import { IconCircleX, IconX } from '@tabler/icons-react';

interface Props { code: string; onConfirm: (reason: string) => void; onClose: () => void; }

export default function TuChoiQuyTrinhModal({ code, onConfirm, onClose }: Props) {
  const [reason, setReason] = useState('');
  return <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="reject-title" className="w-full max-w-md rounded-xl bg-white p-5 shadow-2xl">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-700"><IconCircleX size={21} /></span><div><h2 id="reject-title" className="text-base font-bold text-slate-900">Xác nhận từ chối</h2><p className="mt-1 text-xs text-slate-500">Quy trình sẽ được chuyển về người lập.</p></div></div>
        <button type="button" onClick={onClose} aria-label="Đóng" className="rounded-md p-1 text-slate-400 hover:bg-slate-100"><IconX size={18} /></button>
      </div>
      <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">{code}</p>
      <label htmlFor="reject-reason" className="mt-4 block text-xs font-semibold text-slate-700">Lý do từ chối</label>
      <textarea id="reject-reason" value={reason} onChange={e => setReason(e.target.value)} rows={3} placeholder="Nhập lý do (không bắt buộc)" className="mt-1.5 w-full resize-y rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100" />
      <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-md border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">Hủy</button><button type="button" onClick={() => onConfirm(reason.trim())} className="inline-flex items-center gap-1.5 rounded-md border border-rose-300 bg-white px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"><IconCircleX size={15} /> Từ chối</button></div>
    </section>
  </div>;
}
