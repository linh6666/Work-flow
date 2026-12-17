"use client";

import { useState } from 'react';
import { IconShieldCheck } from '@tabler/icons-react';
import PhanQuyenModal, { type KhuVuc } from './modal/PhanQuyenModal';

const QTHT = 'Quản trị hệ thống';
const GD = 'Giám đốc';
const PGD_KD = 'Phó GĐ Kinh doanh – Hành chính';
const PGD_KT = 'Phó GĐ Kỹ thuật';
const GD_DA = 'Giám đốc dự án';
const QL_KD = 'Quản lý kinh doanh';
const QL_NS = 'Quản lý nhân sự';
const NV_HC = 'Nhân viên hành chính';
const QL_VP = 'Quản lý Khối Văn phòng';
const QL_KT = 'Quản lý Khai triển';
const QL_CNTK = 'Quản lý Công nghệ & Thiết kế';
const QL_SX = ['Quản lý Cắt', 'Quản lý Ghép', 'Quản lý Mộc Sơn', 'Quản lý Điện', 'Quản lý Cảnh Quan'];

const TAT_CA_QUAN_LY = [QTHT, GD, PGD_KD, PGD_KT, GD_DA, QL_KD, QL_NS, NV_HC, QL_VP, QL_KT, QL_CNTK, ...QL_SX];

const initialKhuVucs: KhuVuc[] = [
  {
    ten: 'Bảng tin',
    moTa: 'Đọc bảng tin, bình luận, thả cảm xúc',
    vaiTroXem: 'all',
    vaiTroThaoTac: TAT_CA_QUAN_LY,
  },
  {
    ten: 'Ngân hàng sáng kiến',
    moTa: 'Gửi và đánh giá sáng kiến cải tiến',
    vaiTroXem: TAT_CA_QUAN_LY,
    vaiTroThaoTac: TAT_CA_QUAN_LY,
  },
  {
    ten: 'Thư viện kiến thức',
    moTa: 'Tra cứu và cập nhật tài liệu chuẩn',
    vaiTroXem: TAT_CA_QUAN_LY,
    vaiTroThaoTac: [QTHT, GD, PGD_KD, PGD_KT, GD_DA, QL_KD, QL_NS, QL_VP, QL_KT, QL_CNTK, ...QL_SX],
  },
  {
    ten: 'Quy chuẩn thiết kế',
    moTa: 'Bộ quy chuẩn màu sắc, tỷ lệ và format bài viết',
    vaiTroXem: [PGD_KD],
    chiDinhRieng: ['thiensoncts@gmail.com', 'nguyenquangtrieu0802@gmail.com', 'nguyenquangtrieu95@gmail.com'],
    vaiTroThaoTac: [PGD_KD],
  },
  {
    ten: 'Quản trị bảng tin',
    moTa: 'Cấu hình chuyên mục, bản tin tự động, phân quyền',
    vaiTroXem: [QTHT, GD, PGD_KD, PGD_KT, QL_NS, QL_CNTK],
    vaiTroThaoTac: [QTHT, GD, PGD_KD, PGD_KT, QL_NS, QL_CNTK],
  },
  {
    ten: 'Báo cáo BGĐ',
    moTa: 'Dashboard truyền thông nội bộ dành cho Ban Giám đốc',
    vaiTroXem: [QTHT, GD, PGD_KD, PGD_KT, QL_NS, QL_KD],
    vaiTroThaoTac: [QTHT, GD, PGD_KD, PGD_KT],
  },
];

export default function PhanQuyenBangTin() {
  const [khuVucs, setKhuVucs] = useState(initialKhuVucs);
  const [dangSua, setDangSua] = useState<KhuVuc | null>(null);

  const luuPhanQuyen = (updated: KhuVuc) => {
    setKhuVucs((list) => list.map((k) => (k.ten === updated.ten ? updated : k)));
    setDangSua(null);
  };

  return (
    <section>
      <div className="overflow-hidden rounded-xl border border-[#dbe3e8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#e3e9ed] text-[#294559]">
                <th className="w-[150px] px-4 py-2.5 font-medium">Khu vực</th>
                <th className="px-4 py-2.5 font-medium">Vai trò được xem</th>
                <th className="px-4 py-2.5 font-medium">Vai trò được thao tác</th>
                <th className="w-[120px] px-4 py-2.5 text-right font-medium">Thiết lập</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3e9ed]">
              {khuVucs.map((k) => (
                <tr key={k.ten} className="align-top hover:bg-[#f8fafb]">
                  <td className="px-4 py-3">
                    <p className="text-[#294559]">{k.ten}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{k.moTa}</p>
                  </td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-slate-600">
                    {k.vaiTroXem === 'all' ? 'Tất cả vai trò' : k.vaiTroXem.join(', ')}
                    {k.chiDinhRieng && (
                      <p className="mt-2 text-[11px] text-slate-500">Chỉ định riêng: {k.chiDinhRieng.join(', ')}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-slate-600">{k.vaiTroThaoTac.join(', ')}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setDangSua(k)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-xs text-[#294559] hover:bg-[#f1f5f7]"
                    >
                      <IconShieldCheck size={16} />
                      Phân quyền
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Chỉ vai trò được chọn mới nhìn thấy khu vực tương ứng; vai trò không có trong danh sách thao tác chỉ được xem.
      </p>

      <PhanQuyenModal
        isOpen={dangSua !== null}
        khuVuc={dangSua}
        allRoles={TAT_CA_QUAN_LY}
        onClose={() => setDangSua(null)}
        onSave={luuPhanQuyen}
      />
    </section>
  );
}
