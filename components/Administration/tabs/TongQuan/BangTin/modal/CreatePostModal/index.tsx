"use client";

import { useRef, useState, type FormEvent } from 'react';
import {
  IconCheck,
  IconEye,
  IconEdit,
  IconPhoto,
  IconSend,
  IconUpload,
  IconX,
} from '@tabler/icons-react';

export interface NewPostDraft {
  title: string;
  description: string;
  category: string;
}

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (post: NewPostDraft) => void;
}

const categories = ['Bản tin dự án', 'Thông báo chính thức', 'Con người MHV', 'Chuyện nghề', 'Sáng kiến', 'Góc chia sẻ'];

export default function CreatePostModal({ isOpen, onClose, onPublish }: CreatePostModalProps) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [importance, setImportance] = useState('Thông thường — Hiển thị trên bảng tin');
  const [project, setProject] = useState('');
  const [audience, setAudience] = useState('all');
  const [pinned, setPinned] = useState(false);
  const [requireConfirmation, setRequireConfirmation] = useState(false);
  const [allowComments, setAllowComments] = useState(true);
  const [allowReactions, setAllowReactions] = useState(true);
  const [publishDate, setPublishDate] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [albumImages, setAlbumImages] = useState<File[]>([]);
  const [attachments, setAttachments] = useState<File[]>([]);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const albumInputRef = useRef<HTMLInputElement>(null);
  const attachmentInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const publish = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !content.trim() || !category) return;
    onPublish({ title: title.trim(), description: summary.trim() || content.trim(), category });
    setTitle('');
    setSummary('');
    setContent('');
    setCategory('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-1 sm:p-3" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form onSubmit={publish} role="dialog" aria-modal="true" aria-labelledby="create-post-title" className="flex h-[min(96vh,900px)] w-full max-w-[760px] flex-col overflow-hidden rounded-xl border border-slate-300 bg-[#f7f8fa] shadow-2xl">
        <header className="flex shrink-0 items-start justify-between border-b border-slate-200 bg-[#f7f8fa] px-6 py-4">
          <div><h2 id="create-post-title" className="font-serif text-base font-bold text-[#20394c]">Soạn thảo bản tin</h2><p className="mt-1 text-[10px] text-slate-500">Chọn chuyên mục để biết cơ chế xuất bản</p></div>
          <button type="button" onClick={onClose} aria-label="Đóng" className="rounded-md p-1 text-slate-500 hover:bg-slate-200"><IconX size={17} /></button>
        </header>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-4 text-xs">
          <label className="block space-y-1.5"><span className="font-medium text-slate-700">Chuyên mục</span><select value={category} onChange={(event) => setCategory(event.target.value)} required className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#7893a5]"><option value="" disabled>Chọn chuyên mục</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block space-y-1.5"><span className="font-medium text-slate-700">Mức độ thông báo</span><select value={importance} onChange={(event) => setImportance(event.target.value)} className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#7893a5]"><option>Thông thường — Hiển thị trên bảng tin</option><option>Quan trọng</option><option>Bắt buộc xác nhận</option></select></label>
            <label className="block space-y-1.5"><span className="font-medium text-slate-700">Dự án liên quan (nếu có)</span><input value={project} onChange={(event) => setProject(event.target.value)} placeholder="Tên dự án / mô hình" className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-500 focus:border-[#7893a5]" /></label>
          </div>

          <label className="block space-y-1.5"><span className="font-medium text-slate-700">Tiêu đề</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={160} required placeholder="Tiêu đề bài viết" className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-500 focus:border-[#7893a5]" /></label>
          <label className="block space-y-1.5"><span className="font-medium text-slate-700">Sapo / mô tả ngắn</span><input value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Một câu tóm tắt nội dung" className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-500 focus:border-[#7893a5]" /></label>
          <label className="block space-y-1.5"><span className="font-medium text-slate-700">Nội dung bài viết</span><textarea value={content} onChange={(event) => setContent(event.target.value)} required rows={8} placeholder="Nội dung bài viết... (xuống dòng để tách đoạn)" className="min-h-40 w-full resize-y rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-500 focus:border-[#7893a5]" /></label>

          <div className="space-y-2">
            <p className="font-medium text-slate-700">Ảnh đại diện bài viết</p>
            <input ref={coverInputRef} type="file" accept="image/*" className="hidden" onChange={(event) => setCoverImage(event.target.files?.[0] ?? null)} />
            <button type="button" onClick={() => coverInputRef.current?.click()} className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-slate-500 hover:bg-slate-100"><IconUpload size={14} />Chọn ảnh đại diện</button>
            {coverImage && <p className="text-[10px] text-slate-500">{coverImage.name}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2"><p className="font-medium text-slate-700">Album ảnh</p><input ref={albumInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(event) => setAlbumImages(Array.from(event.target.files ?? []))} /><button type="button" onClick={() => albumInputRef.current?.click()} className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-slate-500 hover:bg-slate-100"><IconPhoto size={14} />Thêm ảnh</button>{albumImages.length > 0 && <p className="text-[10px] text-slate-500">Đã chọn {albumImages.length} ảnh</p>}</div>
            <div className="space-y-2"><p className="font-medium text-slate-700">Tài liệu đính kèm</p><input ref={attachmentInputRef} type="file" multiple className="hidden" onChange={(event) => setAttachments(Array.from(event.target.files ?? []))} /><button type="button" onClick={() => attachmentInputRef.current?.click()} className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-slate-500 hover:bg-slate-100"><IconUpload size={14} />Thêm tệp</button>{attachments.length > 0 && <p className="text-[10px] text-slate-500">Đã chọn {attachments.length} tệp</p>}</div>
          </div>

          <fieldset className="space-y-2"><legend className="mb-2 font-medium text-slate-700">Đối tượng nhận</legend><label className="flex items-center gap-2"><input type="radio" name="audience" checked={audience === 'all'} onChange={() => setAudience('all')} />Toàn thể nhân sự</label><label className="flex items-center gap-2"><input type="radio" name="audience" checked={audience === 'departments'} onChange={() => setAudience('departments')} />Phòng ban được lựa chọn</label>{audience === 'departments' && <input placeholder="Chọn phòng ban" className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm" />}</fieldset>

          <fieldset><legend className="mb-2 font-medium text-slate-700">Thiết lập bài viết</legend><div className="grid grid-cols-1 gap-2 sm:grid-cols-2"><label className="flex items-center gap-2"><input type="checkbox" checked={pinned} onChange={(event) => setPinned(event.target.checked)} />Ghim bài viết</label><label className="flex items-center gap-2"><input type="checkbox" checked={requireConfirmation} onChange={(event) => setRequireConfirmation(event.target.checked)} />Yêu cầu xác nhận đã đọc</label><label className="flex items-center gap-2"><input type="checkbox" checked={allowComments} onChange={(event) => setAllowComments(event.target.checked)} />Cho phép bình luận</label><label className="flex items-center gap-2"><input type="checkbox" checked={allowReactions} onChange={(event) => setAllowReactions(event.target.checked)} />Cho phép thả cảm xúc</label></div></fieldset>

          <label className="block max-w-xs space-y-1.5"><span className="font-medium text-slate-700">Hẹn ngày xuất bản</span><input type="datetime-local" value={publishDate} onChange={(event) => setPublishDate(event.target.value)} className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-700" /></label>
          {isPreview && <div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[10px] font-bold tracking-wide text-slate-400">XEM TRƯỚC · {category || 'CHƯA CHỌN CHUYÊN MỤC'}</p><h3 className="mt-2 font-serif text-lg font-bold text-[#20394c]">{title || 'Tiêu đề bài viết'}</h3><p className="mt-1 text-xs text-slate-500">{summary}</p><p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{content}</p></div>}
          <p className="flex items-center gap-1 text-[10px] text-slate-500"><IconCheck size={13} />{importance}{project && ` · ${project}`}{publishDate && ` · Lên lịch ${new Date(publishDate).toLocaleString()}`}</p>
        </div>

        <footer className="flex shrink-0 justify-between gap-2 border-t border-slate-200 bg-[#f7f8fa] px-6 py-3">
          <label className="flex items-center gap-2 self-center text-[10px] text-slate-600"><input type="checkbox" />Phòng ban được lựa chọn</label>
          <div className="flex gap-2"><button type="button" onClick={() => setIsPreview((value) => !value)} className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"><IconEye size={15} />{isPreview ? 'Ẩn xem trước' : 'Xem trước bài viết'}</button><button type="submit" disabled={!title.trim() || !content.trim() || !category} className="flex items-center gap-1.5 rounded-lg bg-[#91a4b1] px-3 py-2 text-xs font-semibold text-white hover:bg-[#718a9a] disabled:cursor-not-allowed disabled:opacity-50"><IconSend size={15} />Đăng bài</button></div>
        </footer>
      </form>
    </div>
  );
}
