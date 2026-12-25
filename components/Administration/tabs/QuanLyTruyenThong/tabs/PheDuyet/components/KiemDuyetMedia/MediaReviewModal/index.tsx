'use client';

import { useState } from 'react';
import { IconAdjustments, IconCheck, IconRotate, IconX } from '@tabler/icons-react';

type MediaItem = { id: number; title: string; phase: string; tone: string };
type Props = { item: MediaItem | null; onClose: () => void };
const ranges = [
  { label: 'Góc nghiêng', max: '360°' },
  { label: 'Phóng to', max: '1×' },
  { label: 'Dịch ngang', max: '0%' },
  { label: 'Dịch dọc', max: '0%' },
  { label: 'Độ sáng', max: '100%' },
  { label: 'Tương phản', max: '100%' },
  { label: 'Độ bão hòa', max: '100%' },
  { label: 'Độ ấm (ấm – lạnh)', max: '0' },
  { label: 'Sắc thái', max: '0°' },
  { label: 'Độ mờ nền', max: '0px' },
];

export default function MediaReviewModal({ item, onClose }: Props) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Dự án');
  if (!item) return null;

  const assetName = name || `${item.title} - Ghép - Chỉnh sửa`;
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-3 sm:p-6" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="media-review-title" onMouseDown={(event) => event.stopPropagation()} className="flex h-[min(744px,calc(100vh-2rem))] w-full max-w-[920px] flex-col overflow-hidden rounded-lg border border-slate-300 bg-white shadow-2xl">
        <header className="flex h-10 shrink-0 items-center justify-between border-b border-slate-200 bg-[#f7f8f9] px-4">
          <h2 id="media-review-title" className="flex min-w-0 items-center gap-1.5 truncate font-serif text-[11px] font-bold text-[#294f3d]"><IconAdjustments size={14} /> CHỈNH SỬA ẢNH · MHV-IMG-2612-{String(795900 + item.id).slice(-6)}</h2>
          <button type="button" onClick={onClose} aria-label="Đóng" className="ml-2 rounded p-1 text-slate-500 hover:bg-slate-200"><IconX size={14} /></button>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 bg-[#f5f6f6] p-3 sm:grid-cols-[minmax(0,1fr)_230px]">
          <div className="relative grid min-h-[240px] place-items-center overflow-hidden rounded-md border border-[#e0e6df] bg-[#f0f3ef] p-3">
            <div className={`grid aspect-[3/4] max-h-full w-auto max-w-full place-items-center rounded-sm bg-gradient-to-br ${item.tone} shadow-sm`} style={{ aspectRatio: '3 / 4', width: 'min(100%, 355px)' }}>
              <div className="flex flex-col items-center gap-2 rounded bg-black/10 px-4 py-3 text-white/85"><IconAdjustments size={27} /><span className="max-w-[220px] text-center text-[9px] font-medium">Ảnh xem trước · {item.title}</span></div>
            </div>
            <button type="button" className="absolute bottom-2 left-2 rounded border border-[#d8e0d9] bg-white/90 px-2 py-1 text-[8px] text-slate-600">Giữ để xem ảnh gốc</button>
            <span className="absolute bottom-2 right-2 text-[8px] text-slate-500">Tự do · Xoay 0°</span>
          </div>

          <aside className="flex min-h-0 flex-col overflow-hidden rounded-md border border-[#e0e6df] bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 px-2 py-1.5">
              <h3 className="text-[8px] font-bold tracking-wide text-[#315b45]">CÔNG CỤ CHỈNH SỬA</h3>
              <button type="button" className="inline-flex items-center gap-1 rounded border border-[#dce5dd] px-1.5 py-0.5 text-[7px] text-slate-600"><IconRotate size={9} /> Đặt lại</button>
            </div>
            <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-2 py-1.5 [scrollbar-width:thin]">
              <div>
                <p className="mb-1 text-[8px] font-semibold text-slate-600">BIẾN ĐỔI</p>
                <div className="flex flex-wrap gap-1">{['↶ Trái', '↻ Phải', '↔ Ngang', '↕ Dọc'].map((action) => <button key={action} type="button" className="rounded border border-[#dce5dd] px-1.5 py-1 text-[7px] text-slate-600">{action}</button>)}</div>
              </div>
              {ranges.map((range, index) => <label key={range.label} className="block text-[7px] text-slate-500"><span className="flex justify-between"><span>{range.label}</span><span>{index === 1 ? '1×' : range.max}</span></span><input type="range" min="0" max="100" defaultValue={index === 1 ? 0 : index === 0 || index === 2 || index === 3 ? 50 : index < 7 ? 45 : 0} className="mt-0.5 h-3 w-full accent-[#294f3d]" /></label>)}
              <div><p className="mb-1 text-[7px] text-slate-500">Khung cắt</p><div className="flex flex-wrap gap-1">{['Tự do', '1:1', '4:3', '3:2', '16:9', '3:4', '9:16'].map((ratio, index) => <button key={ratio} type="button" className={`rounded border px-1.5 py-1 text-[7px] ${index === 0 ? 'border-[#294f3d] bg-[#294f3d] text-white' : 'border-[#dce5dd] text-slate-600'}`}>{ratio}</button>)}</div></div>
            </div>
          </aside>
        </div>

        <footer className="shrink-0 border-t border-slate-200 bg-[#f7f8f9] px-3 py-2">
          <div className="grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_120px_auto] sm:items-end">
            <label className="text-[7px] text-slate-500">Tên tài nguyên<input value={name} onChange={(event) => setName(event.target.value)} placeholder={assetName} className="mt-0.5 h-6 w-full rounded border border-[#d8e0d9] bg-white px-1.5 text-[8px] text-slate-700 outline-none focus:border-[#638475]" /></label>
            <label className="text-[7px] text-slate-500">Lưu vào danh mục<select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-0.5 h-6 w-full rounded border border-[#d8e0d9] bg-white px-1.5 text-[8px] text-slate-700"><option>Dự án</option><option>File chỉnh sửa</option><option>Công cụ & Sự kiện</option><option>Thương hiệu MHV</option></select></label>
            <button type="button" onClick={onClose} className="inline-flex h-6 items-center justify-center gap-1 rounded bg-[#294f3d] px-2 text-[8px] font-semibold text-white hover:bg-[#1e3e2f]"><IconCheck size={10} /> Lưu & gửi duyệt tuyển chọn</button>
          </div>
          <p className="mt-1.5 text-[7px] leading-3 text-slate-500">Bản chỉnh sửa sẽ được lưu thành tài nguyên mới trong Kho Media với trạng thái “Chờ kiểm duyệt”.</p>
        </footer>
      </section>
    </div>
  );
}