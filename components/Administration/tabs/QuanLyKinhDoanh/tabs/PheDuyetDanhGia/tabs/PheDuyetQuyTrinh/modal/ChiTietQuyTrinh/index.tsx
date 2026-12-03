"use client";

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { IconCircleCheck, IconCircleX, IconClock, IconFile, IconHistory, IconPaperclip, IconPencil, IconTrash, IconUpload, IconX } from '@tabler/icons-react';
import DuyetQuyTrinhModal from '../DuyetQuyTrinh';
import TuChoiQuyTrinhModal from '../TuChoiQuyTrinh';

export interface ProcessApprovalDetail {
  id: string; groupName: string; badgeStep: string; ma: string; khachHang: string;
  moTa: string; ngayTao: string; nguoiLap: string;
  nguoiLienHe?: string; dienThoaiLienHe?: string; noiDungYeuCau?: string;
  tinhTrangHoSo?: string; thoiGianBaoGia?: string; thoiGianMoHinh?: string;
  duongDanHoSo?: string; tiLeMoHinh?: string; kichThuocDuKien?: string;
  diaDiemLapDat?: string; loaiChan?: string; kinh?: string; taiLieu?: string[];
}
interface Props { item: ProcessApprovalDetail | null; onClose: () => void; onApprove: () => void; onReject: (reason: string) => void; }
type Row = { label: string; value?: string };

function Details({ title, rows }: { title: string; rows: Row[] }) {
  return <section className="rounded-xl border border-slate-200 bg-white px-5 py-4">
    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#406c89]">{title}</h3>
    <dl className="divide-y divide-slate-200">{rows.map(row => <div key={row.label} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[40%_60%] sm:gap-4">
      <dt className="text-xs text-slate-500">{row.label}</dt><dd className="break-words text-xs font-medium leading-relaxed text-slate-800">{row.value || '—'}</dd>
    </div>)}</dl>
  </section>;
}

export default function ChiTietQuyTrinhModal({ item, onClose, onApprove, onReject }: Props) {
  const [decision, setDecision] = useState<'approve' | 'reject' | null>(null);
  if (!item) return null;
  const general: Row[] = [
    { label: 'Số đề xuất', value: item.ma }, { label: 'Ngày lập', value: item.ngayTao },
    { label: 'Người lập', value: item.nguoiLap }, { label: 'Đơn vị liên hệ / Contact Company', value: item.khachHang },
    { label: 'Người liên hệ / Contact Person', value: item.nguoiLienHe }, { label: 'Điện thoại liên hệ', value: item.dienThoaiLienHe },
    { label: 'Nội dung yêu cầu KH gửi / Quoting content', value: item.noiDungYeuCau },
    { label: 'Tên mô hình / dự án', value: item.moTa }, { label: 'Tình trạng hồ sơ / Drawing Status', value: item.tinhTrangHoSo },
    { label: 'Thời gian cần Báo giá', value: item.thoiGianBaoGia }, { label: 'Thời gian cần Mô hình', value: item.thoiGianMoHinh },
    { label: 'Đường dẫn lưu hồ sơ', value: item.duongDanHoSo },
  ];
  const model: Row[] = [
    { label: 'Tỷ lệ mô hình', value: item.tiLeMoHinh }, { label: 'Kích thước dự kiến', value: item.kichThuocDuKien },
    { label: 'Địa điểm lắp đặt', value: item.diaDiemLapDat }, { label: 'Loại chân', value: item.loaiChan },
    { label: 'Kính', value: item.kinh },
  ];
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-2 backdrop-blur-sm sm:p-4"
    onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="detail-title" className="flex max-h-[96vh] w-full max-w-[1540px] flex-col overflow-hidden rounded-xl bg-slate-50 shadow-2xl">
      <header className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-3">
        <div><h2 id="detail-title" className="text-base font-bold text-slate-900">Chi tiết quy trình phê duyệt</h2><p className="mt-1 text-xs text-slate-500">{item.ma} · {item.khachHang}</p></div>
        <button type="button" onClick={onClose} aria-label="Đóng" className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><IconX size={19} /></button>
      </header>
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-3 sm:p-5">
        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-xs text-amber-800"><IconClock size={17} /> Đề xuất này đang chờ bạn phê duyệt.</div>
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#406c89]">Approval workflow · Quy trình phê duyệt</p>
          <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div className="rounded-lg bg-[#eadccd] p-3 text-xs"><div className="flex items-center gap-2 font-semibold"><IconFile size={15} /> Người lập</div><p className="mt-1">{item.nguoiLap || '—'}</p></div>
            <span className="hidden text-lg text-slate-500 md:block">›</span>
            <div className="rounded-lg bg-slate-100 p-3 text-xs"><div className="flex items-center gap-2 font-semibold"><IconPencil size={15} /> QL Kinh doanh</div><p className="mt-1">Bùi Thị Duyên</p><p className="mt-1 text-[11px] text-slate-500">02/12/2026</p></div>
            <span className="hidden text-lg text-slate-500 md:block">›</span>
            <div className="rounded-lg bg-emerald-950/[0.08] p-3 text-xs"><div className="flex items-center gap-2 font-semibold"><IconCircleCheck size={15} /> Phó Giám đốc</div><p className="mt-1">—</p><div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => setDecision('approve')} className="inline-flex items-center gap-1 rounded-md bg-[#1d3b32] px-3 py-2 font-semibold text-white"><IconCircleCheck size={14} /> Phê duyệt</button>
              <button type="button" onClick={() => setDecision('reject')} className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-white px-3 py-2 font-semibold text-rose-700"><IconCircleX size={14} /> Từ chối</button>
            </div></div>
          </div>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#406c89]">Tài liệu / hình ảnh đính kèm (phục vụ phê duyệt)</h3>
          <button type="button" className="mb-3 inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-xs font-medium"><IconUpload size={15} /> Tải lên tài liệu / hình ảnh</button>
          {item.taiLieu?.length ? item.taiLieu.map(file => <div key={file} className="flex items-center justify-between gap-3 rounded-md border border-slate-200 px-3 py-2.5 text-xs text-[#406c89]"><span className="flex items-center gap-2 break-all"><IconPaperclip size={15} />{file}</span><button type="button" aria-label={`Xóa ${file}`}><IconTrash size={15} /></button></div>) : <p className="rounded-md border border-dashed border-slate-200 px-3 py-3 text-xs text-slate-400">Chưa có tài liệu đính kèm</p>}
        </section>
        <Details title="Thông tin chung" rows={general} />
        <Details title="Thông tin mô hình" rows={model} />
        <button type="button" className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-xs font-medium text-slate-600"><IconHistory size={16} /> Lịch sử thay đổi đề xuất <span className="ml-auto text-base">›</span></button>
      </div>
      <footer className="flex shrink-0 justify-end border-t border-slate-200 bg-white px-5 py-3"><button type="button" onClick={onClose} className="rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold">Đóng</button></footer>
    </section>
    {decision === 'approve' && createPortal(<DuyetQuyTrinhModal code={item.ma} onClose={() => setDecision(null)} onConfirm={() => { setDecision(null); onApprove(); }} />, document.body)}
    {decision === 'reject' && createPortal(<TuChoiQuyTrinhModal code={item.ma} onClose={() => setDecision(null)} onConfirm={(reason) => { setDecision(null); onReject(reason); }} />, document.body)}
  </div>;
}
