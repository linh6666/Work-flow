"use client";

import { useState } from 'react';
import {
  IconBookmark,
  IconCheck,
  IconChevronLeft,
  IconMessageCircle,
  IconPencil,
  IconSend,
  IconTrash,
  IconX,
} from '@tabler/icons-react';

interface CommentModalProps {
  isOpen: boolean;
  postTitle: string;
  category: string;
  date: string;
  description: string;
  author: string;
  comments: string[];
  onClose: () => void;
  onCommentAdded: (comment: string) => void;
}

const reactions = ['👍 Yêu thích', '🎉 Chúc mừng', '🙏 Cảm ơn', '💡 Hữu ích'];

export default function CommentModal({
  isOpen,
  postTitle,
  category,
  date,
  description,
  author,
  comments,
  onClose,
  onCommentAdded,
}: CommentModalProps) {
  const [comment, setComment] = useState('');

  if (!isOpen) return null;

  const submitComment = () => {
    const value = comment.trim();
    if (!value) return;
    onCommentAdded(value);
    setComment('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-1 sm:p-4" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="comment-modal-title" className="flex h-[min(96vh,900px)] w-full max-w-[790px] flex-col overflow-hidden rounded-xl border border-slate-300 bg-[#f8f8f6] shadow-2xl">
        <header className="z-10 flex h-11 shrink-0 items-center justify-between bg-[#294544] px-4 text-white">
          <button type="button" onClick={onClose} className="flex items-center gap-1 text-xs font-semibold text-white/90 hover:text-white"><IconChevronLeft size={16} />Quay lại</button>
          <div className="flex items-center gap-3 sm:gap-5">
            <button type="button" className="flex items-center gap-1 text-xs font-semibold text-white/80 hover:text-white"><IconBookmark size={15} />Lưu bài</button>
            <button type="button" aria-label="Chỉnh sửa" className="text-white/80 hover:text-white"><IconPencil size={15} /></button>
            <button type="button" aria-label="Xóa" className="text-white/80 hover:text-white"><IconTrash size={15} /></button>
            <button type="button" onClick={onClose} aria-label="Đóng" className="text-white/80 hover:text-white"><IconX size={17} /></button>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="bg-[#eaf0f3] px-5 py-4 sm:px-7 sm:py-5">
            <p className="text-[10px] font-bold tracking-[0.15em] text-[#526b7b]">▣ &nbsp;MHV PROJECTS / PROJECT STORY</p>
            <h2 id="comment-modal-title" className="mt-1 font-serif text-xl font-bold leading-tight text-[#243f55]">Dấu ấn dự án.</h2>
            <p className="text-xs text-slate-500">Made by Mô Hình Việt</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5"><span className="rounded-full bg-[#294544] px-2.5 py-1 text-[9px] font-bold text-white">BẢN TIN DỰ ÁN</span><span className="rounded-full bg-[#294544] px-2.5 py-1 text-[9px] font-bold text-white">Quan trọng</span></div>
              <time className="shrink-0 text-[10px] text-slate-500">{date}</time>
            </div>
            <h1 className="mt-3 font-serif text-lg font-bold leading-tight text-[#294544]">{postTitle}</h1>
            <p className="mt-1 text-xs leading-5 text-[#5e7074]">{description}</p>
            <p className="mt-2 text-[10px] font-semibold text-[#526b7b]">{author}</p>
          </div>

          <article className="space-y-4 px-5 py-4 text-sm leading-6 text-[#364344] sm:px-7 sm:py-5">
            <div className="divide-y divide-slate-200 bg-[#edf1f3] text-xs">
              <div className="px-3 py-2"><p className="text-[10px] font-semibold tracking-wide text-slate-500">DỰ ÁN</p><p className="font-semibold text-slate-800">Nội bộ MHV</p></div>
              <div className="px-3 py-2"><p className="text-[10px] font-semibold tracking-wide text-slate-500">CHUYÊN MỤC</p><p className="font-semibold text-slate-800">{category}</p></div>
              <div className="px-3 py-2"><p className="text-[10px] font-semibold tracking-wide text-slate-500">NGƯỜI THỰC HIỆN</p><p className="font-semibold text-slate-800">{author}</p></div>
            </div>
            <p>{description}</p>
            <div className="space-y-2 pl-3 sm:pl-5">
              <p>Khách hàng: CÔNG TY CỔ PHẦN TỔNG CÔNG TY HỢP TÁC KINH TẾ VIỆT LÀO</p>
              <p>Ngày kết thúc: 12/10/2026</p>
              <p>Quy mô: 1/500, 1/2000 · 3800X3800 MM, 1000X1000</p>
              <p>Xin chúc mừng tập thể dự án và các phòng ban đã phối hợp để hoàn thành công trình đúng cam kết.</p>
            </div>
            <div className="py-5 text-center text-[#61717a]">
              <div className="mb-1 flex items-center justify-center gap-2 text-[#bd963e]"><span className="h-px w-10 bg-slate-300" />◆<span className="h-px w-10 bg-slate-300" /></div>
              <p className="font-serif text-xs italic">Made by Mô Hình Việt.</p>
              <p className="mt-1 text-[9px] font-semibold tracking-[0.2em]">BẢN TIN DỰ ÁN</p>
            </div>
          </article>

          <div className="flex flex-wrap gap-1.5 border-y border-slate-200 bg-[#fafaf8] px-5 py-2.5 sm:px-7">
            {reactions.map((item) => <button type="button" key={item} className="rounded-full border border-[#e2dac7] bg-[#f4f0e6] px-2.5 py-1 text-[10px] text-[#5e594d] hover:bg-[#ebe4d3]">{item}</button>)}
          </div>

          <section className="px-5 py-4 sm:px-7">
            <h3 className="flex items-center gap-2 border-b border-slate-200 pb-2 font-serif text-sm font-bold text-[#294544]"><IconMessageCircle size={16} />Trao đổi &amp; chia sẻ ({comments.length})</h3>
            {comments.length === 0 ? <p className="py-3 text-xs text-slate-500">Chưa có bình luận nào.</p> : (
              <ul className="max-h-40 space-y-2 overflow-y-auto py-3">{comments.map((item, index) => <li key={`${index}-${item}`} className="rounded-lg bg-white px-3 py-2 text-xs text-slate-700"><span className="mb-1 block text-[10px] font-semibold text-[#597286]">Bạn</span>{item}</li>)}</ul>
            )}
            <div className="flex items-end gap-2">
              <textarea value={comment} onChange={(event) => setComment(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); submitComment(); } }} rows={2} placeholder="Chia sẻ suy nghĩ của bạn về bài viết..." className="min-h-14 flex-1 resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#7893a5] focus:ring-2 focus:ring-[#7893a5]/15" />
              <button type="button" onClick={submitComment} disabled={!comment.trim()} aria-label="Gửi bình luận" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#94a5a1] text-white hover:bg-[#718681] disabled:cursor-not-allowed disabled:opacity-40"><IconSend size={17} /></button>
            </div>
            <p className="mt-1 text-[10px] text-slate-400"><IconCheck size={11} className="mr-1 inline" />Enter để gửi · Shift + Enter để xuống dòng</p>
          </section>
        </div>
      </section>
    </div>
  );
}
