'use client';

import { IconCalendarEvent, IconClock, IconX } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

export default function ModalLichHop({ group, onClose }: { group: ChatGroup; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="meeting-title" className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex items-start justify-between border-b border-slate-200 px-5 py-4"><div><h2 id="meeting-title" className="text-sm font-semibold text-slate-800">Tạo lịch họp</h2><p className="mt-1 text-[11px] text-slate-500">{group.name}</p></div><button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-400 hover:text-slate-700"><IconX size={18} /></button></header>
        <div className="space-y-3 p-5">
          <label className="block text-xs font-medium text-slate-600">Tên cuộc họp<input type="text" placeholder="Nhập tên cuộc họp" className="mt-1.5 h-9 w-full rounded-md border border-slate-300 px-3 font-normal outline-none focus:border-[#426889]" /></label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs font-medium text-slate-600">Ngày họp<span className="relative mt-1.5 block"><IconCalendarEvent size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input type="date" className="h-9 w-full rounded-md border border-slate-300 pl-8 pr-2 text-xs font-normal outline-none focus:border-[#426889]" /></span></label>
            <label className="text-xs font-medium text-slate-600">Giờ họp<span className="relative mt-1.5 block"><IconClock size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input type="time" className="h-9 w-full rounded-md border border-slate-300 pl-8 pr-2 text-xs font-normal outline-none focus:border-[#426889]" /></span></label>
          </div>
          <label className="block text-xs font-medium text-slate-600">Ghi chú<textarea rows={3} placeholder="Nội dung hoặc địa điểm họp..." className="mt-1.5 w-full resize-none rounded-md border border-slate-300 p-2.5 font-normal outline-none focus:border-[#426889]" /></label>
        </div>
        <footer className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3"><button type="button" onClick={onClose} className="rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-600">Hủy</button><button type="button" onClick={onClose} className="rounded-md bg-[#426889] px-3 py-2 text-xs font-medium text-white hover:bg-[#345870]">Tạo lịch</button></footer>
      </section>
    </div>
  );
}
