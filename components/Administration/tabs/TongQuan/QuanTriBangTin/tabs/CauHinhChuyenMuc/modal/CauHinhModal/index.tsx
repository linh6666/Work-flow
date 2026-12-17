"use client";

import { useState, type ReactNode } from 'react';
import { IconX } from '@tabler/icons-react';
import type { ChuyenMuc } from '../../../../data';

export const VAI_TRO = [
  'Quản trị hệ thống',
  'Giám đốc',
  'Phó GĐ Kinh doanh – Hành chính',
  'Phó GĐ Kỹ thuật',
  'Giám đốc dự án',
  'Quản lý kinh doanh',
  'Nhân viên Kinh doanh',
  'Quản lý nhân sự',
  'Nhân viên hành chính',
  'Nhân viên Kho',
  'QLDA Phòng Khai triển',
  'QLDA Phòng Công nghệ & Thiết kế',
  'QLDA Phòng Cắt',
  'QLDA Phòng Ghép',
  'QLDA Phòng Mộc Sơn',
  'QLDA Phòng Điện',
  'QLDA Phòng Cảnh Quan',
];

export const PHAM_VI = ['Toàn thể nhân sự', 'Theo phòng ban', 'Theo dự án', 'Ban Giám đốc'];
export const MAU_BAI = ['Thông báo', 'Bản tin dự án', 'Vinh danh', 'Con người', 'Sự kiện', 'Kiến thức', 'Sáng kiến', 'Chia sẻ', 'Quy trình', 'Khảo sát'];

export interface CauHinh {
  canDuyet: boolean;
  binhLuan: boolean;
  xacNhanDoc: boolean;
  nguoiTao: string[];
  nguoiDuyet: string[];
  phamVi: string;
  mauBai: string;
  luuTruThang: number;
  choPhepGhim: boolean;
}

interface CauHinhModalProps {
  isOpen: boolean;
  chuyenMuc: ChuyenMuc | null;
  cauHinh: CauHinh | null;
  onClose: () => void;
  onSave: (ma: string, cauHinh: CauHinh) => void;
}

export default function CauHinhModal({ isOpen, chuyenMuc, cauHinh, onClose, onSave }: CauHinhModalProps) {
  if (!isOpen || !chuyenMuc || !cauHinh) return null;
  // key giúp form reset khi mở cho chuyên mục khác
  return <CauHinhForm key={chuyenMuc.ma} chuyenMuc={chuyenMuc} cauHinh={cauHinh} onClose={onClose} onSave={onSave} />;
}

const fieldCls =
  'h-11 w-full rounded-lg border border-[#dbe3e8] bg-white px-3 text-[15px] text-slate-700 outline-none focus:border-[#597286]';

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-sm text-[#294559]">{children}</p>;
}

function RoleList({
  name,
  value,
  onChange,
  disabled,
}: {
  name: string;
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}) {
  const toggle = (role: string) => onChange(value.includes(role) ? value.filter((r) => r !== role) : [...value, role]);

  return (
    <div
      role="group"
      aria-label={name}
      className={`max-h-[156px] overflow-y-auto rounded-lg border border-[#dbe3e8] px-2.5 py-2 ${disabled ? 'bg-slate-50 opacity-60' : 'bg-white'}`}
    >
      <div className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
        {VAI_TRO.map((role) => (
          <label key={role} className={`flex items-center gap-2 py-0.5 text-[13px] text-slate-700 ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
            <input
              type="checkbox"
              checked={value.includes(role)}
              disabled={disabled}
              onChange={() => toggle(role)}
              className="h-4 w-4 shrink-0 accent-[#47627a]"
            />
            {role}
          </label>
        ))}
      </div>
    </div>
  );
}

function CauHinhForm({
  chuyenMuc,
  cauHinh,
  onClose,
  onSave,
}: Omit<CauHinhModalProps, 'isOpen' | 'chuyenMuc' | 'cauHinh'> & { chuyenMuc: ChuyenMuc; cauHinh: CauHinh }) {
  const [form, setForm] = useState<CauHinh>(cauHinh);

  const set = <K extends keyof CauHinh>(key: K, value: CauHinh[K]) => setForm((f) => ({ ...f, [key]: value }));

  const luu = () =>
    onSave(chuyenMuc.ma, {
      ...form,
      // Giữ thứ tự vai trò ổn định
      nguoiTao: VAI_TRO.filter((r) => form.nguoiTao.includes(r)),
      nguoiDuyet: VAI_TRO.filter((r) => form.nguoiDuyet.includes(r)),
      luuTruThang: Math.max(1, form.luuTruThang || 1),
    });

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-2 sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="cau-hinh-modal-title"
        className="flex max-h-[92vh] w-full max-w-[560px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
      >
        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-[#e3e9ed] px-5 pb-3.5 pt-4">
          <div>
            <h2 id="cau-hinh-modal-title" className="font-serif text-xl font-semibold text-[#253f53]">
              Cấu hình chuyên mục · {chuyenMuc.ten}
            </h2>
            <p className="mt-1 text-xs text-[#a7864b]">Thiết lập quyền tạo bài, quyền duyệt và phạm vi hiển thị</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Đóng" className="-mr-1 rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700">
            <IconX size={18} />
          </button>
        </header>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
          <div>
            <Label>Người được tạo bài</Label>
            <RoleList name="Người được tạo bài" value={form.nguoiTao} onChange={(v) => set('nguoiTao', v)} />
          </div>

          <div>
            <Label>
              Người được phê duyệt
              {!form.canDuyet && <span className="ml-2 text-xs text-slate-400">(chuyên mục không cần duyệt)</span>}
            </Label>
            <RoleList
              name="Người được phê duyệt"
              value={form.nguoiDuyet}
              onChange={(v) => set('nguoiDuyet', v)}
              disabled={!form.canDuyet}
            />
          </div>

          <div className="grid gap-x-3 gap-y-5 sm:grid-cols-2">
            <label className="block">
              <Label>Phạm vi hiển thị mặc định</Label>
              <select className={fieldCls} value={form.phamVi} onChange={(e) => set('phamVi', e.target.value)}>
                {PHAM_VI.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>

            <label className="block">
              <Label>Mẫu bài mặc định</Label>
              <select className={fieldCls} value={form.mauBai} onChange={(e) => set('mauBai', e.target.value)}>
                {MAU_BAI.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>

            <label className="block">
              <Label>Thời gian lưu trữ (tháng)</Label>
              <input
                type="number"
                min={1}
                className={fieldCls}
                value={form.luuTruThang}
                onChange={(e) => set('luuTruThang', Number(e.target.value))}
              />
            </label>

            <label className="flex cursor-pointer items-center gap-2 self-end pb-3 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.choPhepGhim}
                onChange={() => set('choPhepGhim', !form.choPhepGhim)}
                className="h-4 w-4 accent-[#47627a]"
              />
              Cho phép ghim bài viết
            </label>
          </div>
        </div>

        <footer className="flex shrink-0 justify-end gap-2 border-t border-[#e3e9ed] px-5 py-3">
          <button type="button" onClick={onClose} className="rounded-lg border border-[#dbe3e8] bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
            Hủy
          </button>
          <button type="button" onClick={luu} className="rounded-lg bg-[#47627a] px-4 py-2 text-sm font-medium text-white hover:bg-[#3b5267]">
            Lưu cấu hình
          </button>
        </footer>
      </section>
    </div>
  );
}
