"use client";

import React from 'react';
import { IconCircleCheck, IconX } from '@tabler/icons-react';

interface Props { code: string; onConfirm: () => void; onClose: () => void; }

export default function DuyetQuyTrinhModal({ code, onConfirm, onClose }: Props) {
  return <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="approve-title" className="w-full max-w-md rounded-xl bg-white p-5 shadow-2xl">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><IconCircleCheck size={21} /></span><div><h2 id="approve-title" className="text-base font-bold text-slate-900">Xác nhận phê duyệt</h2><p className="mt-1 text-xs text-slate-500">Bạn muốn phê duyệt quy trình này?</p></div></div>
        <button type="button" onClick={onClose} aria-label="Đóng" className="rounded-md p-1 text-slate-400 hover:bg-slate-100"><IconX size={18} /></button>
      </div>
      <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">{code}</p>
      <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-md border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">Hủy</button><button type="button" onClick={onConfirm} className="inline-flex items-center gap-1.5 rounded-md bg-[#1d3b32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#294d41]"><IconCircleCheck size={15} /> Phê duyệt</button></div>
    </section>
  </div>;
}
