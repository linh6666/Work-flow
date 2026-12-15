'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { IconBulb, IconChevronDown, IconDeviceFloppy } from '@tabler/icons-react';
import NewsHubHeader from '../components/NewsHubHeader';

const PHONG_BAN = ['Sản xuất', 'Thiết kế', 'Kỹ thuật', 'Kinh doanh', 'Kế toán', 'Hành chính - Nhân sự', 'Kho vận'];

type SangKien = {
  id: number;
  ten: string;
  phongBan: string;
  duAn: string;
  truoc: number;
  sau: number;
  soLuong: number;
  chiPhi: number;
  noiDung: string;
  tyLe: number;
  gioTietKiem: number;
  giaTri: number;
};

const toNum = (v: string) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const fmt = (n: number) => n.toLocaleString('vi-VN', { maximumFractionDigits: 1 });

const inputCls =
  'h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-base sm:h-9 sm:text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#4f7f6a] focus:outline-none focus:ring-1 focus:ring-[#4f7f6a]';

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export default function NganHangSangKien() {
  const [ten, setTen] = useState('');
  const [phongBan, setPhongBan] = useState('');
  const [duAn, setDuAn] = useState('');
  const [truoc, setTruoc] = useState('40');
  const [sau, setSau] = useState('28');
  const [soLuong, setSoLuong] = useState('500');
  const [chiPhi, setChiPhi] = useState('80000');
  const [noiDung, setNoiDung] = useState('');
  const [list, setList] = useState<SangKien[]>([]);

  const calc = useMemo(() => {
    const t = toNum(truoc);
    const s = toNum(sau);
    const sl = toNum(soLuong);
    const cp = toNum(chiPhi);
    const giam = Math.max(t - s, 0);
    const tyLe = t > 0 ? (giam / t) * 100 : 0;
    const gioTietKiem = (giam * sl) / 60;
    return { t, s, sl, cp, tyLe, gioTietKiem, giaTri: gioTietKiem * cp };
  }, [truoc, sau, soLuong, chiPhi]);

  const maxTime = Math.max(calc.t, calc.s, 1);
  const canSave = ten.trim() !== '' && phongBan !== '' && calc.t > 0;

  const handleSave = () => {
    if (!canSave) return;
    setList((prev) => [
      {
        id: Date.now(),
        ten: ten.trim(),
        phongBan,
        duAn: duAn.trim(),
        truoc: calc.t,
        sau: calc.s,
        soLuong: calc.sl,
        chiPhi: calc.cp,
        noiDung: noiDung.trim(),
        tyLe: calc.tyLe,
        gioTietKiem: calc.gioTietKiem,
        giaTri: calc.giaTri,
      },
      ...prev,
    ]);
    setTen('');
    setDuAn('');
    setNoiDung('');
  };

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#f4f6f8] px-4 sm:px-5">
      {/* Header + tabs dính trên cùng khi cuộn; nằm chung vùng cuộn để cùng chiều rộng với nội dung */}
      <div className="sticky top-0 z-20 bg-[#f4f6f8] pb-3 pt-3 sm:pt-4">
        <div className="mx-auto max-w-[1600px] space-y-3">
          <NewsHubHeader />
        </div>
      </div>

      <div className="pb-3 sm:pb-4">
      <div className="mx-auto max-w-[1600px]">
        <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
          <div className="mb-4 flex items-start gap-3">
            <IconBulb size={18} className="mt-1.5 text-slate-700" />
            <div>
              <h1 className="font-serif text-sm sm:text-base font-bold tracking-wide text-[#1f2d3a]">NGÂN HÀNG SÁNG KIẾN – MHV INNOVATION</h1>
              <p className="text-[11px] text-slate-500">Ghi nhận và đánh giá hiệu quả của từng sáng kiến cải tiến</p>
            </div>
          </div>

          {/* Form đánh giá */}
          <div className="rounded-xl border border-slate-200 p-3 sm:p-4">
            <h2 className="font-serif text-sm font-bold text-[#1f2d3a]">Đánh giá hiệu quả sáng kiến</h2>
            <p className="mb-4 text-[11px] text-slate-500">Công cụ tính thử hiệu quả cải tiến năng suất</p>

            <div className="grid grid-cols-1 gap-x-2 gap-y-3 md:grid-cols-2">
              <Field label="Tên sáng kiến">
                <input className={inputCls} value={ten} onChange={(e) => setTen(e.target.value)} placeholder="VD: Giảm thao tác lắp ráp chi tiết" />
              </Field>
              <Field label="Phòng ban">
                <div className="relative">
                  <select
                    className={`${inputCls} appearance-none pr-8`}
                    value={phongBan}
                    onChange={(e) => setPhongBan(e.target.value)}
                  >
                    <option value="">Chưa chọn</option>
                    {PHONG_BAN.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <IconChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
              </Field>
              <Field label="Dự án / bộ phận áp dụng">
                <input className={inputCls} value={duAn} onChange={(e) => setDuAn(e.target.value)} placeholder="Tên dự án hoặc công đoạn" />
              </Field>
              <Field label="Thời gian trước cải tiến (phút/SP)">
                <input type="number" min={0} className={inputCls} value={truoc} onChange={(e) => setTruoc(e.target.value)} />
              </Field>
              <Field label="Thời gian sau cải tiến (phút/SP)">
                <input type="number" min={0} className={inputCls} value={sau} onChange={(e) => setSau(e.target.value)} />
              </Field>
              <Field label="Số lượng sản phẩm áp dụng">
                <input type="number" min={0} className={inputCls} value={soLuong} onChange={(e) => setSoLuong(e.target.value)} />
              </Field>
              <Field label="Chi phí nhân công (đ/giờ)">
                <input type="number" min={0} className={inputCls} value={chiPhi} onChange={(e) => setChiPhi(e.target.value)} />
              </Field>
              <div className="hidden md:block" />
              <div className="md:col-span-2">
                <Field label="Nội dung / cách làm mới">
                  <textarea
                    rows={3}
                    className={`${inputCls} h-auto resize-y py-2 sm:h-auto`}
                    value={noiDung}
                    onChange={(e) => setNoiDung(e.target.value)}
                    placeholder="Mô tả ngắn gọn phương pháp cải tiến"
                  />
                </Field>
              </div>
            </div>

            {/* Kết quả */}
            <div className="mt-3 grid grid-cols-1 gap-2 rounded-md bg-slate-50 px-3 py-3 text-xs text-slate-600 sm:grid-cols-2 lg:grid-cols-3">
              <p>
                Tỷ lệ giảm thời gian: <span className="whitespace-nowrap text-base font-bold text-[#2f6b4f]">{fmt(calc.tyLe)}%</span>
              </p>
              <p>
                Giờ công tiết kiệm: <span className="whitespace-nowrap text-base font-bold text-slate-800">{fmt(calc.gioTietKiem)} giờ</span>
              </p>
              <p>
                Giá trị giờ công tiết kiệm ước tính:{' '}
                <span className="whitespace-nowrap text-base font-bold text-[#2f6b4f]">{Math.round(calc.giaTri).toLocaleString('vi-VN')} đ</span>
              </p>
            </div>

            {/* Thanh so sánh */}
            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-slate-500">
                  <span>Trước cải tiến</span>
                  <span>{fmt(calc.t)} phút/SP</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-[#7a8796] transition-all" style={{ width: `${(calc.t / maxTime) * 100}%` }} />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-slate-500">
                  <span>Sau cải tiến</span>
                  <span>{fmt(calc.s)} phút/SP</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-[#4f7f6a] transition-all" style={{ width: `${(calc.s / maxTime) * 100}%` }} />
                </div>
              </div>
            </div>

            <p className="mt-3 text-[10px] text-slate-500">
              Chưa tính chi phí triển khai sáng kiến, vật liệu, chất lượng và các chi phí phát sinh. Giá trị giờ công không đồng nghĩa với khoản tiền mặt thực tế tiết kiệm được.
            </p>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleSave}
                disabled={!canSave}
                className="inline-flex w-full items-center justify-center gap-1.5 sm:w-auto rounded-md bg-[#4f7f6a] px-3 py-2 text-xs font-medium text-white hover:bg-[#426b59] disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                <IconDeviceFloppy size={15} />
                Lưu sáng kiến
              </button>
            </div>
          </div>

          {/* Danh sách sáng kiến */}
          <div className="mt-3">
            {list.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-8 text-center">
                <IconBulb size={20} className="text-slate-500" />
                <p className="mt-2 text-sm text-slate-700">Chưa có sáng kiến nào được gửi</p>
                <p className="text-[11px] text-slate-500">Sáng kiến đầu tiên sẽ xuất hiện tại đây.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {list.map((sk) => (
                  <div key={sk.id} className="rounded-xl border border-slate-200 p-3 sm:p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#1f2d3a]">{sk.ten}</p>
                        <p className="text-[11px] text-slate-500">
                          {sk.phongBan}
                          {sk.duAn && ` · ${sk.duAn}`}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#e6f0eb] px-2 py-0.5 text-[11px] font-semibold text-[#2f6b4f]">-{fmt(sk.tyLe)}%</span>
                    </div>
                    {sk.noiDung && <p className="mt-2 text-xs text-slate-600">{sk.noiDung}</p>}
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-slate-500">
                      <span>{fmt(sk.truoc)} → {fmt(sk.sau)} phút/SP</span>
                      <span>{sk.soLuong.toLocaleString('vi-VN')} SP</span>
                      <span>Tiết kiệm {fmt(sk.gioTietKiem)} giờ</span>
                      <span className="font-semibold text-[#2f6b4f]">{Math.round(sk.giaTri).toLocaleString('vi-VN')} đ</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
      </div>
    </div>
  );
}
