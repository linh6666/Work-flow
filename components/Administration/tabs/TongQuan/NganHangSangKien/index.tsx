import { IconBulb } from '@tabler/icons-react';
import NewsHubHeader from '../components/NewsHubHeader';

export default function NganHangSangKien() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-[#f4f6f8] px-4 py-3 sm:px-5 sm:py-4">
      <div className="mx-auto max-w-[1600px] space-y-3">
        <NewsHubHeader />
        <section className="rounded-xl border border-[#e4dcc4] bg-[#f8f5eb] p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[#9d7934]"><IconBulb size={22} /><p className="text-xs font-semibold tracking-[0.18em]">INNOVATION BANK</p></div>
          <h1 className="mt-3 text-2xl font-semibold text-[#294559]">Ngân hàng sáng kiến</h1>
          <p className="mt-2 text-sm text-slate-500">Không gian đề xuất và chia sẻ sáng kiến mới.</p>
        </section>
      </div>
    </div>
  );
}
