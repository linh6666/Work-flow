'use client';

import React, { useState } from 'react';
import {
  IconAlertTriangle,
  IconChartBar,
  IconChecks,
  IconChevronDown,
  IconClipboardList,
  IconClock,
  IconFileText,
  IconFlag,
  IconFolder,
  IconMessage,
  IconPaperclip,
  IconPencil,
  IconPhoto,
  IconMoodSmile,
  IconSearch,
  IconSend,
  IconUsers,
  IconTrash,
} from '@tabler/icons-react';
import NoiDungAnh from './NoiDungAnh';
import NoiDungChat from './NoiDungChat';
import NoiDungTep from './NoiDungTep';
import ModalThanhVien from './ModalThanhVien';
import ModalThongKe from './ModalThongKe';
import ModalLichHop from './ModalLichHop';
import ModalBinhChon from './ModalBinhChon';
import ModalGhiChu from './ModalGhiChu';
import ModalSuaNhom from './ModalSuaNhom';
import ModalXoaNhom from './ModalXoaNhom';
import type { ChatGroup, ChatMessage } from './types';

export type { ChatGroup } from './types';

interface KhungChatProps {
  selectedGroup: ChatGroup | null;
  messages: ChatMessage[];
  messageInput: string;
  onMessageInputChange: (value: string) => void;
  onSendMessage: (event: React.FormEvent<HTMLFormElement>) => void;
  onEditGroup: (group: ChatGroup, name: string, description: string) => void;
  onDeleteGroup: (group: ChatGroup) => void;
}

const iconButtonClass = 'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50';
const actionButtonClass = 'inline-flex h-7 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 transition-colors hover:bg-slate-50';

export default function KhungChat({
  selectedGroup,
  messages,
  messageInput,
  onMessageInputChange,
  onSendMessage,
  onEditGroup,
  onDeleteGroup,
}: KhungChatProps) {
  const [activeContent, setActiveContent] = useState<'chat' | 'images' | 'files'>('chat');
  const [activeModal, setActiveModal] = useState<'members' | 'stats' | null>(null);
  const [activeComposerModal, setActiveComposerModal] = useState<'meeting' | 'poll' | 'note' | null>(null);
  const [activeGroupAction, setActiveGroupAction] = useState<'edit' | 'delete' | null>(null);

  if (!selectedGroup) {
    return (
      <div className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 text-slate-300">
          <IconMessage size={25} />
        </div>
        <p className="text-sm font-semibold text-slate-700">Chọn một nhóm dự án để bắt đầu</p>
        <p className="mt-1 text-xs text-slate-400">Danh sách nhóm dự án nằm ở cột bên trái.</p>
      </div>
    );
  }

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-slate-300 bg-white">
      {/* Group title and main actions */}
      <header className="flex min-h-[52px] shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-3.5 py-2">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold uppercase tracking-wide text-slate-800">{selectedGroup.name}</h2>
          <p className="truncate text-[10px] text-slate-500">{selectedGroup.meta} · YCSX {selectedGroup.meta.split('·')[0]?.trim()}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-[#426889]">
          <button type="button" className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 text-[10px] font-medium text-[#426889]">
            <IconMessage size={13} /> Trao đổi
          </button>
          <button type="button" className="inline-flex h-7 items-center gap-1 rounded-md bg-slate-100 px-2 text-[10px] font-medium text-slate-500">
            <IconChecks size={13} /> Todo
          </button>
          <button type="button" aria-label="Thành viên" onClick={() => setActiveModal('members')} className="ml-1 p-1"><IconUsers size={16} /></button>
          <button type="button" aria-label="Thống kê" onClick={() => setActiveModal('stats')} className="p-1"><IconChartBar size={16} /></button>
          <button type="button" aria-label="Sửa nhóm chat" title="Sửa nhóm chat" onClick={() => setActiveGroupAction('edit')} className="p-1 text-[#426889] hover:text-[#345870]"><IconPencil size={16} /></button>
          <button type="button" aria-label="Xóa nhóm chat" title="Xóa nhóm chat" onClick={() => setActiveGroupAction('delete')} className="p-1 text-red-500 hover:text-red-700"><IconTrash size={16} /></button>
        </div>
      </header>

      {/* Project, pinned notes, and chat search */}
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-200 bg-[#fffef8] px-3 py-1.5">
        <button type="button" className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#507693]">
          <IconFileText size={14} /> YCSX {selectedGroup.meta.split('·')[0]?.trim()}
        </button>
        <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[9px] text-emerald-800">PGĐ đã duyệt</span>
        <IconChevronDown size={12} className="text-slate-400" />
        <span className="mx-0.5 hidden h-5 border-l border-slate-200 sm:block" />
        <button type="button" className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700">
          <IconClipboardList size={14} /> Nhận xét tuần
          <span className="rounded border border-slate-200 bg-white px-1 text-[9px] font-normal text-slate-500">2</span>
        </button>
        <IconChevronDown size={12} className="text-slate-400" />
        <label className="relative min-w-[140px] flex-1">
          <IconSearch size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="search" placeholder="Tìm trong lịch sử chat..." className="h-7 w-full rounded-md border border-slate-300 bg-white pl-7 pr-2 text-[11px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#507693]" />
        </label>
        <button type="button" aria-label="Tin nhắn" aria-pressed={activeContent === 'chat'} onClick={() => setActiveContent('chat')} className={`${iconButtonClass} ${activeContent === 'chat' ? '!rounded-full !border-[#426889] !bg-[#426889] !text-white' : ''}`}><IconMessage size={14} /></button>
        <button type="button" aria-label="Ảnh" aria-pressed={activeContent === 'images'} onClick={() => setActiveContent('images')} className={`${iconButtonClass} ${activeContent === 'images' ? '!rounded-full !border-[#426889] !bg-[#426889] !text-white' : ''}`}><IconPhoto size={14} /></button>
        <button type="button" aria-label="Tệp" aria-pressed={activeContent === 'files'} onClick={() => setActiveContent('files')} className={`${iconButtonClass} ${activeContent === 'files' ? '!rounded-full !border-[#426889] !bg-[#426889] !text-white' : ''}`}><IconFolder size={14} /></button>
      </div>

      {/* Message history */}
      {activeContent === 'chat' ? (
        <>
          <NoiDungChat group={selectedGroup} messages={messages} />
          <div className="flex shrink-0 items-center justify-end border-t border-slate-200 px-3 py-1.5">
            <button type="button" className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-medium text-amber-800">↑ 13 tin chưa đọc</button>
          </div>
        </>
      ) : activeContent === 'images' ? (
        <NoiDungAnh group={selectedGroup} />
      ) : (
        <NoiDungTep group={selectedGroup} />
      )}

      {/* Composer toolbar and input */}
      {activeContent === 'chat' && <form onSubmit={onSendMessage} className="shrink-0 border-t border-slate-300 bg-white p-2.5">
        <div className="mb-1.5 flex flex-wrap items-center gap-1">
          <button type="button" aria-label="Biểu tượng cảm xúc" className={iconButtonClass}><IconMoodSmile size={15} /></button>
          <button type="button" aria-label="Thêm ảnh" className={iconButtonClass}><IconPhoto size={15} /></button>
          <button type="button" aria-label="Đính kèm" className={iconButtonClass}><IconPaperclip size={15} /></button>
          <span className="mx-0.5 h-5 border-l border-slate-200" />
          <button type="button" onClick={() => setActiveComposerModal('meeting')} className={actionButtonClass}><IconClock size={12} /> Lịch họp</button>
          <button type="button" onClick={() => setActiveComposerModal('poll')} className={actionButtonClass}><IconChartBar size={12} /> Bình chọn</button>
          <button type="button" onClick={() => setActiveComposerModal('note')} className={actionButtonClass}><IconFileText size={12} /> Ghi chú</button>
          <button type="button" className={actionButtonClass}><IconFlag size={12} /> Quan trọng</button>
          <button type="button" className={actionButtonClass}><IconAlertTriangle size={12} /> Khẩn cấp</button>
        </div>
        <div className="flex items-center gap-1.5">
          <input
            type="text"
            value={messageInput}
            onChange={(event) => onMessageInputChange(event.target.value)}
            placeholder="Nhập nội dung trao đổi... (gõ tên in hoa để gợi ý gắn thẻ, ! chọn, Tab để gắn tên, Enter để gửi)"
            className="h-9 min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 text-[11px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#507693] focus:bg-white"
          />
          <button type="submit" className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg bg-[#426889] px-3 text-[11px] font-semibold text-white transition-colors hover:bg-[#345870]"><IconSend size={14} /> Gửi</button>
        </div>
      </form>}
      {activeModal === 'members' && <ModalThanhVien group={selectedGroup} onClose={() => setActiveModal(null)} />}
      {activeModal === 'stats' && <ModalThongKe group={selectedGroup} messages={messages} onClose={() => setActiveModal(null)} />}
      {activeComposerModal === 'meeting' && <ModalLichHop group={selectedGroup} onClose={() => setActiveComposerModal(null)} />}
      {activeComposerModal === 'poll' && <ModalBinhChon group={selectedGroup} onClose={() => setActiveComposerModal(null)} />}
      {activeComposerModal === 'note' && <ModalGhiChu group={selectedGroup} onClose={() => setActiveComposerModal(null)} />}
      {activeGroupAction === 'edit' && <ModalSuaNhom group={selectedGroup} onClose={() => setActiveGroupAction(null)} onSave={(name, description) => { onEditGroup(selectedGroup, name, description); setActiveGroupAction(null); }} />}
      {activeGroupAction === 'delete' && <ModalXoaNhom group={selectedGroup} onClose={() => setActiveGroupAction(null)} onConfirm={() => { onDeleteGroup(selectedGroup); setActiveGroupAction(null); }} />}
    </section>
  );
}
