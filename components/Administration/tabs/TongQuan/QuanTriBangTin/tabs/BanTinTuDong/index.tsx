"use client";

import { useEffect, useState } from 'react';
import { IconBolt, IconCheck, IconSparkles } from '@tabler/icons-react';

const CACH_XU_LY = [
  'Đăng theo lựa chọn quyền riêng tư',
  'Tạo nháp, chờ người phụ trách duyệt',
  'Theo cấu hình chuyên mục',
  'Quản lý dự án duyệt',
  'BGĐ hoặc người có quyền duyệt',
  'Tạo nháp tự động',
  'Người có thẩm quyền duyệt',
  'Tự động tổng hợp',
  'Biên tập viên duyệt',
];

interface BanTinTuDong {
  id: string;
  suKien: string;
  loai: 'Theo sự kiện' | 'Cuối tuần' | 'Cuối tháng';
  banTin: string;
  chuyenMuc: string;
  nguonDuLieu: string;
  cachXuLy: string;
  bat: boolean;
}

const initialList: BanTinTuDong[] = [
  { id: 'sinh-nhat', suKien: 'Đến ngày sinh nhật', loai: 'Theo sự kiện', banTin: 'Chúc mừng nhân sự', chuyenMuc: 'Con người MHV', nguonDuLieu: 'Hồ sơ nhân sự — ngày sinh', cachXuLy: CACH_XU_LY[0], bat: true },
  { id: 'nhan-su-moi', suKien: 'Nhân sự mới gia nhập', loai: 'Theo sự kiện', banTin: 'Chào đón đồng nghiệp', chuyenMuc: 'Con người MHV', nguonDuLieu: 'Hồ sơ nhân sự — ngày vào làm (7 ngày gần nhất)', cachXuLy: CACH_XU_LY[1], bat: true },
  { id: 'ky-niem', suKien: 'Kỷ niệm ngày làm việc', loai: 'Theo sự kiện', banTin: 'Ghi nhận gắn bó', chuyenMuc: 'Con người MHV', nguonDuLieu: 'Hồ sơ nhân sự — kỷ niệm ngày vào làm', cachXuLy: CACH_XU_LY[2], bat: true },
  { id: 'du-an', suKien: 'Dự án hoàn thành', loai: 'Theo sự kiện', banTin: 'Chúc mừng dự án', chuyenMuc: 'Bản tin dự án', nguonDuLieu: 'Tiến độ dự án — mốc 80% đúng hạn và 100%', cachXuLy: CACH_XU_LY[3], bat: true },
  { id: 'kpi', suKien: 'Kết quả KPI được chốt', loai: 'Theo sự kiện', banTin: 'Vinh danh', chuyenMuc: 'Vinh danh & khen thưởng', nguonDuLieu: 'Kết quả KPI đã phê duyệt', cachXuLy: CACH_XU_LY[4], bat: true },
  { id: 'sang-kien', suKien: 'Sáng kiến được công nhận', loai: 'Theo sự kiện', banTin: 'Bản tin cải tiến', chuyenMuc: 'Sáng kiến cải tiến', nguonDuLieu: 'Sáng kiến đã được công nhận', cachXuLy: CACH_XU_LY[5], bat: true },
  { id: 'quy-trinh', suKien: 'Ban hành quy trình mới', loai: 'Theo sự kiện', banTin: 'Thông báo cập nhật', chuyenMuc: 'Thư viện quy trình', nguonDuLieu: 'Tài liệu / quy trình mới ban hành', cachXuLy: CACH_XU_LY[6], bat: true },
  { id: 'cuoi-tuan', suKien: 'Đến cuối tuần', loai: 'Cuối tuần', banTin: 'Tổng hợp bản tin tuần', chuyenMuc: 'Thông báo chính thức', nguonDuLieu: 'Tổng hợp bản tin và dự án trong tuần', cachXuLy: CACH_XU_LY[7], bat: true },
  { id: 'cuoi-thang', suKien: 'Đến cuối tháng', loai: 'Cuối tháng', banTin: 'Tổng hợp hoạt động tháng', chuyenMuc: 'Thông báo chính thức', nguonDuLieu: 'Tổng hợp hoạt động trong tháng', cachXuLy: CACH_XU_LY[8], bat: true },
];

function Switch({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors ${checked ? 'bg-[#47627a]' : 'bg-slate-300'}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
    </button>
  );
}

export default function BanTinTuDong() {
  const [list, setList] = useState(initialList);
  const [thongBao, setThongBao] = useState<string | null>(null);

  useEffect(() => {
    if (!thongBao) return;
    const t = setTimeout(() => setThongBao(null), 3000);
    return () => clearTimeout(t);
  }, [thongBao]);

  const patch = (id: string, change: Partial<BanTinTuDong>) =>
    setList((l) => l.map((b) => (b.id === id ? { ...b, ...change } : b)));

  const quetTatCa = () => {
    const soBat = list.filter((b) => b.bat).length;
    setThongBao(`Đã quét dữ liệu và tạo ${soBat} bản tin đang bật.`);
  };

  return (
    <section className="rounded-xl border border-[#dbe3e8] bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#294559]">
          <IconBolt size={18} className="text-[#c39a48]" />
          Các bản tin có thể tạo tự động
        </h2>
        <button
          type="button"
          onClick={quetTatCa}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#dbe3e8] bg-white px-3 py-2 text-sm text-[#294559] shadow-sm hover:bg-[#f1f5f7]"
        >
          <IconBolt size={16} />
          Quét dữ liệu &amp; tạo ngay
        </button>
      </div>

      {thongBao && (
        <p role="status" className="mt-3 flex items-center gap-2 rounded-lg bg-[#e2ece4] px-3 py-2 text-sm text-[#3d6648]">
          <IconCheck size={16} />
          {thongBao}
        </p>
      )}

      <div className="mt-3 overflow-hidden rounded-lg border border-[#dbe3e8]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead className="bg-[#f8fafb]">
              <tr className="border-b border-[#e3e9ed] text-left text-[#294559]">
                <th className="w-[21%] px-3 py-2.5 font-medium">Sự kiện kích hoạt</th>
                <th className="w-[29%] px-3 py-2.5 font-medium">Bản tin tự động</th>
                <th className="px-3 py-2.5 font-medium">Cách xử lý</th>
                <th className="w-[90px] px-3 py-2.5 text-center font-medium">Bật</th>
                <th className="w-[150px] whitespace-nowrap px-3 py-2.5 text-right font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3e9ed]">
              {list.map((b) => (
                <tr key={b.id} className="hover:bg-[#f8fafb]">
                  <td className="px-3 py-3 align-middle">
                    <p className="text-[#294559]">{b.suKien}</p>
                    <p className="text-[11px] text-slate-500">{b.loai}</p>
                  </td>
                  <td className="px-3 py-3">
                    <p className="text-[#294559]">{b.banTin}</p>
                    <p className="text-[11px] text-slate-500">{b.chuyenMuc}</p>
                    <p className="text-[11px] text-slate-500">{b.nguonDuLieu}</p>
                  </td>
                  <td className="px-3 py-3">
                    <select
                      aria-label={`Cách xử lý - ${b.banTin}`}
                      value={b.cachXuLy}
                      onChange={(e) => patch(b.id, { cachXuLy: e.target.value })}
                      className="h-9 w-full max-w-[210px] truncate rounded-md border border-[#dbe3e8] bg-white px-2.5 text-[13px] text-slate-700 outline-none focus:border-[#597286]"
                    >
                      {CACH_XU_LY.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex justify-center">
                      <Switch label={`Bật - ${b.banTin}`} checked={b.bat} onChange={() => patch(b.id, { bat: !b.bat })} />
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      disabled={!b.bat}
                      onClick={() => setThongBao(`Đã tạo bản tin "${b.banTin}" (${b.cachXuLy.toLowerCase()}).`)}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#dbe3e8] bg-white px-3 py-1.5 text-[13px] text-[#294559] hover:bg-[#f1f5f7] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <IconSparkles size={15} />
                      Tạo bản tin
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Riêng hệ thống KPI, chỉ lấy kết quả đã được phê duyệt để phục vụ vinh danh, không công khai số tiền thưởng, giờ công hoặc kết quả đánh giá chi tiết của từng người.
      </p>
    </section>
  );
}
