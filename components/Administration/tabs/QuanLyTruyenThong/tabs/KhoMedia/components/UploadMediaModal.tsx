'use client';

import { useEffect, useRef, useState } from 'react';
import { IconUpload, IconX, IconFile } from '@tabler/icons-react';

export type UploadMediaPayload = {
  files: File[];
  name: string;
  categoryId: string;
  usage: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: UploadMediaPayload) => void;
  categories: { id: string; name: string }[];
  usageOptions?: string[];
};

const DEFAULT_USAGE = ['Nội bộ', 'Đối ngoại'];

export default function UploadMediaModal({ open, onClose, onSubmit, categories, usageOptions = DEFAULT_USAGE }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [usage, setUsage] = useState(usageOptions[0]);
  const [dragging, setDragging] = useState(false);

  // Reset form mỗi lần mở modal
  useEffect(() => {
    if (!open) return;
    setFiles([]);
    setName('');
    setCategoryId(categories[0]?.id ?? '');
    setUsage(usageOptions[0]);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Đóng bằng phím Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const pickFiles = (list: FileList | null) => {
    if (!list?.length) return;
    const arr = Array.from(list);
    setFiles(arr);
    if (!name) setName(arr[0].name.replace(/\.[^.]+$/, ''));
  };

  const canSubmit = files.length > 0 && name.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({ files, name: name.trim(), categoryId, usage });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onMouseDown={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-media-title"
        onSubmit={handleSubmit}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] overflow-hidden rounded-lg bg-white shadow-xl"
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <h3 id="upload-media-title" className="font-serif text-sm font-bold text-slate-900">Tải Media lên kho</h3>
          <button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-500 hover:text-slate-800"><IconX size={15} /></button>
        </header>

        <div className="space-y-3 px-5 py-4">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); pickFiles(e.dataTransfer.files); }}
            className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-md border border-dashed px-3 py-5 text-[10px] text-slate-600 transition ${dragging ? 'border-[#2f5a45] bg-[#e4ece7]' : 'border-slate-300 bg-[#fafaf5] hover:bg-[#f3f4ee]'}`}
          >
            <IconUpload size={16} className="text-slate-500" />
            {files.length === 0 ? (
              <span>Chọn tệp hình ảnh / video / tài liệu</span>
            ) : (
              <span className="inline-flex max-w-full items-center gap-1 truncate font-medium text-[#2f5a45]">
                <IconFile size={12} /> {files.length === 1 ? files[0].name : `${files.length} tệp đã chọn`}
              </span>
            )}
          </button>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
            className="hidden"
            onChange={(e) => pickFiles(e.target.files)}
          />

          <label className="block">
            <span className="text-[10px] text-slate-600">Tên tài nguyên</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Bộ ảnh nghiệm thu dự án..."
              className="mt-1 h-8 w-full rounded-md border border-slate-300 px-2.5 text-[11px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#2f5a45]"
            />
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="text-[10px] text-slate-600">Danh mục</span>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="mt-1 h-8 w-full rounded-md border border-slate-300 bg-white px-2 text-[11px] text-slate-700 outline-none focus:border-[#2f5a45]"
              >
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] text-slate-600">Quyền sử dụng</span>
              <select
                value={usage}
                onChange={(e) => setUsage(e.target.value)}
                className="mt-1 h-8 w-full rounded-md border border-slate-300 bg-white px-2 text-[11px] text-slate-700 outline-none focus:border-[#2f5a45]"
              >
                {usageOptions.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </label>
          </div>
        </div>

        <footer className="flex justify-end gap-2 px-5 pb-4">
          <button type="button" onClick={onClose} className="h-8 rounded-md border border-slate-300 px-3 text-[11px] text-slate-600 hover:bg-slate-50">Huỷ</button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="h-8 rounded-md bg-[#214a35] px-3.5 text-[11px] font-semibold text-white hover:bg-[#2b5c43] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Tải lên
          </button>
        </footer>
      </form>
    </div>
  );
}
