import { IconSettings } from '@tabler/icons-react';
import NewsHubHeader from '../components/NewsHubHeader';

export default function QuanTriBangTin() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#f4f6f8] px-4 py-3 sm:px-5 sm:py-4">
      <div className="mx-auto max-w-[1600px] space-y-3">
        <NewsHubHeader />
        <section className="rounded-xl border border-[#dbe3e8] bg-[#f1f5f7] p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[#597286]"><IconSettings size={22} /><p className="text-xs font-semibold tracking-[0.18em]">NEWS ADMINISTRATION</p></div>
          <h1 className="mt-3 text-2xl font-semibold text-[#294559]">Quản trị bảng tin</h1>
          <p className="mt-2 text-sm text-slate-500">Không gian quản lý nội dung và hoạt động của bảng tin.</p>
        </section>
      </div>
    </div>
  );
}
