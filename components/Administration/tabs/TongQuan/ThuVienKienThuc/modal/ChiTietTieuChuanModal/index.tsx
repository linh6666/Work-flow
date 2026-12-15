'use client';

import { useEffect, useState } from 'react';
import { IconBook, IconBriefcase, IconChevronDown, IconPencil, IconPlus, IconTrash, IconX } from '@tabler/icons-react';

/* ----------------------------- Dữ liệu mẫu ----------------------------- */
// TODO: thay bằng dữ liệu từ API khi có backend

const KHOI: Record<string, string[]> = {
  'Văn phòng': ['Kinh doanh', 'Kho & Mua hàng', 'Hành chính', 'Nhân sự', 'Tài chính', 'PR & Truyền thông'],
  'Sản xuất': ['Thiết kế', 'CNC', 'Ghép', 'Sơn', 'Điện & Ánh sáng'],
  'Quản lý': ['Ban Giám đốc', 'Quản lý dự án'],
};

// Màu chip phòng ban khi chưa được chọn
const PHONG_BAN_CLS: Record<string, string> = {
  'Kinh doanh': 'bg-[#e6edf2] text-[#294559]',
  'Kho & Mua hàng': 'bg-[#f6ecd9] text-[#9a6b1f]',
  'Hành chính': 'bg-[#e3efe8] text-[#2f6b4f]',
  'Nhân sự': 'bg-[#efe8f6] text-[#6b4a8a]',
  'Tài chính': 'bg-[#f6e6ea] text-[#8a3a52]',
  'PR & Truyền thông': 'bg-[#e3efed] text-[#3c786c]',
};

const VI_TRI: Record<string, string[]> = {
  'Kinh doanh': ['Nhân viên Kinh doanh'],
  'Ban Giám đốc': ['Giám đốc', 'Phó Giám đốc'],
  'Quản lý dự án': ['Quản lý dự án'],
};
const getViTri = (phongBan: string) => VI_TRI[phongBan] ?? [`Nhân viên ${phongBan}`];

export const MUC = ['Vị trí', 'Công việc', 'Quy trình', 'Định mức', 'Nghiệm thu', 'KPI'] as const;

const MUC_MAC_DINH: string[][] = [
  ['Chức năng vị trí', 'Trách nhiệm và quyền hạn', 'Yêu cầu năng lực', 'Mục tiêu công việc'],
  ['Nhóm nghiệp vụ', 'Danh sách công việc & mã công việc', 'Kết quả đầu ra'],
  ['Điều kiện đầu vào', 'Trình tự thực hiện', 'Phối hợp giữa các bộ phận'],
  ['Đơn vị tính & khối lượng', 'Giờ chuẩn theo độ phức tạp', 'Thời hạn hoàn thành (SLA)'],
  ['Checklist chất lượng', 'Bằng chứng nghiệm thu', 'Phân loại lỗi'],
  ['Công thức tính KPI', 'Mục tiêu năng suất', 'Đề xuất cải tiến'],
];

interface PhanNoiDung {
  id: string;
  title: string;
  content: string;
}

const NOI_DUNG_MAU: Record<string, PhanNoiDung[]> = {
  'Kinh doanh|Nhân viên Kinh doanh|0': [
    {
      id: 'kd-1',
      title: 'Chức năng vị trí',
      content:
        'Nhân viên Kinh doanh là vị trí trực tiếp khai thác, tư vấn và chuyển yêu cầu của khách hàng thành hồ sơ kinh doanh chuẩn của MHV: đề xuất báo giá → báo giá → hợp đồng → theo dõi sản xuất → nghiệm thu và thu hồi công nợ. Vị trí này là điểm khởi đầu của toàn bộ dòng công việc kinh doanh, chịu trách nhiệm về tính đầy đủ và chính xác của thông tin trước khi chuyển sang các phòng ban.',
    },
    {
      id: 'kd-2',
      title: 'Trách nhiệm và quyền hạn',
      content:
        'Chịu trách nhiệm về doanh số, chất lượng hồ sơ khách hàng và tiến độ thu hồi công nợ. Được quyền đề xuất mức giá trong khung cho phép và yêu cầu các phòng ban phối hợp cung cấp thông tin cho báo giá.',
    },
    {
      id: 'kd-3',
      title: 'Yêu cầu năng lực',
      content: 'Kỹ năng giao tiếp, đàm phán; đọc hiểu bản vẽ cơ bản; sử dụng thành thạo Excel và phần mềm quản lý công việc.',
    },
    {
      id: 'kd-4',
      title: 'Mục tiêu công việc',
      content: 'Đạt doanh số theo kế hoạch tháng/quý; tỷ lệ chuyển đổi báo giá thành hợp đồng; công nợ quá hạn dưới mức quy định.',
    },
  ],
};

const macDinh = (muc: number): PhanNoiDung[] =>
  MUC_MAC_DINH[muc].map((title, i) => ({ id: `md-${muc}-${i}`, title, content: '' }));

/* ------------------------------ Component ------------------------------ */

interface ChiTietTieuChuanModalProps {
  isOpen: boolean;
  /** Mục mở sẵn: 0 = Vị trí ... 5 = KPI */
  initialMuc?: number;
  onClose: () => void;
}

const chipBase = 'rounded-full px-3 py-1 text-[11px] font-medium transition-colors';

export default function ChiTietTieuChuanModal({ isOpen, initialMuc = 0, onClose }: ChiTietTieuChuanModalProps) {
  const [khoi, setKhoi] = useState('Văn phòng');
  const [phongBan, setPhongBan] = useState(KHOI['Văn phòng'][0]);
  const [viTri, setViTri] = useState(getViTri(KHOI['Văn phòng'][0])[0]);
  const [muc, setMuc] = useState(initialMuc);

  // Nội dung đã chỉnh sửa, key = "phòng ban|vị trí|mục"
  const [store, setStore] = useState<Record<string, PhanNoiDung[]>>(NOI_DUNG_MAU);
  const key = `${phongBan}|${viTri}|${muc}`;
  const sections = store[key] ?? macDinh(muc);
  const setSections = (next: PhanNoiDung[]) => setStore((prev) => ({ ...prev, [key]: next }));

  const [openIds, setOpenIds] = useState<string[]>([sections[0]?.id ?? '']);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState({ title: '', content: '' });

  // Đóng modal bằng phím Esc
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Đổi phòng ban / vị trí / mục -> mở sẵn phần đầu tiên, thoát chế độ sửa
  const chuyen = (pb: string, vt: string, m: number) => {
    setPhongBan(pb);
    setViTri(vt);
    setMuc(m);
    const first = (store[`${pb}|${vt}|${m}`] ?? macDinh(m))[0];
    setOpenIds(first ? [first.id] : []);
    setEditingId(null);
  };
  const chonKhoi = (k: string) => {
    setKhoi(k);
    const pb = KHOI[k][0];
    chuyen(pb, getViTri(pb)[0], muc);
  };
  const chonPhongBan = (pb: string) => chuyen(pb, getViTri(pb)[0], muc);

  const toggle = (id: string) => setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const batDauSua = (s: PhanNoiDung) => {
    setEditingId(s.id);
    setDraft({ title: s.title, content: s.content });
    setOpenIds((prev) => (prev.includes(s.id) ? prev : [...prev, s.id]));
  };
  const luuSua = () => {
    if (!editingId || !draft.title.trim()) return;
    setSections(sections.map((s) => (s.id === editingId ? { ...s, title: draft.title.trim(), content: draft.content.trim() } : s)));
    setEditingId(null);
  };
  const xoa = (s: PhanNoiDung) => {
    if (!window.confirm(`Xóa mục "${s.title}"?`)) return;
    setSections(sections.filter((x) => x.id !== s.id));
    if (editingId === s.id) setEditingId(null);
  };
  const themMuc = () => {
    const moi: PhanNoiDung = { id: `new-${Date.now()}`, title: 'Mục mới', content: '' };
    setSections([...sections, moi]);
    batDauSua(moi);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-2 sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="thu-vien-tieu-chuan-title"
        className="flex max-h-[94vh] w-full max-w-[1280px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Nút đóng */}
        <div className="flex shrink-0 justify-end px-3 pt-2 sm:px-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <IconX size={18} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4 pt-1 sm:px-4">
          {/* Banner */}
          <div className="rounded-xl bg-[#253f53] px-4 py-4 text-white sm:px-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#cbd5dc]">MHV / Quản trị doanh nghiệp</p>
            <h2 id="thu-vien-tieu-chuan-title" className="mt-1 font-serif text-lg font-bold leading-tight sm:text-xl">
              Thư viện tiêu chuẩn công việc
            </h2>
          </div>

          {/* Khối */}
          <div className="mt-3 flex flex-wrap gap-1">
            {Object.keys(KHOI).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => chonKhoi(k)}
                className={`rounded-full px-4 py-1.5 text-xs transition-colors ${
                  khoi === k ? 'bg-slate-200/70 font-semibold text-[#1f2d3a]' : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          {/* Phòng ban */}
          <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
            <span className="w-24 shrink-0 text-[11px] text-slate-600">Phòng ban:</span>
            <div className="flex flex-wrap gap-1.5">
              {KHOI[khoi].map((pb) => (
                <button
                  key={pb}
                  type="button"
                  onClick={() => chonPhongBan(pb)}
                  className={`${chipBase} ${
                    phongBan === pb ? 'bg-[#253f53] text-white' : `${PHONG_BAN_CLS[pb] ?? 'bg-slate-100 text-slate-600'} hover:brightness-95`
                  }`}
                >
                  {pb}
                </button>
              ))}
            </div>
          </div>

          {/* Vị trí công việc */}
          <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
            <span className="w-24 shrink-0 text-[11px] text-slate-600">Vị trí công việc:</span>
            <div className="flex flex-wrap gap-1.5">
              {getViTri(phongBan).map((vt) => (
                <button
                  key={vt}
                  type="button"
                  onClick={() => chuyen(phongBan, vt, muc)}
                  className={`${chipBase} inline-flex items-center gap-1.5 ${
                    viTri === vt ? 'bg-[#253f53] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <IconBriefcase size={12} />
                  {vt}
                </button>
              ))}
            </div>
          </div>

          {/* 6 mục tiêu chuẩn */}
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {MUC.map((m, i) => (
              <button
                key={m}
                type="button"
                onClick={() => chuyen(phongBan, viTri, i)}
                className={`rounded-md border px-2 py-2.5 text-center transition-colors ${
                  muc === i
                    ? 'border-[#2f5370] bg-[#2f5370] text-white'
                    : 'border-slate-200 bg-slate-50 text-[#1f2d3a] hover:bg-slate-100'
                }`}
              >
                <span className={`block text-[10px] ${muc === i ? 'text-white/70' : 'text-slate-400'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="block text-xs font-semibold">{m}</span>
              </button>
            ))}
          </div>

          <div className="my-3 h-px bg-slate-200" />

          {/* Tiêu đề phần nội dung */}
          <div className="mb-2 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-serif text-base font-bold text-[#1f2d3a]">
                {phongBan} – {MUC[muc]}
              </h3>
              <p className="text-[11px] text-slate-500">Vị trí áp dụng: {viTri} · Phiên bản 1.0 (12/2026)</p>
            </div>
            <button
              type="button"
              onClick={themMuc}
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-medium text-[#1f2d3a] hover:bg-slate-50"
            >
              <IconPlus size={14} />
              Thêm mục
            </button>
          </div>

          {/* Accordion nội dung */}
          {sections.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center text-xs text-slate-500">
              Chưa có mục nào. Bấm &quot;Thêm mục&quot; để bắt đầu.
            </div>
          ) : (
            <div className="space-y-2">
              {sections.map((s) => {
                const open = openIds.includes(s.id);
                const editing = editingId === s.id;
                return (
                  <div key={s.id} className="overflow-hidden rounded-lg border border-slate-200">
                    <div className="flex items-center gap-2 px-3 py-2.5 hover:bg-slate-50 sm:px-4">
                      <button
                        type="button"
                        onClick={() => toggle(s.id)}
                        aria-expanded={open}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <IconBook size={16} className="shrink-0 text-[#294559]" />
                        <span className="truncate text-sm text-[#1f2d3a]">{s.title}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => batDauSua(s)}
                        className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-600 hover:bg-slate-100"
                      >
                        <IconPencil size={12} />
                        Sửa
                      </button>
                      <button
                        type="button"
                        onClick={() => xoa(s)}
                        aria-label={`Xóa ${s.title}`}
                        className="shrink-0 rounded p-1 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <IconTrash size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggle(s.id)}
                        aria-label={open ? 'Thu gọn' : 'Mở rộng'}
                        className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-100"
                      >
                        <IconChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
                      </button>
                    </div>

                    {open && (
                      <div className="border-t border-slate-200 px-3 py-3 sm:px-4">
                        {editing ? (
                          <div className="space-y-2">
                            <input
                              value={draft.title}
                              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                              placeholder="Tên mục"
                              className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-base text-slate-700 focus:border-[#294559] focus:outline-none focus:ring-1 focus:ring-[#294559] sm:h-9 sm:text-sm"
                            />
                            <textarea
                              rows={4}
                              value={draft.content}
                              onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
                              placeholder="Nội dung"
                              className="w-full resize-y rounded-md border border-slate-200 bg-white px-3 py-2 text-base text-slate-700 focus:border-[#294559] focus:outline-none focus:ring-1 focus:ring-[#294559] sm:text-sm"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs text-[#1f2d3a] hover:bg-slate-50"
                              >
                                Hủy
                              </button>
                              <button
                                type="button"
                                onClick={luuSua}
                                disabled={!draft.title.trim()}
                                className="rounded-md bg-[#253f53] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1d3343] disabled:cursor-not-allowed disabled:bg-slate-400"
                              >
                                Lưu
                              </button>
                            </div>
                          </div>
                        ) : s.content ? (
                          <p className="whitespace-pre-line text-xs leading-6 text-slate-700">{s.content}</p>
                        ) : (
                          <p className="text-xs italic text-slate-400">Chưa có nội dung. Bấm &quot;Sửa&quot; để cập nhật.</p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
