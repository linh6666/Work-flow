'use client';

import { useState } from 'react';
import { IconEye, IconPhoto } from '@tabler/icons-react';
import MediaReviewModal from './MediaReviewModal';

const mediaSamples = [
  { title: 'GHÉP THÔ TƯỜNG CAO TẦNG NGÀY 1', phase: '03 · Lắp ghép', tone: 'from-stone-300 via-slate-400 to-stone-500' },
  { title: 'GHÉP THÔ TƯỜNG THÂN KHÓA A NGÀY 1', phase: '03 · Lắp ghép', tone: 'from-slate-300 via-stone-400 to-slate-500' },
  { title: 'CHUYỂN SƠN SÀN NỀN, ĐƯỜNG ĐẠO NGÀY 1', phase: '03 · Lắp ghép', tone: 'from-stone-200 via-slate-300 to-stone-400' },
  { title: 'DÁN NGUỘI · CẢNH QUAN', phase: '05 · Điện & Cảnh quan', tone: 'from-lime-300 via-green-400 to-emerald-600' },
  { title: 'TRỒNG CÂY TIỂU CẢNH · NGÀY 7', phase: '05 · Điện & Cảnh quan', tone: 'from-green-300 via-lime-400 to-green-600' },
  { title: 'GHÉP THÔ TƯỜNG VỎ NHÀ A', phase: '03 · Lắp ghép', tone: 'from-slate-300 via-gray-400 to-zinc-500' },
  { title: 'BÓC ĐỔ KÍNH NHÀ B NGÀY 1', phase: '03 · Lắp ghép', tone: 'from-cyan-200 via-slate-400 to-slate-600' },
  { title: 'DÁN LAMINATE KHUNG CHÂN', phase: '04 · Hoàn thiện bề mặt', tone: 'from-amber-200 via-stone-400 to-stone-600' },
  { title: 'CẮT TƯỜNG VỎ KHỐI B', phase: '02 · Gia công chi tiết', tone: 'from-stone-200 via-slate-400 to-zinc-500' },
  { title: 'KHAI TRIỂN · BÓC CẮT TƯỜNG', phase: '01 · Khai triển', tone: 'from-emerald-300 via-slate-700 to-slate-900' },
  { title: 'GẮN CHÂN ĐÈN 1/100', phase: '05 · Điện & Cảnh quan', tone: 'from-slate-300 via-zinc-500 to-slate-700' },
  { title: 'HÀN MẠCH ĐIỀU KHIỂN', phase: '05 · Điện & Cảnh quan', tone: 'from-amber-300 via-stone-500 to-zinc-700' },
  { title: 'UỐN CÂY · NGÀY 1', phase: '05 · Điện & Cảnh quan', tone: 'from-lime-200 via-green-500 to-emerald-800' },
  { title: 'XÂY DỰNG GIAO DIỆN QUẢN LÝ TRUYỀN THÔNG', phase: '01 · Khai triển', tone: 'from-slate-300 via-slate-500 to-slate-700' },
  { title: 'LK 36 · NGÀY 2', phase: '01 · Khai triển', tone: 'from-cyan-300 via-teal-500 to-slate-900' },
  { title: 'HOÀN THIỆN CÂY VƯỢT QUA SÔNG', phase: '05 · Điện & Cảnh quan', tone: 'from-green-200 via-emerald-500 to-lime-700' },
  { title: 'CẮT KÍNH KHỐI A', phase: '02 · Gia công chi tiết', tone: 'from-amber-200 via-stone-300 to-slate-500' },
  { title: 'CỐT, SÀN ĐIỆN · NGÀY 3', phase: '01 · Khai triển', tone: 'from-zinc-900 via-rose-700 to-black' },
  { title: 'TRỒNG CÂY TIỂU CẢNH D3', phase: '05 · Điện & Cảnh quan', tone: 'from-lime-300 via-green-500 to-emerald-700' },
  { title: 'CHỈNH SỬA BỒN CÂY', phase: '05 · Điện & Cảnh quan', tone: 'from-stone-300 via-green-400 to-emerald-700' },
];

const mediaItems = Array.from({ length: 60 }, (_, index) => ({
  ...mediaSamples[index % mediaSamples.length],
  id: index + 1,
}));

export default function KiemDuyetMedia() {
  const [selectedItem, setSelectedItem] = useState<(typeof mediaItems)[number] | null>(null);

  return (
    <section className="overflow-hidden rounded-lg border border-[#e0e6df] bg-white text-slate-800">
      <header className="flex items-start justify-between gap-3 border-b border-[#e7ebe6] px-3 py-2">
        <div>
          <h2 className="text-[11px] font-semibold leading-4">Kiểm duyệt tài nguyên Media</h2>
          <p className="text-[8px] text-slate-500">Tài nguyên từ báo cáo công việc đang chờ kiểm duyệt trước khi dùng cho truyền thông</p>
        </div>
        <span className="mt-0.5 shrink-0 rounded bg-[#f5e9c9] px-1.5 py-0.5 text-[8px] font-medium text-[#80651e]">Chờ kiểm duyệt (60)</span>
      </header>

      <div className="max-h-[calc(100vh-190px)] overflow-y-auto p-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 xl:grid-cols-3">
          {mediaItems.map((item) => (
            <article key={item.id} className="flex h-[58px] min-w-0 items-center gap-1.5 rounded-md border border-[#e1e7df] bg-white p-1 hover:bg-[#fbfcfa]">
              <div className={`grid h-[48px] w-[64px] shrink-0 place-items-center overflow-hidden rounded-sm bg-gradient-to-br ${item.tone}`}>
                <IconPhoto size={17} className="text-white/75" />
              </div>
              <div className="min-w-0 flex-1 self-stretch py-0.5">
                <h3 className="truncate text-[8px] font-medium leading-3 text-slate-800">{item.title}</h3>
                <p className="truncate text-[7px] leading-3 text-slate-500">Báo cáo công việc · {item.phase}</p>
                <button type="button" onClick={() => setSelectedItem(item)} className="mt-0.5 inline-flex h-[15px] items-center gap-0.5 rounded border border-[#dce5dd] px-1 text-[7px] text-[#31523e] hover:bg-[#eff5f0]"><IconEye size={9} /> Xem</button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <MediaReviewModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}