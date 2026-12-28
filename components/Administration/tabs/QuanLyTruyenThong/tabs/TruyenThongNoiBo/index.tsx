'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { IconCalendar, IconExternalLink, IconPhoto, IconPlus } from '@tabler/icons-react';
import ChiTietNoiDungModal from './modal/ChiTietNoiDungModal';
import TaoNoiDungModal, { type ContentFormValues, type ContentStatus } from './modal/TaoNoiDungModal';

type NoiDungItem = ContentFormValues & { id: string; image?: string };

const emptyContent = { sapo: '', body: '', hashtags: '', video: '', images: [], channel: 'Bảng tin MHV', assignee: '', date: '' };

const initialItems: NoiDungItem[] = [
  { ...emptyContent, id: '1', title: 'Bản tin MHV Tháng 12', status: 'cho-phe-duyet', assignee: 'Nhân viên PR', date: '2026-12-02' },
  { ...emptyContent, id: '2', title: 'Bộ ảnh nghiệm thu dự án Đông Nam Đường Tố Hữu', status: 'da-xuat-ban', date: '2026-12-05' },
  { ...emptyContent, id: '3', title: 'Con người MHV', status: 'dang-bien-tap', assignee: 'Nhân viên PR' },
  { ...emptyContent, id: '4', title: 'Công nghệ MHV', status: 'dang-bien-tap', assignee: 'Nhân viên PR' },
  { ...emptyContent, id: '5', title: 'Hình ảnh sự kiện nội bộ Tháng 11', status: 'da-phe-duyet' },
  { ...emptyContent, id: '6', title: 'Hành trình kiến tạo mô hình', status: 'ban-nhap', assignee: 'Nhân viên Thiết kế' },
];

const statuses: Record<ContentStatus, { label: string; className: string }> = {
  'ban-nhap': { label: 'Bản nháp', className: 'bg-[#e4e1ee] text-[#4b4668]' },
  'dang-bien-tap': { label: 'Đang biên tập', className: 'bg-[#cfdde9] text-[#29465a]' },
  'cho-phe-duyet': { label: 'Chờ phê duyệt', className: 'bg-[#f1e3b8] text-[#7a5f1f]' },
  'yeu-cau-sua': { label: 'Yêu cầu chỉnh sửa', className: 'bg-[#f1d9cf] text-[#a95335]' },
  'da-phe-duyet': { label: 'Đã phê duyệt', className: 'bg-[#d0e1d9] text-[#254b3a]' },
  'da-len-lich': { label: 'Đã lên lịch', className: 'bg-[#e4dcef] text-[#5b4a87]' },
  'da-xuat-ban': { label: 'Đã xuất bản', className: 'bg-[#cfe5e2] text-[#1f5a52]' },
};

const formatDate = (date?: string) => (date ? date.split('-').reverse().join('/') : '—');

function NoiDungCard({ item, onOpen }: { item: NoiDungItem; onOpen: () => void }) {
  const status = statuses[item.status];
  return (
    <article className="relative flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 transition focus-within:border-[#638475] hover:border-[#b3c4ba] hover:shadow-sm">
      {item.image ? (
        <img src={item.image} alt={item.title} className="h-[54px] w-[74px] shrink-0 rounded-lg object-cover" />
      ) : (
        <div className="grid h-[54px] w-[74px] shrink-0 place-items-center rounded-lg bg-[#eef0ea] text-[#b3c4ba]"><IconPhoto size={17} /></div>
      )}
      <div className="min-w-0 flex-1">
        <h3 title={item.title} className="truncate text-[10px] font-semibold text-slate-800">
          {/* after:inset-0 phủ vùng bấm ra toàn bộ thẻ */}
          <button type="button" onClick={onOpen} className="cursor-pointer outline-none after:absolute after:inset-0 after:rounded-xl">{item.title}</button>
        </h3>
        <div className="mt-1 flex flex-wrap gap-1 text-[8px]">
          <span className={`rounded px-1 py-px font-semibold ${status.className}`}>{status.label}</span>
          <span className="rounded bg-[#f3f4f1] px-1 py-px text-slate-500">{item.channel}</span>
        </div>
        <p className="mt-1 flex items-center gap-1 text-[8px] text-slate-500">
          <IconCalendar size={10} className="shrink-0" />
          <span className="truncate">{formatDate(item.date)}{item.assignee && ` · ${item.assignee}`}</span>
        </p>
      </div>
    </article>
  );
}

export default function TruyenThongNoiBo() {
  const [items, setItems] = useState(initialItems);
  const [creating, setCreating] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const openItem = items.find((item) => item.id === openId);
  const closeCreate = useCallback(() => setCreating(false), []);
  const closeDetail = useCallback(() => setOpenId(null), []);

  const createContent = (values: ContentFormValues) =>
    setItems((prev) => [{ ...values, id: `new-${Date.now()}` }, ...prev]);
  const updateContent = (values: ContentFormValues) =>
    setItems((prev) => prev.map((item) => (item.id === openId ? { ...item, ...values } : item)));

  return (
    <section className="space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-base font-bold text-slate-900">Truyền thông nội bộ</h2>
          <p className="text-[9px] text-slate-500">Quản lý Bảng tin MHV, văn hoá doanh nghiệp và sự kiện nội bộ</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/Administration/bang-tin-mhv" className="inline-flex h-[26px] items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-[10px] text-slate-700 transition hover:bg-slate-50">
            <IconExternalLink size={12} /> Mở Bảng tin MHV
          </Link>
          <button type="button" onClick={() => setCreating(true)} className="inline-flex h-[26px] items-center gap-1.5 rounded-md bg-[#214a35] px-2.5 text-[10px] font-semibold text-white transition hover:bg-[#183d2d]">
            <IconPlus size={12} /> Tạo nội dung
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => <NoiDungCard key={item.id} item={item} onOpen={() => setOpenId(item.id)} />)}
      </div>

      {creating && <TaoNoiDungModal onClose={closeCreate} onSubmit={createContent} />}
      {openItem && <ChiTietNoiDungModal content={openItem} onClose={closeDetail} onSubmit={updateContent} />}
    </section>
  );
}
