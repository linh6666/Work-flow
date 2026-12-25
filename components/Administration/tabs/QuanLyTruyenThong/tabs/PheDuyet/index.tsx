'use client';

import { useState } from 'react';
import { IconFileCheck, IconPhotoCheck, IconRoute } from '@tabler/icons-react';
import PheDuyetNoiDung from './components/PheDuyetNoiDung';
import KiemDuyetMedia from './components/KiemDuyetMedia';
import QuyTrinhPheDuyet from './components/QuyTrinhPheDuyet';

const tabs = [
  { id: 'noi-dung', name: 'Phê duyệt nội dung', icon: IconFileCheck, content: PheDuyetNoiDung },
  { id: 'media', name: 'Kiểm duyệt tài nguyên Media', icon: IconPhotoCheck, content: KiemDuyetMedia },
  { id: 'quy-trinh', name: 'Quy trình phê duyệt', icon: IconRoute, content: QuyTrinhPheDuyet },
];

export default function PheDuyet() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];
  const ActiveContent = active.content;

  return (
    <section className="space-y-2">
      <div className="grid gap-1.5 sm:grid-cols-3" role="tablist" aria-label="Phê duyệt">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = tab.id === active.id;
          return (
            <button key={tab.id} type="button" role="tab" id={`phe-duyet-tab-${tab.id}`} aria-selected={selected} aria-controls="phe-duyet-panel" onClick={() => setActiveTab(tab.id)} className={`flex min-h-10 items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-left text-[11px] font-semibold transition ${selected ? 'border-[#bf9b44] bg-white text-[#214a35] shadow-sm' : 'border-slate-200 bg-[#e7edeb] text-slate-600 hover:bg-white'}`}>
              <Icon size={15} className={`shrink-0 ${selected ? 'text-[#395f4b]' : 'text-slate-500'}`} />
              {tab.name}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id="phe-duyet-panel" aria-labelledby={`phe-duyet-tab-${active.id}`} className="space-y-2">
        <ActiveContent />
      </div>
    </section>
  );
}