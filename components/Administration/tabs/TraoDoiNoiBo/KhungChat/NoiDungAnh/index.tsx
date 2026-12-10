'use client';

import { IconPhoto, IconSearch } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

export default function NoiDungAnh({ group }: { group: ChatGroup }) {
  return (
    <section className="flex flex-1 flex-col overflow-y-auto bg-slate-50/50 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><h3 className="text-sm font-semibold text-slate-800">Ảnh và video</h3><p className="mt-0.5 text-[11px] text-slate-500">Tệp hình ảnh được chia sẻ trong {group.name}</p></div>
        <label className="relative w-full sm:w-56"><IconSearch size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input type="search" placeholder="Tìm ảnh, video..." className="h-8 w-full rounded-md border border-slate-200 bg-white pl-8 pr-2 text-xs outline-none focus:border-[#507693]" /></label>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400"><IconPhoto size={24} /></div>
        <p className="text-sm font-medium text-slate-700">Chưa có ảnh hoặc video</p>
        <p className="mt-1 max-w-sm text-xs text-slate-400">Ảnh và video được gửi trong cuộc trao đổi này sẽ xuất hiện tại đây.</p>
      </div>
    </section>
  );
}
