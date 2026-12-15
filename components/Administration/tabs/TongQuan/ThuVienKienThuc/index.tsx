'use client';

import { useMemo, useState } from 'react';
import {
  IconBook,
  IconChartLine,
  IconChevronRight,
  IconClipboardCheck,
  IconClock,
  IconFileText,
  IconHeart,
  IconListCheck,
  IconPlus,
  IconSchool,
  IconSearch,
  IconShare,
  IconStopwatch,
  IconUsers,
  type Icon,
} from '@tabler/icons-react';
import NewsHubHeader from '../components/NewsHubHeader';

type Item = { title: string; desc: string; icon: Icon };

const TRI_THUC: Item[] = [
  { title: 'Văn hóa & Giá trị MHV', desc: 'Tầm nhìn, sứ mệnh, văn hóa', icon: IconHeart },
  { title: 'Nội quy & Chính sách', desc: 'Quy định chung của công ty', icon: IconFileText },
  { title: 'Kiến thức chuyên môn', desc: 'Kỹ thuật, nghiệp vụ, kinh nghiệm', icon: IconBook },
  { title: 'Đào tạo & Phát triển', desc: 'Tài liệu, video, hướng dẫn', icon: IconSchool },
];

const TIEU_CHUAN: (Item & { color: string })[] = [
  { title: '01. Tiêu chuẩn vị trí công việc', desc: 'Chức năng, trách nhiệm, quyền hạn, năng lực', icon: IconUsers, color: 'bg-[#253f53]' },
  { title: '02. Danh mục & Danh sách công việc chuẩn', desc: 'Nhóm nghiệp vụ, mã công việc, kết quả đầu ra', icon: IconListCheck, color: 'bg-[#2c4558]' },
  { title: '03. Quy trình thực hiện', desc: 'SOP, điều kiện đầu vào, trình tự, phối hợp', icon: IconShare, color: 'bg-[#3c786c]' },
  { title: '04. Định mức & Thời hạn', desc: 'ĐVT, khối lượng, độ phức tạp, giờ chuẩn, SLA', icon: IconStopwatch, color: 'bg-[#2a4a3a]' },
  { title: '05. Tiêu chuẩn nghiệm thu', desc: 'Checklist chất lượng, bằng chứng, phân loại lỗi', icon: IconClipboardCheck, color: 'bg-[#7a3550]' },
  { title: '06. Tiêu chuẩn KPI & Cải tiến', desc: 'Công thức, mục tiêu, năng suất, hiệu quả', icon: IconChartLine, color: 'bg-[#253f53]' },
];

const matches = (item: Item, q: string) => !q || `${item.title} ${item.desc}`.toLowerCase().includes(q);

export default function ThuVienKienThuc() {
  const [search, setSearch] = useState('');
  const q = search.trim().toLowerCase();

  const triThuc = useMemo(() => TRI_THUC.filter((i) => matches(i, q)), [q]);
  const tieuChuan = useMemo(() => TIEU_CHUAN.filter((i) => matches(i, q)), [q]);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#f4f6f8]">
      {/* Header + tabs cố định, không cuộn theo nội dung */}
      <div className="shrink-0 px-4 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto max-w-[1600px] space-y-3">
          <NewsHubHeader />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 sm:px-5 sm:pb-4">
        <div className="mx-auto max-w-[1600px]">
          <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            {/* Tìm kiếm */}
            <div className="rounded-xl bg-[#253f53] p-3 sm:p-4">
              <div className="relative">
                <IconSearch size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm kiếm kiến thức, quy trình, mã công việc..."
                  className="h-10 w-full rounded-md bg-white pl-9 pr-3 text-base text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#c39a48] sm:h-9 sm:text-sm"
                />
              </div>
            </div>

            {/* A. Tri thức doanh nghiệp */}
            <h2 className="mb-2 mt-5 text-sm font-semibold text-[#1f2d3a]">A. Tri thức doanh nghiệp</h2>
            {triThuc.length === 0 ? (
              <p className="py-3 text-xs text-slate-400">Không có kết quả phù hợp.</p>
            ) : (
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {triThuc.map(({ title, desc, icon: Icon }) => (
                  <button
                    key={title}
                    type="button"
                    className="group rounded-lg border border-slate-200 bg-white p-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-4"
                  >
                    <Icon size={19} className="text-[#294559]" />
                    <p className="mt-2 text-sm font-semibold text-[#1f2d3a]">{title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{desc}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] text-[#294559] group-hover:underline">
                      Xem chi tiết <IconChevronRight size={12} />
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="my-4 h-px bg-slate-200" />

            {/* B. Tiêu chuẩn vận hành doanh nghiệp */}
            <div className="mb-2 flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#1f2d3a]">B. Tiêu chuẩn vận hành doanh nghiệp</h2>
              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-medium text-[#1f2d3a] hover:bg-slate-50"
              >
                <IconPlus size={14} />
                Thêm tài liệu
              </button>
            </div>
            {tieuChuan.length === 0 ? (
              <p className="py-3 text-xs text-slate-400">Không có kết quả phù hợp.</p>
            ) : (
              <div className="space-y-2">
                {tieuChuan.map(({ title, desc, icon: Icon, color }) => (
                  <button
                    key={title}
                    type="button"
                    className="flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white ${color}`}>
                      <Icon size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-[#1f2d3a]">{title}</span>
                      <span className="block text-[11px] text-slate-500">{desc}</span>
                    </span>
                    <IconChevronRight size={16} className="shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-3 h-px bg-slate-200" />

            {/* Lịch sử cập nhật */}
            <button
              type="button"
              className="mt-1 flex w-full items-center gap-3 rounded-lg px-1 py-3 text-left hover:bg-slate-50"
            >
              <IconClock size={17} className="shrink-0 text-slate-500" />
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-[#1f2d3a]">Lịch sử cập nhật & Ban hành</span>
                <span className="block text-[11px] text-slate-500">Quản lý phiên bản tiêu chuẩn</span>
              </span>
              <IconChevronRight size={16} className="shrink-0 text-slate-400" />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
