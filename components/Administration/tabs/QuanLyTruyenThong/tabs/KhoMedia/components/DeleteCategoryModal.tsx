'use client';

import { useEffect } from 'react';
import { IconAlertTriangle, IconX } from '@tabler/icons-react';

type Props = {
  open: boolean;
  categoryName: string;
  itemCount: number;
  onClose: () => void;
  onConfirm: () => void;
};

export default function DeleteCategoryModal({ open, categoryName, itemCount, onClose, onConfirm }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onMouseDown={onClose}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-category-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[340px] overflow-hidden rounded-lg bg-white shadow-xl"
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <h3 id="delete-category-title" className="font-serif text-sm font-bold text-slate-900">Xoá danh mục</h3>
          <button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-500 hover:text-slate-800"><IconX size={15} /></button>
        </header>

        <div className="flex gap-3 px-5 py-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-600"><IconAlertTriangle size={16} /></span>
          <div className="text-[11px] text-slate-600">
            <p>Bạn có chắc muốn xoá danh mục <span className="font-semibold text-slate-900">“{categoryName}”</span>?</p>
            {itemCount > 0 && (
              <p className="mt-1 text-[10px] text-slate-500">Danh mục đang có {itemCount.toLocaleString('vi-VN')} tài nguyên. Tài nguyên sẽ không bị xoá, chỉ gỡ khỏi danh mục.</p>
            )}
          </div>
        </div>

        <footer className="flex justify-end gap-2 px-5 pb-4">
          <button type="button" onClick={onClose} className="h-8 rounded-md border border-slate-300 px-3 text-[11px] text-slate-600 hover:bg-slate-50">Huỷ</button>
          <button
            type="button"
            onClick={() => { onConfirm(); onClose(); }}
            className="h-8 rounded-md bg-rose-600 px-3.5 text-[11px] font-semibold text-white hover:bg-rose-700"
          >
            Xoá
          </button>
        </footer>
      </div>
    </div>
  );
}
