'use client';

import { useCallback, useMemo, useState } from 'react';
import {
  IconPlus, IconSparkles, IconChevronLeft, IconChevronRight, IconCalendarStats, IconTrash,
} from '@tabler/icons-react';
import TaoKeHoachModal, { statusOptions, type PlanCategory, type PlanFormValues } from './components/TaoKeHoachModal';

type Category = PlanCategory;
type CalendarEvent = { id: string; date: string; title: string; category: Category } & Partial<Omit<PlanFormValues, 'title' | 'category' | 'startDate'>>;

const categories: Record<Category, { label: string; bg: string; text: string; dot: string }> = {
  'noi-bo': { label: 'Nội bộ', bg: '#d4e1e8', text: '#29465a', dot: '#416477' },
  'doi-ngoai': { label: 'Đối ngoại', bg: '#d0e1d9', text: '#254b3a', dot: '#638475' },
  'su-kien': { label: 'Chiến dịch & Sự kiện', bg: '#eee7ce', text: '#7a5f1f', dot: '#b3944b' },
  'vinh-danh': { label: 'Vinh danh & Tổng kết', bg: '#efd9d9', text: '#87495b', dot: '#a95335' },
};

const initialEvents: Omit<CalendarEvent, 'id'>[] = [
  { date: '2026-12-02', title: 'Bản tin MHV Tháng 12', category: 'noi-bo' },
  { date: '2026-12-04', title: 'Video giới thiệu dự án Việt Thắng Long', category: 'doi-ngoai' },
  { date: '2026-12-07', title: 'Chuyên đề nghề Mô hình', category: 'noi-bo' },
  { date: '2026-12-10', title: 'Bài Fanpage: Quy trình kiến tạo mô hình', category: 'doi-ngoai' },
  { date: '2026-12-12', title: 'Con người MHV: Gặp gỡ phòng Cắt', category: 'noi-bo' },
  { date: '2026-12-15', title: 'Sáng kiến cải tiến Tháng 12', category: 'noi-bo' },
  { date: '2026-12-18', title: 'Dự án: Nghiệm thu Khu đô thị Tân Phong', category: 'doi-ngoai' },
  { date: '2026-12-20', title: 'Sự kiện: Ngày hội Sáng tạo MHV', category: 'su-kien' },
  { date: '2026-12-22', title: 'Fanpage: Điểm tin dự án tháng 12', category: 'doi-ngoai' },
  { date: '2026-12-24', title: 'Giáng sinh tại Mô Hình Việt', category: 'su-kien' },
  { date: '2026-12-28', title: 'Vinh danh cá nhân xuất sắc Quý IV', category: 'vinh-danh' },
  { date: '2026-12-31', title: 'Tổng kết truyền thông năm 2026', category: 'vinh-danh' },
];

const standardTasks = [
  { id: 'ban-tin', name: 'Biên tập bản tin nội bộ', unit: 'số', hoursPerUnit: 8, periodic: true },
  { id: 'bai-fanpage', name: 'Viết bài Fanpage', unit: 'bài', hoursPerUnit: 2, periodic: true },
  { id: 'chup-anh', name: 'Chụp ảnh sản phẩm / dự án', unit: 'buổi', hoursPerUnit: 4, periodic: true },
  { id: 'video-ngan', name: 'Dựng video ngắn', unit: 'video', hoursPerUnit: 6, periodic: false },
  { id: 'su-kien', name: 'Tổ chức sự kiện nội bộ', unit: 'sự kiện', hoursPerUnit: 16, periodic: false },
  { id: 'bao-cao', name: 'Báo cáo truyền thông tháng', unit: 'báo cáo', hoursPerUnit: 4, periodic: true },
];

type PlanItem = {
  id: number; taskId: string; volume: number; deadline: string; goal: string;
  actualVolume?: number; actualHours?: number;
};

const WORK_HOURS_PER_MONTH = 176;
const weekdays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const pad = (n: number) => String(n).padStart(2, '0');
const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const lastDayOfMonth = (y: number, m: number) => toKey(new Date(y, m + 1, 0));
const fmtVN = (key: string) => key.split('-').reverse().join('/');

const inputCls = 'h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none transition focus:border-[#416477] focus:ring-2 focus:ring-[#416477]/15';
const labelCls = 'mb-1.5 block text-[10px] text-slate-500';

export default function KeHoach() {
  const today = useMemo(() => new Date(), []);
  const todayKey = toKey(today);

  const [periodType, setPeriodType] = useState('thang');
  const [period, setPeriod] = useState(`${today.getFullYear()}-${pad(today.getMonth() + 1)}`);
  const [taskId, setTaskId] = useState('');
  const [volume, setVolume] = useState('');
  const [deadline, setDeadline] = useState(lastDayOfMonth(today.getFullYear(), today.getMonth()));
  const [goal, setGoal] = useState('');
  const [plan, setPlan] = useState<PlanItem[]>([]);

  const [viewMonth, setViewMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDay, setSelectedDay] = useState(todayKey);
  const [view, setView] = useState<'lich' | 'danh-sach'>('lich');
  const [events, setEvents] = useState<CalendarEvent[]>(() => initialEvents.map((e, i) => ({ ...e, id: `seed-${i}` })));
  const [modalOpen, setModalOpen] = useState(false);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const createPlan = (v: PlanFormValues) => {
    const { title, category, startDate, ...rest } = v;
    setEvents((prev) => [...prev, { ...rest, id: `plan-${Date.now()}`, title, category, date: startDate }]);
    const [y, m] = startDate.split('-').map(Number);
    setViewMonth(new Date(y, m - 1, 1));
    setSelectedDay(startDate);
  };

  const [py, pm] = period.split('-').map(Number);
  const periodLabel = `${pad(pm)}/${py}`;
  const selectedTask = standardTasks.find((t) => t.id === taskId);
  const draftHours = selectedTask ? (Number(volume) || 0) * selectedTask.hoursPerUnit : 0;

  const taskOf = (id: string) => standardTasks.find((t) => t.id === id)!;
  const plannedHours = plan.reduce((s, p) => s + p.volume * taskOf(p.taskId).hoursPerUnit, 0);
  const remaining = WORK_HOURS_PER_MONTH - plannedHours;
  const allocated = Math.round((plannedHours / WORK_HOURS_PER_MONTH) * 100);

  const addToPlan = () => {
    if (!selectedTask || !(Number(volume) > 0)) return;
    setPlan((prev) => [...prev, { id: Date.now(), taskId, volume: Number(volume), deadline, goal }]);
    setTaskId(''); setVolume(''); setGoal('');
  };

  const autoGenerate = () => {
    const end = lastDayOfMonth(py, pm - 1);
    setPlan((prev) => [
      ...prev,
      ...standardTasks
        .filter((t) => t.periodic && !prev.some((p) => p.taskId === t.id))
        .map((t, i) => ({ id: Date.now() + i, taskId: t.id, volume: t.id === 'bai-fanpage' ? 8 : 1, deadline: end, goal: '' })),
    ]);
  };

  const updateItem = (id: number, patch: Partial<PlanItem>) => setPlan((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));

  const deviations = plan
    .filter((p) => p.actualVolume && p.actualHours)
    .map((p) => {
      const norm = taskOf(p.taskId).hoursPerUnit;
      const actualNorm = p.actualHours! / p.actualVolume!;
      return { item: p, norm, actualNorm, diff: ((actualNorm - norm) / norm) * 100 };
    });

  // Calendar grid: 6 weeks starting Monday
  const gridStart = new Date(viewMonth);
  gridStart.setDate(1 - ((viewMonth.getDay() + 6) % 7));
  const days = Array.from({ length: 42 }, (_, i) => new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i));
  const eventsByDay = (key: string) => events.filter((e) => (e.endDate ? e.date <= key && key <= e.endDate : e.date === key));
  const monthEvents = events.filter((e) => e.date.startsWith(`${viewMonth.getFullYear()}-${pad(viewMonth.getMonth() + 1)}`));
  const shiftMonth = (delta: number) => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + delta, 1));

  return (
    <section className="space-y-3">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="font-serif text-lg font-bold text-slate-800">Kế hoạch truyền thông</h2>
          <p className="text-[10px] text-slate-500">Lịch truyền thông hợp nhất giữa các phòng ban, dự án và sự kiện</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-1.5 rounded-md bg-[#214a35] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#183d2d]"><IconPlus size={14} /> Tạo kế hoạch</button>
      </div>

      {/* Lập kế hoạch */}
      <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="bg-[#2d4a5e] px-4 py-3 text-white">
          <p className="text-[9px] font-semibold tracking-[0.18em] text-white/70">MHV / KẾ HOẠCH / PR</p>
          <h3 className="text-sm font-bold tracking-wide">LẬP KẾ HOẠCH THÁNG</h3>
          <p className="text-[10px] text-white/80">Tháng {periodLabel} · PR</p>
        </div>

        <div className="space-y-4 p-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex gap-2">
              <label><span className={labelCls}>Loại kỳ</span>
                <select value={periodType} onChange={(e) => setPeriodType(e.target.value)} className={`${inputCls} w-24`}>
                  <option value="thang">Tháng</option><option value="quy">Quý</option><option value="nam">Năm</option>
                </select>
              </label>
              <label><span className={labelCls}>Kỳ kế hoạch</span>
                <input type="month" value={period} onChange={(e) => { setPeriod(e.target.value); const [y, m] = e.target.value.split('-').map(Number); if (y && m) setDeadline(lastDayOfMonth(y, m - 1)); }} className={`${inputCls} w-36`} />
              </label>
            </div>
            <button onClick={autoGenerate} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-700 shadow-sm transition hover:bg-slate-50"><IconSparkles size={14} /> Tự động tạo đầu việc định kỳ</button>
          </div>

          <div>
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] text-slate-500"><span className="text-[#b3944b]">|||</span> CHỌN CÔNG VIỆC TỪ MHV KNOWLEDGE</p>
            <select value={taskId} onChange={(e) => setTaskId(e.target.value)} className={inputCls}>
              <option value="">Chọn đầu việc chuẩn...</option>
              {standardTasks.map((t) => <option key={t.id} value={t.id}>{t.name} — {t.hoursPerUnit}h/{t.unit}</option>)}
            </select>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <label><span className={labelCls}>Khối lượng dự kiến{selectedTask ? ` (${selectedTask.unit})` : ''}</span>
              <input type="number" min={0} value={volume} onChange={(e) => setVolume(e.target.value)} placeholder="VD: 20" className={inputCls} />
            </label>
            <label><span className={labelCls}>Hạn hoàn thành kế hoạch</span>
              <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className={inputCls} />
            </label>
            <label><span className={labelCls}>Mục tiêu của đầu việc</span>
              <input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="VD: đạt 25% tỷ lệ chốt" className={inputCls} />
            </label>
          </div>

          <div className="flex items-end justify-between border-t border-slate-100 pt-3">
            <div><p className="text-[10px] text-slate-500">Tổng giờ kế hoạch tự tính</p><p className="mt-1 text-base font-bold text-slate-800">{draftHours}h</p></div>
            <button onClick={addToPlan} disabled={!selectedTask || !(Number(volume) > 0)} className="inline-flex items-center gap-1.5 rounded-md bg-[#416477] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#2d4a5e] disabled:cursor-not-allowed disabled:opacity-60"><IconPlus size={14} /> Thêm vào kế hoạch</button>
          </div>
        </div>
      </article>

      {/* Danh sách kế hoạch */}
      <div>
        <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] text-slate-500"><IconCalendarStats size={14} /> DANH SÁCH KẾ HOẠCH THÁNG {periodLabel}</p>
        {plan.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center text-[11px] text-slate-500">Chưa có đầu việc nào trong kỳ. Chọn công việc từ MHV Knowledge ở trên để thêm vào kế hoạch.</div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[760px] text-left text-[11px]">
              <thead className="bg-slate-50 text-[10px] text-slate-500">
                <tr>{['Đầu việc', 'KL KH', 'Giờ KH', 'Hạn', 'Mục tiêu', 'KL TT', 'Giờ TT', ''].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody>
                {plan.map((p) => {
                  const t = taskOf(p.taskId);
                  return (
                    <tr key={p.id} className="border-t border-slate-100">
                      <td className="px-3 py-2 font-medium text-slate-700">{t.name}</td>
                      <td className="px-3 py-2">{p.volume} {t.unit}</td>
                      <td className="px-3 py-2 font-semibold">{p.volume * t.hoursPerUnit}h</td>
                      <td className="px-3 py-2">{fmtVN(p.deadline)}</td>
                      <td className="px-3 py-2 text-slate-500">{p.goal || '—'}</td>
                      <td className="px-3 py-2"><input type="number" min={0} value={p.actualVolume ?? ''} onChange={(e) => updateItem(p.id, { actualVolume: Number(e.target.value) || undefined })} className="h-7 w-16 rounded border border-slate-200 px-2" /></td>
                      <td className="px-3 py-2"><input type="number" min={0} value={p.actualHours ?? ''} onChange={(e) => updateItem(p.id, { actualHours: Number(e.target.value) || undefined })} className="h-7 w-16 rounded border border-slate-200 px-2" /></td>
                      <td className="px-3 py-2 text-right"><button aria-label="Xoá" onClick={() => setPlan((prev) => prev.filter((x) => x.id !== p.id))} className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><IconTrash size={14} /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quỹ giờ */}
      <article className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-3 text-center">
          <Stat label="Quỹ giờ khả dụng" value={`${WORK_HOURS_PER_MONTH}h`} />
          <Stat label="Giờ kế hoạch" value={`${plannedHours}h`} />
          <Stat label="Giờ còn lại" value={`${remaining}h`} danger={remaining < 0} />
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className={`h-full rounded-full transition-all ${allocated > 100 ? 'bg-rose-500' : 'bg-[#416477]'}`} style={{ width: `${Math.min(allocated, 100)}%` }} />
        </div>
        <p className="mt-2 text-[10px] text-slate-500">Đã phân bổ {allocated}% quỹ thời gian.</p>
      </article>

      {/* Dữ liệu ngược */}
      <article className="rounded-xl border border-slate-200 bg-white p-4">
        <h3 className="text-[11px] font-semibold tracking-[0.1em] text-slate-700">DỮ LIỆU NGƯỢC - HOÀN THIỆN TIÊU CHUẨN</h3>
        <p className="mt-0.5 text-[10px] text-slate-500">Kết quả thực hiện được đối chiếu với định mức MHV Knowledge. Chênh lệch từ 10% được đề xuất điều chỉnh để Ban Giám đốc duyệt.</p>
        {deviations.length === 0 ? (
          <div className="mt-3 rounded-md bg-slate-50 px-3 py-2.5 text-[10px] text-slate-500">Chưa đủ dữ liệu thực hiện (<span className="text-[#416477]">KL TT</span> và <span className="text-[#416477]">Giờ TT</span>) để đối chiếu định mức trong kỳ này.</div>
        ) : (
          <ul className="mt-3 space-y-1.5">
            {deviations.map(({ item, norm, actualNorm, diff }) => {
              const flag = Math.abs(diff) >= 10;
              return (
                <li key={item.id} className={`flex items-center justify-between rounded-md px-3 py-2 text-[11px] ${flag ? 'bg-amber-50 text-amber-800' : 'bg-slate-50 text-slate-600'}`}>
                  <span className="font-medium">{taskOf(item.taskId).name}</span>
                  <span>Định mức {norm}h · Thực tế {actualNorm.toFixed(1)}h · {diff > 0 ? '+' : ''}{diff.toFixed(0)}%{flag && ' — Đề xuất điều chỉnh'}</span>
                </li>
              );
            })}
          </ul>
        )}
      </article>

      {/* Lịch */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button aria-label="Tháng trước" onClick={() => shiftMonth(-1)} className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"><IconChevronLeft size={15} /></button>
          <span className="w-28 text-center text-xs font-bold text-slate-800">Tháng {pad(viewMonth.getMonth() + 1)}/{viewMonth.getFullYear()}</span>
          <button aria-label="Tháng sau" onClick={() => shiftMonth(1)} className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"><IconChevronRight size={15} /></button>
        </div>
        <div className="flex overflow-hidden rounded-md border border-slate-200 bg-white text-[10px]">
          {([['lich', 'Lịch'], ['danh-sach', 'Danh sách']] as const).map(([id, label]) => (
            <button key={id} onClick={() => setView(id)} className={`px-3 py-1.5 transition ${view === id ? 'bg-[#e7edeb] font-semibold text-[#254b3a]' : 'text-slate-500 hover:bg-slate-50'}`}>{label}</button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[1fr_220px]">
        <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {view === 'lich' ? (
            <>
              <div className="grid grid-cols-7 border-b border-slate-200 bg-[#fbfaf3]">
                {weekdays.map((d, i) => <div key={d} className={`py-2 text-center text-[10px] font-semibold ${i === 6 ? 'text-[#a95335]' : 'text-[#416477]'}`}>{d}</div>)}
              </div>
              <div className="grid grid-cols-7">
                {days.map((d, i) => {
                  const key = toKey(d);
                  const inMonth = d.getMonth() === viewMonth.getMonth();
                  const isToday = key === todayKey;
                  const isSelected = key === selectedDay;
                  return (
                    <button key={key} onClick={() => setSelectedDay(key)} className={`flex min-h-[66px] flex-col items-stretch gap-1 border-b border-r border-slate-100 p-1.5 text-left transition hover:bg-slate-50 ${i % 7 === 6 ? 'border-r-0' : ''} ${inMonth ? 'bg-white' : 'bg-[#f8f8f5]'} ${isSelected ? 'outline outline-1 -outline-offset-1 outline-[#638475]' : ''}`}>
                      <span className={`text-[10px] ${isToday ? 'grid h-4 w-5 place-items-center rounded-full bg-[#183d2d] font-bold text-white' : i % 7 === 6 ? 'text-[#a95335]' : inMonth ? 'text-slate-600' : 'text-slate-400'}`}>{d.getDate()}</span>
                      {eventsByDay(key).map((e) => (
                        <span key={e.id} title={e.title} className="truncate rounded-sm px-1.5 py-0.5 text-[9px]" style={{ backgroundColor: categories[e.category].bg, color: categories[e.category].text }}>{e.title}</span>
                      ))}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <ul className="divide-y divide-slate-100">
              {monthEvents.length === 0 && <li className="p-6 text-center text-[11px] text-slate-500">Tháng này chưa có lịch truyền thông.</li>}
              {monthEvents.map((e) => (
                <li key={e.id} className="flex items-center gap-3 px-4 py-2.5 text-[11px]">
                  <span className="w-20 font-semibold text-slate-600">{fmtVN(e.date)}</span>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: categories[e.category].dot }} />
                  <span className="flex-1 text-slate-700">{e.title}</span>
                  <span className="rounded-sm px-2 py-0.5 text-[9px]" style={{ backgroundColor: categories[e.category].bg, color: categories[e.category].text }}>{categories[e.category].label}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-4 border-t border-slate-100 px-3 py-2">
            {Object.values(categories).map((c) => (
              <span key={c.label} className="flex items-center gap-1.5 text-[9px] text-slate-500"><span className="h-2 w-2 rounded-full border-2" style={{ borderColor: c.dot }} />{c.label}</span>
            ))}
          </div>
        </article>

        <aside className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
            <h3 className="text-[11px] font-bold text-slate-800">Lịch công việc</h3>
            <span className="text-[10px] text-slate-500">{fmtVN(selectedDay)}</span>
          </div>
          {eventsByDay(selectedDay).length === 0 ? (
            <p className="px-3 py-8 text-center text-[10px] text-slate-500">Ngày này chưa có lịch truyền thông.</p>
          ) : (
            <ul className="space-y-2 p-3">
              {eventsByDay(selectedDay).map((e) => (
                <li key={e.id} className="rounded-md border-l-[3px] px-2.5 py-2" style={{ backgroundColor: categories[e.category].bg, borderColor: categories[e.category].dot }}>
                  <p className="text-[11px] font-semibold" style={{ color: categories[e.category].text }}>{e.title}</p>
                  <p className="mt-0.5 text-[9px] text-slate-500">
                    {[categories[e.category].label, statusOptions.find((s) => s.value === e.status)?.label, e.time, e.channel].filter(Boolean).join(' · ')}
                  </p>
                  {(e.owner || e.location) && <p className="mt-0.5 text-[9px] text-slate-500">{[e.owner && `Phụ trách: ${e.owner}`, e.location && `Địa điểm: ${e.location}`].filter(Boolean).join(' · ')}</p>}
                  {e.note && <p className="mt-1 text-[9px] italic text-slate-500">{e.note}</p>}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      <TaoKeHoachModal open={modalOpen} defaultDate={selectedDay} onClose={closeModal} onSubmit={createPlan} />
    </section>
  );
}

function Stat({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return <div><p className="text-[10px] text-slate-500">{label}</p><p className={`mt-0.5 text-sm font-bold ${danger ? 'text-rose-600' : 'text-slate-800'}`}>{value}</p></div>;
}
