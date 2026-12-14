import { IconBook } from '@tabler/icons-react';
import NewsHubHeader from '../components/NewsHubHeader';

export default function ThuVienKienThuc() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#f4f6f8] px-4 py-3 sm:px-5 sm:py-4">
      <div className="mx-auto max-w-[1600px] space-y-3">
        <NewsHubHeader />
        <section className="rounded-xl border border-[#dbe5e0] bg-[#f2f6f3] p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[#648273]"><IconBook size={22} /><p className="text-xs font-semibold tracking-[0.18em]">KNOWLEDGE LIBRARY</p></div>
          <h1 className="mt-3 text-2xl font-semibold text-[#294559]">Thư viện kiến thức</h1>
          <p className="mt-2 text-sm text-slate-500">Không gian lưu trữ và tra cứu kiến thức nội bộ.</p>
        </section>
      </div>
    </div>
  );
}
