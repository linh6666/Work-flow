"use client";

import { usePathname, useRouter } from 'next/navigation';
import { IconBook, IconBulb, IconNews, IconSettings } from '@tabler/icons-react';

const tabs = [
  { eyebrow: 'NEWS FEED', label: 'BẢNG TIN', path: '/Administration/bang-tin-mhv', icon: IconNews, color: 'bg-white' },
  { eyebrow: 'INNOVATION BANK', label: 'NGÂN HÀNG SÁNG KIẾN', path: '/Administration/ngan-hang-sang-kien', icon: IconBulb, color: 'bg-[#e9e2cc]' },
  { eyebrow: 'KNOWLEDGE LIBRARY', label: 'THƯ VIỆN KIẾN THỨC', path: '/Administration/thu-vien-kien-thuc', icon: IconBook, color: 'bg-[#e5ece8]' },
  { eyebrow: 'NEWS ADMINISTRATION', label: 'QUẢN TRỊ BẢNG TIN', path: '/Administration/quan-tri-bang-tin', icon: IconSettings, color: 'bg-[#eaf0f3]' },
];

export default function NewsHubTabs() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="grid grid-cols-2 gap-1 sm:grid-cols-4" aria-label="Danh mục chính">
      {tabs.map(({ eyebrow, label, path, icon: Icon, color }) => {
        const active = pathname === path;
        return (
          <button key={path} type="button" onClick={() => router.push(path)} aria-current={active ? 'page' : undefined} className={`flex h-[43px] items-center gap-2 rounded-t-md border-b-[3px] px-2 text-[#294559] ${color} ${active ? 'border-[#bd963e]' : 'border-transparent'}`}>
            <Icon size={17} className="shrink-0 text-[#597286]" />
            <span className="flex-1 text-center"><span className="block text-[9px] tracking-wide text-slate-400">{eyebrow}</span><span className="block text-[11px] font-semibold">{label}</span></span>
          </button>
        );
      })}
    </nav>
  );
}
