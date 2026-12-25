'use client';

import { useEffect, useState } from 'react';
import { IconCheck, IconPhoto, IconPlus, IconSend, IconX } from '@tabler/icons-react';

type ReviewItem = {
  title: string;
  summary: string;
  type: string;
  sender: string;
  date: string;
  channel: string;
  statusLabel: string;
  statusStyle: string;
};

type Props = { item: ReviewItem | null; onClose: () => void };
const mediaFilters = ['Tất cả', 'Dự án', 'File chỉnh sửa', 'Công cụ & Sự kiện', 'Thương hiệu MHV', 'Lưu trữ để sử dụng sau'];
const mediaTiles = Array.from({ length: 30 }, (_, index) => index);
const statusOptions = ['Bản nháp', 'Đang biên tập', 'Chờ phê duyệt', 'Đã phê duyệt', 'Yêu cầu chỉnh sửa', 'Đã lên lịch', 'Đã xuất bản'];
const inputClass = 'h-7 w-full rounded-md border border-[#d7ded7] bg-white px-2 text-[10px] text-slate-700 outline-none focus:border-[#638475]';

export default function ChiTietNoiDungModal({ item, onClose }: Props) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [sender, setSender] = useState('');
  const [channel, setChannel] = useState('Website');
  const [status, setStatus] = useState('');
  const [tab, setTab] = useState('Nội dung');

  useEffect(() => {
    if (!item) return;
    setTitle(item.title);
    setSummary(item.summary === '—' ? '' : item.summary);
    setSender(item.sender);
    setChannel(item.channel === 'Chưa phân định' ? 'Website' : item.channel);
    setStatus(item.statusLabel);
    setTab('Nội dung');
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/65 p-3 sm:p-5" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="chi-tiet-noi-dung-title" onMouseDown={(event) => event.stopPropagation()} className="flex h-[min(780px,calc(100vh-2rem))] w-full max-w-[820px] flex-col overflow-hidden rounded-lg border border-slate-300 bg-white shadow-2xl">
        <header className="flex h-10 shrink-0 items-center justify-between border-b border-slate-200 bg-[#f7f8f9] px-4">
          <h2 id="chi-tiet-noi-dung-title" className="font-serif text-[11px] font-bold tracking-wide text-[#234c38]">HỒ SƠ BÀI VIẾT</h2>
          <button type="button" onClick={onClose} aria-label="Đóng" className="rounded p-1 text-slate-500 hover:bg-slate-200"><IconX size={14} /></button>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-1.5 bg-[#f5f6f6] p-3 sm:grid-cols-[184px_minmax(0,1fr)_160px]">
          <aside className="hidden min-h-0 flex-col overflow-hidden rounded-md border border-[#dfe5df] bg-[#f8faf7] p-1.5 sm:flex">
            <h3 className="mb-1 text-[8px] font-bold tracking-[0.14em] text-[#315b45]">NGUỒN MEDIA</h3>
            <input className="h-5 rounded border border-slate-200 bg-white px-1.5 text-[8px] outline-none" placeholder="Tìm trong kho..." />
            <div className="mt-1 flex flex-wrap gap-0.5">
              {mediaFilters.map((filter, index) => <button key={filter} type="button" className={`rounded border px-1 py-0.5 text-[7px] ${index === 0 ? 'border-[#294f3d] bg-[#294f3d] text-white' : 'border-slate-200 bg-white text-slate-600'}`}>{filter}</button>)}
            </div>
            <div className="mt-1.5 grid min-h-0 flex-1 auto-rows-[49px] grid-cols-3 gap-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {mediaTiles.map((tile) => <button key={tile} type="button" aria-label={`Chọn media ${tile + 1}`} className={`grid place-items-center rounded-sm border border-white ${tile % 4 === 0 ? 'bg-[#d7ded6]' : tile % 4 === 1 ? 'bg-[#e4e8e0]' : tile % 4 === 2 ? 'bg-[#cbd8c8]' : 'bg-[#e9e8df]'}`}><IconPhoto size={14} className="text-slate-400" /></button>)}
            </div>
          </aside>

          <main className="flex min-h-0 flex-col overflow-y-auto rounded-md border border-[#dfe5df] bg-white p-2 sm:overflow-hidden sm:p-2">
            <h3 className="shrink-0 text-[8px] font-bold tracking-[0.14em] text-[#315b45]">BIÊN TẬP NỘI DUNG</h3>
            <input value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Tiêu đề bài viết" className="mt-1 h-6 shrink-0 border-b border-[#e0e6df] bg-transparent font-serif text-[12px] font-bold text-slate-800 outline-none" />
            <button type="button" className="mt-1.5 grid h-[145px] shrink-0 place-items-center rounded-md bg-[#edf1eb] text-center text-[8px] text-slate-500 sm:h-[min(195px,27vh)]">
              <span><IconPhoto size={16} className="mx-auto mb-1 text-slate-500" />Chọn ảnh từ Nguồn Media</span>
            </button>
            <label className="mt-1.5 shrink-0 border-b border-[#e0e6df] pb-2 text-[8px] text-slate-400">
              <span className="sr-only">Sapo / mô tả ngắn</span>
              <input value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Sapo / mô tả ngắn hiển thị dưới ảnh..." className="w-full bg-transparent outline-none placeholder:text-slate-400" />
            </label>
            <div className="mt-2 flex shrink-0 gap-3 border-b border-[#e1e6e0]" role="tablist" aria-label="Phần nội dung bài viết">
              {['Nội dung', 'Hình ảnh', 'Video', 'Hashtag'].map((label) => <button key={label} type="button" role="tab" aria-selected={tab === label} onClick={() => setTab(label)} className={`-mb-px border-b-2 px-1 pb-1 text-[8px] ${tab === label ? 'border-[#294f3d] font-semibold text-[#294f3d]' : 'border-transparent text-slate-500'}`}>{label}</button>)}
            </div>
            <textarea aria-label={tab} placeholder={tab === 'Nội dung' ? 'Nội dung bài viết...' : `Thêm ${tab.toLowerCase()}...`} className="mt-1.5 min-h-[110px] flex-1 resize-none rounded border border-[#dfe5df] p-2 text-[9px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#638475] sm:min-h-[100px]" />
          </main>

          <aside className="hidden min-h-0 flex-col gap-1.5 overflow-y-auto rounded-md border border-[#ebe3cf] bg-[#faf7ed] p-2 sm:flex">
            <h3 className="text-[8px] font-bold tracking-[0.14em] text-[#9a7136]">THÔNG TIN BÀI</h3>
            <label className="text-[8px] text-slate-500">Kênh xuất bản
              <select value={channel} onChange={(event) => setChannel(event.target.value)} className={`${inputClass} mt-1`}><option>Website</option><option>Fanpage MHV</option><option>Bảng tin MHV</option><option>Email nội bộ</option></select>
            </label>
            <label className="text-[8px] text-slate-500">Người phụ trách
              <input value={sender} onChange={(event) => setSender(event.target.value)} className={`${inputClass} mt-1`} />
            </label>
            <label className="text-[8px] text-slate-500">Trạng thái
              <select value={status} onChange={(event) => setStatus(event.target.value)} className={`${inputClass} mt-1`}>{statusOptions.map((option) => <option key={option}>{option}</option>)}</select>
            </label>
            <label className="text-[8px] text-slate-500">Ngày dự kiến
              <input type="date" className={`${inputClass} mt-1`} />
            </label>
            <button type="button" onClick={onClose} className="mt-0.5 inline-flex h-6 items-center justify-center gap-1 rounded bg-[#294f3d] text-[8px] font-semibold text-white hover:bg-[#1e3e2f]"><IconSend size={10} /> Gửi duyệt</button>
            <p className="text-[7px] text-slate-500">Trạng thái hiện tại: {status}</p>
          </aside>
        </div>

        <footer className="flex h-10 shrink-0 items-center justify-between border-t border-slate-200 bg-[#f7f8f9] px-4">
          <button type="button" onClick={onClose} className="inline-flex h-6 items-center gap-1 rounded border border-[#d8e0d9] px-2 text-[8px] text-[#476451] hover:bg-white"><IconPlus size={10} /> Lưu hồ sơ</button>
          <button type="button" onClick={onClose} className="h-6 rounded border border-[#d8e0d9] px-2 text-[8px] text-slate-600 hover:bg-white"><IconCheck size={10} className="mr-1 inline" />Đóng</button>
        </footer>
      </section>
    </div>
  );
}