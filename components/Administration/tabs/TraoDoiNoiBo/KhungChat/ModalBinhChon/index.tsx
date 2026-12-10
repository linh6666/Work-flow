'use client';

import { IconChartBar, IconPlus, IconX } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

export default function ModalBinhChon({ group, onClose }: { group: ChatGroup; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="poll-title" className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex items-start justify-between border-b border-slate-200 px-5 py-4"><div className="flex items-center gap-2"><IconChartBar size={18} className="text-[#426889]" /><div><h2 id="poll-title" className="text-sm font-semibold text-slate-800">Tạo bình chọn</h2><p className="mt-1 text-[11px] text-slate-500">Gửi vào {group.name}</p></div></div><button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-400 hover:text-slate-700"><IconX size={18} /></button></header>
        <div className="space-y-3 p-5">
          <label className="block text-xs font-medium text-slate-600">Câu hỏi<input type="text" placeholder="Bạn muốn hỏi điều gì?" className="mt-1.5 h-9 w-full rounded-md border border-slate-300 px-3 font-normal outline-none focus:border-[#426889]" /></label>
          <div className="space-y-2"><p className="text-xs font-medium text-slate-600">Các lựa chọn</p><input type="text" placeholder="Lựa chọn 1" className="h-9 w-full rounded-md border border-slate-300 px-3 text-xs outline-none focus:border-[#426889]" /><input type="text" placeholder="Lựa chọn 2" className="h-9 w-full rounded-md border border-slate-300 px-3 text-xs outline-none focus:border-[#426889]" /><button type="button" className="inline-flex items-center gap-1 text-xs font-medium text-[#426889]"><IconPlus size={14} /> Thêm lựa chọn</button></div>
          <label className="flex items-center gap-2 text-xs text-slate-600"><input type="checkbox" className="accent-[#426889]" /> Cho phép chọn nhiều đáp án</label>
        </div>
        <footer className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3"><button type="button" onClick={onClose} className="rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-600">Hủy</button><button type="button" onClick={onClose} className="rounded-md bg-[#426889] px-3 py-2 text-xs font-medium text-white hover:bg-[#345870]">Tạo bình chọn</button></footer>
      </section>
    </div>
  );
}
