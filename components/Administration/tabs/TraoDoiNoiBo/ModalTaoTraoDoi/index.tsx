'use client';

import { useState } from 'react';
import { IconX } from '@tabler/icons-react';
import DuAnDangThucHienTab from './tabs/DuAnDangThucHien';
import NhomNoiBoTab from './tabs/NhomNoiBo';
import TraoDoiRiengTab from './tabs/TraoDoiRieng';
import YCSXDaDuyetTab from './tabs/YCSXDaDuyet';

interface ModalTaoTraoDoiProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalTab = 'approved' | 'active' | 'internal' | 'private';

const TABS: { id: ModalTab; label: string }[] = [
  { id: 'approved', label: 'YCSX đã duyệt' },
  { id: 'active', label: 'Dự án đang thực hiện' },
  { id: 'internal', label: 'Nhóm nội bộ' },
  { id: 'private', label: 'Trao đổi riêng' },
];

export default function ModalTaoTraoDoi({ isOpen, onClose }: ModalTaoTraoDoiProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('approved');
  const [selectedCount, setSelectedCount] = useState(0);

  if (!isOpen) return null;

  const handleTabChange = (tab: ModalTab) => {
    setActiveTab(tab);
    setSelectedCount(0);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-chat-title"
        className="flex max-h-[min(92vh,820px)] w-full max-w-[672px] flex-col overflow-hidden rounded-lg border border-slate-300 bg-[#f5f6f8] shadow-2xl"
      >
        <header className="flex shrink-0 items-start justify-between border-b border-slate-200 px-6 pb-2.5 pt-5 sm:pt-11">
          <div>
            <h2 id="create-chat-title" className="text-lg font-bold text-slate-900">
              Tạo nhóm chat
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {activeTab === 'approved'
                ? 'Chỉ hiển thị các YCSX đã được Ban Giám đốc phê duyệt và chưa có nhóm chat.'
                : activeTab === 'active'
                  ? 'Chọn dự án đang thực hiện để tạo nhóm chat.'
                  : activeTab === 'private'
                    ? 'Trao đổi riêng 1-1 với một đồng nghiệp. Chỉ hai người trong cuộc nhìn thấy cửa sổ chat này.'
                    : activeTab === 'internal'
                      ? 'Nhóm nội bộ: tập hợp nhân sự từ nhiều phòng ban (nhóm BGĐ – phòng ban, nhóm chuyên trách như Marcom...).'
                  : 'Chọn thành viên và nội dung trao đổi.'}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Đóng" className="-mr-2 -mt-2 rounded-md p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-800">
            <IconX size={18} />
          </button>
        </header>

        <nav className="mx-6 flex shrink-0 items-center overflow-x-auto rounded-b-lg bg-slate-100" aria-label="Loại trao đổi">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`min-w-max flex-1 border-b-2 px-3 py-2 text-[11px] font-medium transition-colors ${activeTab === tab.id ? 'border-[#42617f] bg-white text-[#42617f]' : 'border-transparent text-slate-500 hover:bg-white/70'}`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <main className="min-h-0 flex-1 overflow-y-auto px-6 pb-3 pt-2">
          {activeTab === 'approved' && <YCSXDaDuyetTab onSelectedCountChange={setSelectedCount} />}
          {activeTab === 'active' && <DuAnDangThucHienTab onSelectedCountChange={setSelectedCount} />}
          {activeTab === 'internal' && <NhomNoiBoTab onSelectedCountChange={setSelectedCount} />}
          {activeTab === 'private' && <TraoDoiRiengTab onSelectedCountChange={setSelectedCount} />}
        </main>

        <footer className="flex shrink-0 justify-end gap-2 border-t border-slate-200 bg-[#f5f6f8] px-6 py-3">
          <button type="button" onClick={onClose} className="h-8 rounded-md border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-600 shadow-sm hover:bg-slate-50">Hủy</button>
          <button
            type="button"
            disabled={selectedCount === 0}
            onClick={onClose}
            className="h-8 rounded-md bg-[#42617f] px-3.5 text-xs font-semibold text-white shadow-sm hover:bg-[#354f68] disabled:cursor-not-allowed disabled:bg-[#9aafbf]"
          >
            {activeTab === 'private' ? 'Mở trao đổi riêng' : activeTab === 'internal' ? 'Tạo nhóm nội bộ' : 'Tạo nhóm chat'}
          </button>
        </footer>
      </section>
    </div>
  );
}
