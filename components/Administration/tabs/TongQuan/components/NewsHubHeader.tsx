import { IconBell } from '@tabler/icons-react';
import NewsHubTabs from './NewsHubTabs';

export default function NewsHubHeader() {
  return (
    <>
      <header className="flex min-h-[72px] items-center justify-between rounded-xl bg-[#253f53] px-4 py-3 sm:min-h-[100px] sm:py-4 text-white shadow-sm sm:px-8">
        <div>
          <p className="font-serif text-[22px] sm:text-[27px] font-bold leading-none tracking-tight">MHV CONNECT<span className="text-[#c39a48]">.</span></p>
          <p className="mt-1.5 text-[9px] font-medium tracking-[0.15em] sm:mt-2 sm:text-[11px] sm:tracking-[0.2em] text-[#cbd5dc]">THE INTERNAL JOURNAL OF MÔ HÌNH VIỆT</p>
          <div className="mt-3 h-px w-14 bg-[#c39a48]" />
        </div>
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Thông báo" className="relative rounded-full p-2 text-white/90 hover:bg-white/10"><IconBell size={19} /><span className="absolute right-0 top-0 rounded-full bg-red-500 px-1 text-[9px] font-bold">9+</span></button>
        </div>
      </header>
      <NewsHubTabs />
    </>
  );
}
