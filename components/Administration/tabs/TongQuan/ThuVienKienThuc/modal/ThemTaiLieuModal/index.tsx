'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { IconChevronDown, IconUpload, IconX } from '@tabler/icons-react';

export const TRANG_THAI_OPTIONS = ['Đang hiệu lực', 'Dự thảo', 'Hết hiệu lực'] as const;

export interface TaiLieuMoi {
  danhMuc: string;
  ten: string;
  ma: string;
  phienBan: string;
  ngayHieuLuc: string;
  nguoiBanHanh: string;
  nguoiCapNhat: string;
  trangThai: string;
  phamVi: string;
  noiDung: string;
  tep: File | null;
}

interface ThemTaiLieuModalProps {
  isOpen: boolean;
  /** Danh mục tài liệu, hiển thị sau tiêu đề "Thêm tài liệu · ..." */
  danhMuc?: string;
  onClose: () => void;
  onSubmit: (data: TaiLieuMoi) => void;
}

const inputCls =
  'h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-base text-slate-700 placeholder:text-slate-400 focus:border-[#294559] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#294559] sm:h-9 sm:text-sm';

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export default function ThemTaiLieuModal({ isOpen, danhMuc = 'Quy trình quản lý chung', onClose, onSubmit }: ThemTaiLieuModalProps) {
  const [ten, setTen] = useState('');
  const [ma, setMa] = useState('');
  const [phienBan, setPhienBan] = useState('1.0');
  const [ngayHieuLuc, setNgayHieuLuc] = useState('');
  const [nguoiBanHanh, setNguoiBanHanh] = useState('');
  const [nguoiCapNhat, setNguoiCapNhat] = useState('');
  const [trangThai, setTrangThai] = useState<string>(TRANG_THAI_OPTIONS[0]);
  const [phamVi, setPhamVi] = useState('');
  const [noiDung, setNoiDung] = useState('');
  const [tep, setTep] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Đóng modal bằng phím Esc
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canSubmit = ten.trim() !== '';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({
      danhMuc,
      ten: ten.trim(),
      ma: ma.trim(),
      phienBan: phienBan.trim(),
      ngayHieuLuc,
      nguoiBanHanh: nguoiBanHanh.trim(),
      nguoiCapNhat: nguoiCapNhat.trim(),
      trangThai,
      phamVi: phamVi.trim(),
      noiDung: noiDung.trim(),
      tep,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-2 sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="them-tai-lieu-title"
        onSubmit={handleSubmit}
        className="relative flex max-h-[92vh] w-full max-w-[560px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-2 top-2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <IconX size={16} />
        </button>

        {/* Tiêu đề */}
        <header className="shrink-0 border-b border-slate-200 py-4 pl-5 pr-10">
          <h2 id="them-tai-lieu-title" className="font-serif text-base font-bold leading-snug text-[#1f2d3a] sm:text-lg">
            Thêm tài liệu · {danhMuc}
          </h2>
          <p className="mt-1 text-[11px] text-slate-500">
            Mỗi tài liệu cần mã, phiên bản, ngày hiệu lực, người ban hành và phạm vi áp dụng
          </p>
        </header>

        {/* Nội dung form */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5">
          <Field label="Tên tài liệu">
            <input className={inputCls} value={ten} onChange={(e) => setTen(e.target.value)} placeholder="VD: Quy trình nghiệm thu sản phẩm" />
          </Field>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Field label="Mã tài liệu">
              <input className={inputCls} value={ma} onChange={(e) => setMa(e.target.value)} placeholder="QT-001" />
            </Field>
            <Field label="Phiên bản">
              <input className={inputCls} value={phienBan} onChange={(e) => setPhienBan(e.target.value)} />
            </Field>
            <Field label="Ngày hiệu lực">
              <input type="date" className={inputCls} value={ngayHieuLuc} onChange={(e) => setNgayHieuLuc(e.target.value)} />
            </Field>
          </div>

          {/* items-end để ô nhập thẳng hàng khi nhãn dài xuống dòng */}
          <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-3">
            <Field label="Người ban hành">
              <input className={inputCls} value={nguoiBanHanh} onChange={(e) => setNguoiBanHanh(e.target.value)} />
            </Field>
            <Field label="Người chịu trách nhiệm cập nhật">
              <input className={inputCls} value={nguoiCapNhat} onChange={(e) => setNguoiCapNhat(e.target.value)} />
            </Field>
            <Field label="Trạng thái">
              <div className="relative">
                <select className={`${inputCls} appearance-none pr-8`} value={trangThai} onChange={(e) => setTrangThai(e.target.value)}>
                  {TRANG_THAI_OPTIONS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <IconChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
              </div>
            </Field>
          </div>

          <Field label="Phạm vi áp dụng">
            <input className={inputCls} value={phamVi} onChange={(e) => setPhamVi(e.target.value)} placeholder="VD: Toàn công ty / Phòng Ghép" />
          </Field>

          <Field label="Nội dung / tóm tắt">
            <textarea
              rows={4}
              className={`${inputCls} h-auto resize-y py-2 sm:h-auto`}
              value={noiDung}
              onChange={(e) => setNoiDung(e.target.value)}
            />
          </Field>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-700">Tệp đính kèm</span>
            <input ref={fileRef} type="file" className="hidden" onChange={(e) => setTep(e.target.files?.[0] ?? null)} />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:border-slate-400 hover:bg-slate-100"
            >
              <IconUpload size={14} className="shrink-0" />
              <span className="truncate">{tep ? tep.name : 'Chọn tệp tài liệu'}</span>
            </button>
            {tep && (
              <button
                type="button"
                onClick={() => {
                  setTep(null);
                  if (fileRef.current) fileRef.current.value = '';
                }}
                aria-label="Bỏ tệp"
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <IconX size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Nút thao tác */}
        <footer className="flex shrink-0 justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-[#1f2d3a] hover:bg-slate-50"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-md bg-[#253f53] px-4 py-2 text-xs font-medium text-white hover:bg-[#1d3343] disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            Lưu tài liệu
          </button>
        </footer>
      </form>
    </div>
  );
}
