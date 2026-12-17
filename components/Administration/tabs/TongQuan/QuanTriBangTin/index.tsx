"use client";

import { useState } from 'react';
import { IconAdjustments, IconCategory, IconRobot, IconShieldLock, type Icon } from '@tabler/icons-react';
import NewsHubHeader from '../components/NewsHubHeader';
import HeThongChuyenMuc from './tabs/HeThongChuyenMuc';
import PhanQuyenBangTin from './tabs/PhanQuyenBangTin';
import CauHinhChuyenMuc from './tabs/CauHinhChuyenMuc';
import BanTinTuDong from './tabs/BanTinTuDong';

type TabKey = 'he-thong' | 'phan-quyen' | 'cau-hinh' | 'tu-dong';

const tabs: { key: TabKey; label: string; icon: Icon }[] = [
  { key: 'he-thong', label: 'Hệ thống chuyên mục & cơ chế đăng bài', icon: IconCategory },
  { key: 'phan-quyen', label: 'Phân quyền trang bảng tin', icon: IconShieldLock },
  { key: 'cau-hinh', label: 'Bảng cấu hình quản trị chuyên mục', icon: IconAdjustments },
  { key: 'tu-dong', label: 'Các bản tin có thể tạo tự động', icon: IconRobot },
];

export default function QuanTriBangTin() {
  const [activeTab, setActiveTab] = useState<TabKey>('he-thong');

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#f4f6f8] px-4 py-3 sm:px-5 sm:py-4">
      <div className="mx-auto space-y-3">
        <NewsHubHeader />
        <div role="tablist" aria-label="Quản trị bảng tin" className="flex gap-1 overflow-x-auto rounded-xl border border-[#dbe3e8] bg-white p-1">
          {tabs.map(({ key, label, icon: TabIcon }) => {
            const active = key === activeTab;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(key)}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-[#253f53] text-white shadow-sm' : 'text-slate-600 hover:bg-[#f1f5f7] hover:text-[#294559]'
                }`}
              >
                <TabIcon size={17} />
                {label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel">
          {activeTab === 'he-thong' && <HeThongChuyenMuc />}
          {activeTab === 'phan-quyen' && <PhanQuyenBangTin />}
          {activeTab === 'cau-hinh' && <CauHinhChuyenMuc />}
          {activeTab === 'tu-dong' && <BanTinTuDong />}
        </div>
      </div>
    </div>
  );
}
