'use client';

import { IconDownload, IconFileText } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

interface SharedFile {
  id: number;
  name: string;
  sender: string;
  time: string;
}

const sharedFiles: SharedFile[] = [
  { id: 1, name: '261209 - phan hoi Vat lieu mo hinh lan 2.pdf', sender: 'Bùi Phương Uyên', time: '10:17 09/12' },
  { id: 2, name: '261209 - phan hoi Vat lieu mo hinh lan 2.pdf', sender: 'Bùi Thị Duyên', time: '10:02 09/12' },
  { id: 3, name: '051226 - xac nhan phe duyet chan mo hinh.pdf', sender: 'Bùi Phương Uyên', time: '02:47 07/12' },
  { id: 4, name: '051226 - xac nhan phe duyet mat bang mo hinh.pdf', sender: 'Bùi Phương Uyên', time: '02:47 07/12' },
  { id: 5, name: '261204 - phan hoi vat lieu mo hinh.pdf', sender: 'Bùi Phương Uyên', time: '02:57 04/12' },
  { id: 6, name: '2- TONG MAT BANG XAC NHAN SAN XUAT MO HINH DU AN - 02122026.pdf', sender: 'Bùi Thị Duyên', time: '02:16 03/12' },
  { id: 7, name: '3.1 - KHUNG MH 1.100- 1.500 DC-Model.pdf', sender: 'Bùi Thị Duyên', time: '02:16 03/12' },
  { id: 8, name: '3.2 - ANH KHUNG MH 1.100- 1.500 DC-Model.pdf', sender: 'Bùi Thị Duyên', time: '02:16 03/12' },
  { id: 9, name: 'Phản hồi tổng mặt bằng sản xuất mô hình dự án - Phương án 1.pdf', sender: 'Bùi Phương Uyên', time: '04:13 01/12' },
  { id: 10, name: '02- SX01-QT02.5-MB02-BANG DU TRU NVL-CT -HD122_2026.pdf', sender: 'Lê Quốc Long', time: '04:26 27/11' },
];

export default function NoiDungTep({ group }: { group: ChatGroup }) {
  return (
    <section aria-label={`Tệp trong ${group.name}`} className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto bg-white p-2.5">
      {sharedFiles.map((file) => (
        <article key={file.id} className="flex min-h-[50px] shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 transition-colors hover:bg-slate-50/70">
          <IconFileText size={16} className="shrink-0 text-[#426889]" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] leading-4 text-slate-700" title={file.name}>{file.name}</p>
            <p className="truncate text-[9px] leading-3 text-slate-500">{file.sender} · {file.time}</p>
          </div>
          <button type="button" aria-label={`Tải xuống ${file.name}`} title="Tải xuống" className="shrink-0 rounded p-1 text-slate-500 transition-colors hover:bg-slate-200 hover:text-[#315979]"><IconDownload size={15} /></button>
        </article>
      ))}
    </section>
  );
}
