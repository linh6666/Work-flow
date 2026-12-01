"use client";

import React from 'react';
import { IconX } from '@tabler/icons-react';

export interface CreateProposalInput {
  nguon: string;
  ten: string;
  soMuc: number;
  soTien: number;
  ngay: string;
}

interface CreateProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (proposal: CreateProposalInput) => void;
}

export default function CreateProposalModal({
  isOpen,
  onClose,
  onSubmit,
}: CreateProposalModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit({
      nguon: String(formData.get('nguon') || ''),
      ten: String(formData.get('ten') || ''),
      soMuc: Number(formData.get('soMuc')),
      soTien: Number(formData.get('soTien')),
      ngay: String(formData.get('ngay') || ''),
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-proposal-title"
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 id="create-proposal-title" className="text-base font-bold text-slate-800">
              T&#7841;o &#273;&#7873; xu&#7845;t
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Nh&#7853;p th&#244;ng tin &#273;&#7873; xu&#7845;t chi ph&#237; m&#7899;i.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="&#272;&#243;ng"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <IconX size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label htmlFor="proposal-source" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Ngu&#7891;n
            </label>
            <input
              id="proposal-source"
              name="nguon"
              required
              autoFocus
              placeholder="T&#224;i ch&#237;nh / H&#224;nh ch&#237;nh / Kho"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#406c89] focus:ring-2 focus:ring-[#406c89]/15"
            />
          </div>

          <div>
            <label htmlFor="proposal-description" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Di&#7877;n gi&#7843;i
            </label>
            <textarea
              id="proposal-description"
              name="ten"
              required
              rows={3}
              className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#406c89] focus:ring-2 focus:ring-[#406c89]/15"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="proposal-count" className="mb-1.5 block text-xs font-semibold text-slate-700">
                S&#7889; m&#7909;c
              </label>
              <input
                id="proposal-count"
                name="soMuc"
                type="number"
                min="1"
                step="1"
                required
                defaultValue="1"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#406c89] focus:ring-2 focus:ring-[#406c89]/15"
              />
            </div>
            <div>
              <label htmlFor="proposal-amount" className="mb-1.5 block text-xs font-semibold text-slate-700">
                T&#7893;ng ti&#7873;n (&#273;)
              </label>
              <input
                id="proposal-amount"
                name="soTien"
                type="number"
                min="0"
                step="1000"
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#406c89] focus:ring-2 focus:ring-[#406c89]/15"
              />
            </div>
            <div>
              <label htmlFor="proposal-date" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Ng&#224;y &#273;&#7873; xu&#7845;t
              </label>
              <input
                id="proposal-date"
                name="ngay"
                type="date"
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#406c89] focus:ring-2 focus:ring-[#406c89]/15"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              H&#7911;y
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#406c89] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#345a73]"
            >
              L&#432;u &#273;&#7873; xu&#7845;t
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}