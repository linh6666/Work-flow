'use client';

import { useEffect, useRef, useState } from 'react';
import { IconX } from '@tabler/icons-react';

export type CategoryFormValues = { name: string; order: number };

type Props = {
  open: boolean;
  mode?: 'create' | 'edit';
  /** Tên hiện tại; để trống khi thêm danh mục mới */
  initialName?: string;
  initialOrder?: number;
  /** Mã danh mục; khi thêm mới sẽ tự sinh từ tên */
  code?: string;
  onClose: () => void;
  onSubmit: (values: CategoryFormValues) => void;
};

export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const inputCls =
  'mt-1.5 h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-[12px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#6b8aa3] focus:ring-2 focus:ring-[#6b8aa3]/20';

export default function EditCategoryModal({
  open, mode = 'edit', initialName = '', initialOrder = 0, code, onClose, onSubmit,
}: Props) {
  const [name, setName] = useState(initialName);
  const [order, setOrder] = useState(String(initialOrder));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setName(initialName);
    setOrder(String(initialOrder));
    requestAnimationFrame(() => inputRef.current?.select());
  }, [open, initialName, initialOrder]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = name.trim();
  const orderNum = Number.parseInt(order, 10);
  const orderValid = Number.isFinite(orderNum) && orderNum >= 0;
  const changed = mode === 'create' || trimmed !== initialName.trim() || orderNum !== initialOrder;
  const canSubmit = trimmed !== '' && orderValid && changed;
  const displayCode = mode === 'create' ? slugify(trimmed) : code;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({ name: trimmed, order: orderNum });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onMouseDown={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-category-title"
        onSubmit={handleSubmit}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[306px] overflow-hidden rounded-lg bg-white shadow-xl"
      >
        <header className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
          <h3 id="edit-category-title" className="font-serif text-[15px] font-bold text-slate-900">
            {mode === 'create' ? 'Thêm danh mục' : 'Sửa danh mục'}
          </h3>
          <button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-500 hover:text-slate-800"><IconX size={15} /></button>
        </header>

        <div className="space-y-3 px-5 pt-4">
          <label className="block">
            <span className="text-[10px] text-slate-600">Tên danh mục</span>
            <input
              ref={inputRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Thương hiệu MHV"
              className={inputCls}
            />
          </label>

          <label className="block">
            <span className="text-[10px] text-slate-600">Thứ tự hiển thị</span>
            <input
              type="number"
              min={0}
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className={inputCls}
            />
          </label>

          <p className="text-[10px] text-slate-500">Mã danh mục: {displayCode || '—'}</p>
        </div>

        <footer className="flex justify-end gap-2 px-5 pb-5 pt-4">
          <button type="button" onClick={onClose} className="h-8 rounded-md border border-slate-300 px-3 text-[11px] text-slate-600 hover:bg-slate-50">Hủy</button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="h-8 rounded-md bg-[#214a35] px-3.5 text-[11px] font-semibold text-white hover:bg-[#2b5c43] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {mode === 'create' ? 'Thêm' : 'Lưu'}
          </button>
        </footer>
      </form>
    </div>
  );
}
