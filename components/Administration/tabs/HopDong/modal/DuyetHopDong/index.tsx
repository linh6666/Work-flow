"use client";

import React from 'react';
import { IconCircleCheck, IconX } from '@tabler/icons-react';
import { HopDongItem } from '../../index';

interface DuyetHopDongModalProps {
  isOpen: boolean;
  hopDong: HopDongItem | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

export default function DuyetHopDongModal({
  isOpen,
  hopDong,
  isSubmitting = false,
  onClose,
  onConfirm,
}: DuyetHopDongModalProps) {
  if (!isOpen || !hopDong) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-md overflow-hidden animate-scale-up">
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-emerald-50/50">
          <div className="flex items-center gap-2 text-emerald-700">
            <IconCircleCheck size={18} />
            <h3 className="font-bold text-sm text-slate-900">Xác nhận duyệt hợp đồng</h3>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer p-1"
            aria-label="Đóng modal"
          >
            <IconX size={16} />
          </button>
        </div>

        <div className="p-5 space-y-3 text-xs text-slate-600">
          <p>
            Bạn có chắc chắn muốn duyệt hợp đồng{' '}
            <span className="font-bold text-slate-900">{hopDong.soHopDong}</span> không?
          </p>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 space-y-1">
            <p className="truncate">
              <span className="text-slate-400">Khách hàng:</span>{' '}
              <span className="font-semibold text-slate-800">{hopDong.khachHang}</span>
            </p>
            <p className="truncate">
              <span className="text-slate-400">Dự án:</span>{' '}
              <span className="font-semibold text-slate-800">{hopDong.tenDuAn}</span>
            </p>
          </div>
          <p className="text-[11px] text-emerald-700">
            Sau khi duyệt, hợp đồng sẽ chuyển sang trạng thái <strong>Đang triển khai</strong>.
          </p>
        </div>

        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/60 flex items-center justify-end gap-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer disabled:opacity-50"
          >
            Hủy
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => void onConfirm()}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
          >
            <IconCircleCheck size={14} />
            <span>{isSubmitting ? 'Đang duyệt...' : 'Xác nhận duyệt'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
