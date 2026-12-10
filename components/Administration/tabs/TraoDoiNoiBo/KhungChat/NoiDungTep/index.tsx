'use client';

import { IconFolder, IconSearch } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

export default function NoiDungTep({ group }: { group: ChatGroup }) {
  return (
    <section className="flex flex-1 flex-col overflow-y-auto bg-slate-50/50 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><h3 className="text-sm font-semibold text-slate-800">Tệp đã chia sẻ</h3><p className="mt-0.5 text-[11px] text-slate-500">Tài liệu trong {group.name}</p></div>
        <label className="relative w-full sm:w-56"><IconSearch size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input type="search" placeholder="Tìm tên tệp..." className="h-8 w-full rounded-md border border-slate-200 bg-white pl-8 pr-2 text-xs outline-none focus:border-[#507693]" /></label>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid grid-cols-[1fr_auto] border-b border-slate-100 bg-slate-50 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500"><span>Tên tệp</span><span>Ngày gửi</span></div>
        <div className="flex flex-col items-center px-4 py-12 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400"><IconFolder size={24} /></div>
          <p className="text-sm font-medium text-slate-700">Chưa có tệp được chia sẻ</p>
          <p className="mt-1 max-w-sm text-xs text-slate-400">Tài liệu gửi trong cuộc trao đổi này sẽ được lưu tại đây.</p>
        </div>
      </div>
    </section>
  );
}
