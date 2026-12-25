'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { IconCheck, IconPhoto, IconPlus, IconSend, IconX } from '@tabler/icons-react';

export type ContentStatus = 'ban-nhap' | 'dang-bien-tap' | 'cho-phe-duyet' | 'da-phe-duyet' | 'da-len-lich';

export type ContentFormValues = {
  title: string;
  sapo: string;
  body: string;
  hashtags: string;
  video: string;
  images: string[];
  channel: string;
  assignee: string;
  status: ContentStatus;
  date: string;
};

export const statusOptions: { value: ContentStatus; label: string }[] = [
  { value: 'ban-nhap', label: 'Bản nháp' },
  { value: 'dang-bien-tap', label: 'Đang biên tập' },
  { value: 'cho-phe-duyet', label: 'Chờ phê duyệt' },
  { value: 'da-phe-duyet', label: 'Đã phê duyệt' },
  { value: 'da-len-lich', label: 'Đã lên lịch' },
];

const channelOptions = ['Bảng tin MHV', 'Fanpage MHV', 'Website MHV', 'Email nội bộ', 'Zalo OA'];

type MediaCategory = 'du-an' | 'file-chinh-sua' | 'cong-cu' | 'thuong-hieu' | 'luu-tru';
type MediaItem = { id: string; title: string; category: MediaCategory; image?: string };

const mediaCategories: { value: 'all' | MediaCategory; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'du-an', label: 'Dự án' },
  { value: 'file-chinh-sua', label: 'File chỉnh sửa' },
  { value: 'cong-cu', label: 'Công cụ & Sự kiện' },
  { value: 'thuong-hieu', label: 'Thương hiệu MHV' },
  { value: 'luu-tru', label: 'Lưu trữ để Sử dụng sau' },
];

const mediaCats = mediaCategories.slice(1).map((c) => c.value as MediaCategory);
const mediaLibrary: MediaItem[] = Array.from({ length: 30 }, (_, i) => ({
  id: `media-${i + 1}`,
  title: `Ảnh ${String(i + 1).padStart(2, '0')}`,
  category: i < 18 ? 'du-an' : mediaCats[i % mediaCats.length],
}));

type Tab = 'noi-dung' | 'hinh-anh' | 'video' | 'hashtag';
const tabs: { id: Tab; label: string }[] = [
  { id: 'noi-dung', label: 'Nội dung' },
  { id: 'hinh-anh', label: 'Hình ảnh' },
  { id: 'video', label: 'Video' },
  { id: 'hashtag', label: 'Hashtag' },
];

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: ContentFormValues) => void;
};

const emptyForm = (): ContentFormValues => ({
  title: '', sapo: '', body: '', hashtags: '', video: '', images: [],
  channel: channelOptions[0], assignee: '', status: 'ban-nhap', date: '',
});

const sectionTitle = 'text-[9px] font-bold tracking-[0.16em]';
const fieldCls =
  'mt-1 h-8 w-full rounded-md border border-slate-300 bg-white px-2.5 text-[11px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#638475] focus:ring-2 focus:ring-[#638475]/20';
const labelCls = 'block text-[10px] text-slate-600';

function MediaThumb({ item, className = '' }: { item: MediaItem; className?: string }) {
  if (item.image) return <img src={item.image} alt={item.title} className={`${className} object-cover`} />;
  return <div className={`${className} grid place-items-center bg-[#eef0ea] text-slate-300`}><IconPhoto size={18} /></div>;
}

export default function TaoNoiDungModal({ open, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<ContentFormValues>(emptyForm);
  const [tab, setTab] = useState<Tab>('noi-dung');
  const [search, setSearch] = useState('');
  const [mediaCat, setMediaCat] = useState<'all' | MediaCategory>('all');
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setForm(emptyForm());
    setTab('noi-dung');
    setSearch('');
    setMediaCat('all');
    requestAnimationFrame(() => titleRef.current?.focus());
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filteredMedia = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mediaLibrary.filter((m) => (mediaCat === 'all' || m.category === mediaCat) && (!q || m.title.toLowerCase().includes(q)));
  }, [search, mediaCat]);

  if (!open) return null;

  const set = <K extends keyof ContentFormValues>(key: K, value: ContentFormValues[K]) => setForm((f) => ({ ...f, [key]: value }));
  const toggleImage = (id: string) =>
    setForm((f) => ({ ...f, images: f.images.includes(id) ? f.images.filter((x) => x !== id) : [...f.images, id] }));
  const cover = mediaLibrary.find((m) => m.id === form.images[0]);
  const selectedMedia = form.images.map((id) => mediaLibrary.find((m) => m.id === id)).filter((m): m is MediaItem => !!m);
  const canSubmit = form.title.trim() !== '';

  const submit = (status: ContentStatus) => {
    if (!canSubmit) return;
    onSubmit({ ...form, status, title: form.title.trim(), assignee: form.assignee.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ho-so-bai-viet-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="flex h-[calc(100vh-2rem)] max-h-[800px] w-full max-w-[840px] flex-col overflow-hidden rounded-lg bg-white shadow-xl"
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 id="ho-so-bai-viet-title" className="font-serif text-[13px] font-bold tracking-wide text-slate-900">HỒ SƠ BÀI VIẾT</h3>
          <button type="button" aria-label="Đóng" onClick={onClose} className="text-slate-500 hover:text-slate-800"><IconX size={15} /></button>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-[190px_1fr_160px] gap-2 bg-[#f3f4f1] p-4">
          {/* Nguồn media */}
          <aside className="flex min-h-0 flex-col rounded-md border border-slate-200 bg-[#f6f7f2] p-1.5">
            <p className={`${sectionTitle} mb-1.5 px-0.5 text-[#214a35]`}>NGUỒN MEDIA</p>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm trong kho..." className="h-7 w-full rounded border border-slate-300 bg-white px-2 text-[10px] outline-none placeholder:text-slate-400 focus:border-[#638475]" />
            <div className="mt-1.5 flex flex-wrap gap-1">
              {mediaCategories.map((c) => (
                <button key={c.value} type="button" onClick={() => setMediaCat(c.value)}
                  className={`rounded border px-1.5 py-0.5 text-[8px] transition ${mediaCat === c.value ? 'border-[#214a35] bg-[#214a35] font-semibold text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}>
                  {c.label}
                </button>
              ))}
            </div>
            <div className="mt-2 grid min-h-0 flex-1 auto-rows-max grid-cols-3 gap-1 overflow-y-auto pr-0.5">
              {filteredMedia.map((m) => {
                const selected = form.images.includes(m.id);
                return (
                  <button key={m.id} type="button" title={m.title} onClick={() => toggleImage(m.id)}
                    className={`relative aspect-square overflow-hidden rounded border transition ${selected ? 'border-[#214a35] ring-2 ring-[#214a35]/30' : 'border-slate-200 hover:border-slate-400'}`}>
                    <MediaThumb item={m} className="h-full w-full" />
                    {selected && <span className="absolute right-0.5 top-0.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-[#214a35] text-white"><IconCheck size={9} /></span>}
                  </button>
                );
              })}
              {filteredMedia.length === 0 && <p className="col-span-3 py-6 text-center text-[10px] text-slate-400">Không có media phù hợp</p>}
            </div>
          </aside>

          {/* Biên tập nội dung */}
          <section className="flex min-h-0 flex-col overflow-y-auto rounded-md border border-slate-200 bg-white p-2.5">
            <p className={`${sectionTitle} text-slate-700`}>BIÊN TẬP NỘI DUNG</p>
            <input ref={titleRef} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Tiêu đề bài viết..."
              className="mt-2 w-full border-b border-slate-200 pb-2 font-serif text-[15px] font-bold text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#638475]" />

            <div className="mt-2 grid aspect-[2/1] w-full shrink-0 place-items-center overflow-hidden rounded bg-[#eef0ea] text-slate-500">
              {cover ? <MediaThumb item={cover} className="h-full w-full" /> : (
                <div className="flex flex-col items-center gap-1 text-[9px]"><IconPhoto size={18} /> Chọn ảnh từ Nguồn Media</div>
              )}
            </div>

            <input value={form.sapo} onChange={(e) => set('sapo', e.target.value)} placeholder="Sapo / mô tả ngắn hiển thị dưới ảnh..."
              className="mt-2 w-full border-b border-slate-200 pb-4 text-[10px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#638475]" />

            <div className="mt-3 flex gap-1 border-b border-slate-200">
              {tabs.map((t) => (
                <button key={t.id} type="button" onClick={() => setTab(t.id)}
                  className={`-mb-px border-b-2 px-2 py-1.5 text-[10px] transition ${tab === t.id ? 'border-slate-800 text-slate-800' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-1.5">
              {tab === 'noi-dung' && (
                <textarea value={form.body} onChange={(e) => set('body', e.target.value)} placeholder="Nội dung bài viết..." rows={7}
                  className="w-full resize-y rounded border border-slate-200 p-2 text-[11px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#638475]" />
              )}
              {tab === 'hinh-anh' && (
                selectedMedia.length === 0
                  ? <p className="rounded border border-dashed border-slate-200 py-8 text-center text-[10px] text-slate-400">Chưa chọn hình ảnh. Bấm vào ảnh trong Nguồn Media để thêm.</p>
                  : <div className="grid grid-cols-4 gap-1.5">
                    {selectedMedia.map((m, i) => (
                      <div key={m.id} className="group relative aspect-square overflow-hidden rounded border border-slate-200">
                        <MediaThumb item={m} className="h-full w-full" />
                        {i === 0 && <span className="absolute left-1 top-1 rounded bg-[#214a35] px-1 text-[8px] font-semibold text-white">Ảnh bìa</span>}
                        <button type="button" aria-label="Bỏ chọn" onClick={() => toggleImage(m.id)} className="absolute right-1 top-1 hidden rounded bg-white/90 p-0.5 text-slate-600 group-hover:block"><IconX size={10} /></button>
                      </div>
                    ))}
                  </div>
              )}
              {tab === 'video' && (
                <label className={labelCls}>Đường dẫn video
                  <input value={form.video} onChange={(e) => set('video', e.target.value)} placeholder="https://youtube.com/..." className={fieldCls} />
                </label>
              )}
              {tab === 'hashtag' && (
                <label className={labelCls}>Hashtag (cách nhau bởi dấu cách)
                  <input value={form.hashtags} onChange={(e) => set('hashtags', e.target.value)} placeholder="#MHV #MoHinhViet" className={fieldCls} />
                </label>
              )}
            </div>
          </section>

          {/* Thông tin bài */}
          <aside className="flex min-h-0 flex-col gap-2.5 overflow-y-auto rounded-md border border-slate-200 bg-[#f8f6ea] p-2">
            <p className={`${sectionTitle} text-[#a07a1f]`}>THÔNG TIN BÀI</p>
            <label className={labelCls}>Kênh xuất bản
              <select value={form.channel} onChange={(e) => set('channel', e.target.value)} className={fieldCls}>
                {channelOptions.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label className={labelCls}>Người phụ trách
              <input value={form.assignee} onChange={(e) => set('assignee', e.target.value)} placeholder="Nguyễn Văn A" className={fieldCls} />
            </label>
            <label className={labelCls}>Trạng thái
              <select value={form.status} onChange={(e) => set('status', e.target.value as ContentStatus)} className={fieldCls}>
                {statusOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
            <label className={labelCls}>Ngày dự kiến
              <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)} className={fieldCls} />
            </label>
            <button type="button" disabled={!canSubmit} onClick={() => submit('cho-phe-duyet')}
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-[#214a35] text-[11px] font-semibold text-white transition hover:bg-[#183d2d] disabled:cursor-not-allowed disabled:bg-[#8a9e93]">
              <IconSend size={13} /> Gửi duyệt
            </button>
          </aside>
        </div>

        <footer className="flex items-center justify-between border-t border-slate-200 px-5 py-2.5">
          <button type="button" disabled={!canSubmit} onClick={() => submit(form.status)}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[10px] text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400">
            <IconPlus size={12} /> Lưu hồ sơ
          </button>
          <button type="button" onClick={onClose} className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[10px] text-slate-700 hover:bg-slate-50">Đóng</button>
        </footer>
      </div>
    </div>
  );
}
