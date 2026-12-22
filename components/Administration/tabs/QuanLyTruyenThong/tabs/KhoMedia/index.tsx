'use client';

import { useMemo, useState } from 'react';
import {
  IconRefresh, IconUpload, IconSearch, IconList, IconLayoutGrid, IconFilter,
  IconPlus, IconPencil, IconTrash, IconPhoto, IconVideo, IconFileText,
} from '@tabler/icons-react';
import UploadMediaModal, { type UploadMediaPayload } from './components/UploadMediaModal';
import EditCategoryModal, { slugify } from './components/EditCategoryModal';
import DeleteCategoryModal from './components/DeleteCategoryModal';

type Category = { id: string; name: string; count: number; order: number };

type MediaType = 'image' | 'video' | 'document';
type Status = 'Chờ kiểm duyệt' | 'Đã duyệt' | 'Từ chối';

type MediaItem = {
  code: string;
  title: string;
  phase: string;
  source: string;
  department: string;
  project: string;
  category: string;
  type: MediaType;
  status: Status;
  usage: string;
  image?: string;
};

const stats = { total: 8361, image: 8361, video: 0, document: 0, pending: 8356 };

const initialCategories: Category[] = [
  { id: 'du-an', name: 'Dự án', count: 8350, order: 0 },
  { id: 'file-chinh-sua', name: 'File chỉnh sửa', count: 1, order: 1 },
  { id: 'cong-cu', name: 'Công cụ & Sự kiện', count: 1, order: 2 },
  { id: 'thuong-hieu', name: 'Thương hiệu MHV', count: 2, order: 3 },
  { id: 'luu-tru', name: 'Lưu trữ để Sử dụng', count: 7, order: 4 },
];

const initialItems: MediaItem[] = [
  { code: 'MHV-IMG-2612-795996', title: 'CHỈNH SỬA BỒN CÂY', phase: 'Khai triển', source: 'Báo cáo công việc', department: '01 · Khai triển', project: 'Dự án A', category: 'du-an', type: 'image', status: 'Chờ kiểm duyệt', usage: 'Nội bộ' },
  { code: 'MHV-IMG-2612-795997', title: 'LK 35- NGÀY 2', phase: 'Khai triển', source: 'Báo cáo công việc', department: '01 · Khai triển', project: 'Dự án A', category: 'du-an', type: 'image', status: 'Chờ kiểm duyệt', usage: 'Nội bộ' },
  { code: 'MHV-IMG-2612-795976', title: 'TRỒNG CÂY TIỂU CẢNH D3', phase: 'Cảnh Quan', source: 'Báo cáo công việc', department: '05 · Điện & Cảnh quan', project: 'Dự án B', category: 'du-an', type: 'image', status: 'Chờ kiểm duyệt', usage: 'Đối ngoại' },
  { code: 'MHV-IMG-2612-795977', title: 'TRỒNG CÂY TIỂU CẢNH D3', phase: 'Cảnh Quan', source: 'Báo cáo công việc', department: '05 · Điện & Cảnh quan', project: 'Dự án B', category: 'du-an', type: 'image', status: 'Chờ kiểm duyệt', usage: 'Đối ngoại' },
  { code: 'MHV-IMG-2612-795978', title: 'CẮM HOA VÀO KHÓM (NV1)- NGÀY 5', phase: 'Cảnh Quan', source: 'Báo cáo công việc', department: '05 · Điện & Cảnh quan', project: 'Dự án B', category: 'du-an', type: 'image', status: 'Chờ kiểm duyệt', usage: 'Nội bộ' },
  { code: 'MHV-IMG-2612-795979', title: 'TÔ NGƯỜI- NGÀY 13', phase: 'Cảnh Quan', source: 'Báo cáo công việc', department: '05 · Điện & Cảnh quan', project: 'Dự án C', category: 'du-an', type: 'image', status: 'Chờ kiểm duyệt', usage: 'Nội bộ' },
  { code: 'MHV-IMG-2612-795980', title: 'CẮM KHÓM HOA ĐẤT- NGÀY 6', phase: 'Cảnh Quan', source: 'Báo cáo công việc', department: '05 · Điện & Cảnh quan', project: 'Dự án C', category: 'du-an', type: 'image', status: 'Chờ kiểm duyệt', usage: 'Nội bộ' },
  { code: 'MHV-IMG-2612-795981', title: 'LẬP BẢNG TIẾN ĐỘ + HỌP TRIỂN KHAI DỰ ÁN', phase: 'Điện', source: 'Báo cáo công việc', department: '05 · Điện & Cảnh quan', project: 'Dự án C', category: 'du-an', type: 'image', status: 'Chờ kiểm duyệt', usage: 'Nội bộ' },
];

const statusStyles: Record<Status, string> = {
  'Chờ kiểm duyệt': 'text-[#a07a1f]',
  'Đã duyệt': 'text-[#2f5a45]',
  'Từ chối': 'text-rose-600',
};

const typeIcons = { image: IconPhoto, video: IconVideo, document: IconFileText };

const uniq = (values: string[]) => Array.from(new Set(values));
const fmt = (n: number) => n.toLocaleString('vi-VN');

function Thumb({ item, className }: { item: MediaItem; className: string }) {
  if (item.image) return <img src={item.image} alt={item.title} className={`${className} object-cover`} />;
  const Icon = typeIcons[item.type];
  return <div className={`${className} grid place-items-center bg-slate-100 text-slate-300`}><Icon size={28} /></div>;
}

function Select({ value, onChange, placeholder, options, className = '' }: {
  value: string; onChange: (v: string) => void; placeholder: string; options: string[]; className?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`h-8 rounded-md border border-slate-300 bg-white px-2.5 text-[11px] text-slate-700 outline-none focus:border-[#2f5a45] ${className}`}
    >
      <option value="">{placeholder}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

export default function KhoMedia() {
  const [query, setQuery] = useState('');
  const [project, setProject] = useState('');
  const [department, setDepartment] = useState('');
  const [phase, setPhase] = useState('');
  const [usage, setUsage] = useState('');
  const [category, setCategory] = useState('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [categories, setCategories] = useState(initialCategories);
  const [items, setItems] = useState(initialItems);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);

  const handleUpload = ({ files, name, categoryId, usage: usageRight }: UploadMediaPayload) => {
    const now = Date.now();
    const newItems: MediaItem[] = files.map((file, idx) => {
      const type: MediaType = file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : 'document';
      const prefix = type === 'image' ? 'IMG' : type === 'video' ? 'VID' : 'DOC';
      return {
        code: `MHV-${prefix}-${String(now + idx).slice(-10)}`,
        title: files.length > 1 ? `${name} (${idx + 1})` : name,
        phase: 'Tải lên',
        source: 'Tải lên thủ công',
        department: '—',
        project: '—',
        category: categoryId,
        type,
        status: 'Chờ kiểm duyệt',
        usage: usageRight,
        image: type === 'image' ? URL.createObjectURL(file) : undefined,
      };
    });
    setItems((prev) => [...newItems, ...prev]);
    setCategories((cs) => cs.map((c) => (c.id === categoryId ? { ...c, count: c.count + files.length } : c)));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) =>
      (!q || `${i.title} ${i.code} ${i.project} ${i.source}`.toLowerCase().includes(q)) &&
      (!project || i.project === project) &&
      (!department || i.department === department) &&
      (!phase || i.phase === phase) &&
      (!usage || i.usage === usage) &&
      (category === 'all' || i.category === category),
    );
  }, [items, query, project, department, phase, usage, category]);

  const statCards = [
    { label: 'Tổng tài nguyên', value: stats.total },
    { label: 'Hình ảnh', value: stats.image },
    { label: 'Video', value: stats.video },
    { label: 'Tài liệu', value: stats.document },
    { label: 'Chờ kiểm duyệt', value: stats.pending },
  ];

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[9px] font-semibold tracking-[0.24em] text-[#a07a1f]">MHV DIGITAL ASSETS</p>
          <h2 className="font-serif text-xl font-bold text-slate-900">Kho Media MHV</h2>
          <p className="text-[10px] text-slate-500">Thư viện hình ảnh, video, tư liệu chung — tham chiếu tệp gốc qua mã tài nguyên, không sao chép dung lượng</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-[11px] text-slate-700 hover:bg-slate-50">
            <IconRefresh size={14} /> Đồng bộ từ dự án
          </button>
          <button onClick={() => setUploadOpen(true)} className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#214a35] px-3 text-[11px] font-semibold text-white hover:bg-[#2b5c43]">
            <IconUpload size={14} /> Tải Media
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
        {statCards.map((s) => (
          <div key={s.label} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
            <p className="text-[10px] text-slate-500">{s.label}</p>
            <p className="mt-1 font-serif text-lg font-bold text-slate-900">{fmt(s.value)}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex gap-2">
        <label className="flex h-8 flex-1 items-center gap-2 rounded-md border border-slate-300 bg-white px-2.5 focus-within:border-[#2f5a45]">
          <IconSearch size={14} className="text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm hình ảnh, dự án, công việc..."
            className="w-full bg-transparent text-[11px] text-slate-700 outline-none placeholder:text-slate-400"
          />
        </label>
        <button
          onClick={() => setView(view === 'grid' ? 'list' : 'grid')}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-[11px] text-slate-700 hover:bg-slate-50"
        >
          {view === 'grid' ? <><IconList size={14} /> Danh sách</> : <><IconLayoutGrid size={14} /> Lưới</>}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wide text-slate-500"><IconFilter size={13} /> BỘ LỌC</span>
        <Select value={project} onChange={setProject} placeholder="Tất cả dự án" options={uniq(items.map((i) => i.project))} className="w-full sm:w-[370px]" />
        <Select value={department} onChange={setDepartment} placeholder="Phòng ban" options={uniq(items.map((i) => i.department))} className="w-[125px]" />
        <Select value={phase} onChange={setPhase} placeholder="Giai đoạn" options={uniq(items.map((i) => i.phase))} className="w-[145px]" />
        <Select value={usage} onChange={setUsage} placeholder="Quyền sử dụng" options={uniq(items.map((i) => i.usage))} className="w-[95px]" />
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[140px_1fr]">
        <aside className="self-start rounded-lg border border-slate-200 bg-white p-2">
          <div className="mb-1.5 flex items-center justify-between px-1">
            <p className="text-[9px] font-semibold tracking-wide text-slate-500">DANH MỤC</p>
            <button
              aria-label="Thêm danh mục"
              onClick={() => setCreating(true)}
              className="grid h-5 w-5 place-items-center rounded border border-slate-300 text-slate-500 hover:bg-slate-50"
            >
              <IconPlus size={11} />
            </button>
          </div>
          <button
            onClick={() => setCategory('all')}
            className={`flex w-full items-center justify-between rounded px-1.5 py-1.5 text-[10px] ${category === 'all' ? 'bg-[#e4ece7] font-medium text-[#2f5a45]' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span>Tất cả tài nguyên</span><span className="text-[9px] text-slate-500">{fmt(stats.total)}</span>
          </button>
          <ul className="mt-0.5 space-y-0.5">
            {[...categories].sort((a, b) => a.order - b.order).map((c) => (
              <li key={c.id} className={`group flex items-center gap-1 rounded px-1.5 py-1.5 text-[10px] ${category === c.id ? 'bg-[#e4ece7] text-[#2f5a45]' : 'text-slate-600 hover:bg-slate-50'}`}>
                <button onClick={() => setCategory(c.id)} className="flex min-w-0 flex-1 items-center justify-between gap-1 text-left">
                  <span className="truncate">{c.name}</span><span className="shrink-0 text-[9px] text-slate-500">{fmt(c.count)}</span>
                </button>
                <button
                  aria-label={`Sửa ${c.name}`}
                  onClick={() => setEditing(c)}
                  className="text-slate-400 hover:text-slate-700"
                ><IconPencil size={11} /></button>
                <button
                  aria-label={`Xoá ${c.name}`}
                  onClick={() => setDeleting(c)}
                  className="text-slate-400 hover:text-rose-600"
                ><IconTrash size={11} /></button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="min-h-[300px] rounded-lg border border-slate-200 bg-white p-2.5">
          {filtered.length === 0 ? (
            <div className="grid h-full min-h-[280px] place-items-center text-[11px] text-slate-400">Không tìm thấy tài nguyên phù hợp</div>
          ) : view === 'grid' ? (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
              {filtered.map((item) => (
                <article key={item.code} className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:shadow-md">
                  <div className="relative">
                    <Thumb item={item} className="aspect-[4/3] w-full" />
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-white/90 px-1.5 py-0.5 text-[8px] font-medium text-slate-700 shadow-sm">
                      <IconPhoto size={9} /> {item.code}
                    </span>
                  </div>
                  <div className="px-2.5 py-2">
                    <p className="truncate text-[11px] font-medium text-slate-800">{item.title} · {item.phase}</p>
                    <p className="mt-0.5 truncate text-[9px] text-slate-400">{item.source} · {item.phase}</p>
                    <div className="mt-2 flex items-center justify-between text-[9px]">
                      <span className="truncate text-slate-500">{item.department}</span>
                      <span className={`shrink-0 font-medium ${statusStyles[item.status]}`}>{item.status}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <table className="w-full text-left text-[10px]">
              <thead className="border-b border-slate-200 text-[9px] uppercase tracking-wide text-slate-500">
                <tr><th className="p-2">Tài nguyên</th><th className="p-2">Mã</th><th className="p-2">Phòng ban</th><th className="p-2">Dự án</th><th className="p-2">Trạng thái</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.code} className="hover:bg-slate-50">
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <Thumb item={item} className="h-9 w-12 shrink-0 rounded" />
                        <div className="min-w-0"><p className="truncate font-medium text-slate-800">{item.title} · {item.phase}</p><p className="text-[9px] text-slate-400">{item.source}</p></div>
                      </div>
                    </td>
                    <td className="p-2 text-slate-500">{item.code}</td>
                    <td className="p-2 text-slate-500">{item.department}</td>
                    <td className="p-2 text-slate-500">{item.project}</td>
                    <td className={`p-2 font-medium ${statusStyles[item.status]}`}>{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>

      <UploadMediaModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onSubmit={handleUpload}
        categories={categories}
        usageOptions={uniq(initialItems.map((i) => i.usage))}
      />

      <EditCategoryModal
        open={creating}
        mode="create"
        initialOrder={categories.length}
        onClose={() => setCreating(false)}
        onSubmit={({ name, order }) => setCategories((cs) => {
          const base = slugify(name) || 'danh-muc';
          const id = cs.some((x) => x.id === base) ? `${base}-${Date.now()}` : base;
          return [...cs, { id, name, order, count: 0 }];
        })}
      />

      <EditCategoryModal
        open={editing !== null}
        initialName={editing?.name}
        initialOrder={editing?.order}
        code={editing?.id}
        onClose={() => setEditing(null)}
        onSubmit={({ name, order }) => editing && setCategories((cs) => cs.map((x) => (x.id === editing.id ? { ...x, name, order } : x)))}
      />

      <DeleteCategoryModal
        open={deleting !== null}
        categoryName={deleting?.name ?? ''}
        itemCount={deleting?.count ?? 0}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          setCategories((cs) => cs.filter((x) => x.id !== deleting.id));
          setItems((prev) => prev.map((i) => (i.category === deleting.id ? { ...i, category: '' } : i)));
          if (category === deleting.id) setCategory('all');
        }}
      />
    </div>
  );
}
