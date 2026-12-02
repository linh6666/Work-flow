"use client";

import React, { useState, useEffect } from 'react';
import { IconChevronDown } from '@tabler/icons-react';

export interface HangMucItem {
  id: string;
  tenHangMuc: string;
  soLuong: number;
  donVi: string;
  donGia: number;
}

interface HangMucGiaTriTabProps {
  tenDuAn?: string;
  setTenDuAn?: (v: string) => void;
  tyLe?: string;
  setTyLe?: (v: string) => void;
  kichThuoc?: string;
  setKichThuoc?: (v: string) => void;
  subtotal?: number;
  setSubtotal?: (v: number) => void;
  vatPercent?: number;
  setVatPercent?: (v: number) => void;
  diaChiGiaoHang?: string;
  setDiaChiGiaoHang?: (v: string) => void;
  trangThai?: string;
  setTrangThai?: (v: string) => void;
  [key: string]: any;
}

export default function HangMucGiaTriTab({
  tenDuAn: propTenDuAn,
  setTenDuAn: propSetTenDuAn,
  tyLe: propTyLe,
  setTyLe: propSetTyLe,
  kichThuoc: propKichThuoc,
  setKichThuoc: propSetKichThuoc,
  subtotal: propSubtotal,
  setSubtotal: propSetSubtotal,
  vatPercent: propVatPercent,
  setVatPercent: propSetVatPercent,
  diaChiGiaoHang: propDiaChiGiaoHang,
  setDiaChiGiaoHang: propSetDiaChiGiaoHang,
  trangThai: propTrangThai,
  setTrangThai: propSetTrangThai,
}: HangMucGiaTriTabProps) {
  const [tenMoHinhDuAn, setTenMoHinhDuAn] = useState(propTenDuAn || '');
  const [tyLe, setTyLe] = useState(propTyLe || '1/800');
  const [kichThuoc, setKichThuoc] = useState(propKichThuoc || '2650X1900MM');
  const [localDiaChiGiaoHang, setLocalDiaChiGiaoHang] = useState('');
  const [giaTriTruocThue, setGiaTriTruocThue] = useState<string>(
    propSubtotal && propSubtotal > 0 ? String(propSubtotal) : ''
  );
  const [vatPercent, setVatPercent] = useState<number>(propVatPercent || 8);
  const [localTrangThai, setLocalTrangThai] = useState('Bản nháp');

  const diaChiGiaoHang = propDiaChiGiaoHang !== undefined ? propDiaChiGiaoHang : localDiaChiGiaoHang;
  const setDiaChiGiaoHang = (val: string) => {
    setLocalDiaChiGiaoHang(val);
    propSetDiaChiGiaoHang?.(val);
  };
  const trangThai = propTrangThai !== undefined ? propTrangThai : localTrangThai;
  const setTrangThai = (val: string) => {
    setLocalTrangThai(val);
    propSetTrangThai?.(val);
  };

  useEffect(() => {
    if (propTenDuAn !== undefined) setTenMoHinhDuAn(propTenDuAn);
  }, [propTenDuAn]);

  useEffect(() => {
    if (propTyLe !== undefined) setTyLe(propTyLe);
  }, [propTyLe]);

  useEffect(() => {
    if (propKichThuoc !== undefined) setKichThuoc(propKichThuoc);
  }, [propKichThuoc]);

  useEffect(() => {
    if (propVatPercent !== undefined) setVatPercent(propVatPercent);
  }, [propVatPercent]);

  useEffect(() => {
    if (propSubtotal !== undefined) {
      setGiaTriTruocThue(propSubtotal > 0 ? String(propSubtotal) : '');
    }
  }, [propSubtotal]);

  // Helper calculations
  const giaTriTruocThueNum = Number(giaTriTruocThue) || 0;
  const tienVat = (giaTriTruocThueNum * vatPercent) / 100;
  const tongSauThue = giaTriTruocThueNum + tienVat;

  const handleGiaTriTruocThueChange = (raw: string) => {
    const cleaned = raw.replace(/^0+(?=\d)/, '');
    setGiaTriTruocThue(cleaned);
    propSetSubtotal?.(Number(cleaned) || 0);
  };

  const handleTenMoHinhChange = (val: string) => {
    setTenMoHinhDuAn(val);
    if (propSetTenDuAn) propSetTenDuAn(val);
  };

  const handleTyLeChange = (val: string) => {
    setTyLe(val);
    if (propSetTyLe) propSetTyLe(val);
  };

  const handleKichThuocChange = (val: string) => {
    setKichThuoc(val);
    if (propSetKichThuoc) propSetKichThuoc(val);
  };

  const handleVatChange = (val: number) => {
    setVatPercent(val);
    if (propSetVatPercent) propSetVatPercent(val);
  };

  return (
    <div className="space-y-4 animate-fade-in text-xs text-slate-700">
      {/* FIELD 2: Tên mô hình / dự án */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700">
          Tên mô hình / dự án <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={tenMoHinhDuAn}
          onChange={(e) => handleTenMoHinhChange(e.target.value)}
          className="w-full text-xs bg-[#f8fafc]/90 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all"
        />
      </div>

      {/* FIELD 3: Tỷ lệ & Kích thước (2 Columns) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">
            Tỷ lệ
          </label>
          <input
            type="text"
            value={tyLe}
            onChange={(e) => handleTyLeChange(e.target.value)}
            placeholder="1/800"
            className="w-full text-xs bg-[#f8fafc]/90 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all font-mono"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">
            Kích thước
          </label>
          <input
            type="text"
            value={kichThuoc}
            onChange={(e) => handleKichThuocChange(e.target.value)}
            placeholder="2650X1900MM"
            className="w-full text-xs bg-[#f8fafc]/90 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all font-mono"
          />
        </div>
      </div>

      {/* FIELD 4: Địa chỉ giao hàng / lắp đặt */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700">
          Địa chỉ giao hàng / lắp đặt
        </label>
        <input
          type="text"
          value={diaChiGiaoHang}
          onChange={(e) => setDiaChiGiaoHang(e.target.value)}
          className="w-full text-xs bg-[#f8fafc]/90 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all"
        />
      </div>

      {/* FIELD 5: SECTION BẢNG TÍNH GIÁ TRỊ */}
      <div className="bg-[#f8fafc]/80 border border-slate-200/80 rounded-2xl p-4 sm:p-5 space-y-3">
        
        {/* Row 2 Columns: Giá trị HĐ (trước thuế) & VAT (%) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              Giá trị HĐ (trước thuế)
            </label>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={giaTriTruocThue}
              onChange={(e) => handleGiaTriTruocThueChange(e.target.value)}
              className="w-full text-xs bg-white border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all font-mono"
            />
            <div className="text-[11px] text-slate-400 font-normal pt-0.5">
              Tiền VAT: {tienVat.toLocaleString('vi-VN')}đ
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              VAT (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={vatPercent}
              onChange={(e) => handleVatChange(parseFloat(e.target.value) || 0)}
              className="w-full text-xs bg-white border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all font-mono"
            />
          </div>
        </div>

        {/* Total Summary Row */}
        <div className="border-t border-slate-200/70 pt-3 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">
            Tổng giá trị HĐ (sau thuế)
          </span>
          <span className="text-sm sm:text-base font-extrabold text-[#406c89]">
            {tongSauThue.toLocaleString('vi-VN')}đ
          </span>
        </div>

      </div>

      {/* FIELD 6: Trạng thái */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700">
          Trạng thái
        </label>
        <div className="relative">
          <select
            value={trangThai}
            onChange={(e) => setTrangThai(e.target.value)}
            className="w-full text-xs bg-white border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] appearance-none cursor-pointer pr-9"
          >
            <option value="Bản nháp">Bản nháp</option>
            <option value="Chờ duyệt">Chờ duyệt</option>
            <option value="Đã duyệt">Đã duyệt</option>
            <option value="Đang thực hiện">Đang thực hiện</option>
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <IconChevronDown size={16} />
          </div>
        </div>
      </div>

    </div>
  );
}
