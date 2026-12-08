"use client";

import React, { useMemo, useState } from 'react';
import {
  IconBell,
  IconBellOff,
  IconChevronRight,
  IconMessage,
  IconMessage2,
  IconPin,
  IconSearch,
  IconSend,
  IconTag,
  IconUsers,
} from '@tabler/icons-react';
import ModalTaoTraoDoi from './ModalTaoTraoDoi';

type FilterTab = 'all' | 'unread' | 'project' | 'specialty' | 'department';

interface ChatGroup {
  id: string;
  initial: string;
  avatarBg: string;
  name: string;
  meta: string;
  preview: string;
  time: string;
  unread: boolean;
  pinned?: boolean;
  category: 'project' | 'specialty' | 'department';
}

const SAMPLE_GROUPS: ChatGroup[] = [
  {
    id: 'grp-1',
    initial: 'K',
    avatarBg: 'bg-emerald-500',
    name: 'KHU NHÀ Ở THƯƠNG MẠI 319, XÃ YÊN MỸ, TỈNH HƯNG YÊN',
    meta: '85-2026/DA-MHV · 37 thành viên',
    preview: '@All Khách hàng đổi lịch nghiệm thu sang sán...',
    time: '08:22',
    unread: true,
    category: 'project',
  },
  {
    id: 'grp-2',
    initial: 'M',
    avatarBg: 'bg-orange-500',
    name: 'MHV MANAGEMENT',
    meta: 'Nhóm nội bộ · 19 thành viên',
    preview: '[1 tệp] Cái gì thế này các quản lý? Lỗi này chị đ...',
    time: '12:09 06/12',
    unread: true,
    pinned: true,
    category: 'specialty',
  },
  {
    id: 'grp-3',
    initial: 'B',
    avatarBg: 'bg-emerald-600',
    name: 'BÁO CÁO NGOÀI DỰ ÁN',
    meta: 'CT00-2026/DA-MHV · 33 thành viên',
    preview: 'Phòng Sơn gửi BGĐ cùng các Phòng ban báo c...',
    time: '23:10 05/12',
    unread: true,
    category: 'project',
  },
  {
    id: 'grp-4',
    initial: 'D',
    avatarBg: 'bg-teal-500',
    name: 'DỰ ÁN NHÓM NHÀ Ở ĐÔNG NAM ĐƯỜNG TỐ HỮU',
    meta: '122-2026/DA-MHV · 37 thành viên',
    preview: 'Trần Diễm My - Phòng Khai triển. Em gửi BGĐ ...',
    time: '17:48 05/12',
    unread: true,
    category: 'project',
  },
  {
    id: 'grp-5',
    initial: 'M',
    avatarBg: 'bg-blue-500',
    name: 'MHV TRUYỀN THÔNG',
    meta: 'Nhóm nội bộ · 6 thành viên',
    preview: 'Để chị xem',
    time: '17:11 05/12',
    unread: true,
    category: 'department',
  },
  {
    id: 'grp-6',
    initial: 'I',
    avatarBg: 'bg-amber-500',
    name: 'IA25 - CIPUTRA',
    meta: '16-2026/DA-MHV · 36 thành viên',
    preview: 'VÂNG CHỊ',
    time: '17:24 04/12',
    unread: true,
    category: 'project',
  },
  {
    id: 'grp-7',
    initial: 'M',
    avatarBg: 'bg-sky-500',
    name: 'MHV NHÂN SỰ',
    meta: 'Nhóm nội bộ · 5 thành viên',
    preview: '[1 tệp] Em gửi báo cáo nhân sự ngày 04/12/20...',
    time: '08:57 04/12',
    unread: true,
    category: 'department',
  },
];

export default function TraoDoiNoiBo() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [desktopNotifyEnabled, setDesktopNotifyEnabled] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [messagesByGroup, setMessagesByGroup] = useState<Record<string, { id: string; sender: string; text: string; time: string }[]>>({});

  const unreadCount = SAMPLE_GROUPS.filter((g) => g.unread).length;
  const projectCount = SAMPLE_GROUPS.filter((g) => g.category === 'project').length;
  const specialtyCount = SAMPLE_GROUPS.filter((g) => g.category === 'specialty').length;

  const filteredGroups = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return SAMPLE_GROUPS.filter((g) => {
      if (activeFilter === 'unread' && !g.unread) return false;
      if (activeFilter === 'project' && g.category !== 'project') return false;
      if (activeFilter === 'specialty' && g.category !== 'specialty') return false;
      if (activeFilter === 'department' && g.category !== 'department') return false;
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.meta.toLowerCase().includes(q) ||
        g.preview.toLowerCase().includes(q)
      );
    });
  }, [searchTerm, activeFilter]);

  const selectedGroup = SAMPLE_GROUPS.find((g) => g.id === selectedGroupId) || null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGroup || !messageInput.trim()) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setMessagesByGroup((prev) => ({
      ...prev,
      [selectedGroup.id]: [
        ...(prev[selectedGroup.id] || []),
        {
          id: `msg-${Date.now()}`,
          sender: 'Bạn',
          text: messageInput.trim(),
          time: timeStr,
        },
      ],
    }));
    setMessageInput('');
  };

  const filterPills: { key: FilterTab; label: string; dot?: boolean }[] = [
    { key: 'all', label: `Tất cả ${SAMPLE_GROUPS.length}` },
    { key: 'unread', label: `Chưa đọc ${unreadCount}`, dot: true },
    { key: 'project', label: `Dự án ${projectCount}` },
    { key: 'specialty', label: `Chuyên môn ${specialtyCount}` },
    { key: 'department', label: 'Phòng ban' },
  ];

  const noScrollbarClass = '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

  return (
    <div className="flex flex-col h-full bg-[#f1f5f9] p-2.5 sm:p-3 gap-2.5 overflow-hidden">
      {/* Top Banner */}
      <div className="shrink-0 rounded-xl bg-gradient-to-r from-[#406c89] to-[#345870] px-3.5 sm:px-4 py-2 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-0.5 min-w-0">
          <p className="text-[9.5px] font-semibold tracking-[0.12em] uppercase text-white/75">
            INTERNAL COMMUNICATION
          </p>
          <div className="flex items-center gap-1.5">
            <IconMessage2 size={16} className="text-white/90 shrink-0" />
            <h1 className="text-sm sm:text-base font-extrabold tracking-wide uppercase leading-tight">
              TRAO ĐỔI NỘI BỘ
            </h1>
          </div>
          <p className="text-[9.5px] font-medium tracking-wide uppercase text-white/80 truncate">
            NHÓM DỰ ÁN · NHÓM NỘI BỘ PHÒNG BAN · TRAO ĐỔI RIÊNG 1-1 · YCSX VÀ NHẬN XÉT TUẦN ĐƯỢC GHIM ĐẦU NHÓM
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDesktopNotifyEnabled((prev) => !prev)}
          className="shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors cursor-pointer"
        >
          {desktopNotifyEnabled ? <IconBell size={13} /> : <IconBellOff size={13} />}
          <span>{desktopNotifyEnabled ? 'Đã bật thông báo ngoài app' : 'Bật thông báo ngoài app'}</span>
        </button>
      </div>

      {/* Main 2-Column Split Area */}
      <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-2.5 overflow-hidden">
        {/* Left Sidebar: Group List */}
        <div className="w-full md:w-[320px] lg:w-[340px] shrink-0 bg-white border border-slate-200/90 rounded-xl flex flex-col min-h-0 overflow-hidden shadow-2xs">
          {/* Search & Filters */}
          <div className="p-2.5 space-y-2 border-b border-slate-100 shrink-0">
            <div className="relative">
              <IconSearch size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm dự án, mã dự án, YCSX, thành viên..."
                className="w-full h-8 pl-8 pr-3 rounded-lg border border-slate-200 bg-slate-50/60 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#406c89] focus:bg-white"
              />
            </div>

            <div className={`flex items-center gap-1.5 overflow-x-auto pb-1 ${noScrollbarClass}`}>
              {filterPills.map((pill) => {
                const isActive = activeFilter === pill.key;
                return (
                  <button
                    key={pill.key}
                    type="button"
                    onClick={() => setActiveFilter(pill.key)}
                    className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1e293b] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                    }`}
                  >
                    {pill.dot && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="w-full h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <IconMessage size={14} className="text-slate-500" />
              <span>Tạo nhóm chat / trao đổi riêng</span>
            </button>
          </div>

          {/* Unread Label */}
          <div className="px-3 pt-2 pb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-500 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            <span>CHƯA ĐỌC · {filteredGroups.filter((g) => g.unread).length}</span>
          </div>

          {/* Scrollable Cards */}
          <div className={`flex-1 overflow-y-auto px-2.5 pb-2.5 space-y-2 ${noScrollbarClass}`}>
            {filteredGroups.map((group) => {
              const isSelected = selectedGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`w-full text-left rounded-xl border p-2.5 flex items-start gap-2.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#406c89] bg-[#eef4f7]/70 shadow-xs'
                      : 'border-sky-200/80 bg-white hover:border-sky-300 hover:bg-slate-50/70'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-full ${group.avatarBg} text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5`}
                  >
                    {group.initial}
                  </div>

                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="flex items-start gap-1 min-w-0">
                        {group.unread && (
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                        )}
                        <span className="text-[11px] font-bold text-slate-800 leading-snug line-clamp-2">
                          {group.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold text-rose-500 whitespace-nowrap shrink-0">
                        {group.time}
                      </span>
                    </div>

                    <p className="text-[10.5px] text-slate-400 truncate">{group.meta}</p>
                    <p className="text-[11px] text-slate-600 truncate">{group.preview}</p>
                  </div>

                  <div className="flex flex-col items-center justify-between gap-1.5 shrink-0 text-slate-400 pt-0.5">
                    <IconPin
                      size={12}
                      className={group.pinned ? 'text-amber-500 fill-amber-400' : 'text-slate-300'}
                    />
                    <IconTag size={12} className="text-slate-300" />
                    <IconChevronRight size={12} className="text-slate-300" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Left Footer */}
          <div className="shrink-0 border-t border-slate-100 px-3 py-2 flex items-center gap-1.5 text-[11px] text-slate-500 bg-slate-50/60">
            <IconUsers size={13} className="text-slate-400" />
            <span>{filteredGroups.length} nhóm chat</span>
          </div>
        </div>

        {/* Right Area: Empty State or Active Chat */}
        <div className="flex-1 min-w-0 bg-white border border-slate-200/90 rounded-xl flex flex-col overflow-hidden shadow-2xs">
          {!selectedGroup ? (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 text-slate-300 flex items-center justify-center mb-3">
                <IconMessage size={26} />
              </div>
              <p className="text-sm font-bold text-slate-700">Chọn một nhóm dự án để bắt đầu</p>
              <p className="text-xs text-slate-400 mt-1">
                Danh sách nhóm dự án nằm ở cột bên trái.
              </p>
            </div>
          ) : (
            <>
              {/* Active Group Header */}
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0 bg-slate-50/40">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full ${selectedGroup.avatarBg} text-white font-bold text-sm flex items-center justify-center shrink-0`}
                  >
                    {selectedGroup.initial}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                      {selectedGroup.name}
                    </h2>
                    <p className="text-[11px] text-slate-400 truncate">{selectedGroup.meta}</p>
                  </div>
                </div>
              </div>

              {/* Messages Thread */}
              <div className={`flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/30 ${noScrollbarClass}`}>
                <div className="max-w-lg rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs text-slate-700 shadow-2xs">
                  <p className="font-semibold text-slate-800 mb-0.5">Tin nhắn gần nhất</p>
                  <p>{selectedGroup.preview}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{selectedGroup.time}</p>
                </div>

                {(messagesByGroup[selectedGroup.id] || []).map((msg) => (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-lg rounded-xl bg-[#406c89] text-white px-3.5 py-2 text-xs shadow-2xs">
                      <p>{msg.text}</p>
                      <p className="text-[10px] text-white/75 text-right mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <form
                onSubmit={handleSendMessage}
                className="p-3 border-t border-slate-100 bg-white flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Nhập nội dung trao đổi..."
                  className="flex-1 h-9 px-3.5 rounded-lg border border-slate-200 bg-slate-50/60 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#406c89] focus:bg-white"
                />
                <button
                  type="submit"
                  className="h-9 px-3.5 rounded-lg bg-[#406c89] hover:bg-[#345870] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <IconSend size={14} />
                  <span>Gửi</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
      <ModalTaoTraoDoi
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
