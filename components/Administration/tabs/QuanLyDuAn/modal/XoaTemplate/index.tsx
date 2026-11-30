"use client";

import React, { useState } from 'react';
import { IconX, IconTrash } from '@tabler/icons-react';
import { TemplateItem } from '../QuanLyTemplate';
import { deleteProjectFormTemplate } from '@/api/apiGetProjectFormTemplate';
import { NotificationExtension } from '@/common/extension/NotificationExtension';

interface XoaTemplateModalProps {
  item: TemplateItem | null;
  onClose: () => void;
  onDeleted: (id: string) => void;
}

export default function XoaTemplateModal({ item, onClose, onDeleted }: XoaTemplateModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!item) return null;

  const handleConfirm = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteProjectFormTemplate(item.id);
      NotificationExtension.Success('Xóa template thành công!');
      onDeleted(item.id);
      onClose();
    } catch (err: any) {
      NotificationExtension.Fails(err?.message || 'Xóa template thất bại!');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#406c89] text-white">
          <div className="flex items-center gap-2">
            <IconTrash size={18} />
            <h3 className="text-sm font-bold">Xác nhận xóa Template</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
          >
            <IconX size={16} />
          </button>
        </div>

        <div className="p-5 text-xs text-slate-600 space-y-2">
          <p>
            Bạn có chắc chắn muốn xóa template{' '}
            <span className="font-bold text-slate-800">{item.tenTemplate}</span>?
          </p>
          <p className="text-[11px] text-slate-400">Hành động này không thể hoàn tác.</p>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-medium cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={handleConfirm}
            className="px-4 py-1.5 rounded-lg bg-[#406c89] hover:bg-[#345972] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
          >
            {isDeleting ? 'Đang xóa...' : 'Xóa'}
          </button>
        </div>
      </div>
    </div>
  );
}
