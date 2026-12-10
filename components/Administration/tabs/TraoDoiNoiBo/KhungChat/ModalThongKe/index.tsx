'use client';

import { IconCheckbox, IconEye, IconMessage, IconPaperclip, IconX } from '@tabler/icons-react';
import type { ChatGroup, ChatMessage } from '../types';

interface ModalThongKeProps {
  group: ChatGroup;
  messages: ChatMessage[];
  onClose: () => void;
}

interface MemberActivity {
  name: string;
  role: string;
  count: number;
  lastSeen: string;
  files?: number;
}

const memberActivity: MemberActivity[] = [
  { name: 'Bùi Phương Uyên', role: 'sales', count: 17, lastSeen: '13:21', files: 7 },
  { name: 'Bùi Thị Duyên', role: 'sales_manager', count: 13, lastSeen: '08:57', files: 7 },
  { name: 'Lê Quốc Long', role: 'prm_ghep', count: 13, lastSeen: '09:12' },
  { name: 'Phạm Thị Thu Trang', role: 'dept_manager_cq', count: 12, lastSeen: '20:10 09/12' },
  { name: 'Nguyễn Thiên Hương', role: 'prm_cn', count: 11, lastSeen: '13:48' },
  { name: 'Dương Việt Anh', role: 'prm_kt', count: 10, lastSeen: '11:33' },
  { name: 'Phạm Tiến Thành', role: 'prm_kt', count: 9, lastSeen: '10:46' },
  { name: 'Trần Diễm My', role: 'project_director', count: 9, lastSeen: '17:30 09/12' },
  { name: 'Bùi Văn Lộc', role: 'dept_manager_dien', count: 7, lastSeen: '08:59' },
  { name: 'Hoàng Hữu Vinh', role: 'dept_manager_cat', count: 6, lastSeen: '09:46' },
  { name: 'Thảo Phùng', role: 'admin', count: 5, lastSeen: '00:45' },
  { name: 'Lâm Vĩnh Hưng', role: 'prm_dien', count: 4, lastSeen: '10:02' },
  { name: 'Nguyễn Thị Lanh', role: 'sales', count: 3, lastSeen: '14:26 09/12' },
  { name: 'Quan Minh Hoàng', role: 'prm_ms', count: 2, lastSeen: '22:29 09/12' },
  { name: 'Đào Văn Thọ', role: 'prm_kt', count: 2, lastSeen: '17:43 09/12' },
  { name: 'Đinh Hữu Sứ', role: 'dept_manager_ms', count: 2, lastSeen: '09:06 08/12' },
  { name: 'Bùi Ngọc Sỹ', role: 'dept_manager_ghep', count: 0, lastSeen: '13:44' },
  { name: 'Cao Trường Thiên', role: 'prm_cn', count: 0, lastSeen: '10:00' },
  { name: 'Đinh Đức Lợi', role: 'dept_manager_ghep', count: 0, lastSeen: '17:50 09/12' },
  { name: 'Đỗ Ngọc Duyên', role: 'prm_cq', count: 0, lastSeen: '09:48' },
  { name: 'Đỗ Thị Luyến', role: 'prm_ghep', count: 0, lastSeen: 'Chưa xem' },
  { name: 'Hà Tùng Lâm', role: 'prm_dien', count: 0, lastSeen: 'Chưa xem' },
  { name: 'Nguyễn Tuấn', role: 'prm_ghep', count: 0, lastSeen: '08:34' },
  { name: 'Nguyễn Tuấn Việt', role: 'prm_cat', count: 0, lastSeen: 'Chưa xem' },
  { name: 'Quan Linh', role: 'prm_cn', count: 0, lastSeen: '11:48' },
  { name: 'Thao B Phung', role: 'deputy_director_biz', count: 0, lastSeen: '09:40 09/12' },
  { name: 'Vũ Minh Hằng', role: 'prm_cq', count: 0, lastSeen: 'Chưa xem' },
  { name: 'Vũ Thanh Thủy', role: 'dept_manager_vp', count: 0, lastSeen: '11:19 09/12' },
  { name: 'Nguyễn Phú Quang', role: 'sales', count: 0, lastSeen: '09:27 03/12' },
  { name: 'Trần Thị Quỳnh Xuân', role: 'admin_staff', count: 0, lastSeen: 'Chưa xem' },
  { name: 'Nguyễn Mai Lâm', role: 'warehouse_staff', count: 0, lastSeen: '09:57' },
];

const topContributors = memberActivity.filter((member) => member.count > 0).slice(0, 17);
const maxMessages = Math.max(...topContributors.map((member) => member.count));

export default function ModalThongKe({ group, messages, onClose }: ModalThongKeProps) {
  const memberCount = Number(group.meta.match(/\d+/)?.[0] ?? 0);
  const cards = [
    { label: 'Tin nhắn', value: '125', note: '11 tin hệ thống', icon: IconMessage, color: 'border-t-[#426889] bg-[#e6edf3] text-[#426889]' },
    { label: 'Ảnh và tệp', value: '21', note: 'Đã chia sẻ', icon: IconPaperclip, color: 'border-t-[#426889] bg-[#e0eaf1] text-[#426889]' },
    { label: 'Công việc', value: '0/0', note: '0 chưa xong', icon: IconCheckbox, color: 'border-t-[#376c57] bg-[#e3eee8] text-[#376c57]' },
    { label: 'Đã xem', value: `14/${memberCount || 37}`, note: `${group.time} 09/12`, icon: IconEye, color: 'border-t-[#957329] bg-[#f3ecd8] text-[#957329]' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-3 sm:p-5" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="stats-modal-title" className="flex max-h-[94vh] w-full max-w-[760px] flex-col overflow-hidden rounded-md bg-[#f5f6f8] shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-300 px-3 py-2">
          <div className="min-w-0"><h2 id="stats-modal-title" className="font-serif text-base font-semibold text-slate-800">Thống kê tương tác nhóm chat</h2><p className="mt-1 truncate text-xs text-[#426889]">{group.name}</p></div>
          <button type="button" aria-label="Đóng" onClick={onClose} className="shrink-0 text-slate-500 hover:text-slate-900"><IconX size={17} /></button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {cards.map(({ label, value, note, icon: Icon, color }) => (
              <div key={label} className={`flex min-h-[88px] items-center gap-2 rounded-lg border border-slate-200 border-t-[3px] bg-white px-2.5 py-2 ${color.split(' ')[0]}`}>
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${color.split(' ').slice(1).join(' ')}`}><Icon size={16} /></div>
                <div className="min-w-0"><p className="truncate text-[9px] font-medium uppercase tracking-wide text-slate-500">{label}</p><p className="text-lg font-bold leading-5 text-[#315979]">{value}</p><p className="text-[9px] leading-3 text-slate-500">{note}</p></div>
              </div>
            ))}
          </div>

          <section className="mt-4">
            <h3 className="mb-2 text-[11px] font-medium text-slate-700">Số tin nhắn theo thành viên</h3>
            <div className="space-y-1.5">
              {topContributors.map((member, index) => (
                <div key={`${member.name}-${index}`}>
                  <div className="mb-0.5 flex items-center justify-between gap-3 text-[10px] leading-3 text-[#345b7d]">
                    <span className="truncate">{member.name}</span><span className="shrink-0 text-slate-500">{member.count} tin{member.files ? ` · ${member.files} tệp` : ''}</span>
                  </div>
                  <div className="h-[6px] overflow-hidden rounded-full bg-[#e9edf0]"><div className="h-full rounded-full bg-[#426889]" style={{ width: `${Math.max((member.count / maxMessages) * 100, member.count ? 4 : 0)}%` }} /></div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h3 className="mb-2 text-[11px] font-medium text-slate-700">Mức độ tham gia của thành viên ({memberCount || 37})</h3>
            <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#f7f8fa]">
              <div className="grid grid-cols-[minmax(0,1fr)_76px_112px] border-b border-slate-300 bg-[#f2f4f6] px-2 py-2 text-[10px] font-medium text-slate-600 sm:grid-cols-[minmax(0,1fr)_95px_130px]">
                <span>Thành viên</span><span className="text-center">Tin nhắn</span><span className="pl-2">Lần xem cuối</span>
              </div>
              {memberActivity.map((member, index) => (
                <div key={`${member.name}-${member.role}-${index}`} className="grid min-h-[49px] grid-cols-[minmax(0,1fr)_76px_112px] items-center border-b border-slate-300 px-2 py-1.5 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_95px_130px]">
                  <div className="min-w-0"><p className="truncate text-[10px] text-[#345b7d]">{member.name}</p><p className="truncate text-[9px] text-slate-500">{member.role}</p></div>
                  <span className="text-center text-[10px] text-slate-800">{member.count}</span>
                  <span className={`pl-2 text-[10px] ${member.lastSeen === 'Chưa xem' ? 'text-amber-700' : 'text-[#426889]'}`}>{member.lastSeen}</span>
                </div>
              ))}
            </div>
          </section>
          <p className="mt-2 text-[9px] text-slate-400">{messages.length} tin nhắn mới gửi trong phiên hiện tại.</p>
        </div>
      </section>
    </div>
  );
}
