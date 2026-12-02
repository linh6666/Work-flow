"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  IconX,
  IconSignature,
  IconClipboardList,
  IconCoin,
  IconCreditCard,
  IconFileText,
  IconPaperclip,
  IconArrowRight,
  IconDownload,
  IconUpload,
  IconChevronDown,
  IconCheck
} from '@tabler/icons-react';
import { getQuotationList, getQuotationById, QuotationRecord } from '@/api/apiGetQuotation';
import { getContractTemplates, ContractTemplateEntity } from '@/api/apiContractTemplate';

import ThongTinChungTab, { CustomerDetailsPayload } from './tabs/ThongTinChung';
import HangMucGiaTriTab, { HangMucItem } from './tabs/HangMucGiaTri';
import TinhTienThanhToanTab, { PaymentStage, DEFAULT_PAYMENT_STAGES } from './tabs/TinhTienThanhToan';
import DieuKhoanThanhToanTab from './tabs/DieuKhoanThanhToan';
import HoSoKemTheoTab from './tabs/HoSoKemTheo';
import { getContractById, ContractPayload } from '@/api/apiContract';
import { NotificationExtension } from '@/common/extension/NotificationExtension';

interface SuaHopDongModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedHopDong: any) => void;
  hopDong: any;
}

const TAB_ORDER = ['info', 'items', 'payment', 'terms', 'files'] as const;
type TabType = typeof TAB_ORDER[number];

export default function SuaHopDongModal({ isOpen, onClose, onSave, hopDong }: SuaHopDongModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('info');
  const [ngonNgu, setNgonNgu] = useState<'VN' | 'GB' | 'VNGB'>('VN');
  const [mauHopDongCoSan, setMauHopDongCoSan] = useState('');
  const [contractTemplates, setContractTemplates] = useState<ContractTemplateEntity[]>([]);
  const [customerContractFile, setCustomerContractFile] = useState<File | null>(null);
  const customerFileInputRef = useRef<HTMLInputElement>(null);
  const [approvedQuotations, setApprovedQuotations] = useState<QuotationRecord[]>([]);
  const [selectedQuotationId, setSelectedQuotationId] = useState('');

  // --- Tab 1 State: Thông tin chung ---
  const [loaiHopDong, setLoaiHopDong] = useState('Mô hình Quy hoạch');
  const [soHopDong, setSoHopDong] = useState('');
  const [tenHopDong, setTenHopDong] = useState('');
  const [ngayKy, setNgayKy] = useState('');
  const [khachHang, setKhachHang] = useState('');
  const [tenDuAn, setTenDuAn] = useState('');
  const [tyLe, setTyLe] = useState('1/500');
  const [kichThuoc, setKichThuoc] = useState('2000X1500MM');
  const [thoiGian, setThoiGian] = useState('30 ngày');
  const [customerDetails, setCustomerDetails] = useState<CustomerDetailsPayload>({});
  const [initialCustomerDetails, setInitialCustomerDetails] = useState<CustomerDetailsPayload | undefined>(undefined);

  // --- Tab 2 State: Hạng mục & Giá trị ---
  const [hangMucs, setHangMucs] = useState<HangMucItem[]>([]);
  const [manualSubtotal, setManualSubtotal] = useState(0);
  const [diaChiGiaoHang, setDiaChiGiaoHang] = useState('');

  // --- Tab 3 State: Tính tiền thanh toán ---
  const [chietKhauPercent, setChietKhauPercent] = useState(0);
  const [vatPercent, setVatPercent] = useState(8);
  const [paymentStages, setPaymentStages] = useState<PaymentStage[]>(DEFAULT_PAYMENT_STAGES);

  // --- Tab 4 State: Điều khoản & Thanh toán ---
  const [dieuKhoan, setDieuKhoan] = useState('');
  const [thoiGianSanXuat, setThoiGianSanXuat] = useState<number>(60);
  const [baoHanhThang, setBaoHanhThang] = useState<number>(18);
  const [nghiemThuLan1, setNghiemThuLan1] = useState<string>('');
  const [nghiemThuCuoi, setNghiemThuCuoi] = useState<string>('');

  // --- Tab 5 State: Hồ sơ kèm theo ---
  const [filesAttached, setFilesAttached] = useState<string[]>([]);

  // --- Edit extra states: Trạng thái & Bước duyệt ---
  const [trangThai, setTrangThai] = useState('Bản nháp');
  const [buocDuyet, setBuocDuyet] = useState<'soan_thao' | 'cho_kd_duyet' | 'cho_gd_duyet' | 'trien_khai'>('soan_thao');
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab('info');
    if (!hopDong) return;

    setNgonNgu(hopDong.ngonNgu || 'VN');
    setMauHopDongCoSan(hopDong.mauHopDongCoSan || '');
    setLoaiHopDong(hopDong.loaiHopDong || 'Mô hình Quy hoạch');
    setSoHopDong(hopDong.soHopDong || '');
    setTenHopDong(hopDong.tenHopDong || '');
    setNgayKy(hopDong.ngayKy || '');
    setKhachHang(hopDong.khachHang || '');
    setTenDuAn(hopDong.tenDuAn || '');
    setTyLe(hopDong.tyLe || '1/500');
    setKichThuoc(hopDong.kichThuoc || '2000X1500MM');
    setThoiGian(hopDong.thoiGian || '30 ngày');
    setHangMucs(hopDong.hangMucs || []);
    setChietKhauPercent(hopDong.chietKhauPercent || 0);
    setVatPercent(hopDong.vatPercent || 8);
    setManualSubtotal(Number(hopDong.giaTri) || 0);
    setDieuKhoan(hopDong.dieuKhoan || '');
    setFilesAttached(hopDong.filesAttached || []);
    setTrangThai(hopDong.trangThai || 'Bản nháp');
    setBuocDuyet(hopDong.buocDuyet || 'soan_thao');

    if (!hopDong.id) return;
    let cancelled = false;
    setIsLoadingDetail(true);

    Promise.all([
      getQuotationList(500).catch(() => [] as QuotationRecord[]),
      getContractTemplates(200).catch(() => [] as ContractTemplateEntity[]),
    ]).then(([list, templates]) => {
      if (cancelled) return;
      const approved = list.filter((q) => {
        const s = `${q.approval_status || ''} ${q.status || ''}`.toLowerCase();
        return s.includes('đã duyệt') || s.includes('approved');
      });
      const baseList = approved.length > 0 ? approved : list;
      setApprovedQuotations((prev) => {
        const missingFromNew = prev.filter((item) => !baseList.some((b) => b.id === item.id));
        return [...missingFromNew, ...baseList];
      });
      setContractTemplates(templates);
    });

    getContractById(String(hopDong.id))
      .then((record) => {
        if (cancelled || !record) return;
        const lang = String(record.contract_language || '').toLowerCase();
        setNgonNgu(lang === 'en' ? 'GB' : lang === 'vi_en' || lang === 'vi-en' ? 'VNGB' : 'VN');
        if (record.template_id) {
          setMauHopDongCoSan(String(record.template_id));
        }
        const qid = record.quotation_id ? String(record.quotation_id) : '';
        setSelectedQuotationId(qid);
        if (qid) {
          getQuotationById(qid).then((linkedQuote) => {
            if (cancelled || !linkedQuote?.id) return;
            setApprovedQuotations((prev) =>
              prev.some((item) => item.id === linkedQuote.id) ? prev : [linkedQuote, ...prev]
            );
          });
        }
        setSoHopDong(record.contract_number || '');
        setTenHopDong(record.project_name || '');
        setNgayKy((record.date || '').slice(0, 10));
        setKhachHang(record.customer_name || '');
        setTenDuAn(record.project_name || '');
        setTyLe(record.scale || '');
        setKichThuoc(record.size || '');
        setDiaChiGiaoHang(String(record.delivery_address || ''));
        setVatPercent(Number(record.vat_percent ?? 8) || 8);
        setManualSubtotal(Number(record.total_value ?? record.total_after_tax ?? 0) || 0);
        setTrangThai(record.status || 'Bản nháp');

        const approval = String(record.approval_status || '').toLowerCase();
        if (approval.includes('triển khai') || approval.includes('đã duyệt')) setBuocDuyet('trien_khai');
        else if (approval.includes('pgđ') || approval.includes('gđ')) setBuocDuyet('cho_gd_duyet');
        else if (approval.includes('kd')) setBuocDuyet('cho_kd_duyet');
        else setBuocDuyet('soan_thao');

        const details: CustomerDetailsPayload = {
          customerId: record.customer_id ? String(record.customer_id) : undefined,
          address: record.customer_address || '',
          representative: record.customer_representative || '',
          representativeTitle: record.customer_representative_title || '',
          phone: record.customer_phone || '',
          taxCode: record.customer_tax_code || '',
          bankAccount: String(record.customer_bank_account || ''),
          bankName: String(record.customer_bank_name || ''),
        };
        setInitialCustomerDetails(details);
        setCustomerDetails(details);

        if (typeof record.payment_schedule_json === 'string' && record.payment_schedule_json.trim()) {
          try {
            const parsed = JSON.parse(record.payment_schedule_json);
            if (Array.isArray(parsed) && parsed.length > 0) {
              setPaymentStages(
                parsed.map((item: any, idx: number) => ({
                  id: `stage-${idx + 1}`,
                  label: String(item.label || `Đợt ${idx + 1}`),
                  percent: Number(item.percent) || 0,
                  condition: String(item.condition || ''),
                }))
              );
            }
          } catch {
            // Keep default stages if JSON is malformed
          }
        }

        const rawContent = lang === 'en' ? String(record.content_en || '') : String(record.content_vi || '');
        if (rawContent) {
          if (rawContent.startsWith('http')) {
            fetch(rawContent)
              .then((res) => (res.ok ? res.text() : ''))
              .then((html) => {
                if (!cancelled && html) setDieuKhoan(html);
              })
              .catch(() => undefined);
          } else {
            setDieuKhoan(rawContent);
          }
        }

        if (record.production_days !== undefined && record.production_days !== null) {
          setThoiGianSanXuat(Number(record.production_days) || 60);
        }
        if (record.warranty_months !== undefined && record.warranty_months !== null) {
          setBaoHanhThang(Number(record.warranty_months) || 18);
        }
        if (record.acceptance_day_1 !== undefined && record.acceptance_day_1 !== null) {
          setNghiemThuLan1(String(Number(record.acceptance_day_1) || ''));
        }
        if (record.acceptance_day_final !== undefined && record.acceptance_day_final !== null) {
          setNghiemThuCuoi(String(Number(record.acceptance_day_final) || ''));
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          NotificationExtension.Fails(
            err instanceof Error ? err.message : 'Không thể tải chi tiết hợp đồng.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingDetail(false);
      });

    return () => {
      cancelled = true;
    };
  }, [hopDong, isOpen]);

  if (!isOpen) return null;

  // Calculation helpers
  const subtotal =
    hangMucs.length > 0
      ? hangMucs.reduce((sum, hm) => sum + hm.soLuong * hm.donGia, 0)
      : manualSubtotal;
  const discountVal = (subtotal * chietKhauPercent) / 100;
  const afterDiscount = subtotal - discountVal;
  const vatVal = (afterDiscount * vatPercent) / 100;
  const tongSauThue = afterDiscount + vatVal;

  const currentTabIndex = TAB_ORDER.indexOf(activeTab);
  const isLastTab = currentTabIndex === TAB_ORDER.length - 1;

  const handleNext = () => {
    if (!isLastTab) {
      setActiveTab(TAB_ORDER[currentTabIndex + 1]);
    }
  };

  const handleAddHangMuc = () => {
    const newHm: HangMucItem = {
      id: `hm-${Date.now()}`,
      tenHangMuc: '',
      soLuong: 1,
      donVi: 'Bộ',
      donGia: 0,
    };
    setHangMucs((prev) => [...prev, newHm]);
  };

  const handleUpdateHangMuc = (id: string, field: keyof HangMucItem, val: any) => {
    setHangMucs((prev) =>
      prev.map((hm) => (hm.id === id ? { ...hm, [field]: val } : hm))
    );
  };

  const handleDeleteHangMuc = (id: string) => {
    setHangMucs((prev) => prev.filter((hm) => hm.id !== id));
  };

  const handleSelectTemplate = (templateId: string) => {
    setMauHopDongCoSan(templateId);
    const tpl = contractTemplates.find((item) => item.id === templateId);
    if (!tpl) return;
    const lang = (tpl.contract_language || '').toLowerCase();
    if (lang === 'en') setNgonNgu('GB');
    else if (lang === 'vi_en' || lang === 'vi-en') setNgonNgu('VNGB');
    else if (lang === 'vi') setNgonNgu('VN');

    const rawContent = lang === 'en' ? tpl.content_en : tpl.content_vi;
    if (rawContent) {
      if (rawContent.startsWith('http')) {
        fetch(rawContent)
          .then((res) => (res.ok ? res.text() : ''))
          .then((html) => {
            if (html) setDieuKhoan(html);
          })
          .catch(() => undefined);
      } else {
        setDieuKhoan(rawContent);
      }
    }
  };

  const handleSelectQuotation = (quotationId: string) => {
    setSelectedQuotationId(quotationId);
    const q = approvedQuotations.find((item) => item.id === quotationId);
    if (!q) return;
    if (q.customer_name) setKhachHang(q.customer_name);
    if (q.project_name) {
      setTenDuAn(q.project_name);
      setTenHopDong(q.project_name);
    }
    if (q.scale) setTyLe(q.scale);
    if (q.size) setKichThuoc(q.size);
    if (q.discount_percent !== undefined) setChietKhauPercent(Number(q.discount_percent) || 0);
    if (q.vat_percent !== undefined) setVatPercent(Number(q.vat_percent) || 8);
    const beforeTax = Number(q.subtotal_after_discount ?? q.total_after_tax ?? 0);
    if (Number.isFinite(beforeTax) && beforeTax > 0) setManualSubtotal(beforeTax);
    if (q.terms) setDieuKhoan(q.terms);
  };

  const handleSelectCustomerFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomerContractFile(file);
    setFilesAttached((prev) => (prev.includes(file.name) ? prev : [...prev, file.name]));
    e.target.value = '';
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const projectName = (tenDuAn || tenHopDong).trim();
    const contractLanguage = ngonNgu === 'GB' ? 'en' : ngonNgu === 'VNGB' ? 'vi_en' : 'vi';
    const stage1 = paymentStages[0];
    const stage2 = paymentStages[1];
    const stage3 = paymentStages[2];

    const apiPayload: ContractPayload = {
      contract_number: soHopDong.trim(),
      customer_id: customerDetails.customerId || null,
      customer_name: khachHang.trim(),
      customer_address: customerDetails.address || undefined,
      customer_representative: customerDetails.representative || undefined,
      customer_representative_title: customerDetails.representativeTitle || undefined,
      customer_phone: customerDetails.phone || undefined,
      customer_tax_code: customerDetails.taxCode || undefined,
      customer_bank_account: customerDetails.bankAccount || undefined,
      customer_bank_name: customerDetails.bankName || undefined,
      project_name: projectName,
      quotation_id: selectedQuotationId || null,
      contract_language: contractLanguage,
      date: ngayKy || undefined,
      scale: tyLe || undefined,
      size: kichThuoc || undefined,
      delivery_address: diaChiGiaoHang || undefined,
      total_value: afterDiscount,
      vat_percent: vatPercent,
      total_after_tax: tongSauThue,
      status: trangThai,
      payment_schedule_json: JSON.stringify(
        paymentStages.map(({ label, percent, condition }) => ({ label, percent, condition }))
      ),
      advance_percent: stage1 ? Number(stage1.percent) || 0 : undefined,
      payment2_percent: stage2 ? Number(stage2.percent) || 0 : undefined,
      payment2_condition: stage2?.condition || undefined,
      payment3_percent: stage3 ? Number(stage3.percent) || 0 : undefined,
      payment3_condition: stage3?.condition || undefined,
      production_days: thoiGianSanXuat,
      warranty_months: baoHanhThang,
      acceptance_day_1: nghiemThuLan1 !== '' ? Number(nghiemThuLan1) : Math.round(thoiGianSanXuat * 0.9),
      acceptance_day_final: nghiemThuCuoi !== '' ? Number(nghiemThuCuoi) : thoiGianSanXuat,
      ...(contractLanguage === 'en'
        ? { content_en: dieuKhoan || undefined }
        : { content_vi: dieuKhoan || undefined }),
    };

    const updatedHopDong = {
      ...hopDong,
      soHopDong: soHopDong.trim(),
      tenHopDong: projectName,
      khachHang: khachHang.trim(),
      tenDuAn: projectName,
      giaTri: tongSauThue,
      ngayKy,
      thoiGian,
      hangMucs,
      chietKhauPercent,
      vatPercent,
      dieuKhoan,
      filesCount: filesAttached.length,
      filesAttached,
      ngonNgu,
      mauHopDongCoSan,
      loaiHopDong,
      tyLe,
      kichThuoc,
      trangThai,
      buocDuyet,
      apiPayload,
    };

    onSave(updatedHopDong);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-2 sm:p-3 animate-fade-in">
      {/* Modal Container */}
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-[96vw] xl:max-w-[1400px] overflow-hidden animate-scale-up flex flex-col h-[96vh] max-h-[96vh]">
        
        {/* Header */}
        <div className="px-5 py-2.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#406c89]/10 text-[#406c89] flex items-center justify-center shrink-0">
              <IconSignature size={16} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm tracking-tight leading-tight">
                Chỉnh sửa hợp đồng
                {isLoadingDetail && (
                  <span className="ml-2 text-xs font-medium text-[#406c89]">(Đang tải chi tiết...)</span>
                )}
              </h3>
              <p className="text-[10.5px] text-slate-400 font-normal">Cập nhật và cấu hình thông tin chi tiết hợp đồng</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer p-1"
          >
            <IconX size={16} />
          </button>
        </div>

        {/* TOP BANNER ABOVE TABS: Ngôn ngữ HĐ & Tạo từ mẫu hợp đồng có sẵn */}
        <div className="px-5 py-2 space-y-2 border-b border-slate-100 bg-white shrink-0 max-h-[34vh] overflow-y-auto select-none">
          {/* Row 1: Ngôn ngữ HĐ */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-600 shrink-0">Ngôn ngữ HĐ:</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setNgonNgu('VN')}
                className={`px-2.5 py-1 rounded-lg text-[11px] flex items-center gap-1 transition-all cursor-pointer ${
                  ngonNgu === 'VN'
                    ? 'bg-[#406c89] text-white font-bold shadow-xs'
                    : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-50 font-semibold shadow-2xs'
                }`}
              >
                <span className="text-[9.5px] opacity-80 uppercase font-mono">VN</span>
                <span>Tiếng Việt</span>
              </button>

              <button
                type="button"
                onClick={() => setNgonNgu('GB')}
                className={`px-2.5 py-1 rounded-lg text-[11px] flex items-center gap-1 transition-all cursor-pointer ${
                  ngonNgu === 'GB'
                    ? 'bg-[#406c89] text-white font-bold shadow-xs'
                    : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-50 font-semibold shadow-2xs'
                }`}
              >
                <span className="text-[9.5px] opacity-80 uppercase font-mono">GB</span>
                <span>Tiếng Anh</span>
              </button>

              <button
                type="button"
                onClick={() => setNgonNgu('VNGB')}
                className={`px-2.5 py-1 rounded-lg text-[11px] flex items-center gap-1 transition-all cursor-pointer ${
                  ngonNgu === 'VNGB'
                    ? 'bg-[#406c89] text-white font-bold shadow-xs'
                    : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-50 font-semibold shadow-2xs'
                }`}
              >
                <span className="text-[9.5px] opacity-80 uppercase font-mono">VNGB</span>
                <span>Việt - Anh</span>
              </button>
            </div>
          </div>

          {/* Row 2: Card Green Accent - TẠO TỪ MẪU HỢP ĐỒNG CÓ SẴN */}
          <div className="bg-[#f0fdf4]/90 border border-[#86efac] rounded-lg p-2 space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-[10.5px] tracking-wide uppercase">
              <div className="flex items-center gap-1 text-emerald-700">
                <IconDownload size={12} />
                <IconClipboardList size={12} />
              </div>
              <span>TẠO TỪ MẪU HỢP ĐỒNG CÓ SẴN</span>
            </div>

            <div className="relative">
              <select
                value={mauHopDongCoSan}
                onChange={(e) => handleSelectTemplate(e.target.value)}
                className="w-full text-[11px] bg-white border border-slate-200/90 rounded-md px-2.5 py-1 text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none cursor-pointer pr-7"
              >
                <option value="">
                  Chọn mẫu để tải nội dung hợp đồng...
                </option>
                {contractTemplates.map((tpl) => (
                  <option key={tpl.id} value={tpl.id}>
                    {tpl.template_name || tpl.id}
                    {tpl.contract_language ? ` (${tpl.contract_language.toUpperCase()})` : ''}
                  </option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <IconChevronDown size={12} />
              </div>
            </div>

            <div className="flex items-center gap-1 text-[10.5px] text-emerald-700 font-medium">
              <IconCheck size={12} className="text-emerald-600 shrink-0" />
              <span>Nội dung hợp đồng sẽ được tải từ mẫu đã chọn</span>
            </div>
          </div>

          {/* Row 3: Card Rose Accent - LẬP HỢP ĐỒNG THEO MẪU KHÁCH HÀNG GỬI */}
          <div className="bg-[#fff5f7]/70 border border-[#fbcfe8] rounded-lg p-2 space-y-1">
            <div className="flex items-center gap-1.5 text-purple-900 font-bold text-[10.5px] tracking-wide uppercase">
              <IconUpload size={12} className="text-purple-700 shrink-0" />
              <span>LẬP HỢP ĐỒNG THEO MẪU KHÁCH HÀNG GỬI</span>
            </div>
            <p className="text-[10.5px] text-slate-600 leading-snug">
              Tải lên file hợp đồng mà Khách hàng gửi, AI sẽ trích xuất điều khoản và thông tin để bạn chỉnh sửa cho phù hợp hai bên.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <input
                ref={customerFileInputRef}
                type="file"
                accept=".doc,.docx,.pdf,.txt"
                onChange={handleSelectCustomerFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => customerFileInputRef.current?.click()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-purple-300 bg-white hover:bg-purple-50 text-purple-700 text-[11px] font-semibold transition-colors cursor-pointer shadow-2xs"
              >
                <IconUpload size={12} />
                <span>Chọn file hợp đồng của Khách hàng</span>
              </button>
              {customerContractFile && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-purple-200 text-[10.5px] text-slate-700 font-medium">
                  <span className="max-w-[240px] truncate">{customerContractFile.name}</span>
                  <button
                    type="button"
                    onClick={() => setCustomerContractFile(null)}
                    aria-label="Xóa file đã chọn"
                    className="text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <IconX size={11} />
                  </button>
                </span>
              )}
            </div>
          </div>

          {/* Row 4: Card Slate Accent - NẠP TỪ BÁO GIÁ ĐÃ ĐƯỢC PGĐ DUYỆT */}
          <div className="bg-slate-50/70 border border-slate-200 rounded-lg p-2 space-y-1">
            <div className="flex items-center gap-1.5 text-slate-700 font-bold text-[10.5px] tracking-wide uppercase">
              <IconFileText size={12} className="text-slate-600 shrink-0" />
              <span>NẠP TỪ BÁO GIÁ ĐÃ ĐƯỢC PGĐ DUYỆT</span>
            </div>

            <div className="relative">
              <IconFileText size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <select
                value={selectedQuotationId}
                onChange={(e) => handleSelectQuotation(e.target.value)}
                className="w-full text-[11px] bg-white border border-slate-200/90 rounded-md pl-7 pr-7 py-1 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#406c89] appearance-none cursor-pointer"
              >
                <option value="">
                  Chọn báo giá đã duyệt để tự điền dữ liệu...
                </option>
                {approvedQuotations.map((q) => (
                  <option key={q.id} value={q.id}>
                    {[q.quote_number || q.code, q.project_name, q.customer_name].filter(Boolean).join(' - ') || q.id}
                  </option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <IconChevronDown size={12} />
              </div>
            </div>
          </div>
        </div>

        {/* Top 5 Horizontal Tabs Navigation Bar */}
        <div className="px-6 border-b border-slate-100 flex items-center gap-6 overflow-x-auto no-scrollbar bg-white shrink-0 pt-3 select-none">
          
          {/* Tab 1: Thông tin chung */}
          <button
            type="button"
            onClick={() => setActiveTab('info')}
            className={`pb-3 border-b-2 flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all ${
              activeTab === 'info'
                ? 'border-[#406c89] text-[#406c89] font-bold -mb-px'
                : 'border-transparent text-slate-500 hover:text-slate-800 font-semibold -mb-px'
            }`}
          >
            <IconClipboardList size={18} />
            <span>Thông tin chung</span>
          </button>

          {/* Tab 2: Hạng mục & Giá trị */}
          <button
            type="button"
            onClick={() => setActiveTab('items')}
            className={`pb-3 border-b-2 flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all ${
              activeTab === 'items'
                ? 'border-[#406c89] text-[#406c89] font-bold -mb-px'
                : 'border-transparent text-slate-500 hover:text-slate-800 font-semibold -mb-px'
            }`}
          >
            <IconCoin size={18} className="text-amber-600" />
            <span>Hạng mục & Giá trị</span>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
              activeTab === 'items' ? 'bg-[#406c89]/10 text-[#406c89]' : 'bg-slate-100 text-slate-600'
            }`}>
              {hangMucs.length}
            </span>
          </button>

          {/* Tab 3: Tính tiền thanh toán */}
          <button
            type="button"
            onClick={() => setActiveTab('payment')}
            className={`pb-3 border-b-2 flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all ${
              activeTab === 'payment'
                ? 'border-[#406c89] text-[#406c89] font-bold -mb-px'
                : 'border-transparent text-slate-500 hover:text-slate-800 font-semibold -mb-px'
            }`}
          >
            <IconCreditCard size={18} className={activeTab === 'payment' ? 'text-[#406c89]' : 'text-slate-400'} />
            <span>Tính tiền thanh toán</span>
          </button>

          {/* Tab 4: Điều khoản & Thanh toán */}
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`pb-3 border-b-2 flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all ${
              activeTab === 'terms'
                ? 'border-[#406c89] text-[#406c89] font-bold -mb-px'
                : 'border-transparent text-slate-500 hover:text-slate-800 font-semibold -mb-px'
            }`}
          >
            <IconFileText size={18} />
            <span>Điều khoản & Thanh toán</span>
          </button>

          {/* Tab 5: Hồ sơ kèm theo */}
          <button
            type="button"
            onClick={() => setActiveTab('files')}
            className={`pb-3 border-b-2 flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all ${
              activeTab === 'files'
                ? 'border-amber-500 text-amber-900 font-bold -mb-px bg-amber-50/70 px-3 py-1 rounded-t-lg'
                : 'border-transparent text-amber-800/80 hover:text-amber-900 font-semibold -mb-px bg-amber-50/40 px-3 py-1 rounded-t-lg'
            }`}
          >
            <IconPaperclip size={18} className="text-amber-700" />
            <span>Hồ sơ kèm theo ({filesAttached.length} đã chọn)</span>
          </button>

        </div>

        {/* Tab Form Content (Scrollable Middle with hidden scrollbar) */}
        <form id="sua-hop-dong-form" onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-5 bg-white [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          
          {/* TAB 1: THÔNG TIN CHUNG */}
          {activeTab === 'info' && (
            <div className="space-y-4">
              <ThongTinChungTab
                loaiHopDong={loaiHopDong}
                setLoaiHopDong={setLoaiHopDong}
                soHopDong={soHopDong}
                setSoHopDong={setSoHopDong}
                tenHopDong={tenHopDong}
                setTenHopDong={setTenHopDong}
                khachHang={khachHang}
                setKhachHang={setKhachHang}
                tenDuAn={tenDuAn}
                setTenDuAn={setTenDuAn}
                tyLe={tyLe}
                setTyLe={setTyLe}
                kichThuoc={kichThuoc}
                setKichThuoc={setKichThuoc}
                ngayKy={ngayKy}
                setNgayKy={setNgayKy}
                thoiGian={thoiGian}
                setThoiGian={setThoiGian}
                initialCustomerDetails={initialCustomerDetails}
                onCustomerDetailsChange={setCustomerDetails}
              />
              
              {/* TRẠNG THÁI & QUY TRÌNH DUYỆT */}
              <div className="bg-[#f8fafc]/80 border border-slate-200/80 rounded-2xl p-4 sm:p-5 space-y-3.5 mt-4 select-none">
                <h4 className="text-xs font-bold text-[#406c89] tracking-wider uppercase">
                  TRẠNG THÁI & QUY TRÌNH DUYỆT
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Trạng thái HĐ */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Trạng thái hợp đồng</label>
                    <select
                      value={trangThai}
                      onChange={(e) => setTrangThai(e.target.value)}
                      className="w-full text-xs bg-white border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#406c89]"
                    >
                      <option value="Bản nháp">Bản nháp</option>
                      <option value="Đang thực hiện">Đang thực hiện</option>
                      <option value="Hoàn thành">Hoàn thành</option>
                    </select>
                  </div>

                  {/* Bước quy trình */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">Bước quy trình duyệt</label>
                    <select
                      value={buocDuyet}
                      onChange={(e) => setBuocDuyet(e.target.value as any)}
                      className="w-full text-xs bg-white border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#406c89]"
                    >
                      <option value="soan_thao">1. NV Kinh doanh soạn</option>
                      <option value="cho_kd_duyet">2. Quản lý KD duyệt</option>
                      <option value="cho_gd_duyet">3. Phó GĐ KD-HC duyệt cuối</option>
                      <option value="trien_khai">4. Triển khai HĐ</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HẠNG MỤC & GIÁ TRỊ */}
          {activeTab === 'items' && (
            <HangMucGiaTriTab
              hangMucs={hangMucs}
              onAddHangMuc={handleAddHangMuc}
              onUpdateHangMuc={handleUpdateHangMuc}
              onDeleteHangMuc={handleDeleteHangMuc}
              tenDuAn={tenDuAn}
              setTenDuAn={setTenDuAn}
              tyLe={tyLe}
              setTyLe={setTyLe}
              kichThuoc={kichThuoc}
              setKichThuoc={setKichThuoc}
              subtotal={subtotal}
              setSubtotal={setManualSubtotal}
              vatPercent={vatPercent}
              setVatPercent={setVatPercent}
              diaChiGiaoHang={diaChiGiaoHang}
              setDiaChiGiaoHang={setDiaChiGiaoHang}
              trangThai={trangThai}
              setTrangThai={setTrangThai}
            />
          )}

          {/* TAB 3: TÍNH TIỀN THANH TOÁN */}
          {activeTab === 'payment' && (
            <TinhTienThanhToanTab
              chietKhauPercent={chietKhauPercent}
              setChietKhauPercent={setChietKhauPercent}
              vatPercent={vatPercent}
              setVatPercent={setVatPercent}
              subtotal={subtotal}
              discountVal={discountVal}
              vatVal={vatVal}
              tongSauThue={tongSauThue}
              stages={paymentStages}
              setStages={setPaymentStages}
            />
          )}

          {/* TAB 4: ĐIỀU KHOẢN & THANH TOÁN */}
          {activeTab === 'terms' && (
            <DieuKhoanThanhToanTab
              dieuKhoan={dieuKhoan}
              setDieuKhoan={setDieuKhoan}
              thoiGianSanXuat={thoiGianSanXuat}
              setThoiGianSanXuat={setThoiGianSanXuat}
              baoHanhThang={baoHanhThang}
              setBaoHanhThang={setBaoHanhThang}
              nghiemThuLan1={nghiemThuLan1}
              setNghiemThuLan1={setNghiemThuLan1}
              nghiemThuCuoi={nghiemThuCuoi}
              setNghiemThuCuoi={setNghiemThuCuoi}
            />
          )}

          {/* TAB 5: HỒ SƠ KÈM THEO */}
          {activeTab === 'files' && (
            <HoSoKemTheoTab
              filesAttached={filesAttached}
              setFilesAttached={setFilesAttached}
            />
          )}

        </form>

        {/* ALWAYS VISIBLE STICKY FOOTER: Right-aligned buttons (Hủy, Tiếp tục / Lưu hợp đồng) */}
        <div className="px-6 py-3.5 border-t border-slate-100 flex items-center justify-end gap-3 bg-slate-50/60 shrink-0 z-30 shadow-xs">

          {/* Hủy button */}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-white border border-slate-200/90 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer shadow-2xs"
          >
            Hủy
          </button>

          {/* Action button: Tiếp tục vs Lưu hợp đồng */}
          {!isLastTab ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-1.5 px-5 py-2 bg-[#406c89] hover:bg-[#345972] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              <span>Tiếp tục</span>
              <IconArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSubmit()}
              className="px-5 py-2 bg-[#406c89] hover:bg-[#345972] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              Lưu thay đổi
            </button>
          )}

        </div>

      </div>
    </div>
  );
}
