'use client';

import { useMemo, useState } from 'react';
import { IconSearch } from '@tabler/icons-react';

type Colleague = {
  id: string;
  name: string;
  department: string;
  position: string;
};

const COLLEAGUES: Colleague[] = [
  { id: 'nguyen-duc-viet', name: 'Nguyễn Đức Việt', department: 'Ban Giám đốc', position: 'Giám đốc' },
  { id: 'nguyen-thanh-tuan', name: 'Nguyễn Thanh Tuấn', department: 'Ban Giám đốc', position: 'Phó GĐ Kỹ thuật' },
  { id: 'phung-bich-thao', name: 'Phùng Bích Thảo', department: 'Ban Giám đốc', position: 'Quản trị viên hệ thống' },
  { id: 'thao-b-phung', name: 'Thao B Phung', department: 'Ban Giám đốc', position: 'Phó GĐ Kinh doanh – Hành chính' },
  { id: 'bui-phuong-uyen', name: 'Bùi Phương Uyên', department: 'Khối Văn phòng', position: 'Nhân viên Kinh doanh' },
  { id: 'bui-thi-duyen', name: 'Bùi Thị Duyên', department: 'Khối Văn phòng', position: 'Quản lý Kinh doanh' },
  { id: 'nguyen-mai-lam', name: 'Nguyễn Mai Lâm', department: 'Khối Văn phòng', position: 'Nhân viên Kho' },
  { id: 'tran-minh-anh', name: 'Trần Minh Anh', department: 'Phòng Khai triển', position: 'Kiến trúc sư' },
  { id: 'le-thi-huong', name: 'Lê Thị Hương', department: 'Khối Văn phòng', position: 'Kế toán' },
];

export default function TraoDoiRiengTab({ onSelectedCountChange }: { onSelectedCountChange: (count: number) => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedColleagueId, setSelectedColleagueId] = useState<string | null>(null);

  const filteredColleagues = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase('vi');
    if (!query) return COLLEAGUES;
    return COLLEAGUES.filter((colleague) =>
      `${colleague.name} ${colleague.department} ${colleague.position}`.toLocaleLowerCase('vi').includes(query),
    );
  }, [searchTerm]);

  const selectColleague = (id: string) => {
    setSelectedColleagueId(id);
    onSelectedCountChange(1);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      <label className="relative block shrink-0">
        <IconSearch size={15} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Tìm đồng nghiệp theo tên, phòng ban..."
          className="h-8 w-full rounded-md border border-slate-300 bg-white pl-7 pr-3 text-xs text-slate-700 shadow-sm outline-none placeholder:text-slate-500 focus:border-[#42617f] focus:ring-1 focus:ring-[#42617f]"
        />
      </label>

      <div className="max-h-[min(56vh,342px)] min-h-[250px] flex-1 overflow-y-auto rounded-lg border border-slate-300 bg-white">
        {filteredColleagues.length ? filteredColleagues.map((colleague) => (
          <label key={colleague.id} className="flex min-h-[48px] cursor-pointer items-center gap-2 border-b border-slate-300 px-3 py-2 last:border-b-0 hover:bg-slate-50">
            <input
              type="radio"
              name="private-chat-colleague"
              value={colleague.id}
              checked={selectedColleagueId === colleague.id}
              onChange={() => selectColleague(colleague.id)}
              className="h-3.5 w-3.5 shrink-0 cursor-pointer accent-[#42617f]"
            />
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-medium leading-4 text-slate-800">{colleague.name}</span>
              <span className="mt-0.5 block truncate text-[10px] leading-3 text-slate-500">{colleague.department} · {colleague.position}</span>
            </span>
          </label>
        )) : (
          <p className="px-4 py-8 text-center text-xs text-slate-500">Không tìm thấy đồng nghiệp phù hợp.</p>
        )}
      </div>
    </div>
  );
}
