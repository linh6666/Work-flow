import { IconBell } from '@tabler/icons-react';
import NewsHubTabs from './NewsHubTabs';

export default function NewsHubHeader() {
  return (
    <>
      <header className="flex min-h-[100px] items-center justify-between rounded-xl bg-[#253f53] px-7 py-4 text-white shadow-sm sm:px-8">
        <div>
          <p className="font-serif text-[27px] font-bold leading-none tracking-tight">MHV CONNECT<span className="text-[#c39a48]">.</span></p>
          <p className="mt-2 text-[11px] font-medium tracking-[0.2em] text-[#cbd5dc]">THE INTERNAL JOURNAL OF MÔ HÌNH VIỆT</p>
          <div className="mt-3 h-px w-14 bg-[#c39a48]" />
        </div>
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Thông báo" className="relative rounded-full p-2 text-white/90 hover:bg-white/10"><IconBell size={19} /><span className="absolute right-0 top-0 rounded-full bg-red-500 px-1 text-[9px] font-bold">9+</span></button>
          <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold">N</div>
        </div>
      </header>
      <NewsHubTabs />
    </>
  );
}
