const statusBars = [
  { label: 'Bản nháp', value: 1, color: '#dce3e5' },
  { label: 'Đang biên tập', value: 2, color: '#d4e1e8' },
  { label: 'Chờ phê duyệt', value: 2, color: '#eee7ce' },
  { label: 'Yêu cầu chỉnh sửa', value: 1, color: '#eddfd2' },
  { label: 'Đã phê duyệt', value: 4, color: '#d0e1d9' },
  { label: 'Đã lên lịch', value: 1, color: '#e3dbe8' },
  { label: 'Đã xuất bản', value: 1, color: '#d4e5df' },
  { label: 'Không phê duyệt', value: 0, color: '#efd9d9' },
];

const departments = [
  { label: 'Ghép', value: 2379, color: '#254b3a' },
  { label: 'Cảnh Quan', value: 1659, color: '#638475' },
  { label: 'Khai trấn', value: 1453, color: '#b3944b' },
  { label: 'Mộc Sơn', value: 1144, color: '#416477' },
  { label: 'Điện', value: 880, color: '#87495b' },
  { label: 'Cắt', value: 487, color: '#a95335' },
  { label: 'Công nghệ và Thiết kế', value: 246, color: '#638475' },
  { label: 'Khối Văn phòng', value: 13, color: '#254b3a' },
  { label: 'Kinh doanh', value: 11, color: '#b3944b' },
  { label: 'Khác', value: 2, color: '#bd9847' },
];

const projects = [
  ['03 MÔ HÌNH ĐẢO CHÂU ÂU THUỘC DỰ ÁN ECO CENTRAL PARK VINH', 1092],
  ['KHU NHÀ Ở THƯƠNG MẠI 319, XÃ YÊN MỸ, TỈNH HƯNG YÊN', 831],
  ['DỰ ÁN KHU DÂN CƯ PHƯỜNG THỌ', 797],
  ['KHU ĐÔ THỊ PHÍA ĐÔNG CÔNG SỞ THỊ TRẤN TÂN PHONG', 794],
  ['KIEN GIANG MASTER PLAN PROJECT MODEL', 695],
  ['QUY HOẠCH TỈNH HƯNG YÊN', 551],
  ['BÁO CÁO NGOÀI DỰ ÁN', 499],
  ['CHỈNH SỬA 02 MÔ HÌNH QUY HOẠCH ECOPARK VINH TỶ LỆ 1:500 & 1:2000', 467],
] as const;

const totalMedia = departments.reduce((sum, item) => sum + item.value, 0);
const circumference = 2 * Math.PI * 44;
const departmentSegments = departments.reduce<{ item: (typeof departments)[number]; offset: number; length: number }[]>((segments, item) => {
  const previousLength = segments.reduce((sum, segment) => sum + segment.length, 0);
  segments.push({ item, offset: -previousLength, length: (item.value / totalMedia) * circumference });
  return segments;
}, []);

export default function KeHoachBaoCao() {
  return <section>
    <div className="mb-2"><h2 className="font-serif text-base font-bold text-slate-800">Báo cáo &amp; Đánh giá</h2><p className="text-[10px] text-slate-500">Thống kê hiệu quả và đo lường truyền thông</p></div>
    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
      <Metric label="Tổng tài nguyên media" value="8.274" />
      <Metric label="Nội dung đã xuất bản" value="1" />
      <Metric label="Nội dung chờ duyệt" value="2" />
      <Metric label="Tỷ lệ duyệt nội dung" value="50%" detail="12 nội dung · 6 đối ngoại" />
    </div>

    <div className="mt-2 grid gap-2 lg:grid-cols-2">
      <article className="rounded-xl border border-slate-200 bg-white p-3">
        <h3 className="text-[11px] font-bold text-slate-800">Nội dung theo trạng thái</h3>
        <div className="relative mt-1 h-[190px] pl-7 pr-1 pt-2">
          <div className="absolute inset-x-7 bottom-7 top-3 flex flex-col justify-between">{[4, 3, 2, 1, 0].map((n) => <div key={n} className="relative border-t border-dashed border-slate-100"><span className="absolute -left-5 -top-2 text-[8px] text-slate-400">{n}</span></div>)}</div>
          <div className="absolute inset-x-9 bottom-7 top-3 flex items-end justify-around border-b border-slate-300">
            {statusBars.map((item) => <div key={item.label} className="flex h-full w-[9%] flex-col items-center justify-end"><div className="w-full rounded-t-sm border border-slate-200" style={{ height: `${Math.max(item.value / 4 * 100, 1)}%`, backgroundColor: item.color }} /><span className="mt-2 h-6 origin-top-left rotate-[-25deg] whitespace-nowrap text-[7px] text-slate-500">{item.label}</span></div>)}
          </div>
        </div>
        <div className="mt-1 flex flex-wrap gap-1">{statusBars.map((item) => <span key={item.label} className="rounded px-1.5 py-1 text-[8px]" style={{ background: item.color }}>{item.label} · {item.value}</span>)}</div>
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-3">
        <h3 className="text-[11px] font-bold text-slate-800">Tài nguyên theo phòng ban</h3>
        <div className="grid h-[190px] place-items-center">
          <svg viewBox="0 0 120 120" className="h-[130px] w-[130px] -rotate-90" role="img" aria-label="Biểu đồ tài nguyên theo phòng ban">
            <circle cx="60" cy="60" r="44" fill="none" stroke="#edf0ee" strokeWidth="24" />
            {departmentSegments.map(({ item, offset, length }) => <circle key={item.label} cx="60" cy="60" r="44" fill="none" stroke={item.color} strokeWidth="24" strokeDasharray={`${Math.max(length - 1.5, 0)} ${circumference}`} strokeDashoffset={offset} />)}
            <circle cx="60" cy="60" r="28" fill="white" />
          </svg>
        </div>
        <div className="flex flex-wrap gap-x-2 gap-y-1">{departments.map((item) => <span key={item.label} className="whitespace-nowrap text-[8px] text-slate-500"><i className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: item.color }} />{item.label} ({item.value})</span>)}</div>
      </article>
    </div>

    <article className="mt-2 rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="mb-2 text-[11px] font-bold text-slate-800">Dự án có nhiều tư liệu hình ảnh nhất</h3>
      <div className="space-y-1.5">{projects.map(([name, value]) => <div key={name} className="grid grid-cols-[minmax(0,1fr)_minmax(100px,1.2fr)_32px] items-center gap-3"><span className="truncate text-[9px] text-slate-700">{name}</span><div className="h-1.5 overflow-hidden rounded-full bg-[#edf0eb]"><div className="h-full rounded-full bg-[#5b8871]" style={{ width: `${value / projects[0][1] * 100}%` }} /></div><span className="text-right text-[9px] font-medium text-slate-600">{value}</span></div>)}</div>
    </article>

    <article className="mt-2 rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="mb-2 text-[11px] font-bold text-slate-800">Bảng màu trạng thái nội dung</h3>
      <div className="flex flex-wrap gap-1">{statusBars.map((item) => <span key={item.label} className="rounded px-2 py-1 text-[8px]" style={{ background: item.color }}>{item.label} · {item.value}</span>)}</div>
    </article>
  </section>;
}

function Metric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <article className="min-h-[62px] rounded-xl border border-slate-200 bg-white px-3 py-2"><p className="text-[9px] text-slate-500">{label}</p><p className="font-serif text-lg font-bold leading-tight text-[#193c30]">{value}</p>{detail && <p className="text-[8px] text-slate-500">{detail}</p>}</article>;
}
