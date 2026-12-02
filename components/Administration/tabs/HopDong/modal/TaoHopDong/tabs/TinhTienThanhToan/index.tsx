"use client";

import React, { useState } from 'react';
import { IconCheck, IconPlus, IconTrash } from '@tabler/icons-react';

export interface PaymentStage {
  id: string;
  label: string;
  percent: number;
  condition: string;
}

interface TinhTienThanhToanTabProps {
  tongSauThue?: number;
  stages?: PaymentStage[];
  setStages?: React.Dispatch<React.SetStateAction<PaymentStage[]>>;
  [key: string]: unknown;
}

export const DEFAULT_PAYMENT_STAGES: PaymentStage[] = [
  {
    id: 'stage-1',
    label: 'Tạm ứng',
    percent: 50,
    condition: '',
  },
  {
    id: 'stage-2',
    label: 'Thanh toán lần 1',
    percent: 40,
    condition: 'sau khi đạt 90% khối lượng công việc',
  },
  {
    id: 'stage-3',
    label: 'Thanh toán cuối',
    percent: 10,
    condition: 'sau khi bàn giao và nghiệm thu hoàn thành',
  },
];

export default function TinhTienThanhToanTab({
  tongSauThue: propTongSauThue = 0,
  stages: propStages,
  setStages: propSetStages,
}: TinhTienThanhToanTabProps) {
  const [localStages, setLocalStages] = useState<PaymentStage[]>(DEFAULT_PAYMENT_STAGES);
  const stages = propStages ?? localStages;
  const setStages = propSetStages ?? setLocalStages;

  const formattedTongSauThue = propTongSauThue.toLocaleString('vi-VN');
  const totalPercent = stages.reduce((sum, s) => sum + (Number(s.percent) || 0), 0);

  const handleUpdateStage = (id: string, field: keyof PaymentStage, value: string | number) => {
    setStages((prev) =>
      prev.map((stage) => (stage.id === id ? { ...stage, [field]: value } : stage))
    );
  };

  const handleAddStage = () => {
    const nextIndex = stages.length;
    setStages((prev) => [
      ...prev,
      {
        id: `stage-${Date.now()}`,
        label: `Thanh toán lần ${nextIndex}`,
        percent: 0,
        condition: '',
      },
    ]);
  };

  const handleDeleteStage = (id: string) => {
    setStages((prev) => prev.filter((stage) => stage.id !== id));
  };

  return (
    <div className="space-y-3.5 animate-fade-in text-xs text-slate-700">
      {/* Top Banner Card: Tổng giá trị HĐ (sau thuế) */}
      <div className="bg-[#f4f6ff]/70 border border-[#dbe0fe] rounded-2xl p-4 sm:p-5 select-none space-y-1">
        <div className="text-xs font-bold text-[#406c89]">
          Tổng giá trị HĐ (sau thuế)
        </div>
        <div className="text-xl sm:text-2xl font-extrabold text-[#2C4159]">
          {formattedTongSauThue} VNĐ
        </div>
      </div>

      {/* Payment Stages List */}
      <div className="space-y-3">
        {stages.map((stage) => {
          const stageAmount = Math.round((propTongSauThue * (Number(stage.percent) || 0)) / 100);
          return (
            <div
              key={stage.id}
              className="bg-white border border-slate-200/90 rounded-xl p-3.5 space-y-2 shadow-2xs"
            >
              {/* Row 1: Label + Percent + Delete */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={stage.label}
                  onChange={(e) => handleUpdateStage(stage.id, 'label', e.target.value)}
                  placeholder="Tên đợt thanh toán..."
                  className="flex-1 h-8 px-3 rounded-lg border border-slate-200/90 bg-slate-50/70 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89]"
                />
                <div className="flex items-center gap-1.5 shrink-0">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={stage.percent}
                    onChange={(e) =>
                      handleUpdateStage(stage.id, 'percent', parseFloat(e.target.value) || 0)
                    }
                    className="w-16 h-8 px-2 text-center rounded-lg border border-slate-200/90 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] font-mono"
                  />
                  <span className="text-xs text-slate-500 font-medium">%</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteStage(stage.id)}
                    title="Xóa đợt thanh toán"
                    aria-label="Xóa đợt thanh toán"
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <IconTrash size={14} />
                  </button>
                </div>
              </div>

              {/* Row 2: Calculated amount */}
              <div className="text-[11px] text-slate-500">
                Số tiền:{' '}
                <span className="font-semibold text-[#406c89]">
                  {stageAmount.toLocaleString('vi-VN')} VNĐ
                </span>
              </div>

              {/* Row 3: Payment condition */}
              <input
                type="text"
                value={stage.condition}
                onChange={(e) => handleUpdateStage(stage.id, 'condition', e.target.value)}
                placeholder="Điều kiện thanh toán (vd: sau khi đạt 90% khối lượng công việc)"
                className="w-full h-8 px-3 rounded-lg border border-slate-200/90 bg-slate-50/50 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#406c89]"
              />
            </div>
          );
        })}
      </div>

      {/* Footer: Add Stage Button + Total Percent */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={handleAddStage}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
        >
          <IconPlus size={14} />
          <span>Thêm đợt thanh toán</span>
        </button>

        <div
          className={`inline-flex items-center gap-1 text-xs font-semibold ${
            totalPercent === 100 ? 'text-emerald-600' : 'text-amber-600'
          }`}
        >
          <span>Tổng tỷ lệ: {totalPercent}%</span>
          {totalPercent === 100 && <IconCheck size={14} />}
        </div>
      </div>
    </div>
  );
}
