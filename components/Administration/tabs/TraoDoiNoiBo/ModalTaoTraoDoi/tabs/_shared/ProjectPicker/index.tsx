'use client';

import { useMemo, useState } from 'react';
import { IconCheck, IconSearch } from '@tabler/icons-react';

type ProjectPickerProps = {
  mode: 'approved' | 'active';
  onSelectedCountChange: (count: number) => void;
};

type ProjectOption = { id: string; name: string; meta: string };

const PROJECTS: ProjectOption[] = [
  { id: 'ycsx-129', name: 'VIETTEL THANG LONG MODEL', meta: 'YCSX 129-2026/YCSX-MHV · 129-2026/DA-MHV · CÔNG TY TNHH NIKKEN SEKKEI (NHẬT BẢN)' },
  { id: 'ycsx-29', name: 'CHỈNH SỬA MÔ HÌNH VIN UNIVERSITY', meta: 'YCSX 29-2026/YCSX-MHV · 29-2026/DA-MHV · VIN UNIVERSITY' },
  { id: 'ycsx-27', name: 'MÔ HÌNH GIÁM TUYẾN ART VIETNAM GALLERY', meta: 'YCSX 27-2026/YCSX-MHV · 27-2026/DA-MHV · PHẠM MINH HIẾU' },
  { id: 'ycsx-31', name: 'CHỈNH SỬA 02 MÔ HÌNH QUY HOẠCH ECOPARK VINH TỶ LỆ 1-500 & 1-2000', meta: 'YCSX 31-2026/YCSX-MHV · 31-2026/DA.01-MHV · CÔNG TY CỔ PHẦN TỔNG CÔNG TY HỢP TÁC KINH TẾ VIỆT LÀO' },
  { id: 'ycsx-32', name: 'DỰ ÁN KHU DÂN CƯ PHƯỚC THỌ', meta: 'YCSX 32-2026/DA-MHV · CT32-HĐ322026 · CÔNG TY CỔ PHẦN BẤT ĐỘNG SẢN T&T HOMES' },
  { id: 'ycsx-23', name: 'QUY HOẠCH TỈNH HƯNG YÊN', meta: 'YCSX 23-2026/YCSX-MHV · 23-2026/DA-MHV · DAT VIETGROUP' },
  { id: 'ycsx-22', name: 'CHỈNH SỬA MÔ HÌNH NEWB', meta: 'YCSX 22-2026/YCSX-MHV · 22-2026/DA-MHV · LICOGI13FC' },
  { id: 'ycsx-03', name: 'MÔ HÌNH DỰ ÁN 22 LIỄU GIAI', meta: 'YCSX 03-2026/YCSX-MHV · 03-2026/DA-MHV · CT2 22 LIỄU GIAI' },
  { id: 'ycsx-18', name: 'TRUNG TÂM THƯƠNG MẠI VÀ DỊCH VỤ', meta: 'YCSX 18-2026/YCSX-MHV · 18-2026/DA-MHV · HÀ NỘI' },
];

const COLORS = ['#42617f', '#05b889', '#f5a623', '#a342f4', '#f14364', '#379ce5', '#fa7524', '#13b5a5'];
const CATEGORIES = [
  { id: 'project', label: 'Theo dự án' },
  { id: 'specialty', label: 'Theo chuyên môn' },
  { id: 'department', label: 'Theo phòng ban' },
] as const;

export default function ProjectPicker({ mode, onSelectedCountChange }: ProjectPickerProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]['id']>('project');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase('vi');
    if (!query) return PROJECTS;
    return PROJECTS.filter((project) => `${project.name} ${project.meta}`.toLocaleLowerCase('vi').includes(query));
  }, [searchTerm]);

  const allVisibleSelected = filteredProjects.length > 0 && filteredProjects.every((project) => selectedIds.includes(project.id));
  const updateSelection = (ids: string[]) => {
    setSelectedIds(ids);
    onSelectedCountChange(ids.length);
  };
  const toggleProject = (id: string) => {
    updateSelection(selectedIds.includes(id) ? selectedIds.filter((item) => item !== id) : [...selectedIds, id]);
  };
  const toggleVisibleProjects = () => {
    if (allVisibleSelected) {
      updateSelection(selectedIds.filter((id) => !filteredProjects.some((project) => project.id === id)));
      return;
    }
    updateSelection([...new Set([...selectedIds, ...filteredProjects.map((project) => project.id)])]);
  };

  return (
    <>
      <label className="mb-2 block text-[11px] font-medium text-slate-700">Nhóm phân loại</label>
      <div className="mb-3 grid grid-cols-3 gap-1.5">
        {CATEGORIES.map((item) => (
          <button key={item.id} type="button" onClick={() => setCategory(item.id)} className={`h-[34px] rounded-md border text-[11px] transition-colors ${category === item.id ? 'border-[#42617f] bg-[#e6ebef] text-[#42617f]' : 'border-slate-300 bg-white text-slate-500 hover:bg-slate-50'}`}>
            {item.label}
          </button>
        ))}
      </div>

      <p className="mb-1.5 text-[11px] font-medium text-slate-700">Màu nhận diện</p>
      <div className="mb-2 flex items-center gap-2">
        {COLORS.map((color) => (
          <button key={color} type="button" aria-label={`Chọn màu ${color}`} aria-pressed={selectedColor === color} onClick={() => setSelectedColor(color)} className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-transform ${selectedColor === color ? 'scale-105 ring-2 ring-slate-500 ring-offset-2' : 'hover:scale-105'}`} style={{ backgroundColor: color }}>
            {selectedColor === color && <IconCheck size={18} stroke={2.5} />}
          </button>
        ))}
      </div>

      <div className="relative mb-2">
        <IconSearch size={15} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" />
        <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder={mode === 'approved' ? 'Tìm dự án, mã dự án, số YCSX, khách hàng...' : 'Tìm dự án, mã dự án, khách hàng...'} className="h-8 w-full rounded-md border border-slate-300 bg-white pl-7 pr-3 text-xs text-slate-700 shadow-sm outline-none placeholder:text-slate-500 focus:border-[#42617f] focus:ring-1 focus:ring-[#42617f]" />
      </div>

      <div className="mb-2 flex items-center justify-between text-[10px] text-slate-500">
        <span>{selectedIds.length} {mode === 'approved' ? 'YCSX' : 'dự án'} đã chọn</span>
        <button type="button" onClick={toggleVisibleProjects} className="font-medium text-[#42617f] hover:underline">{allVisibleSelected ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}</button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-300 bg-white">
        {filteredProjects.length ? filteredProjects.map((project) => (
          <label key={project.id} className="flex min-h-[48px] cursor-pointer items-center gap-2 border-b border-slate-300 px-3 py-2 last:border-b-0 hover:bg-slate-50">
            <input type="checkbox" checked={selectedIds.includes(project.id)} onChange={() => toggleProject(project.id)} className="h-4 w-4 shrink-0 cursor-pointer accent-[#42617f]" />
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-medium leading-4 text-slate-800">{project.name}</span>
              <span className="mt-0.5 block truncate text-[10px] leading-3 text-slate-500">{project.meta}</span>
            </span>
          </label>
        )) : <p className="px-4 py-8 text-center text-xs text-slate-500">Không tìm thấy mục phù hợp.</p>}
      </div>
    </>
  );
}
