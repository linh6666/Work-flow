'use client';

import { useCallback, useMemo, useState } from 'react';
import {
  IconBook,
  IconChartLine,
  IconChevronRight,
  IconClipboardCheck,
  IconClock,
  IconFileText,
  IconHeart,
  IconListCheck,
  IconPlus,
  IconSchool,
  IconSearch,
  IconShare,
  IconStopwatch,
  IconUsers,
  type Icon,
} from '@tabler/icons-react';
import NewsHubHeader from '../components/NewsHubHeader';
import { NotificationExtension } from '@/common/extension/NotificationExtension';
import ChiTietTriThucModal, { type TaiLieu } from './modal/ChiTietTriThucModal';
import ThemTaiLieuModal, { type TaiLieuMoi } from './modal/ThemTaiLieuModal';
import ChiTietTieuChuanModal from './modal/ChiTietTieuChuanModal';

type Item = { title: string; desc: string; icon: Icon };
type TriThucItem = Item & { gioiThieu: string; taiLieu: TaiLieu[] };

const NHOM_TRI_THUC = 'A. Tri thức doanh nghiệp';

// Dữ liệu mẫu — thay bằng dữ liệu từ API khi có
const TRI_THUC: TriThucItem[] = [
  {
    title: 'Văn hóa & Giá trị MHV',
    desc: 'Tầm nhìn, sứ mệnh, văn hóa',
    gioiThieu: 'Tầm nhìn, sứ mệnh, giá trị cốt lõi và chuẩn mực hành xử của MHV.',
    icon: IconHeart,
    taiLieu: [
      {
        ten: 'Tầm nhìn – Sứ mệnh – Giá trị cốt lõi',
        moTa: 'Định hướng phát triển và bộ giá trị MHV theo đuổi trong mọi hoạt động.',
        noiDung: [
          'Tầm nhìn: trở thành đơn vị mô hình – cảnh quan hàng đầu Việt Nam.',
          'Sứ mệnh: kiến tạo không gian bằng mô hình chính xác, bền vững và giàu cảm xúc.',
          'Giá trị cốt lõi: Chính trực – Chuyên nghiệp – Sáng tạo – Trách nhiệm.',
        ],
      },
      {
        ten: 'Chuẩn mực hành xử nội bộ',
        moTa: 'Nguyên tắc ứng xử với khách hàng, đồng nghiệp và đối tác.',
        noiDung: [
          'Tôn trọng, lắng nghe và phản hồi đúng hạn.',
          'Giữ cam kết về chất lượng và tiến độ với khách hàng.',
          'Hợp tác minh bạch, chia sẻ thông tin kịp thời với đồng nghiệp.',
        ],
      },
      {
        ten: 'Nhận diện thương hiệu',
        moTa: 'Bộ nhận diện, màu sắc chủ đạo và cách sử dụng logo MHV.',
        noiDung: [
          'Màu chủ đạo: xanh navy và vàng đồng.',
          'Logo được đặt trên nền sáng hoặc nền navy, giữ khoảng trống an toàn xung quanh.',
          'Dùng mẫu tài liệu chuẩn cho báo giá, hồ sơ năng lực và slide thuyết trình.',
        ],
      },
    ],
  },
  {
    title: 'Nội quy & Chính sách',
    desc: 'Quy định chung của công ty',
    gioiThieu: 'Các quy định chung, chính sách nhân sự và bảo mật áp dụng cho toàn công ty.',
    icon: IconFileText,
    taiLieu: [
      {
        ten: 'Nội quy lao động',
        moTa: 'Thời gian làm việc, kỷ luật, an toàn.',
        noiDung: ['Giờ làm việc: 8:00 – 17:30, thứ Hai đến thứ Bảy.', 'Tuân thủ quy định an toàn tại xưởng sản xuất.'],
      },
      {
        ten: 'Chính sách lương & phúc lợi',
        moTa: 'Chế độ lương, thưởng, bảo hiểm, nghỉ phép.',
        noiDung: ['Lương được chi trả vào ngày 10 hằng tháng.', 'Nhân viên chính thức được hưởng 12 ngày phép/năm.'],
      },
      {
        ten: 'Quy định bảo mật thông tin',
        moTa: 'Bảo vệ dữ liệu và tài sản trí tuệ.',
        noiDung: ['Không chia sẻ bản vẽ, hồ sơ dự án ra bên ngoài khi chưa được phép.'],
      },
    ],
  },
  {
    title: 'Kiến thức chuyên môn',
    desc: 'Kỹ thuật, nghiệp vụ, kinh nghiệm',
    gioiThieu: 'Kiến thức kỹ thuật, nghiệp vụ và kinh nghiệm thực tế được đúc kết từ các dự án.',
    icon: IconBook,
    taiLieu: [
      {
        ten: 'Kỹ thuật gia công mô hình',
        moTa: 'Vật liệu, dụng cụ và phương pháp gia công.',
        noiDung: ['Lựa chọn vật liệu phù hợp tỷ lệ và yêu cầu chi tiết.', 'Quy trình cắt CNC, laser và hoàn thiện bề mặt.'],
      },
      {
        ten: 'Bài học kinh nghiệm dự án',
        moTa: 'Tổng hợp lỗi thường gặp và cách xử lý.',
        noiDung: ['Kiểm tra kích thước bản vẽ trước khi gia công hàng loạt.'],
      },
    ],
  },
  {
    title: 'Đào tạo & Phát triển',
    desc: 'Tài liệu, video, hướng dẫn',
    gioiThieu: 'Tài liệu, video và lộ trình đào tạo giúp nhân viên phát triển năng lực.',
    icon: IconSchool,
    taiLieu: [
      {
        ten: 'Chương trình hội nhập nhân viên mới',
        moTa: 'Lộ trình đào tạo tuần đầu tiên.',
        noiDung: ['Giới thiệu công ty, văn hóa và các phòng ban.', 'Hướng dẫn công cụ, quy trình làm việc cơ bản.'],
      },
      {
        ten: 'Video hướng dẫn sử dụng hệ thống',
        moTa: 'Thao tác cơ bản trên phần mềm quản lý công việc.',
        noiDung: ['Tạo, cập nhật và báo cáo tiến độ công việc.'],
      },
    ],
  },
];

type TieuChuanItem = Item & { color: string };

const TIEU_CHUAN: TieuChuanItem[] = [
  { title: '01. Tiêu chuẩn vị trí công việc', desc: 'Chức năng, trách nhiệm, quyền hạn, năng lực', icon: IconUsers, color: 'bg-[#253f53]' },
  { title: '02. Danh mục & Danh sách công việc chuẩn', desc: 'Nhóm nghiệp vụ, mã công việc, kết quả đầu ra', icon: IconListCheck, color: 'bg-[#2c4558]' },
  { title: '03. Quy trình thực hiện', desc: 'SOP, điều kiện đầu vào, trình tự, phối hợp', icon: IconShare, color: 'bg-[#3c786c]' },
  { title: '04. Định mức & Thời hạn', desc: 'ĐVT, khối lượng, độ phức tạp, giờ chuẩn, SLA', icon: IconStopwatch, color: 'bg-[#2a4a3a]' },
  { title: '05. Tiêu chuẩn nghiệm thu', desc: 'Checklist chất lượng, bằng chứng, phân loại lỗi', icon: IconClipboardCheck, color: 'bg-[#7a3550]' },
  { title: '06. Tiêu chuẩn KPI & Cải tiến', desc: 'Công thức, mục tiêu, năng suất, hiệu quả', icon: IconChartLine, color: 'bg-[#253f53]' },
];

const matches = (item: Item, q: string) => !q || `${item.title} ${item.desc}`.toLowerCase().includes(q);

export default function ThuVienKienThuc() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<TriThucItem | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);
  // Mục tiêu chuẩn đang mở (0 = 01 ... 5 = 06), null = đóng
  const [mucTieuChuan, setMucTieuChuan] = useState<number | null>(null);
  const closeTieuChuan = useCallback(() => setMucTieuChuan(null), []);

  const [openThemTaiLieu, setOpenThemTaiLieu] = useState(false);
  const closeThemTaiLieu = useCallback(() => setOpenThemTaiLieu(false), []);

  // TODO: gọi API lưu tài liệu khi có backend
  const handleThemTaiLieu = (data: TaiLieuMoi) => {
    NotificationExtension.Success(`Đã thêm tài liệu "${data.ten}" vào ${data.danhMuc}`);
    setOpenThemTaiLieu(false);
  };
  const q = search.trim().toLowerCase();

  const triThuc = useMemo(() => TRI_THUC.filter((i) => matches(i, q)), [q]);
  const tieuChuan = useMemo(() => TIEU_CHUAN.filter((i) => matches(i, q)), [q]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#f4f6f8] px-4 sm:px-5">
      {/* Header + tabs dính trên cùng khi cuộn; nằm chung vùng cuộn để cùng chiều rộng với nội dung */}
      <div className="sticky top-0 z-20 bg-[#f4f6f8] pb-3 pt-3 sm:pt-4">
        <div className="mx-auto max-w-[1600px] space-y-3">
          <NewsHubHeader />
        </div>
      </div>

      <div className="pb-3 sm:pb-4">
        <div className="mx-auto max-w-[1600px]">
          <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            {/* Tìm kiếm */}
            <div className="rounded-xl bg-[#253f53] p-3 sm:p-4">
              <div className="relative">
                <IconSearch size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm kiếm kiến thức, quy trình, mã công việc..."
                  className="h-10 w-full rounded-md bg-white pl-9 pr-3 text-base text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#c39a48] sm:h-9 sm:text-sm"
                />
              </div>
            </div>

            {/* A. Tri thức doanh nghiệp */}
            <h2 className="mb-2 mt-5 text-sm font-semibold text-[#1f2d3a]">A. Tri thức doanh nghiệp</h2>
            {triThuc.length === 0 ? (
              <p className="py-3 text-xs text-slate-400">Không có kết quả phù hợp.</p>
            ) : (
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {triThuc.map((item) => {
                  const { title, desc, icon: Icon } = item;
                  return (
                    <div
                      key={title}
                      className="rounded-lg border border-slate-200 bg-white p-3 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-4"
                    >
                      <Icon size={19} className="text-[#294559]" />
                      <p className="mt-2 text-sm font-semibold text-[#1f2d3a]">{title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">{desc}</p>
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        className="mt-3 inline-flex items-center gap-1 text-[11px] text-[#294559] hover:underline"
                      >
                        Xem chi tiết <IconChevronRight size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="my-4 h-px bg-slate-200" />

            {/* B. Tiêu chuẩn vận hành doanh nghiệp */}
            <div className="mb-2 flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#1f2d3a]">B. Tiêu chuẩn vận hành doanh nghiệp</h2>
              <button
                type="button"
                onClick={() => setOpenThemTaiLieu(true)}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-medium text-[#1f2d3a] hover:bg-slate-50"
              >
                <IconPlus size={14} />
                Thêm tài liệu
              </button>
            </div>
            {tieuChuan.length === 0 ? (
              <p className="py-3 text-xs text-slate-400">Không có kết quả phù hợp.</p>
            ) : (
              <div className="space-y-2">
                {tieuChuan.map((item) => {
                  const { title, desc, icon: Icon, color } = item;
                  return (
                  <button
                    key={title}
                    type="button"
                    onClick={() => setMucTieuChuan(TIEU_CHUAN.indexOf(item))}
                    className="flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white ${color}`}>
                      <Icon size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-[#1f2d3a]">{title}</span>
                      <span className="block text-[11px] text-slate-500">{desc}</span>
                    </span>
                    <IconChevronRight size={16} className="shrink-0 text-slate-400" />
                  </button>
                  );
                })}
              </div>
            )}

            <div className="mt-3 h-px bg-slate-200" />

            {/* Lịch sử cập nhật */}
            <button
              type="button"
              className="mt-1 flex w-full items-center gap-3 rounded-lg px-1 py-3 text-left hover:bg-slate-50"
            >
              <IconClock size={17} className="shrink-0 text-slate-500" />
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-[#1f2d3a]">Lịch sử cập nhật & Ban hành</span>
                <span className="block text-[11px] text-slate-500">Quản lý phiên bản tiêu chuẩn</span>
              </span>
              <IconChevronRight size={16} className="shrink-0 text-slate-400" />
            </button>
          </section>
        </div>
      </div>

      {selected && (
        <ChiTietTriThucModal
          key={selected.title}
          isOpen
          nhom={NHOM_TRI_THUC}
          title={selected.title}
          gioiThieu={selected.gioiThieu}
          taiLieu={selected.taiLieu}
          onClose={closeModal}
        />
      )}

      {mucTieuChuan !== null && (
        <ChiTietTieuChuanModal key={mucTieuChuan} isOpen initialMuc={mucTieuChuan} onClose={closeTieuChuan} />
      )}

      {openThemTaiLieu && (
        <ThemTaiLieuModal
          isOpen
          onClose={closeThemTaiLieu}
          onSubmit={handleThemTaiLieu}
        />
      )}
    </div>
  );
}
