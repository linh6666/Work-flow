import { Fragment } from 'react';
import { IconArrowRight } from '@tabler/icons-react';
import { chuyenMucs, type CoCheXuatBan } from '../../data';

const coCheTone: Record<CoCheXuatBan, string> = {
  'Phê duyệt': 'bg-[#f3ecdc] text-[#8a6a33]',
  'Đăng trực tiếp theo quyền': 'bg-[#e2ece4] text-[#3d6648]',
  'Tiếp nhận và đánh giá': 'bg-[#e3eaf0] text-[#46617a]',
};

const quyTrinh = [
  { label: 'Nhân sự tạo bài viết', tone: 'border-[#253f53] bg-[#253f53] text-white' },
  { label: 'Kiểm tra quyền & chuyên mục', tone: 'border-[#cfd9e1] bg-[#e3eaf0] text-[#294559]' },
  { label: 'Tin cần duyệt → Gửi người phê duyệt', tone: 'border-[#ecdcb8] bg-[#fbf5e8] text-[#a7864b]' },
  { label: 'Phê duyệt / Trả lại', tone: 'border-[#cfd9e1] bg-[#e3eaf0] text-[#294559]' },
  { label: 'Tin đăng ngay → Kiểm tra hợp lệ', tone: 'border-[#cddccf] bg-[#e7efe8] text-[#5a7a62]' },
  { label: 'Xuất bản bài viết', tone: 'border-[#253f53] bg-[#253f53] text-white' },
];

export default function HeThongChuyenMuc() {
  return (
    <section className="rounded-xl border border-[#dbe3e8] bg-white p-4 sm:p-5">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#e3e9ed] text-slate-500">
              <th className="w-[80px] py-2.5 pr-4 font-normal">Mã</th>
              <th className="py-2.5 pr-4 font-normal">Chuyên mục</th>
              <th className="py-2.5 pr-4 font-normal">Người được tạo bài</th>
              <th className="py-2.5 font-normal">Cơ chế xuất bản</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eef2f4]">
            {chuyenMucs.map((c) => (
              <tr key={c.ma} className="hover:bg-[#f8fafb]">
                <td className="py-2 pr-4 font-mono text-xs text-slate-500">{c.ma}</td>
                <td className="py-2 pr-4 text-[#294559]">{c.ten}</td>
                <td className="py-2 pr-4 text-slate-500">{c.nguoiTao}</td>
                <td className="py-2">
                  <span className={`inline-block rounded px-1.5 py-0.5 text-xs font-medium ${coCheTone[c.coChe]}`}>{c.coChe}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 rounded-lg bg-[#f4f6f8] p-4">
        <h3 className="text-sm font-semibold text-[#294559]">Quy trình xuất bản bài viết</h3>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {quyTrinh.map((b, i) => (
            <Fragment key={b.label}>
              <span className={`rounded-md border px-2.5 py-1.5 text-xs font-medium ${b.tone}`}>{b.label}</span>
              {i < quyTrinh.length - 1 && <IconArrowRight size={14} className="text-slate-400" />}
            </Fragment>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">Sau xuất bản: Thông báo · Tương tác · Thống kê</p>
      </div>
    </section>
  );
}
