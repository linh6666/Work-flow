import { IconArrowRight, IconPhoto } from '@tabler/icons-react';

type Tone = 'blue' | 'sand' | 'green';

const toneStyles: Record<Tone, { card: string; title: string }> = {
  blue: { card: 'bg-[#dbe5ee]', title: 'text-[#29465a]' },
  sand: { card: 'bg-[#ece6d3]', title: 'text-[#9a7a2c]' },
  green: { card: 'bg-[#dce7e1]', title: 'text-[#2f5a45]' },
};

const modules: { eyebrow: string; name: string; desc: string; tone: Tone; image?: string }[] = [
  { eyebrow: 'MHV OVERVIEW', name: 'TỔNG QUAN', desc: 'Điều hành & theo dõi hoạt động truyền thông', tone: 'blue' },
  { eyebrow: 'MHV MEDIA', name: 'KHO MEDIA', desc: 'Thư viện hình ảnh, video, tư liệu chung', tone: 'blue' },
  { eyebrow: 'MHV PLAN', name: 'KẾ HOẠCH TT', desc: 'Lập lịch, chiến dịch và sự kiện truyền thông', tone: 'sand' },
  { eyebrow: 'MHV STUDIO', name: 'SÁNG TẠO NỘI DUNG', desc: 'Thiết kế, biên tập và hoàn thiện nội dung', tone: 'sand' },
  { eyebrow: 'MHV APPROVAL', name: 'PHÊ DUYỆT', desc: 'Kiểm duyệt và duyệt xuất bản nội dung', tone: 'green' },
  { eyebrow: 'MHV INTERNAL', name: 'TRUYỀN THÔNG NỘI BỘ', desc: 'Bảng tin MHV, văn hoá & sự kiện nội bộ', tone: 'green' },
  { eyebrow: 'MHV EXTERNAL', name: 'TRUYỀN THÔNG ĐỐI NGOẠI', desc: 'Nội dung & xuất bản trên kênh bên ngoài', tone: 'blue' },
  { eyebrow: 'MHV REPORTS', name: 'BÁO CÁO & ĐÁNH GIÁ', desc: 'Thống kê hiệu quả và đo lường truyền thông', tone: 'sand' },
];

type Tag = 'Nội bộ' | 'Đối ngoại' | 'Chiến dịch & Sự kiện' | 'Vinh danh & Tổng kết';

const tagStyles: Record<Tag, string> = {
  'Nội bộ': 'bg-[#dbe5ee] text-[#3d5a70]',
  'Đối ngoại': 'bg-[#dce7e1] text-[#2f5a45]',
  'Chiến dịch & Sự kiện': 'bg-[#f1e7c8] text-[#8a6a1f]',
  'Vinh danh & Tổng kết': 'bg-[#f6dede] text-[#b44a4a]',
};

const activities: { title: string; tag: Tag; time: string; image?: string }[] = [
  { title: 'Bản tin MHV Tháng 12', tag: 'Nội bộ', time: '7 ngày trước' },
  { title: 'Những ảnh đèn lung linh của the Forest Onsen', tag: 'Đối ngoại', time: '7 ngày trước' },
  { title: 'Bài Fanpage: Quy trình kiến tạo', tag: 'Đối ngoại', time: '10 ngày trước' },
  { title: 'Bộ ảnh nghiệm thu dự án Đông Nam Đường Tố Hữu', tag: 'Nội bộ', time: '10 ngày trước' },
];

const media: { id: number; image?: string }[] = Array.from({ length: 6 }, (_, i) => ({ id: i }));
const remainingMedia = 8268;

const schedule: { weekday: string; date: string; title: string; tag: Tag }[] = [
  { weekday: 'Thứ 3', date: '22/12', title: 'Fanpage: Điểm tin dự án tháng 12', tag: 'Đối ngoại' },
  { weekday: 'Thứ 5', date: '24/12', title: 'Giáng sinh tại Mô Hình Việt', tag: 'Chiến dịch & Sự kiện' },
  { weekday: 'Thứ 2', date: '28/12', title: 'Vinh danh cá nhân xuất sắc Quý IV', tag: 'Vinh danh & Tổng kết' },
  { weekday: 'Thứ 5', date: '31/12', title: 'Tổng kết truyền thông năm 2026', tag: 'Vinh danh & Tổng kết' },
];

function Thumb({ src, className }: { src?: string; className: string }) {
  if (src) return <img src={src} alt="" className={`${className} object-cover`} />;
  return <div className={`${className} grid place-items-center bg-slate-100 text-slate-300`}><IconPhoto size={18} /></div>;
}

function TagBadge({ tag }: { tag: Tag }) {
  return <span className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[9px] font-medium ${tagStyles[tag]}`}>{tag}</span>;
}

function Panel({ title, action, children }: { title: string; action: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <header className="flex items-center justify-between border-b border-slate-200 px-3 py-2.5">
        <h3 className="text-xs font-semibold text-slate-800">{title}</h3>
        <button className="inline-flex items-center gap-1 text-[10px] text-slate-500 hover:text-[#29465a]">{action} <IconArrowRight size={11} /></button>
      </header>
      {children}
    </section>
  );
}

export default function TongQuan() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {modules.map((m) => {
          const tone = toneStyles[m.tone];
          return (
            <button key={m.eyebrow} className={`group overflow-hidden rounded-xl text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${tone.card}`}>
              <Thumb src={m.image} className="h-14 w-full" />
              <div className="px-3 pb-3 pt-3">
                <p className="text-[8px] tracking-[0.2em] text-slate-500">{m.eyebrow}</p>
                <p className={`mt-0.5 font-serif text-xs font-bold tracking-wide ${tone.title}`}>{m.name}</p>
                <p className="mt-0.5 truncate text-[9px] text-slate-500">{m.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <Panel title="Hoạt động nổi bật" action="Xem tất cả">
          <ul className="divide-y divide-slate-100">
            {activities.map((a) => (
              <li key={a.title} className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50">
                <Thumb src={a.image} className="h-8 w-8 shrink-0 rounded" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] text-slate-700">{a.title}</p>
                  <TagBadge tag={a.tag} />
                </div>
                <span className="shrink-0 text-[9px] text-slate-400">{a.time}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Media mới cập nhật" action="Xem kho Media">
          <div className="grid grid-cols-3 gap-1.5 p-2">
            {media.map((item, i) => (
              <div key={item.id} className="relative overflow-hidden rounded-md">
                <Thumb src={item.image} className="aspect-[3/4] w-full" />
                {i === media.length - 1 && (
                  <div className="absolute inset-x-0 bottom-0 bg-black/50 py-1 text-center text-[9px] font-medium text-white">
                    +{remainingMedia} tài nguyên mới
                  </div>
                )}
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Lịch truyền thông sắp tới" action="Xem chi tiết">
          <ul className="divide-y divide-slate-100">
            {schedule.map((s) => (
              <li key={s.date} className="flex items-start gap-2.5 px-3 py-2.5 hover:bg-slate-50">
                <div className="w-9 shrink-0 rounded border border-slate-200 py-0.5 text-center">
                  <p className="text-[8px] text-slate-400">{s.weekday}</p>
                  <p className="text-[10px] font-semibold text-slate-700">{s.date}</p>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[11px] text-slate-700">{s.title}</p>
                  <TagBadge tag={s.tag} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
