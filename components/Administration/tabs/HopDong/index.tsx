"use client";

import React, { useState, useEffect, useRef } from 'react';
import * as XLSX from 'xlsx';
import {
  IconPlus,
  IconSearch,
  IconPencil,
  IconTrash,
  IconChevronDown,
  IconDownload,
  IconUpload,
  IconAdjustmentsAlt,
  IconArrowsSort,
  IconX,
  IconCheck,
  IconCircleCheck,
  IconCircleX,
} from '@tabler/icons-react';
import Pagination from '@/common/pagination';
import TemplateModal from './modal/QuanLyTemplate';
import TaoHopDongModal from './modal/TaoHopDong';
import SuaHopDongModal from './modal/SuaHopDong';
import XoaHopDongModal from './modal/XoaHopDong';
import TaoYCSXModal from './modal/TaoYCSX';
import DuyetHopDongModal from './modal/DuyetHopDong';
import TuChoiHopDongModal from './modal/TuChoiHopDong';
import {
  getContracts,
  createContract,
  bulkCreateContracts,
  updateContract,
  deleteContract,
  ContractEntity,
  ContractPayload,
} from '@/api/apiContract';
import { NotificationExtension } from '@/common/extension/NotificationExtension';

const STATUS_OPTIONS = [
  'Bản nháp',
  'Đang triển khai',
  'Đang tạm dừng',
  'Đã hoàn thành',
  'Hủy',
];

export interface HopDongItem {
  id: string;
  soHopDong: string;
  khachHang: string;
  tenDuAn: string;
  ngayKy: string;
  nguoiLap?: string;
  giaTri: number;
  trangThai: string;
  buocDuyet: 'soan_thao' | 'cho_kd_duyet' | 'cho_gd_duyet' | 'trien_khai';
}

const DEFAULT_HOP_DONG: HopDongItem[] = [
  {
    id: 'hd-1',
    soHopDong: '26-2026/HĐ-MHV',
    khachHang: 'CÔNG TY TNHH DAEWOO ENGINEERING & CONSTRUCTION VIỆT NAM',
    tenDuAn: 'KIEN GIANG MASTER PL...',
    ngayKy: '2026-07-29',
    nguoiLap: 'Thảo Phùng',
    giaTri: 761529600,
    trangThai: 'Bản nháp',
    buocDuyet: 'soan_thao',
  },
  {
    id: 'hd-2',
    soHopDong: '24-2026/HĐ-MHV',
    khachHang: 'CÔNG TY CỔ PHẦN TẬP ĐOÀN ĐẤT VIỆT',
    tenDuAn: 'MÔ HÌNH QUY HOẠCH ...',
    ngayKy: '2026-07-28',
    nguoiLap: 'Nguyễn Phú Quang',
    giaTri: 2399846400,
    trangThai: 'Bản nháp',
    buocDuyet: 'soan_thao',
  },
  {
    id: 'hd-3',
    soHopDong: '23-2026/HĐ-MHV',
    khachHang: 'CÔNG TY CỔ PHẦN LICOGI13FC',
    tenDuAn: 'Chỉnh sửa mô hình Neweb',
    ngayKy: '2026-07-24',
    nguoiLap: 'Nguyễn Phú Quang',
    giaTri: 46440000,
    trangThai: 'Đang triển khai',
    buocDuyet: 'trien_khai',
  },
];

const mapApprovalStatus = (approvalStatus?: string): HopDongItem['buocDuyet'] => {
  const s = (approvalStatus || '').toLowerCase();
  if (s.includes('triển khai') || s.includes('đã duyệt')) return 'trien_khai';
  if (s.includes('pgđ') || s.includes('gđ')) return 'cho_gd_duyet';
  if (s.includes('kd')) return 'cho_kd_duyet';
  return 'soan_thao';
};

const mapContractEntityToItem = (record: ContractEntity): HopDongItem => ({
  id: record.id,
  soHopDong: record.contract_number || 'Chưa có số',
  khachHang: record.customer_name || 'Chưa rõ',
  tenDuAn: record.project_name || 'Chưa rõ',
  ngayKy: (record.date || record.created_date || '').slice(0, 10) || '—',
  nguoiLap: record.vendor_representative || record.qlkd_approver_name || '—',
  giaTri: Number(record.total_after_tax ?? record.total_value ?? 0) || 0,
  trangThai: record.status || 'Bản nháp',
  buocDuyet: mapApprovalStatus(record.approval_status),
});

export default function HopDong() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [isTaoHopDongModalOpen, setIsTaoHopDongModalOpen] = useState(false);
  const [isTaoYCSXModalOpen, setIsTaoYCSXModalOpen] = useState(false);

  const [contracts, setContracts] = useState<HopDongItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isImporting, setIsImporting] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);
  const [editingHopDong, setEditingHopDong] = useState<HopDongItem | null>(null);
  const [deletingHopDong, setDeletingHopDong] = useState<HopDongItem | null>(null);
  const [approvingHopDong, setApprovingHopDong] = useState<HopDongItem | null>(null);
  const [rejectingHopDong, setRejectingHopDong] = useState<HopDongItem | null>(null);
  const [isApprovalSubmitting, setIsApprovalSubmitting] = useState(false);

  const [sortKey, setSortKey] = useState<keyof HopDongItem | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [openStatusDropdownId, setOpenStatusDropdownId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    getContracts(200)
      .then((records) => {
        if (!cancelled) {
          setContracts(records.map(mapContractEntityToItem));
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          NotificationExtension.Fails(
            err instanceof Error ? err.message : 'Không thể tải danh sách hợp đồng.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectStatus = async (id: string, newStatus: string) => {
    const previous = contracts.find((c) => c.id === id)?.trangThai;
    setContracts(prev => prev.map(c => c.id === id ? { ...c, trangThai: newStatus } : c));
    setOpenStatusDropdownId(null);
    try {
      await updateContract(id, { status: newStatus });
      NotificationExtension.Success('Đã cập nhật trạng thái hợp đồng.');
    } catch (err: unknown) {
      if (previous !== undefined) {
        setContracts(prev => prev.map(c => c.id === id ? { ...c, trangThai: previous } : c));
      }
      NotificationExtension.Fails(
        err instanceof Error ? err.message : 'Không thể cập nhật trạng thái hợp đồng.'
      );
    }
  };

  const handleApproveOrReject = async (
    target: HopDongItem,
    action: 'approve' | 'reject',
    reason?: string
  ) => {
    const nextStatus = action === 'approve' ? 'Đang triển khai' : 'Bản nháp';
    const nextApproval = action === 'approve' ? 'PGĐ đã duyệt' : 'QL KD từ chối';
    const nextBuocDuyet: HopDongItem['buocDuyet'] = action === 'approve' ? 'trien_khai' : 'soan_thao';

    setIsApprovalSubmitting(true);
    try {
      await updateContract(target.id, {
        status: nextStatus,
        approval_status: nextApproval,
        ...(action === 'reject' && reason ? { qlkd_rejection_reason: reason } : {}),
      });
      setContracts((prev) =>
        prev.map((c) =>
          c.id === target.id ? { ...c, trangThai: nextStatus, buocDuyet: nextBuocDuyet } : c
        )
      );
      if (action === 'approve') setApprovingHopDong(null);
      else setRejectingHopDong(null);
      NotificationExtension.Success(
        action === 'approve'
          ? `Đã duyệt hợp đồng "${target.soHopDong}"!`
          : `Đã từ chối hợp đồng "${target.soHopDong}".`
      );
    } catch (err: unknown) {
      NotificationExtension.Fails(
        err instanceof Error ? err.message : 'Không thể cập nhật trạng thái hợp đồng.'
      );
    } finally {
      setIsApprovalSubmitting(false);
    }
  };

  // --- Search and Filter Logic ---
  const filtered = contracts.filter(item => {
    const q = searchTerm.toLowerCase();
    return (
      item.soHopDong.toLowerCase().includes(q) ||
      item.khachHang.toLowerCase().includes(q) ||
      item.tenDuAn.toLowerCase().includes(q) ||
      (item.nguoiLap || '').toLowerCase().includes(q)
    );
  });

  // --- Sort Logic ---
  const sorted = [...filtered].sort((a, b) => {
    if (!sortKey) return 0;
    const va = String(a[sortKey] || '').toLowerCase();
    const vb = String(b[sortKey] || '').toLowerCase();
    return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
  });

  // --- Pagination ---
  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalFiltered = sorted.length;
  const totalPages = Math.ceil(totalFiltered / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalFiltered);
  const paginatedList = sorted.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleSort = (key: keyof HopDongItem) => {
    if (sortKey === key) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  // --- Handlers ---
  const handleSaveHopDong = async (newHd: any) => {
    try {
      const created = await createContract({
        contract_number: newHd.soHopDong || undefined,
        customer_name: newHd.khachHang || undefined,
        project_name: newHd.tenDuAn || newHd.tenHopDong || undefined,
        date: newHd.ngayKy || new Date().toISOString().split('T')[0],
        vendor_representative: newHd.nguoiLap || undefined,
        total_after_tax: Number(newHd.giaTri) || 0,
        status: newHd.trangThai || 'Bản nháp',
        ...(newHd.apiPayload || {}),
      });
      const item = created?.id
        ? mapContractEntityToItem(created)
        : {
            id: newHd.id || Date.now().toString(),
            soHopDong: newHd.soHopDong || 'Chưa có số',
            khachHang: newHd.khachHang || 'Chưa rõ',
            tenDuAn: newHd.tenDuAn || newHd.tenHopDong || 'Chưa rõ',
            ngayKy: newHd.ngayKy || new Date().toISOString().split('T')[0],
            nguoiLap: newHd.nguoiLap || '—',
            giaTri: Number(newHd.giaTri) || 0,
            trangThai: newHd.trangThai || 'Bản nháp',
            buocDuyet: 'soan_thao' as const,
          };
      setContracts(prev => [item, ...prev]);
      NotificationExtension.Success('Đã tạo hợp đồng thành công!');
    } catch (err: unknown) {
      NotificationExtension.Fails(
        err instanceof Error ? err.message : 'Không thể tạo hợp đồng.'
      );
    }
  };

  const handleUpdateHopDong = async (updatedHd: HopDongItem & { apiPayload?: Record<string, unknown> }) => {
    try {
      await updateContract(updatedHd.id, {
        contract_number: updatedHd.soHopDong,
        customer_name: updatedHd.khachHang,
        project_name: updatedHd.tenDuAn,
        date: updatedHd.ngayKy,
        vendor_representative: updatedHd.nguoiLap,
        total_after_tax: Number(updatedHd.giaTri) || 0,
        status: updatedHd.trangThai,
        ...(updatedHd.apiPayload || {}),
      });
      setContracts(prev => prev.map(c => c.id === updatedHd.id ? updatedHd : c));
      NotificationExtension.Success('Đã cập nhật hợp đồng thành công!');
    } catch (err: unknown) {
      NotificationExtension.Fails(
        err instanceof Error ? err.message : 'Không thể cập nhật hợp đồng.'
      );
    }
  };

  const handleDeleteHopDong = async () => {
    if (!deletingHopDong) return;
    try {
      await deleteContract(deletingHopDong.id);
      setContracts(prev => prev.filter(c => c.id !== deletingHopDong.id));
      setSelectedIds(prev => prev.filter(id => id !== deletingHopDong.id));
      NotificationExtension.Success(`Đã xóa hợp đồng "${deletingHopDong.soHopDong}"!`);
    } catch (err: unknown) {
      NotificationExtension.Fails(
        err instanceof Error ? err.message : 'Không thể xóa hợp đồng.'
      );
    }
  };

  const handleExportExcel = () => {
    const rows = sorted.map((item) => ({
      'Số HĐ': item.soHopDong,
      'Khách hàng': item.khachHang,
      'Tên mô hình': item.tenDuAn,
      'Ngày ký': item.ngayKy,
      'Người lập': item.nguoiLap || '',
      'Giá trị sau thuế': item.giaTri,
      'Trạng thái': item.trangThai,
    }));
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'HopDong');
    XLSX.writeFile(workbook, `Danh_sach_hop_dong_${new Date().toISOString().slice(0, 10)}.xlsx`);
    NotificationExtension.Success(`Đã xuất ${rows.length} hợp đồng ra file Excel!`);
  };

  const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setIsImporting(true);
    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      if (!firstSheet) {
        NotificationExtension.Fails('File Excel không có dữ liệu.');
        return;
      }
      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(firstSheet);
      const payloads: ContractPayload[] = rawRows
        .map((row) => {
          const contractNumber = String(row['Số HĐ'] ?? row.contract_number ?? '').trim();
          const customerName = String(row['Khách hàng'] ?? row.customer_name ?? '').trim();
          const projectName = String(row['Tên mô hình'] ?? row['Tên dự án'] ?? row.project_name ?? '').trim();
          const dateVal = String(row['Ngày ký'] ?? row.date ?? '').trim();
          const creator = String(row['Người lập'] ?? row.vendor_representative ?? '').trim();
          const rawTotal = Number(row['Giá trị sau thuế'] ?? row.total_after_tax ?? 0);
          const statusVal = String(row['Trạng thái'] ?? row.status ?? 'Bản nháp').trim();

          return {
            contract_number: contractNumber,
            customer_name: customerName,
            project_name: projectName,
            ...(dateVal ? { date: dateVal } : {}),
            ...(creator ? { vendor_representative: creator } : {}),
            total_after_tax: Number.isFinite(rawTotal) ? rawTotal : 0,
            status: statusVal || 'Bản nháp',
          };
        })
        .filter((p) => p.contract_number && p.customer_name && p.project_name);

      if (payloads.length === 0) {
        NotificationExtension.Fails('Không tìm thấy dòng hợp lệ (cần có Số HĐ, Khách hàng, Tên mô hình).');
        return;
      }

      const created = await bulkCreateContracts(payloads);
      const refreshed = await getContracts(200);
      setContracts(refreshed.map(mapContractEntityToItem));
      NotificationExtension.Success(`Đã import ${created.length || payloads.length} hợp đồng thành công!`);
    } catch (err: unknown) {
      NotificationExtension.Fails(
        err instanceof Error ? err.message : 'Không thể import file Excel.'
      );
    } finally {
      setIsImporting(false);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (selectedIds.length === sorted.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(sorted.map(i => i.id));
    }
  };

  // Metrics
  const totalValue = contracts.reduce((sum, item) => sum + item.giaTri, 0);
  const totalCount = contracts.length;
  const activeCount = contracts.filter(c => c.trangThai === 'Đang triển khai').length;
  const doneCount = contracts.filter(c => c.trangThai === 'Đã hoàn thành').length;

  const formatTongGiaTri = (val: number) => {
    if (val === 0) return '0';
    if (val >= 1000000000) {
      return `${(val / 1000000000).toFixed(2)}Tỷ`;
    }
    if (val >= 1000000) {
      return `${(val / 1000000).toFixed(2)}Tr`;
    }
    return new Intl.NumberFormat('vi-VN').format(val) + 'đ';
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white space-y-2.5 sm:space-y-3 p-1">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* ── Sub-header Action Bar (Matches Screenshot Exactly) ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight">Hợp đồng</h2>
          <p className="text-[11px] text-slate-400 mt-0.5">
            NV KD soạn hợp đồng → Quản lý KD duyệt → Phó GĐ KD-HC phê duyệt
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto w-full sm:w-auto">
          <button
            type="button"
            onClick={handleExportExcel}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 py-1.5 sm:py-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-semibold rounded-md shadow-2xs transition-colors cursor-pointer active:scale-95"
          >
            <IconDownload size={13} className="text-slate-500" />
            <span>Export</span>
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleImportExcel}
            className="hidden"
          />
          <button
            type="button"
            disabled={isImporting}
            onClick={() => importInputRef.current?.click()}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 py-1.5 sm:py-1 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 text-slate-700 text-[11px] font-semibold rounded-md shadow-2xs transition-colors cursor-pointer active:scale-95"
          >
            <IconUpload size={13} className="text-slate-500" />
            <span>{isImporting ? 'Đang import...' : 'Import'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsTemplateModalOpen(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-2.5 py-1.5 sm:py-1 bg-[#b58b38] hover:bg-[#a17a2e] text-white text-[11px] sm:text-xs font-bold rounded-md shadow-2xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <IconAdjustmentsAlt size={14} />
            <span>Template HĐ</span>
          </button>

          <button
            type="button"
            onClick={() => setIsTaoHopDongModalOpen(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3 py-1.5 bg-[#406c89] hover:bg-[#345972] text-white text-xs font-bold rounded-md shadow-2xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <IconPlus size={14} />
            <span>Tạo hợp đồng</span>
          </button>

          <button
            type="button"
            onClick={() => setIsTaoYCSXModalOpen(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3 py-1.5 bg-[#406c89] hover:bg-[#345972] text-white text-xs font-bold rounded-md shadow-2xs transition-all cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <IconPlus size={14} />
            <span>Tạo YCSX</span>
          </button>
        </div>
      </div>

      {/* ── Summary Stats Row (2x2 on Mobile, 4 Cols on Desktop) ── */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-3 shrink-0">
        <div className="bg-white border border-slate-200/80 rounded-xl p-2.5 sm:p-3.5 shadow-2xs flex flex-col justify-center min-h-[54px] sm:min-h-[64px]">
          <p className="text-[10px] sm:text-[11px] text-slate-400 font-semibold mb-0.5 truncate">Tổng HĐ</p>
          <p className="text-base sm:text-xl font-black text-slate-900 tracking-tight">{totalCount}</p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-xl p-2.5 sm:p-3.5 shadow-2xs flex flex-col justify-center min-h-[54px] sm:min-h-[64px]">
          <p className="text-[10px] sm:text-[11px] text-slate-400 font-semibold mb-0.5 truncate">Đang thực hiện</p>
          <p className="text-base sm:text-xl font-black text-[#d97706] tracking-tight">{activeCount}</p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-xl p-2.5 sm:p-3.5 shadow-2xs flex flex-col justify-center min-h-[54px] sm:min-h-[64px]">
          <p className="text-[10px] sm:text-[11px] text-slate-400 font-semibold mb-0.5 truncate">Hoàn thành</p>
          <p className="text-base sm:text-xl font-black text-[#059669] tracking-tight">{doneCount}</p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-xl p-2.5 sm:p-3.5 shadow-2xs flex flex-col justify-center min-h-[54px] sm:min-h-[64px]">
          <p className="text-[10px] sm:text-[11px] text-slate-400 font-semibold mb-0.5 truncate">Tổng giá trị</p>
          <p className="text-base sm:text-xl font-black text-[#5850ec] tracking-tight truncate">{formatTongGiaTri(totalValue)}</p>
        </div>
      </div>

      {/* ── Search Bar ── */}
      <div className="relative shrink-0">
        <IconSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Tìm theo số HĐ, khách hàng, tên dự án..."
          className="w-full pl-8 pr-8 py-1.5 bg-white border border-slate-200/80 rounded-lg text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#406c89] shadow-2xs transition-all"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full cursor-pointer"
            title="Xóa tìm kiếm"
          >
            <IconX size={14} />
          </button>
        )}
      </div>

      {/* MOBILE SCROLL HINT */}
      <div className="flex items-center justify-between text-[10px] text-slate-400 px-1 sm:hidden">
        <span className="italic">← Vuốt ngang bảng để xem thêm thông tin & trạng thái →</span>
      </div>

      {/* ── Table Data (Matches Screenshot Columns & Rows 100%) ── */}
      <div className="flex-1 flex flex-col min-h-[350px] sm:min-h-0 bg-white border border-slate-200/80 rounded-lg shadow-2xs overflow-hidden">
        <div className="flex-1 overflow-x-auto sm:overflow-auto min-h-0 overscroll-x-contain [-webkit-overflow-scrolling:touch]">
          <table className="w-full text-xs text-left border-collapse min-w-[880px] sm:min-w-[1000px]">
            <thead className="sticky top-0 z-10 bg-slate-50 shadow-2xs border-b border-slate-200">
              <tr className="bg-slate-50 text-slate-500 font-semibold text-xs">
                <th className="px-4 py-3 font-semibold text-xs bg-slate-50 border-b border-slate-200 whitespace-nowrap cursor-pointer" onClick={() => handleSort('soHopDong')}>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600">
                    Số HĐ <IconArrowsSort size={12} className="text-slate-300" />
                  </span>
                </th>

                <th className="px-4 py-3 font-semibold text-xs bg-slate-50 border-b border-slate-200 whitespace-nowrap cursor-pointer" onClick={() => handleSort('khachHang')}>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600">
                    Khách hàng <IconArrowsSort size={12} className="text-slate-300" />
                  </span>
                </th>

                <th className="px-4 py-3 font-semibold text-xs bg-slate-50 border-b border-slate-200 whitespace-nowrap cursor-pointer" onClick={() => handleSort('tenDuAn')}>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600">
                    Tên mô hình <IconArrowsSort size={12} className="text-slate-300" />
                  </span>
                </th>

                <th className="px-4 py-3 font-semibold text-xs bg-slate-50 border-b border-slate-200 whitespace-nowrap cursor-pointer" onClick={() => handleSort('ngayKy')}>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600">
                    Ngày ký <IconArrowsSort size={12} className="text-slate-300" />
                  </span>
                </th>

                <th className="px-4 py-3 font-semibold text-xs bg-slate-50 border-b border-slate-200 whitespace-nowrap cursor-pointer" onClick={() => handleSort('nguoiLap')}>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600">
                    Người lập <IconArrowsSort size={12} className="text-slate-300" />
                  </span>
                </th>

                <th className="px-4 py-3 font-semibold text-xs bg-slate-50 border-b border-slate-200 whitespace-nowrap cursor-pointer" onClick={() => handleSort('giaTri')}>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600">
                    Giá trị sau thuế <IconArrowsSort size={12} className="text-slate-300" />
                  </span>
                </th>

                <th className="px-4 py-3 font-semibold text-xs bg-slate-50 border-b border-slate-200 whitespace-nowrap cursor-pointer" onClick={() => handleSort('trangThai')}>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600">
                    Trạng thái <IconArrowsSort size={12} className="text-slate-300" />
                  </span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-xs text-slate-400">
                    Không tìm thấy hợp đồng nào.
                  </td>
                </tr>
              ) : (
                paginatedList.map((item) => {
                  const getStatusStyle = (status: string) => {
                    switch (status) {
                      case 'Đang triển khai': return 'bg-amber-50 text-amber-700 border-amber-300';
                      case 'Đang tạm dừng':   return 'bg-orange-50 text-orange-600 border-orange-300';
                      case 'Đã hoàn thành':   return 'bg-emerald-50 text-emerald-700 border-emerald-300';
                      case 'Hủy':             return 'bg-rose-50 text-rose-600 border-rose-300';
                      default:                return 'bg-slate-100 text-slate-600 border-slate-200'; // Bản nháp
                    }
                  };

                  const isOpen = openStatusDropdownId === item.id;

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/70 transition-colors group"
                    >
                      {/* Số HĐ + Actions */}
                      <td className="px-4 py-4 align-top whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#5850ec] text-xs leading-snug cursor-pointer hover:underline">
                            {item.soHopDong}
                          </span>
                          <div className="flex items-center gap-1 text-slate-400">
                            <button
                              type="button"
                              onClick={() => setEditingHopDong(item)}
                              className="hover:text-slate-700 cursor-pointer transition-colors p-0.5 active:scale-95"
                              title="Sửa hợp đồng"
                            >
                              <IconPencil size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingHopDong(item)}
                              className="hover:text-rose-600 cursor-pointer transition-colors p-0.5 active:scale-95"
                              title="Xóa hợp đồng"
                            >
                              <IconTrash size={14} />
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Khách hàng */}
                      <td className="px-4 py-4 align-top max-w-[280px]">
                        <span className="font-bold text-slate-800 text-xs leading-snug">
                          {item.khachHang}
                        </span>
                      </td>

                      {/* Tên mô hình */}
                      <td className="px-4 py-4 align-top max-w-[220px]">
                        <span className="text-slate-500 font-medium text-xs truncate block" title={item.tenDuAn}>
                          {item.tenDuAn}
                        </span>
                      </td>

                      {/* Ngày ký */}
                      <td className="px-4 py-4 align-top text-xs text-slate-500 whitespace-nowrap font-mono">
                        {item.ngayKy}
                      </td>

                      {/* Người lập */}
                      <td className="px-4 py-4 align-top text-xs font-medium text-slate-600 whitespace-nowrap">
                        {item.nguoiLap || '—'}
                      </td>

                      {/* Giá trị sau thuế */}
                      <td className="px-4 py-4 align-top whitespace-nowrap">
                        <span className="font-bold text-slate-900 text-xs">
                          {new Intl.NumberFormat('vi-VN').format(item.giaTri)}đ
                        </span>
                      </td>

                      {/* Trạng thái – dropdown */}
                      <td className="px-4 py-4 align-top whitespace-nowrap">
                        <div className="flex flex-col items-start gap-1.5">
                          <div className="relative inline-block">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenStatusDropdownId(isOpen ? null : item.id)
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold transition-colors cursor-pointer active:scale-95 ${getStatusStyle(item.trangThai)}`}
                            >
                              <span>{item.trangThai}</span>
                              <IconChevronDown
                                size={12}
                                className={`opacity-60 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                              />
                            </button>

                            {isOpen && (
                              <>
                                {/* Overlay to close on outside click */}
                                <div
                                  className="fixed inset-0 z-20"
                                  onClick={() => setOpenStatusDropdownId(null)}
                                />
                                <div className="absolute left-0 top-full mt-1 z-30 bg-white border border-slate-200 rounded-lg shadow-lg py-1 min-w-[160px]">
                                  {STATUS_OPTIONS.map((opt) => (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => handleSelectStatus(item.id, opt)}
                                      className="w-full flex items-center justify-between gap-2 px-3 py-1.5 text-left text-xs font-medium hover:bg-slate-50 transition-colors cursor-pointer active:scale-95"
                                    >
                                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold ${getStatusStyle(opt)}`}>
                                        {opt}
                                      </span>
                                      {item.trangThai === opt && (
                                        <IconCheck size={13} className="text-[#406c89] shrink-0" />
                                      )}
                                    </button>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>

                          {item.trangThai === 'Bản nháp' && (
                            <div className="flex items-center gap-2.5 text-[11px] font-semibold">
                              <button
                                type="button"
                                onClick={() => setApprovingHopDong(item)}
                                className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 cursor-pointer transition-colors"
                              >
                                <IconCircleCheck size={14} className="text-emerald-600" />
                                <span>Duyệt</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setRejectingHopDong(item)}
                                className="inline-flex items-center gap-1 text-rose-700 hover:text-rose-800 cursor-pointer transition-colors"
                              >
                                <IconCircleX size={14} className="text-rose-600" />
                                <span>Từ chối</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION FOOTER */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalFiltered}
          itemsPerPage={ITEMS_PER_PAGE}
          itemName="hợp đồng"
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Modals */}
      <TemplateModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
      />

      <TaoHopDongModal
        isOpen={isTaoHopDongModalOpen}
        onClose={() => setIsTaoHopDongModalOpen(false)}
        onSave={handleSaveHopDong}
      />

      <SuaHopDongModal
        isOpen={editingHopDong !== null}
        onClose={() => setEditingHopDong(null)}
        onSave={handleUpdateHopDong}
        hopDong={editingHopDong}
      />

      <XoaHopDongModal
        isOpen={deletingHopDong !== null}
        onClose={() => setDeletingHopDong(null)}
        onConfirm={handleDeleteHopDong}
        soHopDong={deletingHopDong?.soHopDong || ''}
      />

      <TaoYCSXModal
        isOpen={isTaoYCSXModalOpen}
        onClose={() => setIsTaoYCSXModalOpen(false)}
      />

      <DuyetHopDongModal
        isOpen={approvingHopDong !== null}
        hopDong={approvingHopDong}
        isSubmitting={isApprovalSubmitting}
        onClose={() => !isApprovalSubmitting && setApprovingHopDong(null)}
        onConfirm={() => {
          if (approvingHopDong) return handleApproveOrReject(approvingHopDong, 'approve');
        }}
      />

      <TuChoiHopDongModal
        isOpen={rejectingHopDong !== null}
        hopDong={rejectingHopDong}
        isSubmitting={isApprovalSubmitting}
        onClose={() => !isApprovalSubmitting && setRejectingHopDong(null)}
        onConfirm={(reason) => {
          if (rejectingHopDong) return handleApproveOrReject(rejectingHopDong, 'reject', reason);
        }}
      />
    </div>
  );
}
