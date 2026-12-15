'use client';

import { useEffect, useState } from 'react';
import { IconBook, IconChevronDown, IconX } from '@tabler/icons-react';

export interface TaiLieu {
  ten: string;
  moTa: string;
  noiDung: string[];
}

interface ChiTietTriThucModalProps {
  isOpen: boolean;
  nhom: string;
  title: string;
  gioiThieu: string;
  taiLieu: TaiLieu[];
  onClose: () => void;
}

export default function ChiTietTriThucModal({ isOpen, nhom, title, gioiThieu, taiLieu, onClose }: ChiTietTriThucModalProps) {
  // Mục đầu tiên mở sẵn
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Đóng modal bằng phím Esc
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-2 sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="chi-tiet-tri-thuc-title"
        className="flex max-h-[92vh] w-full max-w-[1200px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Nút đóng, nằm ngoài banner và không cuộn theo nội dung */}
        <div className="flex shrink-0 justify-end px-3 pt-2 sm:px-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <IconX size={18} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 pt-1 sm:px-4 sm:pb-4">
          {/* Banner tiêu đề */}
          <div className="rounded-xl bg-[#253f53] px-4 py-4 text-white sm:px-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#cbd5dc]">{nhom}</p>
            <h2 id="chi-tiet-tri-thuc-title" className="mt-1 font-serif text-lg font-bold leading-tight sm:text-xl">
              {title}
            </h2>
            <p className="mt-1 text-xs text-[#dbe3e8]">{gioiThieu}</p>
          </div>

          {/* Danh sách nội dung dạng accordion */}
          <div className="mt-3 space-y-2">
            {taiLieu.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center text-xs text-slate-500">
                Chưa có nội dung nào trong mục này.
              </div>
            ) : (
              taiLieu.map((tl, i) => {
                const open = openIndex === i;
                return (
                  <div key={tl.ten} className="overflow-hidden rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center gap-3 px-3 py-3 text-left hover:bg-slate-50 sm:px-4"
                    >
                      <IconBook size={17} className="shrink-0 text-[#294559]" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-[#1f2d3a]">{tl.ten}</span>
                        <span className="block text-[11px] text-slate-500">{tl.moTa}</span>
                      </span>
                      <IconChevronDown
                        size={16}
                        className={`shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {open && (
                      <ul className="list-disc space-y-2 border-t border-slate-200 py-3 pl-8 pr-4 text-xs text-slate-700 sm:pl-9">
                        {tl.noiDung.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
