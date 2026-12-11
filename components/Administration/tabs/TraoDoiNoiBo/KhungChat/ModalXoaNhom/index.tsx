'use client';

import { IconTrash, IconX } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

interface ModalXoaNhomProps {
  group: ChatGroup;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ModalXoaNhom({ group, onClose, onConfirm }: ModalXoaNhomProps) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={onClose}>
      <section role="alertdialog" aria-modal="true" aria-labelledby="delete-group-title" aria-describedby="delete-group-description" className="w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <IconTrash size={18} className="text-red-500" />
            <div>
              <h2 id="delete-group-title" className="text-sm font-semibold text-slate-800">Xóa nhóm chat?</h2>
              <p className="mt-1 text-[11px] text-slate-500">Bạn sẽ bỏ nhóm này khỏi danh sách.</p>
            </div>
          </div>
          <button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-400 hover:text-slate-700"><IconX size={18} /></button>
        </header>
        <div className="px-5 py-4">
          <p id="delete-group-description" className="break-words text-xs text-slate-600">Bạn có chắc muốn xóa nhóm <strong className="font-semibold text-slate-800">{group.name}</strong>?</p>
        </div>
        <footer className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3">
          <button type="button" onClick={onClose} className="rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-600">Hủy</button>
          <button type="button" onClick={onConfirm} className="rounded-md bg-[#406c89] px-3 py-2 text-xs font-medium text-white hover:bg-[#345870]">Xóa nhóm</button>
        </footer>
      </section>
    </div>
  );
}
