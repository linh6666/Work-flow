'use client';

import { useMemo, useState } from 'react';
import { IconArrowsSort, IconEye, IconPlus } from '@tabler/icons-react';
import TaoNoiDungModal, { type ContentFormValues, type ContentStatus } from '../../../SangTao/components/TaoNoiDungModal';
import ChiTietNoiDungModal from './ChiTietNoiDungModal';

type ReviewItem = {
  id: number;
  title: string;
  summary: string;
  type: 'Nội bộ' | 'Đối ngoại';
  sender: string;
  date: string;
  channel: string;
  status: ContentStatus | 'yeu-cau-chinh-sua' | 'da-xuat-ban';
};

const initialItems: ReviewItem[] = [
  { id: 1, title: 'Bản tin MHV Tháng 12', summary: 'Tổng kết hoạt động tháng 11, định hướng tháng 12', type: 'Nội bộ', sender: 'Thảo Phùng', date: '14/12/2026', channel: 'Chưa phân định', status: 'cho-phe-duyet' },
  { id: 2, title: 'Những ánh đèn lung linh của Forest Onsen', summary: 'Những ánh đèn lung linh của dự án Forest Onsen', type: 'Đối ngoại', sender: 'Thảo Phùng', date: '14/12/2026', channel: 'Chưa phân định', status: 'da-phe-duyet' },
  { id: 3, title: 'Video hậu trường xưởng Mộc Sơn', summary: '—', type: 'Đối ngoại', sender: 'Nhân viên Thiết kế', date: '09/12/2026', channel: 'Chưa phân định', status: 'cho-phe-duyet' },
  { id: 4, title: 'Video giới thiệu dự án Việt Thắng Long', summary: '—', type: 'Đối ngoại', sender: 'Nhân viên Thiết kế', date: '29/11/2026', channel: 'Chưa phân định', status: 'da-phe-duyet' },
  { id: 5, title: 'Bộ ảnh check-in tại MHV Kỳ Diệu', summary: 'Bổ sung thông tin địa điểm và ngày chụp', type: 'Đối ngoại', sender: 'Nhân viên PR', date: '28/11/2026', channel: 'Chưa phân định', status: 'yeu-cau-chinh-sua' },
  { id: 6, title: 'Hình ảnh sự kiện nội bộ Tháng 11', summary: '—', type: 'Nội bộ', sender: 'Nhân viên PR', date: '27/11/2026', channel: 'Chưa phân định', status: 'da-phe-duyet' },
  { id: 7, title: 'Thông cáo: Tham dự Triển lãm Mô Hình 2026', summary: '—', type: 'Đối ngoại', sender: 'Nhân viên PR', date: '27/11/2026', channel: 'Chưa phân định', status: 'da-phe-duyet' },
  { id: 8, title: 'Bài Fanpage: Quy trình kiến tạo', summary: '—', type: 'Đối ngoại', sender: '—', date: '—', channel: 'Chưa phân định', status: 'da-len-lich' },
  { id: 9, title: 'Bộ ảnh nghiệm thu dự án Đông Nam Đường Tố Hữu', summary: '—', type: 'Nội bộ', sender: '—', date: '—', channel: 'Chưa phân định', status: 'da-xuat-ban' },
  { id: 10, title: 'Con người MHV', summary: '—', type: 'Nội bộ', sender: 'Nhân viên PR', date: '—', channel: 'Chưa phân định', status: 'dang-bien-tap' },
  { id: 11, title: 'Công nghệ MHV', summary: '—', type: 'Nội bộ', sender: 'Nhân viên PR', date: '—', channel: 'Chưa phân định', status: 'dang-bien-tap' },
  { id: 12, title: 'Hành trình kiến tạo mô hình', summary: '—', type: 'Nội bộ', sender: 'Nhân viên Thiết kế', date: '—', channel: 'Chưa phân định', status: 'ban-nhap' },
];

const filters = [
  { id: 'all', label: 'Tất cả' },
  { id: 'cho-phe-duyet', label: 'Chờ duyệt' },
  { id: 'yeu-cau-chinh-sua', label: 'Cần chỉnh sửa' },
  { id: 'da-phe-duyet', label: 'Đã duyệt' },
] as const;

type FilterId = (typeof filters)[number]['id'];
const statusLabels: Record<ReviewItem['status'], string> = {
  'ban-nhap': 'Bản nháp',
  'dang-bien-tap': 'Đang biên tập',
  'cho-phe-duyet': 'Chờ phê duyệt',
  'da-phe-duyet': 'Đã phê duyệt',
  'da-len-lich': 'Đã lên lịch',
  'yeu-cau-chinh-sua': 'Yêu cầu chỉnh sửa',
  'da-xuat-ban': 'Đã xuất bản',
};
const statusStyles: Record<ReviewItem['status'], string> = {
  'ban-nhap': 'bg-slate-100 text-slate-600',
  'dang-bien-tap': 'bg-[#dce8f0] text-[#45677c]',
  'cho-phe-duyet': 'bg-[#f5e9c9] text-[#80651e]',
  'da-phe-duyet': 'bg-[#dcece5] text-[#376c56]',
  'da-len-lich': 'bg-[#e9def0] text-[#79528c]',
  'yeu-cau-chinh-sua': 'bg-[#f5e2d4] text-[#a36339]',
  'da-xuat-ban': 'bg-[#d8ebe4] text-[#39715a]',
};

export default function PheDuyetNoiDung() {
  const [items, setItems] = useState(initialItems);
  const [filter, setFilter] = useState<FilterId>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ReviewItem | null>(null);
  const visibleItems = useMemo(
    () => filter === 'all' ? items : items.filter((item) => item.status === filter),
    [filter, items],
  );

  const createContent = (values: ContentFormValues) => {
    setItems((current) => [{
      id: Date.now(),
      title: values.title,
      summary: values.sapo || '—',
      type: 'Đối ngoại',
      sender: 'Bạn',
      date: new Intl.DateTimeFormat('vi-VN').format(new Date()),
      channel: values.channel || 'Chưa phân định',
      status: values.status,
    }, ...current]);
    setFilter('all');
  };

  return (
    <section className="rounded-lg bg-[#f5f6f7] p-2.5 text-slate-800 sm:p-3">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-base font-bold leading-5">Phê duyệt nội dung</h2>
          <p className="mt-0.5 text-[9px] text-slate-500">Kiểm duyệt và duyệt xuất bản nội dung truyền thông</p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className="inline-flex h-6 shrink-0 items-center gap-1 rounded-md bg-[#294f3d] px-2 text-[9px] font-semibold text-white transition hover:bg-[#1e3e2f]">
          <IconPlus size={11} /> Tạo nội dung
        </button>
      </header>

      <div className="mt-2 flex items-center gap-4 border-b border-slate-200 px-1" role="tablist" aria-label="Lọc nội dung">
        {filters.map((item) => {
          const count = item.id === 'all' ? items.length : items.filter((content) => content.status === item.id).length;
          const selected = filter === item.id;
          return (
            <button key={item.id} type="button" role="tab" aria-selected={selected} onClick={() => setFilter(item.id)} className={`-mb-px border-b-2 px-0.5 pb-1.5 pt-1 text-[9px] transition ${selected ? 'border-[#294f3d] font-semibold text-[#294f3d]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
              {item.label} ({count})
            </button>
          );
        })}
      </div>

      <div className="mt-2 overflow-hidden rounded-lg border border-[#e1e5df] bg-white">
        <div className="max-h-[460px] overflow-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full min-w-[760px] table-fixed text-left text-[9px]">
            <colgroup><col className="w-[33%]" /><col className="w-[8%]" /><col className="w-[13%]" /><col className="w-[11%]" /><col className="w-[14%]" /><col className="w-[14%]" /><col className="w-[7%]" /></colgroup>
            <thead className="sticky top-0 z-10 bg-[#fafbf9] text-[8px] font-medium uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-2.5 py-1.5">Nội dung <IconArrowsSort size={9} className="ml-0.5 inline" /></th>
                <th className="px-2 py-1.5">Loại <IconArrowsSort size={9} className="ml-0.5 inline" /></th>
                <th className="px-2 py-1.5">Người gửi <IconArrowsSort size={9} className="ml-0.5 inline" /></th>
                <th className="px-2 py-1.5">Ngày gửi <span className="ml-0.5">↓</span></th>
                <th className="px-2 py-1.5">Bảng tin MHV <IconArrowsSort size={9} className="ml-0.5 inline" /></th>
                <th className="px-2 py-1.5">Trạng thái <IconArrowsSort size={9} className="ml-0.5 inline" /></th>
                <th className="px-2 py-1.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf0ec]">
              {visibleItems.map((item) => (
                <tr key={item.id} className="hover:bg-[#fcfdfa]">
                  <td className="px-2.5 py-1.5 align-middle">
                    <p className="truncate font-medium text-slate-800">{item.title}</p>
                    <p className="mt-0.5 truncate text-[8px] text-slate-500">{item.summary}</p>
                  </td>
                  <td className="px-2 py-1.5 text-slate-500">{item.type}</td>
                  <td className="px-2 py-1.5 text-slate-500">{item.sender}</td>
                  <td className="px-2 py-1.5 text-slate-500">{item.date}</td>
                  <td className="px-2 py-1.5 text-slate-500">{item.channel}</td>
                  <td className="px-2 py-1.5"><span className={`inline-block rounded px-1.5 py-0.5 text-[8px] leading-none ${statusStyles[item.status]}`}>{statusLabels[item.status]}</span></td>
                  <td className="px-2 py-1.5 text-right"><button type="button" aria-label={`Xem ${item.title}`} onClick={() => setSelectedItem(item)} className="inline-grid size-[18px] place-items-center rounded border border-[#dce5dd] text-[#31523e] hover:bg-[#eff5f0]"><IconEye size={11} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <TaoNoiDungModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={createContent} />`n      <ChiTietNoiDungModal item={selectedItem ? { ...selectedItem, statusLabel: statusLabels[selectedItem.status], statusStyle: statusStyles[selectedItem.status] } : null} onClose={() => setSelectedItem(null)} />
    </section>
  );
}