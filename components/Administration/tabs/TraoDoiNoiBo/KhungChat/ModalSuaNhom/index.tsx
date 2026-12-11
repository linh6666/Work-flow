'use client';

import { useState, type FormEvent } from 'react';
import { IconX } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

interface ModalSuaNhomProps {
  group: ChatGroup;
  onClose: () => void;
  onSave: (name: string, description: string) => void;
}

export default function ModalSuaNhom({ group, onClose, onSave }: ModalSuaNhomProps) {
  const [name, setName] = useState(group.name);
  const [description, setDescription] = useState(group.description ?? '');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    onSave(trimmedName, description.trim());
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="edit-group-title" className="w-full max-w-md overflow-hidden rounded-lg border border-slate-300 bg-[#f5f6f8] shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 id="edit-group-title" className="text-base font-semibold text-slate-800">Đổi tên &amp; mô tả nhóm chat</h2>
          <button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-400 hover:text-slate-700"><IconX size={18} /></button>
        </header>
        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-6 py-5">
            <label htmlFor="edit-group-name" className="block text-xs font-medium text-slate-600">Tên nhóm chat
              <input id="edit-group-name" autoFocus value={name} onChange={(event) => setName(event.target.value)} className="mt-2 h-10 w-full rounded-md border border-[#426889] bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:ring-1 focus:ring-[#426889]/30" />
            </label>
            <label htmlFor="edit-group-description" className="block text-xs font-medium text-slate-600">Mục đích / Mô tả nhóm
              <textarea id="edit-group-description" rows={4} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Nhóm trao đổi công việc giữa các phòng ban..." className="mt-2 w-full resize-y rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm font-normal text-slate-700 outline-none placeholder:text-slate-500 focus:border-[#426889] focus:ring-1 focus:ring-[#426889]/20" />
            </label>
          </div>
          <footer className="flex justify-end gap-3 border-t border-slate-200 px-6 py-3">
            <button type="button" onClick={onClose} className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 shadow-sm hover:bg-slate-50">Hủy</button>
            <button type="submit" disabled={!name.trim()} className="rounded-md bg-[#426889] px-3 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#345870] disabled:cursor-not-allowed disabled:opacity-50">Lưu thay đổi</button>
          </footer>
        </form>
      </section>
    </div>
  );
}
