'use client';

import { useMemo, useState } from 'react';
import { IconCheck, IconSearch } from '@tabler/icons-react';

type Department = 'Ban Giám đốc' | 'Khối Văn phòng' | 'Phòng Khai triển';
type Colleague = { id: string; name: string; department: Department; position: string };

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

const COLORS = ['#42617f', '#05b889', '#f5a623', '#a342f4', '#f14364', '#379ce5', '#fa7524', '#13b5a5'];
const CATEGORIES = [
  { id: 'project', label: 'Theo dự án' },
  { id: 'specialty', label: 'Theo chuyên môn' },
  { id: 'department', label: 'Theo phòng ban' },
] as const;

type NhomNoiBoTabProps = { onSelectedCountChange: (count: number) => void };

export default function NhomNoiBoTab({ onSelectedCountChange }: NhomNoiBoTabProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]['id']>('specialty');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [groupName, setGroupName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [department, setDepartment] = useState('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredColleagues = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase('vi');
    return COLLEAGUES.filter((colleague) => {
      if (department !== 'all' && colleague.department !== department) return false;
      return !query || `${colleague.name} ${colleague.department} ${colleague.position}`.toLocaleLowerCase('vi').includes(query);
    });
  }, [department, searchTerm]);

  const allVisibleSelected = filteredColleagues.length > 0 && filteredColleagues.every((colleague) => selectedIds.includes(colleague.id));
  const updateSelection = (ids: string[]) => {
    setSelectedIds(ids);
    onSelectedCountChange(ids.length);
  };
  const toggleColleague = (id: string) => {
    updateSelection(selectedIds.includes(id) ? selectedIds.filter((item) => item !== id) : [...selectedIds, id]);
  };
  const toggleVisibleColleagues = () => {
    if (allVisibleSelected) {
      updateSelection(selectedIds.filter((id) => !filteredColleagues.some((colleague) => colleague.id === id)));
      return;
    }
    updateSelection([...new Set([...selectedIds, ...filteredColleagues.map((colleague) => colleague.id)])]);
  };

  return (
    <div className="space-y-2.5">
      <div>
        <label className="mb-1.5 block text-[11px] font-medium text-slate-700">Nhóm phân loại</label>
        <div className="grid grid-cols-3 gap-1.5">
          {CATEGORIES.map((item) => (
            <button key={item.id} type="button" onClick={() => setCategory(item.id)} className={`h-[34px] rounded-md border text-[11px] transition-colors ${category === item.id ? 'border-[#42617f] bg-[#e6ebef] text-[#42617f]' : 'border-slate-300 bg-white text-slate-500 hover:bg-slate-50'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-1.5 text-[11px] font-medium text-slate-700">Màu nhận diện</p>
        <div className="flex items-center gap-2">
          {COLORS.map((color) => (
            <button key={color} type="button" aria-label={`Chọn màu ${color}`} aria-pressed={selectedColor === color} onClick={() => setSelectedColor(color)} className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-transform ${selectedColor === color ? 'scale-105 ring-2 ring-slate-500 ring-offset-2' : 'hover:scale-105'}`} style={{ backgroundColor: color }}>
              {selectedColor === color && <IconCheck size={18} stroke={2.5} />}
            </button>
          ))}
        </div>
      </div>

      <label className="block text-[11px] font-medium text-slate-700">
        Tên nhóm chat
        <input value={groupName} onChange={(event) => setGroupName(event.target.value)} placeholder="VD: Nhóm Marcom, Nhóm BGĐ – Phòng Kinh doanh..." className="mt-1.5 h-8 w-full rounded-md border border-slate-300 bg-white px-3 text-xs font-normal text-slate-700 shadow-sm outline-none placeholder:text-slate-500 focus:border-[#42617f] focus:ring-1 focus:ring-[#42617f]" />
      </label>

      <label className="block text-[11px] font-medium text-slate-700">
        Mục đích / công việc chuyên trách
        <textarea value={purpose} onChange={(event) => setPurpose(event.target.value)} placeholder="Mô tả ngắn mục đích nhóm (không bắt buộc)" className="mt-1.5 min-h-[60px] w-full resize-y rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-normal text-slate-700 shadow-sm outline-none placeholder:text-slate-500 focus:border-[#42617f] focus:ring-1 focus:ring-[#42617f]" />
      </label>

      <div className="grid grid-cols-[minmax(0,2fr)_minmax(150px,1fr)] gap-2">
        <label className="relative block">
          <IconSearch size={15} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" />
          <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Tìm nhân sự theo tên, phòng ban..." className="h-8 w-full rounded-md border border-slate-300 bg-white pl-7 pr-3 text-xs text-slate-700 shadow-sm outline-none placeholder:text-slate-500 focus:border-[#42617f] focus:ring-1 focus:ring-[#42617f]" />
        </label>
        <select value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Lọc theo phòng ban" className="h-8 w-full rounded-md border border-slate-300 bg-white px-2.5 text-xs text-slate-700 shadow-sm outline-none focus:border-[#42617f] focus:ring-1 focus:ring-[#42617f]">
          <option value="all">Tất cả phòng ban</option>
          <option value="Ban Giám đốc">Ban Giám đốc</option>
          <option value="Khối Văn phòng">Khối Văn phòng</option>
          <option value="Phòng Khai triển">Phòng Khai triển</option>
        </select>
      </div>

      <div className="flex items-center justify-between text-[10px] text-slate-500">
        <span>{selectedIds.length} thành viên đã chọn</span>
        <button type="button" onClick={toggleVisibleColleagues} className="font-medium text-[#42617f] hover:underline">{allVisibleSelected ? 'Bỏ chọn tất cả' : 'Chọn tất cả đang xem'}</button>
      </div>

      <div className="max-h-[min(42vh,330px)] min-h-[180px] overflow-y-auto rounded-lg border border-slate-300 bg-white">
        {filteredColleagues.length ? filteredColleagues.map((colleague) => (
          <label key={colleague.id} className="flex min-h-[48px] cursor-pointer items-center gap-2 border-b border-slate-300 px-3 py-2 last:border-b-0 hover:bg-slate-50">
            <input type="checkbox" checked={selectedIds.includes(colleague.id)} onChange={() => toggleColleague(colleague.id)} className="h-4 w-4 shrink-0 cursor-pointer accent-[#42617f]" />
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-medium leading-4 text-slate-800">{colleague.name}</span>
              <span className="mt-0.5 block truncate text-[10px] leading-3 text-slate-500">{colleague.department} · {colleague.position}</span>
            </span>
          </label>
        )) : <p className="px-4 py-8 text-center text-xs text-slate-500">Không tìm thấy nhân sự phù hợp.</p>}
      </div>
    </div>
  );
}
