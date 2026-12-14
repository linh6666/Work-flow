"use client";

import { useState } from 'react';
import { IconMessageCircle, IconSend, IconX } from '@tabler/icons-react';

interface CommentModalProps {
  isOpen: boolean;
  postTitle: string;
  comments: string[];
  onClose: () => void;
  onCommentAdded: (comment: string) => void;
}

export default function CommentModal({ isOpen, postTitle, comments, onClose, onCommentAdded }: CommentModalProps) {
  const [comment, setComment] = useState('');

  if (!isOpen) return null;

  const submitComment = () => {
    if (!comment.trim()) return;
    onCommentAdded(comment.trim());
    setComment('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="comment-modal-title" className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2 text-[#294559]"><IconMessageCircle size={19} /><h2 id="comment-modal-title" className="text-sm font-bold">Bình luận</h2></div>
          <button type="button" onClick={onClose} aria-label="Đóng" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><IconX size={18} /></button>
        </header>
        <div className="space-y-4 p-5">
          <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">{postTitle}</p>
          {comments.length === 0 ? (
            <div className="py-5 text-center text-sm text-slate-400">Chưa có bình luận. Hãy bắt đầu cuộc trò chuyện.</div>
          ) : (
            <ul className="max-h-60 space-y-3 overflow-y-auto">
              {comments.map((item, index) => <li key={`${index}-${item}`} className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700"><span className="mb-1 block text-[10px] font-semibold text-[#597286]">Bạn</span>{item}</li>)}
            </ul>
          )}
          <div className="flex items-end gap-2">
            <textarea value={comment} onChange={(event) => setComment(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); submitComment(); } }} rows={2} placeholder="Viết bình luận..." className="min-h-12 flex-1 resize-none rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#7893a5] focus:ring-2 focus:ring-[#7893a5]/15" />
            <button type="button" onClick={submitComment} disabled={!comment.trim()} aria-label="Gửi bình luận" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#294559] text-white hover:bg-[#1e3548] disabled:cursor-not-allowed disabled:opacity-40"><IconSend size={17} /></button>
          </div>
          <p className="text-[10px] text-slate-400">Enter để gửi · Shift + Enter để xuống dòng</p>
        </div>
      </section>
    </div>
  );
}
