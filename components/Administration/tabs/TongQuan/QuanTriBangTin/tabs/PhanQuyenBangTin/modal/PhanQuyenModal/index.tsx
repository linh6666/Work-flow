"use client";

import { useState } from 'react';
import { IconPlus, IconShieldCheck, IconX } from '@tabler/icons-react';

export interface KhuVuc {
  ten: string;
  moTa: string;
  vaiTroXem: string[] | 'all';
  chiDinhRieng?: string[];
  vaiTroThaoTac: string[];
}

interface PhanQuyenModalProps {
  isOpen: boolean;
  khuVuc: KhuVuc | null;
  allRoles: string[];
  onClose: () => void;
  onSave: (khuVuc: KhuVuc) => void;
}

export default function PhanQuyenModal({ isOpen, khuVuc, allRoles, onClose, onSave }: PhanQuyenModalProps) {
  if (!isOpen || !khuVuc) return null;
  // key giúp form reset khi mở cho khu vực khác
  return <PhanQuyenForm key={khuVuc.ten} khuVuc={khuVuc} allRoles={allRoles} onClose={onClose} onSave={onSave} />;
}

function PhanQuyenForm({ khuVuc, allRoles, onClose, onSave }: Omit<PhanQuyenModalProps, 'isOpen' | 'khuVuc'> & { khuVuc: KhuVuc }) {
  const [xemTatCa, setXemTatCa] = useState(khuVuc.vaiTroXem === 'all');
  const [vaiTroXem, setVaiTroXem] = useState<string[]>(khuVuc.vaiTroXem === 'all' ? allRoles : khuVuc.vaiTroXem);
  const [vaiTroThaoTac, setVaiTroThaoTac] = useState<string[]>(khuVuc.vaiTroThaoTac);
  const [chiDinhRieng, setChiDinhRieng] = useState<string[]>(khuVuc.chiDinhRieng ?? []);
  const [email, setEmail] = useState('');

  const duocXem = (role: string) => xemTatCa || vaiTroXem.includes(role);

  const toggleXem = (role: string) => {
    if (vaiTroXem.includes(role)) {
      setVaiTroXem((l) => l.filter((r) => r !== role));
      // Không được xem thì cũng không được thao tác
      setVaiTroThaoTac((l) => l.filter((r) => r !== role));
    } else {
      setVaiTroXem((l) => [...l, role]);
    }
  };

  const toggleThaoTac = (role: string) =>
    setVaiTroThaoTac((l) => (l.includes(role) ? l.filter((r) => r !== role) : [...l, role]));

  const toggleXemTatCa = () => {
    if (xemTatCa) setVaiTroThaoTac((l) => l.filter((r) => vaiTroXem.includes(r)));
    setXemTatCa(!xemTatCa);
  };

  const emailHopLe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const themEmail = () => {
    const value = email.trim().toLowerCase();
    if (!emailHopLe || chiDinhRieng.includes(value)) return;
    setChiDinhRieng((l) => [...l, value]);
    setEmail('');
  };

  const luu = () => {
    onSave({
      ...khuVuc,
      vaiTroXem: xemTatCa ? 'all' : allRoles.filter((r) => vaiTroXem.includes(r)),
      vaiTroThaoTac: allRoles.filter((r) => vaiTroThaoTac.includes(r)),
      chiDinhRieng: chiDinhRieng.length ? chiDinhRieng : undefined,
    });
  };

  const checkboxCls = 'h-4 w-4 shrink-0 cursor-pointer accent-[#253f53] disabled:cursor-not-allowed';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-2 sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="phan-quyen-modal-title"
        className="flex max-h-[92vh] w-full max-w-[760px] flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl"
      >
        <header className="flex shrink-0 items-start justify-between gap-3 bg-[#253f53] px-5 py-3.5 text-white">
          <div className="flex items-start gap-2.5">
            <IconShieldCheck size={20} className="mt-0.5 text-[#c39a48]" />
            <div>
              <h2 id="phan-quyen-modal-title" className="font-semibold">Phân quyền — {khuVuc.ten}</h2>
              <p className="text-xs text-white/70">{khuVuc.moTa}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Đóng" className="rounded p-1 text-white/80 hover:bg-white/10 hover:text-white">
            <IconX size={18} />
          </button>
        </header>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div className="overflow-hidden rounded-lg border border-[#e3e9ed]">
            <table className="w-full text-sm">
              <thead className="bg-[#f4f6f8] text-xs text-slate-500">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Vai trò</th>
                  <th className="w-[90px] px-3 py-2 font-medium">Được xem</th>
                  <th className="w-[100px] px-3 py-2 font-medium">Được thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f4]">
                <tr className="bg-[#f8fafb]">
                  <td className="px-3 py-2 font-medium text-[#294559]">Tất cả vai trò</td>
                  <td className="px-3 py-2 text-center">
                    <input type="checkbox" aria-label="Tất cả vai trò được xem" checked={xemTatCa} onChange={toggleXemTatCa} className={checkboxCls} />
                  </td>
                  <td />
                </tr>
                {allRoles.map((role) => (
                  <tr key={role} className="hover:bg-[#f8fafb]">
                    <td className="px-3 py-1.5 text-slate-700">{role}</td>
                    <td className="px-3 py-1.5 text-center">
                      <input
                        type="checkbox"
                        aria-label={`${role} được xem`}
                        checked={duocXem(role)}
                        disabled={xemTatCa}
                        onChange={() => toggleXem(role)}
                        className={checkboxCls}
                      />
                    </td>
                    <td className="px-3 py-1.5 text-center">
                      <input
                        type="checkbox"
                        aria-label={`${role} được thao tác`}
                        checked={vaiTroThaoTac.includes(role)}
                        disabled={!duocXem(role)}
                        onChange={() => toggleThaoTac(role)}
                        className={checkboxCls}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <p className="text-sm font-medium text-[#294559]">Chỉ định riêng</p>
            <p className="text-xs text-slate-500">Thêm tài khoản cụ thể được xem khu vực này ngoài các vai trò đã chọn.</p>
            <div className="mt-2 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), themEmail())}
                placeholder="email@congty.com"
                className="min-w-0 flex-1 rounded-md border border-[#dbe3e8] px-3 py-1.5 text-sm outline-none focus:border-[#597286]"
              />
              <button
                type="button"
                onClick={themEmail}
                disabled={!emailHopLe}
                className="inline-flex items-center gap-1 rounded-md border border-[#dbe3e8] px-3 py-1.5 text-xs font-medium text-[#294559] hover:bg-[#f1f5f7] disabled:opacity-40"
              >
                <IconPlus size={14} />
                Thêm
              </button>
            </div>
            {chiDinhRieng.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {chiDinhRieng.map((e) => (
                  <span key={e} className="inline-flex items-center gap-1 rounded-full bg-[#e3eaf0] py-0.5 pl-2.5 pr-1 text-xs text-[#294559]">
                    {e}
                    <button
                      type="button"
                      aria-label={`Bỏ ${e}`}
                      onClick={() => setChiDinhRieng((l) => l.filter((x) => x !== e))}
                      className="rounded-full p-0.5 hover:bg-white/70"
                    >
                      <IconX size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-[#e3e9ed] bg-[#f8fafb] px-5 py-3">
          <p className="text-xs text-slate-500">
            Xem: {xemTatCa ? 'tất cả' : vaiTroXem.length} · Thao tác: {vaiTroThaoTac.length}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-lg border border-[#dbe3e8] bg-white px-4 py-1.5 text-sm text-slate-600 hover:bg-slate-50">
              Hủy
            </button>
            <button type="button" onClick={luu} className="rounded-lg bg-[#253f53] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#1d3343]">
              Lưu phân quyền
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}
