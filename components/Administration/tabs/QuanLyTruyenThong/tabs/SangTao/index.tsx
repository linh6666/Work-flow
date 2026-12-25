'use client';

import { useCallback, useState } from 'react';
import { IconCalendar, IconLayoutGrid, IconList, IconPhoto, IconPlus, IconUser } from '@tabler/icons-react';
import TaoNoiDungModal, { type ContentFormValues, type ContentStatus } from './components/TaoNoiDungModal';

type Column = 'y-tuong' | 'bien-tap' | 'cho-duyet' | 'xuat-ban';
type Status = 'ban-nhap' | 'dang-bien-tap' | 'cho-phe-duyet' | 'yeu-cau-sua' | 'da-phe-duyet' | 'da-len-lich' | 'da-xuat-ban';

type ContentItem = { id: string; title: string; column: Column; status: Status; assignee?: string; date?: string };

const columns: { id: Column; label: string; bg: string; text: string }[] = [
  { id: 'y-tuong', label: 'Ý tưởng', bg: '#e8ebee', text: '#3b4652' },
  { id: 'bien-tap', label: 'Đang biên tập', bg: '#e1e8ef', text: '#29465a' },
  { id: 'cho-duyet', label: 'Chờ duyệt', bg: '#f1edd5', text: '#7a5f1f' },
  { id: 'xuat-ban', label: 'Đã duyệt & xuất bản', bg: '#dfe9e4', text: '#254b3a' },
];

const statuses: Record<Status, { label: string; bg: string; text: string }> = {
  'ban-nhap': { label: 'Bản nháp', bg: '#d4e1e8', text: '#29465a' },
  'dang-bien-tap': { label: 'Đang biên tập', bg: '#cfdde9', text: '#29465a' },
  'cho-phe-duyet': { label: 'Chờ phê duyệt', bg: '#f1e3b8', text: '#7a5f1f' },
  'yeu-cau-sua': { label: 'Yêu cầu chỉnh sửa', bg: '#f1d9cf', text: '#a95335' },
  'da-phe-duyet': { label: 'Đã phê duyệt', bg: '#d0e1d9', text: '#254b3a' },
  'da-len-lich': { label: 'Đã lên lịch', bg: '#e4dcef', text: '#5b4a87' },
  'da-xuat-ban': { label: 'Đã xuất bản', bg: '#cfe5e2', text: '#1f5a52' },
};

const initialItems: ContentItem[] = [
  { id: '1', title: 'Hành trình kiến tạo mô hình', column: 'y-tuong', status: 'ban-nhap', assignee: 'Nhân viên Thiết kế' },
  { id: '2', title: 'Con người MHV', column: 'bien-tap', status: 'dang-bien-tap', assignee: 'Nhân viên PR' },
  { id: '3', title: 'Công nghệ MHV', column: 'bien-tap', status: 'dang-bien-tap', assignee: 'Nhân viên PR' },
  { id: '4', title: 'Bản tin MHV Tháng 12', column: 'cho-duyet', status: 'cho-phe-duyet', assignee: 'Nhân viên PR', date: '2026-12-02' },
  { id: '5', title: 'Video hậu trường xưởng Mộc Sơn', column: 'cho-duyet', status: 'cho-phe-duyet', assignee: 'Nhân viên Thiết kế' },
  { id: '6', title: 'Bộ ảnh check-in tại MHV Kỳ Diệu', column: 'cho-duyet', status: 'yeu-cau-sua', assignee: 'Nhân viên PR' },
  { id: '7', title: 'Những ánh đèn lung linh của the Forest Onsen', column: 'xuat-ban', status: 'da-phe-duyet', assignee: 'Thao Phung', date: '2026-12-15' },
  { id: '8', title: 'Bài Fanpage: Quy trình kiến tạo', column: 'xuat-ban', status: 'da-len-lich', date: '2026-12-22' },
  { id: '9', title: 'Bộ ảnh nghiệm thu dự án Đông Nam Đường Tố Hữu', column: 'xuat-ban', status: 'da-xuat-ban' },
  { id: '10', title: 'Hình ảnh sự kiện nội bộ Tháng 11', column: 'xuat-ban', status: 'da-phe-duyet' },
  { id: '11', title: 'Video giới thiệu dự án Việt Thắng Long', column: 'xuat-ban', status: 'da-phe-duyet', assignee: 'Nhân viên Thiết kế', date: '2026-12-04' },
  { id: '12', title: 'Thông cáo: Tham dự Triển lãm Mô Hình 2026', column: 'xuat-ban', status: 'da-phe-duyet' },
];

const fmtShort = (key?: string) => (key ? key.split('-').slice(1).reverse().join('/') : '—');

function StatusBadge({ status }: { status: Status }) {
  const s = statuses[status];
  return <span className="shrink-0 whitespace-nowrap rounded px-1 py-px text-[8px] font-semibold" style={{ background: s.bg, color: s.text }}>{s.label}</span>;
}

function ContentCard({ item }: { item: ContentItem }) {
  return (
    <article className="cursor-pointer rounded-md border border-white bg-white p-2 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-[11px] font-medium leading-snug text-slate-800">{item.title}</h4>
        <StatusBadge status={item.status} />
      </div>
      <p className="mt-1 flex items-center gap-1 text-[9px] text-slate-500"><IconPhoto size={11} /> Media liên kết</p>
      <div className="mt-1.5 flex items-center justify-between text-[9px] text-slate-500">
        <span className="flex items-center gap-1"><IconUser size={11} /> {item.assignee ?? 'Chưa gán'}</span>
        <span className="flex items-center gap-1"><IconCalendar size={11} /> {fmtShort(item.date)}</span>
      </div>
    </article>
  );
}

export default function SangTao() {
  const [view, setView] = useState<'board' | 'list'>('board');
  const [items, setItems] = useState<ContentItem[]>(initialItems);
  const [modalOpen, setModalOpen] = useState(false);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const statusColumn: Record<ContentStatus, Column> = { 'ban-nhap': 'y-tuong', 'dang-bien-tap': 'bien-tap', 'cho-phe-duyet': 'cho-duyet', 'da-phe-duyet': 'xuat-ban', 'da-len-lich': 'xuat-ban' };
  const createContent = (v: ContentFormValues) =>
    setItems((prev) => [...prev, { id: `new-${Date.now()}`, title: v.title, column: statusColumn[v.status], status: v.status, assignee: v.assignee || undefined, date: v.date || undefined }]);

  return (
    <section className="space-y-2">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[8px] font-semibold tracking-[0.18em] text-[#bf9b44]">CONTENT STUDIO</p>
          <h2 className="font-serif text-base font-bold text-slate-800">Sáng tạo nội dung</h2>
          <p className="text-[9px] text-slate-500">Không gian làm việc của nhân viên thiết kế và truyền thông</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-md border border-slate-200 bg-white p-0.5">
            <button aria-label="Dạng bảng" onClick={() => setView('board')} className={`rounded p-1 transition ${view === 'board' ? 'bg-[#dfe9e4] text-[#214a35]' : 'text-slate-500 hover:bg-slate-50'}`}><IconLayoutGrid size={13} /></button>
            <button aria-label="Dạng danh sách" onClick={() => setView('list')} className={`rounded p-1 transition ${view === 'list' ? 'bg-[#dfe9e4] text-[#214a35]' : 'text-slate-500 hover:bg-slate-50'}`}><IconList size={13} /></button>
          </div>
          <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-1.5 rounded-md bg-[#214a35] px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#183d2d]"><IconPlus size={12} /> Tạo nội dung</button>
        </div>
      </div>

      {view === 'board' ? (
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4">
          {columns.map((col) => {
            const colItems = items.filter((i) => i.column === col.id);
            return (
              <div key={col.id} className="flex min-h-[360px] flex-col rounded-lg p-1.5" style={{ background: col.bg }}>
                <h3 className="mb-1.5 px-1 pt-0.5 text-[10px] font-semibold" style={{ color: col.text }}>{col.label} · {colItems.length}</h3>
                <div className="space-y-1.5">{colItems.map((item) => <ContentCard key={item.id} item={item} />)}</div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-[10px]">
            <thead className="bg-slate-50 text-[9px] text-slate-500">
              <tr><th className="px-2.5 py-1.5 font-medium">Nội dung</th><th className="px-2.5 py-1.5 font-medium">Giai đoạn</th><th className="px-2.5 py-1.5 font-medium">Trạng thái</th><th className="px-2.5 py-1.5 font-medium">Phụ trách</th><th className="px-2.5 py-1.5 font-medium">Ngày</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-2.5 py-1.5 font-medium text-slate-800">{item.title}</td>
                  <td className="px-2.5 py-1.5 text-slate-600">{columns.find((c) => c.id === item.column)?.label}</td>
                  <td className="px-2.5 py-1.5"><StatusBadge status={item.status} /></td>
                  <td className="px-2.5 py-1.5 text-slate-600">{item.assignee ?? 'Chưa gán'}</td>
                  <td className="px-2.5 py-1.5 text-slate-600">{fmtShort(item.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <TaoNoiDungModal open={modalOpen} onClose={closeModal} onSubmit={createContent} />
    </section>
  );
}
