'use client';

import { useEffect, useRef, useState } from 'react';
import { IconX } from '@tabler/icons-react';

export type PlanCategory = 'noi-bo' | 'doi-ngoai' | 'su-kien' | 'vinh-danh';
export type PlanStatus = 'du-kien' | 'da-xac-nhan' | 'dang-thuc-hien' | 'hoan-thanh' | 'huy';

export type PlanFormValues = {
  title: string;
  category: PlanCategory;
  status: PlanStatus;
  startDate: string;
  endDate: string;
  time: string;
  channel: string;
  owner: string;
  location: string;
  note: string;
};

export const categoryOptions: { value: PlanCategory; label: string }[] = [
  { value: 'noi-bo', label: 'Nội bộ' },
  { value: 'doi-ngoai', label: 'Đối ngoại' },
  { value: 'su-kien', label: 'Chiến dịch & Sự kiện' },
  { value: 'vinh-danh', label: 'Vinh danh & Tổng kết' },
];

export const statusOptions: { value: PlanStatus; label: string }[] = [
  { value: 'du-kien', label: 'Dự kiến' },
  { value: 'da-xac-nhan', label: 'Đã xác nhận' },
  { value: 'dang-thuc-hien', label: 'Đang thực hiện' },
  { value: 'hoan-thanh', label: 'Hoàn thành' },
  { value: 'huy', label: 'Huỷ' },
];

type Props = {
  open: boolean;
  /** Ngày bắt đầu mặc định (yyyy-mm-dd) */
  defaultDate: string;
  onClose: () => void;
  onSubmit: (values: PlanFormValues) => void;
};

const emptyForm = (date: string): PlanFormValues => ({
  title: '', category: 'noi-bo', status: 'du-kien', startDate: date, endDate: '', time: '',
  channel: '', owner: '', location: '', note: '',
});

const inputCls =
  'mt-1.5 h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-[12px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#638475] focus:ring-2 focus:ring-[#638475]/20';
const labelCls = 'block text-[10px] text-slate-600';

export default function TaoKeHoachModal({ open, defaultDate, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<PlanFormValues>(() => emptyForm(defaultDate));
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setForm(emptyForm(defaultDate));
    requestAnimationFrame(() => titleRef.current?.focus());
  }, [open, defaultDate]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const set = <K extends keyof PlanFormValues>(key: K, value: PlanFormValues[K]) => setForm((f) => ({ ...f, [key]: value }));
  const endBeforeStart = form.endDate !== '' && form.endDate < form.startDate;
  const canSubmit = form.title.trim() !== '' && form.startDate !== '' && !endBeforeStart;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({ ...form, title: form.title.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onMouseDown={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="tao-ke-hoach-title"
        onSubmit={handleSubmit}
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[calc(100vh-2rem)] w-full max-w-[410px] overflow-y-auto rounded-lg bg-white shadow-xl"
      >
        <header className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
          <h3 id="tao-ke-hoach-title" className="font-serif text-[15px] font-bold text-slate-900">Tạo kế hoạch truyền thông</h3>
          <button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-500 hover:text-slate-800"><IconX size={15} /></button>
        </header>

        <div className="space-y-3 px-5 pt-4">
          <label className={labelCls}>Nội dung kế hoạch
            <input ref={titleRef} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Ví dụ: Bản tin MHV Tháng 12" className={inputCls} />
          </label>

          <div className="grid grid-cols-2 gap-2">
            <label className={labelCls}>Nhóm truyền thông
              <select value={form.category} onChange={(e) => set('category', e.target.value as PlanCategory)} className={inputCls}>
                {categoryOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
            <label className={labelCls}>Trạng thái
              <select value={form.status} onChange={(e) => set('status', e.target.value as PlanStatus)} className={inputCls}>
                {statusOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <label className={labelCls}>Ngày bắt đầu
              <input type="date" value={form.startDate} onChange={(e) => set('startDate', e.target.value)} className={inputCls} />
            </label>
            <label className={labelCls}>Ngày kết thúc
              <input type="date" value={form.endDate} min={form.startDate} onChange={(e) => set('endDate', e.target.value)} className={`${inputCls} ${endBeforeStart ? 'border-rose-400' : ''}`} />
            </label>
            <label className={labelCls}>Giờ
              <input type="time" value={form.time} onChange={(e) => set('time', e.target.value)} placeholder="09:00" className={inputCls} />
            </label>
          </div>
          {endBeforeStart && <p className="-mt-1 text-[10px] text-rose-600">Ngày kết thúc phải sau ngày bắt đầu.</p>}

          <div className="grid grid-cols-2 gap-2">
            <label className={labelCls}>Kênh truyền thông
              <input value={form.channel} onChange={(e) => set('channel', e.target.value)} placeholder="Bảng tin MHV / Fanpage..." className={inputCls} />
            </label>
            <label className={labelCls}>Người phụ trách
              <input value={form.owner} onChange={(e) => set('owner', e.target.value)} className={inputCls} />
            </label>
          </div>

          <label className={labelCls}>Địa điểm
            <input value={form.location} onChange={(e) => set('location', e.target.value)} className={inputCls} />
          </label>

          <label className={labelCls}>Ghi chú
            <textarea value={form.note} onChange={(e) => set('note', e.target.value)} rows={2} className={`${inputCls} h-auto resize-y py-2`} />
          </label>
        </div>

        <footer className="flex justify-end gap-2 px-5 py-4">
          <button type="button" onClick={onClose} className="rounded-md border border-slate-300 bg-white px-3 py-2 text-[11px] text-slate-700 hover:bg-slate-50">Huỷ</button>
          <button type="submit" disabled={!canSubmit} className="rounded-md bg-[#214a35] px-3 py-2 text-[11px] font-semibold text-white hover:bg-[#183d2d] disabled:cursor-not-allowed disabled:bg-[#8a9e93]">Lưu kế hoạch</button>
        </footer>
      </form>
    </div>
  );
}
