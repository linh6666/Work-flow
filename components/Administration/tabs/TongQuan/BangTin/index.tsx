"use client";

import { useState } from 'react';
import {
  IconBell,
  IconBook,
  IconBulb,
  IconCalendarEvent,
  IconChevronRight,
  IconClipboardCheck,
  IconEdit,
  IconHammer,
  IconMedal,
  IconMessageCircle,
  IconNews,
  IconRefresh,
  IconSearch,
  IconSettings,
  IconSpeakerphone,
  IconTrophy,
  IconUsers,
  IconBuildingCommunity,
} from '@tabler/icons-react';
import NewsHubHeader from '../components/NewsHubHeader';
import CommentModal from './modal/CommentModal';
import CreatePostModal, { type NewPostDraft } from './modal/CreatePostModal';

const categoryCards = [
  { eyebrow: 'MHV OFFICIAL', title: 'THÔNG BÁO', detail: 'Thông tin chính thức', icon: IconSpeakerphone, tone: 'blue', count: '3' },
  { eyebrow: 'MHV PROJECTS', title: 'DẤU ẤN DỰ ÁN', detail: 'Made by Mô Hình Việt', icon: IconBuildingCommunity, tone: 'sky', count: '13', image: 'project' },
  { eyebrow: 'MHV HONORS', title: 'VINH DANH', detail: 'Tôn vinh giá trị', icon: IconTrophy, tone: 'gold' },
  { eyebrow: 'MHV PEOPLE', title: 'CON NGƯỜI MHV', detail: 'Những người kiến tạo', icon: IconUsers, tone: 'cream', image: 'people', count: '3' },
  { eyebrow: 'MHV CRAFT', title: 'CHUYỆN NGHỀ', detail: 'Nghệ thuật từ đôi tay', icon: IconHammer, tone: 'mint' },
  { eyebrow: 'MHV INNOVATION', title: 'SÁNG KIẾN', detail: 'Mỗi ngày một cải tiến', icon: IconBulb, tone: 'slate' },
];

const notices = [
  'Chúc mừng dự án KHU ĐÔ THỊ PHÍA ĐÔNG CÔNG SỞ THỊ TRẤN TÂN PHONG đạt 82% đúng tiến độ',
  'Chúc mừng dự án 22 LIỄU GIAI hoàn thành 100%',
  'Chúc mừng dự án VSIP LẠNG SƠN hoàn thành 100%',
  "Chúc mừng dự án CHỈNH SỬA MÔ HÌNH L'AURORA hoàn thành 100%",
];

interface RecentPost {
  category: string;
  badge?: string;
  pinned?: boolean;
  date: string;
  title: string;
  description: string;
  author: string;
  confirmed?: boolean;
}

const initialPosts: RecentPost[] = [
  {
    category: 'THÔNG BÁO CHÍNH THỨC',
    badge: 'BẮT BUỘC',
    pinned: true,
    date: '30/11/2026',
    title: 'Thông báo kế hoạch hoạt động tháng 12',
    description: 'Toàn thể cán bộ nhân viên vui lòng cập nhật kế hoạch hoạt động và các mục tiêu trọng tâm.',
    author: 'Ban Giám đốc · Ban Giám đốc',
    confirmed: true,
  },
  {
    category: 'CON NGƯỜI MHV',
    badge: 'CHỜ DUYỆT',
    date: '15 GIỜ TRƯỚC',
    title: 'Ghi nhận gắn bó — 1 đồng nghiệp',
    description: 'Kỷ niệm ngày làm việc tại Mô Hình Việt',
    author: 'Hệ thống MHV',
  },
  {
    category: 'THÔNG BÁO CHÍNH THỨC',
    date: '2 NGÀY TRƯỚC',
    title: 'Tổng hợp bản tin tuần 07/12/2026 - 12/12/2026',
    description: '1 bản tin · 1 dự án hoàn thành · 0 sáng kiến',
    author: 'Hệ thống MHV',
  },
];

export default function TongQuan() {
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [posts, setPosts] = useState<RecentPost[]>(initialPosts);
  const [activeCommentPost, setActiveCommentPost] = useState<string | null>(null);
  const [commentsByPost, setCommentsByPost] = useState<Record<string, string[]>>({});
  const selectedPost = posts.find((post) => post.title === activeCommentPost);

  const publishPost = (draft: NewPostDraft) => {
    setPosts((current) => [{ ...draft, date: 'VỪA XONG', author: 'Bạn' }, ...current]);
  };

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#f4f6f8] px-4 sm:px-5">
      {/* Header + tabs dính trên cùng khi cuộn; nằm chung vùng cuộn để cùng chiều rộng với nội dung */}
      <div className="sticky top-0 z-20 bg-[#f4f6f8] pb-3 pt-3 sm:pt-4">
        <div className="mx-auto space-y-3">
          <NewsHubHeader />
        </div>
      </div>

      <div className="pb-3 sm:pb-4">
      <div className="mx-auto w-full space-y-3">

        <div className="flex gap-2">
          <label className="flex h-[42px] min-w-0 flex-1 items-center gap-2 rounded-lg bg-[#edf0f3] px-3 text-slate-500"><IconSearch size={17} /><input aria-label="Tìm kiếm" placeholder="Tìm bài viết, dự án, đồng nghiệp..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" /></label>
          <button type="button" aria-label="Làm mới" className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-[#294559] shadow-sm"><IconRefresh size={18} /></button>
          <button type="button" onClick={() => setIsCreatePostOpen(true)} className="flex h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#294559] px-4 text-xs font-semibold text-white shadow-sm"><IconEdit size={16} />Viết bài</button>
        </div>

        <nav className="flex gap-5 overflow-x-auto border-b border-slate-200 text-[11px] text-slate-500" aria-label="Lọc bài viết">
          {['Bảng tin 20', 'Cần xác nhận', 'Thông báo 3', 'Dự án 13', 'Vinh danh', 'Con người 3', 'Sự kiện 1', 'Chuyện nghề', 'Sáng kiến', 'Góc chia sẻ', 'Thư viện', 'Khảo sát', 'Bài đã lưu'].map((item, i) => <button type="button" key={item} className={`shrink-0 whitespace-nowrap pb-2 ${i === 0 ? 'border-b-2 border-[#bd963e] font-semibold text-[#294559]' : ''}`}>{item}</button>)}
        </nav>

        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.85fr)_minmax(330px,1fr)]">
          <section className="min-w-0 space-y-3">
            <article className="overflow-hidden rounded-xl bg-[#253f53] text-white shadow-md">
              <div className="relative flex h-[172px] items-center justify-center overflow-hidden bg-[#dce9e8] px-5 text-center sm:h-[172px] lg:h-[172px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_24%,#fff_0_10%,transparent_10.5%),radial-gradient(circle_at_88%_68%,#fff_0_11%,transparent_11.5%),linear-gradient(110deg,#177158_0_18%,#eef7f6_18%_75%,#78aab0_75%)]" />
                <span className="absolute left-7 top-3 rotate-[-18deg] font-serif text-7xl text-[#e9473f]">✦</span><span className="absolute right-10 top-1 font-serif text-7xl text-[#d5c997]">✷</span>
                <div className="relative rounded-xl bg-[#f5fbfa]/95 px-7 py-5 text-[#294b63] shadow-sm"><p className="font-sans text-xl font-black leading-tight sm:text-[27px]">NHỮNG MÓN QUÀ BÍ MẬT<br />ĐANG ĐƯỢC CHUẨN BỊ !!!</p></div>
                <span className="absolute bottom-3 left-3 rounded-full bg-[#334b4b]/75 px-3 py-1 text-[10px] font-semibold tracking-wide">VĂN HÓA &amp; SỰ KIỆN</span>
              </div>
              <div className="flex items-end justify-between px-5 py-3">
                <div><h2 className="font-serif text-base font-bold">GIÁNG SINH ĐANG ĐẾN RẤT GẦN RỒI! 🎄</h2><p className="text-[11px] italic text-slate-300">Chuẩn bị quà cho dịp lễ Giáng sinh</p><p className="mt-1 text-[10px] tracking-[0.16em] text-slate-300">CAO TRƯỜNG THIÊN · 7/12/2026</p></div>
                <button type="button" className="shrink-0 pb-1 text-[10px] font-bold tracking-widest">ĐỌC BÀI <IconChevronRight size={12} className="inline" /></button>
              </div>
            </article>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {categoryCards.map(({ eyebrow, title, detail, icon: Icon, tone, count, image }) => (
                <button type="button" key={title} className={`group overflow-hidden rounded-xl text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${tone === 'gold' ? 'bg-[#e9e1c9]' : tone === 'cream' ? 'bg-[#eee9dc]' : tone === 'mint' ? 'bg-[#d7e6df]' : tone === 'sky' ? 'bg-[#d8e5ed]' : tone === 'blue' ? 'bg-[#d9e7ef]' : 'bg-[#e1e7ec]'}`}>
                  <div className={`relative flex h-[72px] items-center justify-center ${image ? 'bg-[#ccd8df]' : 'bg-[#cbd6dd]'}`}>
                    {image ? <div className={`absolute inset-0 ${image === 'project' ? 'bg-[linear-gradient(145deg,#557c47,#d8c77c_40%,#477753_60%,#9ab8c7)]' : 'bg-[linear-gradient(120deg,#b18d71,#d7ded4_35%,#536e5b_36%,#a2b8a1_75%,#d4c1a0)]'}`} /> : <Icon size={19} className="relative text-[#7890a0]" />}
                    {count && <span className="absolute right-2 top-2 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] text-[#395366]">{count}</span>}
                  </div>
                  <div className="px-3.5 py-2"><p className="text-[9px] tracking-[0.17em] text-[#62819a]">{eyebrow}</p><h3 className="font-serif text-sm font-bold text-[#254258]">{title}</h3><p className={`text-[10px] ${tone === 'gold' || tone === 'cream' ? 'text-[#9a7432]' : 'text-[#6d8496]'}`}>{detail}</p></div>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2 text-[9px] font-semibold tracking-[0.2em] text-slate-500">
              BÀI VIẾT MỚI NHẤT<span className="h-px flex-1 bg-slate-300" />
            </div>
            {posts.map((post) => (
              <article key={post.title} className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-5">
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {['👍 Yêu thích · 7', '🎉 Chúc mừng', '🙏 Cảm ơn', '💡 Hữu ích'].map((reaction, index) => (
                    <span key={reaction} className={`rounded-full border px-2 py-0.5 text-[9px] ${index === 0 ? 'border-[#294d49] bg-[#294d49] font-semibold text-white' : 'border-[#e2dac7] bg-[#f4f0e6] text-[#635b49]'}`}>{reaction}</span>
                  ))}
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[9px] font-semibold tracking-[0.12em] text-[#294559]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#bd963e]" />{post.category}
                    <span className="rounded bg-[#f3eddf] px-1.5 py-0.5 text-[8px] tracking-normal text-[#9a7432]">{post.badge}</span>
                    {post.pinned && <span className="text-[8px] tracking-normal text-[#9a7432]">📌 ĐÃ GHIM</span>}
                  </div>
                  <time className="shrink-0 text-[8px] text-slate-500">{post.date}</time>
                </div>
                <h3 className="mt-2 font-serif text-base font-bold leading-tight text-[#193953]">{post.title}</h3>
                <p className="mt-1 text-[11px] leading-4 text-[#58718a]">{post.description}</p>
                <p className="mt-2 text-[10px] text-[#58718a]">{post.author}</p>
                <footer className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2 text-[10px] text-slate-500">
                  <button type="button" onClick={() => setActiveCommentPost(post.title)} aria-label={`Bình luận về ${post.title}`} className="inline-flex items-center gap-1 hover:text-[#294559]"><IconMessageCircle size={13} />{commentsByPost[post.title]?.length ?? 0}</button><div className="flex items-center gap-3"><button type="button">♧ Lưu</button>{post.confirmed && <span className="rounded-full bg-[#e8eee8] px-2 py-1 text-[#55735f]">✓ Đã xác nhận</span>}</div>
                </footer>
              </article>
            ))}
          </section>

          <aside className="space-y-3">
            <section className="rounded-xl bg-[#e9e2cc] p-4"><div className="flex items-center gap-2 text-[#294559]"><IconClipboardCheck size={16} /><h2 className="text-xs font-bold tracking-wide">CẦN BẠN XỬ LÝ</h2></div><p className="mt-2 text-[10px] text-slate-500">Bạn đã xử lý xong. Không còn công việc nào chờ.</p></section>
            <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <header className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-xs font-bold text-[#294559]"><IconBell size={15} />Thông báo của bạn</h2><span className="text-[10px] text-slate-500">15 chưa đọc</span></header>
              <ul className="mt-2 space-y-3">{notices.map((notice, i) => <li key={notice} className="flex gap-2 text-[10px] leading-4 text-[#28465e]"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4475aa]" /><span>{notice}<span className="block text-[9px] text-slate-400">Hệ thống MHV · {i === 0 ? '6/12/2026' : '30/11/2026'}</span></span></li>)}</ul>
              <footer className="mt-3 flex justify-between border-t border-slate-200 pt-2 text-[9px] text-slate-500"><span>Thông báo mới nhất</span><button type="button">Xem tất cả <IconChevronRight size={11} className="inline" /></button></footer>
            </section>
            <section className="rounded-xl bg-[#e2e8ed] p-4">
              <h2 className="text-xs font-bold tracking-wide text-[#294559]">NHỊP SỐNG MHV</h2>
              <div className="mt-3 space-y-3 text-[10px] text-[#294559]">
                <div className="flex gap-2"><IconCalendarEvent size={14} className="shrink-0 text-[#57778c]" /><div className="flex-1"><p className="font-semibold">Sự kiện</p><p className="text-slate-500">GIÁNG SINH ĐANG ĐẾN RẤT GẦN RỒI! 🎄</p></div><span>1</span></div>
                <div className="flex gap-2"><IconCalendarEvent size={14} className="shrink-0 text-[#57778c]" /><div className="flex-1"><p className="font-semibold">Sinh nhật</p><p className="text-slate-500">Chúc mừng sinh nhật Sếp Nguyễn Thanh Tuấn</p></div><span>3</span></div>
                <div className="flex gap-2"><IconMedal size={14} className="shrink-0 text-[#57778c]" /><div className="flex-1"><p className="font-semibold">Vinh danh</p><p className="text-slate-500">Chưa có bài viết</p></div></div>
              </div>
            </section>

          </aside>
        </div>
      </div>
      </div>
      <CommentModal
        isOpen={activeCommentPost !== null}
        postTitle={activeCommentPost ?? ''}
        category={selectedPost?.category ?? 'Bản tin dự án'}
        date={selectedPost?.date ?? ''}
        description={selectedPost?.description ?? ''}
        author={selectedPost?.author ?? 'Hệ thống MHV'}
        comments={activeCommentPost ? commentsByPost[activeCommentPost] ?? [] : []}
        onClose={() => setActiveCommentPost(null)}
        onCommentAdded={(comment) => {
          if (activeCommentPost) {
            setCommentsByPost((current) => ({
              ...current,
              [activeCommentPost]: [...(current[activeCommentPost] ?? []), comment],
            }));
          }
        }}
      />
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
        onPublish={publishPost}
      />
    </div>
  );
}
