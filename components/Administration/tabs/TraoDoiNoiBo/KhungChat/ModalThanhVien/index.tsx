'use client';

import { useMemo, useState } from 'react';
import { IconEye, IconSearch, IconUserMinus, IconUserPlus, IconX } from '@tabler/icons-react';
import type { ChatGroup } from '../types';

interface ModalThanhVienProps {
  group: ChatGroup;
  onClose: () => void;
}

interface Member {
  name: string;
  role: string;
  seen: boolean;
}

const initialMembers: Member[] = [
  { name: 'Bùi Ngọc Sỹ', role: 'dept_manager_ghep', seen: true },
  { name: 'Bùi Phương Uyên', role: 'sales', seen: true },
  { name: 'Bùi Thị Duyên', role: 'sales_manager', seen: true },
  { name: 'Bùi Văn Lộc', role: 'dept_manager_dien', seen: true },
  { name: 'Cao Trường Thiên', role: 'prm_cn', seen: true },
  { name: 'Dương Việt Anh', role: 'prm_kt', seen: true },
  { name: 'Đào Văn Thọ', role: 'prm_kt', seen: true },
  { name: 'Đinh Đức Lợi', role: 'dept_manager_ghep', seen: true },
  { name: 'Đinh Hữu Sứ', role: 'dept_manager_ms', seen: true },
  { name: 'Đỗ Ngọc Duyên', role: 'prm_cq', seen: true },
  { name: 'Đỗ Thị Luyến', role: 'prm_ghep', seen: false },
  { name: 'Hà Tùng Lâm', role: 'prm_dien', seen: false },
  { name: 'Hoàng Hữu Vinh', role: 'dept_manager_cat', seen: true },
  { name: 'Nguyễn Thiên Hương', role: 'prm_cn', seen: true },
  { name: 'Nguyễn Tuấn', role: 'prm_ghep', seen: true },
  { name: 'Nguyễn Tuấn Việt', role: 'prm_cat', seen: false },
  { name: 'Phạm Thị Thu Trang', role: 'dept_manager_cq', seen: true },
  { name: 'Phạm Tiến Thành', role: 'prm_kt', seen: true },
  { name: 'Quan Minh Hoàng', role: 'prm_ms', seen: true },
  { name: 'Thảo Phùng', role: 'admin', seen: true },
  { name: 'Trần Diễm My', role: 'project_director', seen: true },
  { name: 'Vũ Minh Hằng', role: 'prm_cq', seen: false },
  { name: 'Vũ Thanh Thủy', role: 'dept_manager_vp', seen: true },
];

const initialSuggestions: Member[] = [
  { name: 'Ký Anh', role: 'sales', seen: false },
  { name: 'Trần Thị Quỳnh Xuân', role: 'admin_staff', seen: false },
];

export default function ModalThanhVien({ group, onClose }: ModalThanhVienProps) {
  const [members, setMembers] = useState(initialMembers);
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [searchTerm, setSearchTerm] = useState('');
  const memberCount = Number(group.meta.match(/\d+/)?.[0] ?? 37);
  const filteredSuggestions = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase('vi');
    if (!query) return suggestions;
    return suggestions.filter((member) => `${member.name} ${member.role}`.toLocaleLowerCase('vi').includes(query));
  }, [searchTerm, suggestions]);

  const addMember = (member: Member) => {
    setMembers((current) => [...current, member]);
    setSuggestions((current) => current.filter((suggestion) => suggestion.name !== member.name));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-2 sm:p-4" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="member-modal-title" className="flex max-h-[96vh] w-full max-w-[520px] flex-col overflow-hidden rounded-lg border border-slate-300 bg-[#f5f6f8] shadow-xl" onMouseDown={(event) => event.stopPropagation()}>
        <header className="relative shrink-0 border-b border-slate-300 px-6 pb-2.5 pt-6">
          <button type="button" aria-label="Đóng" onClick={onClose} className="absolute right-4 top-4 text-slate-500 hover:text-slate-900"><IconX size={17} /></button>
          <h2 id="member-modal-title" className="font-serif text-base font-semibold text-slate-800">Thành viên nhóm chat</h2>
          <p className="mt-1 max-w-[440px] text-xs leading-relaxed text-[#426889]">
            {group.name} · {memberCount + members.length - initialMembers.length} thành viên · 15 người đã xem tin nhắn mới nhất
          </p>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-5 pt-4">
          <section>
            <h3 className="mb-2 text-[11px] font-medium text-slate-700">Trong nhóm ({memberCount + members.length - initialMembers.length})</h3>
            <div className="max-h-[250px] space-y-1.5 overflow-y-auto pr-1">
              {members.map((member) => (
                <div key={`${member.name}-${member.role}`} className="flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-[#f7f8fa] px-2">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#426889] text-[10px] font-semibold text-white">{member.name.charAt(0)}</div>
                  <div className="min-w-0 flex-1"><p className="truncate text-[11px] leading-4 text-slate-700">{member.name}</p><p className="truncate text-[9px] leading-3 text-slate-500">{member.role}</p></div>
                  {member.seen && <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e1e9e3] px-1.5 py-0.5 text-[9px] text-[#526b59]"><IconEye size={11} /> Đã xem</span>}
                  <button type="button" aria-label={`Xóa ${member.name} khỏi nhóm`} onClick={() => setMembers((current) => current.filter((item) => item !== member))} className="shrink-0 p-1 text-slate-500 hover:text-rose-600"><IconUserMinus size={14} /></button>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-4">
            <h3 className="mb-1.5 text-[11px] font-medium text-slate-700">Thêm vào nhóm ({suggestions.length})</h3>
            <label className="relative block">
              <IconSearch size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Tìm theo tên, phòng ban..." className="h-[35px] w-full rounded-md border border-[#426889] bg-white pl-8 pr-2 text-xs text-slate-700 outline-none placeholder:text-slate-500 focus:ring-1 focus:ring-[#426889]/30" />
            </label>
            <div className="mt-1.5 space-y-1.5">
              {filteredSuggestions.map((member) => (
                <button key={member.name} type="button" onClick={() => addMember(member)} className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border border-slate-300 bg-[#f7f8fa] px-2 text-left hover:bg-white">
                  <span className="min-w-0"><span className="block truncate text-[11px] leading-4 text-slate-700">{member.name}</span><span className="block truncate text-[9px] leading-3 text-slate-500">{member.role}</span></span>
                  <IconUserPlus size={15} className="shrink-0 text-[#426889]" />
                </button>
              ))}
              {filteredSuggestions.length === 0 && <p className="rounded-lg border border-dashed border-slate-300 px-3 py-4 text-center text-xs text-slate-500">Không tìm thấy thành viên phù hợp.</p>}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
