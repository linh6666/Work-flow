"use client";

import React, { useState } from 'react';
import { IconPlus } from '@tabler/icons-react';
import CreateProposalModal, { CreateProposalInput } from './modal/TaoDeXuatModal';
import { formatCurrency } from '../../types';

interface DeXuatItem {
  id: string;
  stage: string;
  nguon: string;
  ten: string;
  soMuc: number;
  soTien: number;
  maHt: string | null;
  tongTienHt: number | null;
  chenhLech: number | null;
  trangThaiHt: string | null;
  trangThai: string;
  ngay: string;
}
export default function DeXuatDuyetChiTab() {
  const [deXuatData, setDeXuatData] = useState<DeXuatItem[]>([
    {
      id: '19-2026/DXTU-MHV',
      stage: 'approved-dxdc',
      nguon: 'T\u{e0}i ch\u{ed}nh',
      ten: 'T\u{1ea1}m \u{1ee9}ng \u{b7} TT ti\u{1ec1}n l\u{1b0}\u{1a1}ng, b\u{1ea3}o hi\u{1ec3}m, qu\u{1ef9} pctt, ti\u{1ec1}n l\u{1b0}\u{1a1}ng c\u{1ed5} gi\u{e1}o\u{2026}',
      soMuc: 6,
      soTien: 751654210,
      trangThai: '\u{110}\u{e3} duy\u{1ec7}t',
      ngay: '19/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '14-2026/DXTU-MHV',
      stage: 'approved-dxdc',
      nguon: 'T\u{e0}i ch\u{ed}nh',
      ten: 'T\u{1ea1}m \u{1ee9}ng \u{b7} Thanh to\u{e1}n ti\u{1ec1}n l\u{1b0}\u{1a1}ng',
      soMuc: 4,
      soTien: 601719040,
      trangThai: '\u{110}\u{e3} duy\u{1ec7}t',
      ngay: '14/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '18-2026/DXTU-MHV',
      stage: 'approved-dxdc',
      nguon: 'T\u{e0}i ch\u{ed}nh',
      ten: 'T\u{1ea1}m \u{1ee9}ng \u{b7} T\u{1ea1}m \u{1ee9}ng',
      soMuc: 2,
      soTien: 437387573,
      trangThai: '\u{110}\u{e3} duy\u{1ec7}t',
      ngay: '18/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: 'MUA-NVL-11/2026',
      stage: 'approved-dxdc',
      nguon: 'Kho - Mua NVL',
      ten: 'B\u{1ea3}ng mua NVL th\u{e1}ng 11/2026',
      soMuc: 118,
      soTien: 263702605,
      trangThai: 'PG\u{110} \u{111}\u{e3} duy\u{1ec7}t',
      ngay: '01/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '15-2026/DXTU-MHV',
      stage: 'approved-dxdc',
      nguon: 'T\u{e0}i ch\u{ed}nh',
      ten: 'T\u{1ea1}m \u{1ee9}ng \u{b7} TT chi ph\u{ed} \u{111}i c\u{f4}ng t\u{e1}c, ti\u{1ec1}n NVL x\u{103}ng xe, keo, v\u{ed}t',
      soMuc: 10,
      soTien: 149064265,
      trangThai: '\u{110}\u{e3} duy\u{1ec7}t',
      ngay: '15/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '16-2026/DXTU-MHV',
      stage: 'approved-dxdc',
      nguon: 'T\u{e0}i ch\u{ed}nh',
      ten: 'T\u{1ea1}m \u{1ee9}ng \u{b7} T\u{1ea1}m \u{1ee9}ng mua NVL, chi ph\u{ed} h\u{e0}nh ch\u{ed}nh',
      soMuc: 6,
      soTien: 101975000,
      trangThai: '\u{110}\u{e3} duy\u{1ec7}t',
      ngay: '16/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '16112026-\u{110}H/QLK-MHV',
      stage: 'pending-manager',
      nguon: 'Kho - \u{110}H NCC',
      ten: 'C\u{d4}NG TY TNHH CXT',
      soMuc: 2,
      soTien: 47178720,
      trangThai: 'Ch\u{1edd} QL KD duy\u{1ec7}t',
      ngay: '16/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '42-2026/DXDC-HC',
      stage: 'accounting',
      nguon: 'H\u{e0}nh ch\u{ed}nh',
      ten: 'DXDC D\u{1ef0} KI\u{1ebe}N CHI PH\u{cd} C\u{d4}NG T\u{c1}C T\u{c2}Y NINH',
      soMuc: 8,
      soTien: 46240000,
      trangThai: 'PG\u{110} \u{111}\u{e3} duy\u{1ec7}t',
      maHt: '42-2026/HT-HC',
      tongTienHt: 47695999,
      chenhLech: 1455999,
      trangThaiHt: 'Ch\u{1edd} QL KD duy\u{1ec7}t',
      ngay: '11/11/2026',
    },
    {
      id: '44-2026/DXDC-HC',
      stage: 'accounting',
      nguon: 'H\u{e0}nh ch\u{ed}nh',
      ten: 'DXDC D\u{1ef0} KI\u{1ebe}N CHI PH\u{cd} C\u{d4}NG T\u{c1}C T\u{c2}Y NINH',
      soMuc: 8,
      soTien: 42452000,
      trangThai: 'PG\u{110} \u{111}\u{e3} duy\u{1ec7}t',
      maHt: '44-2026/HT-HC',
      tongTienHt: 44559000,
      chenhLech: 2107000,
      trangThaiHt: 'Ch\u{1edd} QL KD duy\u{1ec7}t',
      ngay: '11/11/2026',
    },
    {
      id: '17-2026/DXTU-MHV',
      stage: 'approved-dxdc',
      nguon: 'T\u{e0}i ch\u{ed}nh',
      ten: 'T\u{1ea1}m \u{1ee9}ng \u{b7} T\u{1ea1}m \u{1ee9}ng',
      soMuc: 2,
      soTien: 35856000,
      trangThai: '\u{110}\u{e3} duy\u{1ec7}t',
      ngay: '17/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '11112026-\u{110}H/QLK-MHV',
      stage: 'approved-dxdc',
      nguon: 'Kho - \u{110}H NCC',
      ten: 'C\u{d4}NG TY TNHH ONELED',
      soMuc: 1,
      soTien: 14300000,
      trangThai: 'PG\u{110} \u{111}\u{e3} duy\u{1ec7}t',
      ngay: '11/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '01112026-\u{110}H/QLK-MHV',
      stage: 'approved-dxdc',
      nguon: 'Kho - \u{110}H NCC',
      ten: 'C\u{f4}ng ty g\u{1ed7} \u{110}\u{1ee9}c Tu\u{1ea5}n',
      soMuc: 1,
      soTien: 13344600,
      trangThai: 'PG\u{110} \u{111}\u{e3} duy\u{1ec7}t',
      ngay: '01/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '41-2026/DXDC-HC',
      stage: 'approved-dxdc',
      nguon: 'H\u{e0}nh ch\u{ed}nh',
      ten: 'DXDC H\u{c0}NH CH\u{cd}NH TH\u{c1}NG 11',
      soMuc: 35,
      soTien: 9755000,
      trangThai: 'PG\u{110} \u{111}\u{e3} duy\u{1ec7}t',
      ngay: '11/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '09112026-\u{110}H/QLK-MHV',
      stage: 'pending-manager',
      nguon: 'Kho - \u{110}H NCC',
      ten: 'V\u{1ead}t t\u{1b0} kim kh\u{ed} T\u{e2}n \u{110}\u{1ea1}i Ph\u{e1}t',
      soMuc: 15,
      soTien: 6774058,
      trangThai: 'Ch\u{1edd} QL KD duy\u{1ec7}t',
      ngay: '09/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '03112026-\u{110}H/QLK-MHV',
      stage: 'approved-dxdc',
      nguon: 'Kho - \u{110}H NCC',
      ten: 'C\u{f4}ng ty TNHH Xu\u{e2}n An',
      soMuc: 5,
      soTien: 6639000,
      trangThai: 'PG\u{110} \u{111}\u{e3} duy\u{1ec7}t',
      ngay: '03/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    },
    {
      id: '19112026-\u{110}H/QLK-MHV',
      stage: 'approved-dxdc',
      nguon: 'Kho - \u{110}H NCC',
      ten: 'C\u{1eed}a h\u{e0}ng H\u{1ea3}o Phong',
      soMuc: 1,
      soTien: 5209920,
      trangThai: 'PG\u{110} \u{111}\u{e3} duy\u{1ec7}t',
      ngay: '19/11/2026',
      maHt: null,
      tongTienHt: null,
      chenhLech: null,
      trangThaiHt: null,
    }
  ]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('2026-11');
  const [activeStage, setActiveStage] = useState('all');
  const handleCreateProposal = (proposal: CreateProposalInput) => {
    const [year, month, day] = proposal.ngay.split('-');
    setDeXuatData((current) => [
      {
        id: 'DX-' + Date.now(),
        stage: 'pending-manager',
        nguon: proposal.nguon,
        ten: proposal.ten,
        soMuc: proposal.soMuc,
        soTien: proposal.soTien,
        maHt: null,
        tongTienHt: null,
        chenhLech: null,
        trangThaiHt: null,
        trangThai: 'Ch\u{1edd} QL KD duy\u{1ec7}t',
        ngay: day + '/' + month + '/' + year,
      },
      ...current,
    ]);
    setSelectedMonth(year + '-' + month);
    setActiveStage('all');
    setIsCreateModalOpen(false);
  };
  const filteredDeXuat = deXuatData.filter((item) => {
    const [day, month, year] = item.ngay.split('/');
    const matchesMonth = year + '-' + month === selectedMonth;
    const matchesStage = activeStage === 'all' || item.stage === activeStage;
    return matchesMonth && matchesStage;
  });

  return (
    <div className="flex-1 overflow-y-auto space-y-4 pr-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: <>T&#7845;t c&#7843; &#273;&#7873; xu&#7845;t</> },
            { id: 'approved-dxdc', label: <>Duy&#7879;t &#272;XDC</> },
            { id: 'accounting', label: <>H&#7841;ch to&#225;n</> },
            { id: 'pending-manager', label: <>Ch&#7901; QL KD duy&#7879;t</> },
            { id: 'pending-deputy', label: <>Ch&#7901; PG&#272; duy&#7879;t</> },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveStage(tab.id)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${activeStage === tab.id ? 'border-[#406c89] bg-[#406c89] font-bold text-white' : 'border-slate-200 bg-white font-medium text-slate-700 hover:bg-slate-50'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setIsCreateModalOpen(true)} className="flex items-center gap-2 rounded-lg bg-[#406c89] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#345a73]">
          <IconPlus size={15} />
          <span>T&#7841;o &#273;&#7873; xu&#7845;t</span>
        </button>
      </div>
      <div className="space-y-3">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-sm font-extrabold text-slate-800">Danh s&#225;ch &#272;&#7873; xu&#7845;t Duy&#7879;t chi &amp; T&#7841;m &#7913;ng</h3>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <span>Th&#225;ng / n&#259;m</span>
            <input
              type="month"
              value={selectedMonth}
              onChange={(event) => setSelectedMonth(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 outline-none focus:border-[#406c89] focus:ring-2 focus:ring-[#406c89]/15"
            />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-max w-full text-xs text-left border-collapse">
            <thead className="bg-[#406c89] text-white uppercase text-[10.5px] font-bold">
              <tr>
                <th className="px-3 py-2.5 border-r border-white/15 whitespace-nowrap">NG&#192;Y &#272;&#7872; XU&#7844;T</th>
                <th className="px-3 py-2.5 border-r border-white/15 whitespace-nowrap">NGUỒN</th>
                <th className="px-3 py-2.5 border-r border-white/15 whitespace-nowrap">SỐ ĐỀ XUẤT</th>
                <th className="px-3 py-2.5 border-r border-white/15 whitespace-nowrap">DIỄN GIẢI</th>
                <th className="px-3 py-2.5 border-r border-white/15 text-center whitespace-nowrap">SỐ MỤC</th>
                <th className="px-3 py-2.5 border-r border-white/15 text-right whitespace-nowrap">TỔNG TIỀN</th>
                <th className="px-3 py-2.5 border-r border-white/15 text-center whitespace-nowrap">TRẠNG THÁI DUYỆT</th>
                <th className="px-3 py-2.5 border-r border-white/15 text-center whitespace-nowrap">SỐ HT</th>
                <th className="px-3 py-2.5 border-r border-white/15 text-right whitespace-nowrap">TỔNG TIỀN HT</th>
                <th className="px-3 py-2.5 border-r border-white/15 text-right whitespace-nowrap">CHÊNH LỆCH</th>
                <th className="px-3 py-2.5 text-center whitespace-nowrap">TRẠNG THÁI HT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredDeXuat.map((dx) => (
                <tr key={dx.id} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2.5 border-r border-slate-100 text-slate-600 whitespace-nowrap">{dx.ngay}</td>
                  <td className="px-3 py-2.5 border-r border-slate-100 text-slate-600 whitespace-nowrap">{dx.nguon}</td>
                  <td className="px-3 py-2.5 border-r border-slate-100 font-bold text-[#406c89] whitespace-nowrap">{dx.id}</td>
                  <td className="px-3 py-2.5 border-r border-slate-100 font-semibold text-slate-800 whitespace-nowrap">{dx.ten}</td>
                  <td className="px-3 py-2.5 border-r border-slate-100 text-center text-slate-600 whitespace-nowrap">{dx.soMuc}</td>
                  <td className="px-3 py-2.5 border-r border-slate-100 text-right font-bold text-slate-900 whitespace-nowrap">{formatCurrency(dx.soTien)}</td>
                  <td className="px-3 py-2.5 border-r border-slate-100 text-center whitespace-nowrap">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border ${dx.stage === 'rejected' ? 'bg-rose-50 text-rose-600 border-rose-200' : dx.stage.startsWith('pending') ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'}`}
                    >
                      {dx.trangThai}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 border-r border-slate-100 text-center text-slate-500 whitespace-nowrap">{dx.maHt ?? '\u2014'}</td>
                  <td className="px-3 py-2.5 border-r border-slate-100 text-right text-slate-600 whitespace-nowrap">{dx.tongTienHt != null ? formatCurrency(dx.tongTienHt) : '\u2014'}</td>
                  <td className="px-3 py-2.5 border-r border-slate-100 text-right text-slate-600 whitespace-nowrap">{dx.chenhLech != null ? formatCurrency(dx.chenhLech) : '\u2014'}</td>
                  <td className="px-3 py-2.5 text-center text-slate-500 whitespace-nowrap">{dx.trangThaiHt ?? '\u2014'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <CreateProposalModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateProposal}
      />
    </div>
  );
}
