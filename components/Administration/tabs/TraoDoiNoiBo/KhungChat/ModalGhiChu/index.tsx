'use client';

import { IconFileText, IconX } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

export default function ModalGhiChu({ group, onClose }: { group: ChatGroup; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="note-title" className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex items-start justify-between border-b border-slate-200 px-5 py-4"><div className="flex items-center gap-2"><IconFileText size={18} className="text-[#426889]" /><div><h2 id="note-title" className="text-sm font-semibold text-slate-800">Tạo ghi chú</h2><p className="mt-1 text-[11px] text-slate-500">Trong nhóm {group.name}</p></div></div><button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-400 hover:text-slate-700"><IconX size={18} /></button></header>
        <div className="space-y-3 p-5"><label className="block text-xs font-medium text-slate-600">Tiêu đề<input type="text" placeholder="Nhập tiêu đề ghi chú" className="mt-1.5 h-9 w-full rounded-md border border-slate-300 px-3 font-normal outline-none focus:border-[#426889]" /></label><label className="block text-xs font-medium text-slate-600">Nội dung<textarea rows={6} placeholder="Nhập nội dung ghi chú..." className="mt-1.5 w-full resize-y rounded-md border border-slate-300 p-2.5 font-normal outline-none focus:border-[#426889]" /></label></div>
        <footer className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3"><button type="button" onClick={onClose} className="rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-600">Hủy</button><button type="button" onClick={onClose} className="rounded-md bg-[#426889] px-3 py-2 text-xs font-medium text-white hover:bg-[#345870]">Lưu ghi chú</button></footer>
      </section>
    </div>
  );
}
