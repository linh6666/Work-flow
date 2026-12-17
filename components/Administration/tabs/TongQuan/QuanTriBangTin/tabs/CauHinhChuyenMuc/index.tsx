"use client";

import { useState } from 'react';
import { IconAdjustmentsHorizontal } from '@tabler/icons-react';
import { chuyenMucs, type ChuyenMuc } from '../../data';
import CauHinhModal, { MAU_BAI, PHAM_VI, VAI_TRO, type CauHinh } from './modal/CauHinhModal';

type CotCauHinh = 'canDuyet' | 'binhLuan' | 'xacNhanDoc';

const cots: { key: CotCauHinh; label: string }[] = [
  { key: 'canDuyet', label: 'Cần duyệt' },
  { key: 'binhLuan', label: 'Bình luận' },
  { key: 'xacNhanDoc', label: 'Xác nhận đọc' },
];

const nhanh: Record<string, Pick<CauHinh, CotCauHinh>> = {
  CM01: { canDuyet: true, binhLuan: false, xacNhanDoc: true },
  CM02: { canDuyet: true, binhLuan: true, xacNhanDoc: false },
  CM03: { canDuyet: true, binhLuan: true, xacNhanDoc: false },
  CM04: { canDuyet: false, binhLuan: true, xacNhanDoc: false },
  CM05: { canDuyet: false, binhLuan: true, xacNhanDoc: false },
  CM06: { canDuyet: false, binhLuan: true, xacNhanDoc: false },
  CM07: { canDuyet: true, binhLuan: true, xacNhanDoc: false },
  CM08: { canDuyet: false, binhLuan: true, xacNhanDoc: false },
  CM09: { canDuyet: true, binhLuan: false, xacNhanDoc: false },
  CM10: { canDuyet: true, binhLuan: true, xacNhanDoc: true },
};

const BGD = ['Quản trị hệ thống', 'Giám đốc', 'Phó GĐ Kinh doanh – Hành chính', 'Phó GĐ Kỹ thuật'];

// Vai trò được tạo bài mặc định, suy ra từ cột "Người được tạo bài" của tab Hệ thống chuyên mục
const nguoiTaoMacDinh: Record<string, string[]> = {
  'BGĐ, người được ủy quyền': BGD,
  'Quản lý, nhân sự': [...BGD, 'Giám đốc dự án', 'Quản lý kinh doanh', 'Quản lý nhân sự'],
  'Toàn thể nhân sự': VAI_TRO,
  'Người được phân quyền': [...BGD, 'Quản lý nhân sự'],
};

const initialConfig: Record<string, CauHinh> = Object.fromEntries(
  chuyenMucs.map((cm, i) => [
    cm.ma,
    {
      ...nhanh[cm.ma],
      nguoiTao: nguoiTaoMacDinh[cm.nguoiTao] ?? BGD,
      nguoiDuyet: [...BGD, 'Quản lý kinh doanh', 'Quản lý nhân sự'],
      phamVi: PHAM_VI[0],
      mauBai: MAU_BAI[i] ?? MAU_BAI[0],
      luuTruThang: 12,
      choPhepGhim: true,
    } satisfies CauHinh,
  ]),
);

function Switch({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${checked ? 'bg-[#253f53]' : 'bg-slate-300'}`}
    >
      <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-4' : 'translate-x-0.5'}`} />
    </button>
  );
}

export default function CauHinhChuyenMuc() {
  const [config, setConfig] = useState(initialConfig);
  const [dangSua, setDangSua] = useState<ChuyenMuc | null>(null);

  const luuCauHinh = (ma: string, cauHinh: CauHinh) => {
    setConfig((c) => ({ ...c, [ma]: cauHinh }));
    setDangSua(null);
  };

  const toggle = (ma: string, key: CotCauHinh) =>
    setConfig((c) => ({ ...c, [ma]: { ...c[ma], [key]: !c[ma][key] } }));

  return (
    <section>
      <div className="overflow-hidden rounded-xl border border-[#dbe3e8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-[#f8fafb]">
              <tr className="border-b border-[#e3e9ed] text-[#294559]">
                <th className="px-4 py-2.5 text-left font-medium">Chuyên mục</th>
                {cots.map((c) => (
                  <th key={c.key} className="w-[160px] px-4 py-2.5 text-center font-medium">{c.label}</th>
                ))}
                <th className="w-[260px] px-4 py-2.5 text-right font-medium">Chi tiết</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3e9ed]">
              {chuyenMucs.map((cm) => (
                <tr key={cm.ma} className="hover:bg-[#f8fafb]">
                  <td className="px-4 py-3 text-[#294559]">
                    {cm.ten} <span className="ml-0.5 text-[11px] text-[#597286]">{cm.ma}</span>
                  </td>
                  {cots.map((c) => (
                    <td key={c.key} className="px-4 py-3">
                      <div className="flex justify-center">
                        <Switch
                          label={`${c.label} - ${cm.ten}`}
                          checked={config[cm.ma][c.key]}
                          onChange={() => toggle(cm.ma, c.key)}
                        />
                      </div>
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setDangSua(cm)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-xs text-[#294559] hover:bg-[#f1f5f7]"
                    >
                      <IconAdjustmentsHorizontal size={16} />
                      Cấu hình
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Ngoài ba thiết lập trên, mở &quot;Cấu hình&quot; để chọn người được tạo bài, người phê duyệt, phạm vi hiển thị, quyền ghim bài, thời gian lưu trữ và mẫu bài mặc định.
      </p>

      <CauHinhModal
        isOpen={dangSua !== null}
        chuyenMuc={dangSua}
        cauHinh={dangSua ? config[dangSua.ma] : null}
        onClose={() => setDangSua(null)}
        onSave={luuCauHinh}
      />
    </section>
  );
}
