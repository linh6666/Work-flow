'use client';

import { useState } from 'react';
import {
  IconChartBar, IconLayoutDashboard, IconPhoto, IconCalendarEvent,
  IconEdit, IconClock, IconMessages, IconWorld, IconPlus, IconBell, IconBuildingSkyscraper,
} from '@tabler/icons-react';
import KeHoachBaoCao from './tabs/KeHoachBaoCao';
import TongQuan from './tabs/TongQuan';
import KhoMedia from './tabs/KhoMedia';
import KeHoach from './tabs/KeHoach';
import SangTao from './tabs/SangTao';
import PheDuyet from './tabs/PheDuyet';
import TruyenThongNoiBo from './tabs/TruyenThongNoiBo';
import TruyenThongDoiNgoai from './tabs/TruyenThongDoiNgoai';

const tabs = [
  { id: 'bao-cao', eyebrow: 'PLAN & REPORTS', name: 'KẾ HOẠCH & BC', icon: IconChartBar },
  { id: 'tong-quan', eyebrow: 'OVERVIEW', name: 'TỔNG QUAN', icon: IconLayoutDashboard },
  { id: 'kho-media', eyebrow: 'MEDIA LIBRARY', name: 'KHO MEDIA', icon: IconPhoto },
  { id: 'ke-hoach', eyebrow: 'COMMUNICATION PLAN', name: 'KẾ HOẠCH', icon: IconCalendarEvent },
  { id: 'sang-tao', eyebrow: 'CONTENT STUDIO', name: 'SÁNG TẠO', icon: IconEdit },
  { id: 'phe-duyet', eyebrow: 'APPROVAL', name: 'PHÊ DUYỆT', icon: IconClock },
  { id: 'noi-bo', eyebrow: 'INTERNAL COMMS', name: 'TT NỘI BỘ', icon: IconMessages },
  { id: 'doi-ngoai', eyebrow: 'EXTERNAL COMMS', name: 'TT ĐỐI NGOẠI', icon: IconWorld },
];

const tabContent: Record<string, React.ComponentType> = {
  'bao-cao': KeHoachBaoCao,
  'tong-quan': TongQuan,
  'kho-media': KhoMedia,
  'ke-hoach': KeHoach,
  'sang-tao': SangTao,
  'phe-duyet': PheDuyet,
  'noi-bo': TruyenThongNoiBo,
  'doi-ngoai': TruyenThongDoiNgoai,
};

export default function QuanLyTruyenThong() {
  const [activeTab, setActiveTab] = useState('bao-cao');
  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];
  const ActiveTabContent = tabContent[activeTab] ?? KeHoachBaoCao;

  return (
    <div className="h-full overflow-y-auto bg-[#f5f7f8] p-4 text-slate-800 md:p-6">
      <header className="relative flex min-h-[106px] items-center justify-between overflow-hidden rounded-xl bg-gradient-to-r from-[#183d2d] via-[#214a35] to-[#315943] px-6 py-5 text-white shadow-sm">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(208,197,148,0.24),transparent_38%)]" />
        <div className="relative">
          <p className="text-[10px] font-semibold tracking-[0.24em] text-[#d5b65f]">MHV MEDIA &amp; COMMUNICATION CENTER</p>
          <h1 className="mt-1 text-xl font-bold tracking-tight">QUẢN LÝ PR &amp; TRUYỀN THÔNG</h1>
          <p className="mt-2 text-[11px] text-white/75">Tài nguyên · Sáng tạo · Thương hiệu · Kết nối</p>
        </div>
        <div className="relative flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg bg-[#d4b45e] px-4 py-2 text-xs font-bold text-[#183d2d] shadow-sm transition hover:bg-[#e1c776]"><IconPlus size={15} /> TẠO NỘI DUNG</button>
          <button aria-label="Thông báo" className="relative rounded-lg p-2 text-white/90 hover:bg-white/10"><IconBell size={19} /><span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[9px] text-white">9+</span></button>
        </div>
      </header>

      <nav className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4 xl:grid-cols-8" aria-label="Các phân hệ truyền thông">
        {tabs.map((tab, index) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;
          return <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex min-h-[54px] items-center gap-2 rounded-lg border px-2.5 text-left transition ${selected ? 'border-[#bf9b44] bg-white shadow-sm' : `border-white ${index % 2 ? 'bg-[#e7edeb]' : 'bg-[#e4e9ef]'} hover:bg-white`}`}>
            <Icon size={17} className={selected ? 'text-[#395f4b]' : 'text-slate-500'} />
            <span className="min-w-0"><span className="block truncate text-[8px] tracking-wide text-slate-400">{tab.eyebrow}</span><span className="block truncate text-[10px] font-bold tracking-wide text-[#29465a]">{tab.name}</span></span>
          </button>;
        })}
      </nav>

      {activeTab === 'noi-bo' ? (
        <div className="mt-3 flex items-center justify-between rounded-lg border border-[#d5dfd9] bg-[#e4ebe7] px-2.5 py-1.5">
          <div className="flex items-center gap-2">
            <span className="h-7 w-0.5 shrink-0 rounded-full bg-[#bf9b44]" />
            <div><p className="text-[8px] tracking-[0.18em] text-slate-500">{active.eyebrow}</p><h2 className="text-[11px] font-bold text-slate-800">TT nội bộ</h2><p className="text-[9px] text-slate-500">Bảng tin MHV, văn hoá doanh nghiệp và sự kiện nội bộ</p></div>
          </div>
          <IconBuildingSkyscraper className="shrink-0 text-slate-400" size={18} />
        </div>
      ) : (
        <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200 bg-[#e2e8ef] px-4 py-3">
          <div><p className="text-[9px] font-semibold tracking-[0.18em] text-slate-500">{active.eyebrow}</p><h2 className="text-sm font-bold text-slate-800">{activeTab === 'bao-cao' ? 'Kế hoạch và Báo cáo' : active.name}</h2><p className="text-[10px] text-slate-500">Lập kế hoạch truyền thông theo tiêu chuẩn MHV Knowledge và thống kê hiệu quả</p></div>
          <IconChartBar className="text-slate-400" size={19} />
        </div>
      )}

      <main className="mt-3">
        <ActiveTabContent />
      </main>
    </div>
  );
}
