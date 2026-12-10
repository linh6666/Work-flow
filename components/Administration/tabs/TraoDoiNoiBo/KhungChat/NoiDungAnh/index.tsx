'use client';

import type { ReactNode } from 'react';
import type { ChatGroup } from '../types';

type ThumbnailKind = 'site' | 'drawing' | 'elevation' | 'cabinet' | 'material';

interface SharedImage {
  id: number;
  sender: string;
  time: string;
  kind: ThumbnailKind;
  tone?: string;
}

const sharedImages: SharedImage[] = [
  { id: 1, sender: 'Bùi Thị Duyên', time: '10:02 09/12', kind: 'site' },
  { id: 2, sender: 'Lê Quốc Long', time: '08:42 03/12', kind: 'drawing' },
  { id: 3, sender: 'Lê Quốc Long', time: '08:42 03/12', kind: 'elevation' },
  { id: 4, sender: 'Lê Quốc Long', time: '07:59 02/12', kind: 'drawing' },
  { id: 5, sender: 'Lê Quốc Long', time: '07:59 02/12', kind: 'cabinet' },
  { id: 6, sender: 'Bùi Phương Uyên', time: '04:11 02/12', kind: 'material', tone: '#b8b09e' },
  { id: 7, sender: 'Lê Quốc Long', time: '09:26 01/12', kind: 'drawing' },
  { id: 8, sender: 'Lê Quốc Long', time: '09:26 01/12', kind: 'cabinet' },
  { id: 9, sender: 'Bùi Thị Duyên', time: '03:17 01/12', kind: 'elevation' },
  { id: 10, sender: 'Bùi Thị Duyên', time: '03:16 01/12', kind: 'drawing' },
  { id: 11, sender: 'Bùi Phương Uyên', time: '07:34 27/11', kind: 'material', tone: '#a69c88' },
];

function Blueprint({ elevation = false }: { elevation?: boolean }) {
  return (
    <svg viewBox="0 0 300 120" className="h-full w-full" role="img" aria-label="Bản vẽ kỹ thuật">
      <rect width="300" height="120" fill="#fff" />
      <g stroke="#2e68bd" strokeWidth="1.1" fill="none">
        <path d={elevation ? 'M30 87h175V28H30z M45 87V42h45v45 M105 87V42h63v45 M183 87V42h12v45' : 'M35 24h165v72H35z M50 35h55v23H50z M115 35h70v50h-70z M50 65h55v20H50z'} />
        <path d="M35 18v-8m0 4h165m0-4v8M25 24h-8v72h8m-4-72v72M210 24v72m-5 0h10M214 30l-4-6 4-6M214 90l-4 6 4 6" />
        <path d="M43 101h150m-145-3v6m140-6v6M222 18h40v78h-40zM228 27h28m-28 5h28m-28 5h20m-20 46h28m-28 5h28" />
      </g>
      <g stroke="#111827" strokeWidth=".8" fill="none"><path d="M225 72h34M225 77h34M225 82h34M225 87h34M225 92h34" /><path d="M30 110h232" /></g>
      <g stroke="#db4e83" strokeWidth="1" fill="none"><path d="M50 61h55m10 28h70" /></g>
      <text x="229" y="68" fontSize="4" fill="#27364b">MHV CONSTRUCTION</text>
    </svg>
  );
}

function Cabinet({ imageId }: { imageId: number }) {
  const gradientId = `cabinet-bg-${imageId}`;
  const frontId = `cabinet-front-${imageId}`;
  return (
    <svg viewBox="0 0 300 120" className="h-full w-full" role="img" aria-label="Ảnh sản phẩm tủ">
      <defs><linearGradient id={gradientId} x2="0" y2="1"><stop stopColor="#eef0ef" /><stop offset="1" stopColor="#c7c9c4" /></linearGradient><linearGradient id={frontId}><stop stopColor="#b69f7c" /><stop offset=".5" stopColor="#e0d1b8" /><stop offset="1" stopColor="#b6a07e" /></linearGradient></defs>
      <rect width="300" height="120" fill={`url(#${gradientId})`} />
      <path d="M25 91 69 39 276 39 254 93z" fill="#84745c" opacity=".3" />
      <path d="M37 30 236 30 273 47 73 47z" fill="#eee7da" stroke="#746a5d" />
      <path d="M73 47h200v55H73z" fill={`url(#${frontId})`} stroke="#766b5a" />
      <path d="M37 30 73 47v55L37 83z" fill="#a18d6d" stroke="#766b5a" />
      <path d="M141 48v53m65-53v53m-1-27 4 1" fill="none" stroke="#8b7a61" />
      <path d="M38 28h198l38 17H75z" fill="none" stroke="#f7f8f7" strokeWidth="2" />
      <rect x="278" y="0" width="22" height="120" fill="#fff" /><path d="M280 9h18m-18 5h18m-18 8h18m-18 66h18m-18 6h18" stroke="#222" strokeWidth="1" />
    </svg>
  );
}

function SitePhoto() {
  return (
    <svg viewBox="0 0 300 120" className="h-full w-full" role="img" aria-label="Ảnh hiện trường">
      <defs><linearGradient id="floor" x2="0" y2="1"><stop stopColor="#7b7467" /><stop offset="1" stopColor="#4d493f" /></linearGradient><linearGradient id="glass"><stop stopColor="#101820" /><stop offset=".65" stopColor="#0c2534" /><stop offset="1" stopColor="#1685d1" /></linearGradient></defs>
      <rect width="300" height="120" fill="#b8b8ac" /><path d="M0 0h215v51H0z" fill="#d6d2c5" /><path d="M0 46 218 39 300 120H0z" fill="url(#floor)" />
      <path d="M211 0h89v120h-64l-29-50z" fill="url(#glass)" /><path d="M223 0v79m24-79v120m25-120v120m22-120v120" stroke="#101820" strokeWidth="4" />
      <path d="M27 0h43l16 44H36zM89 0h42l12 41h-42zM151 0h41l9 40h-40z" fill="#e4e2d8" />
      <path d="M0 73h205M0 99h231" stroke="#a0998b" strokeWidth="2" opacity=".5" />
    </svg>
  );
}

function Material({ tone, imageId }: { tone: string; imageId: number }) {
  const gradientId = `material-light-${imageId}`;
  const textureId = `texture-${imageId}`;
  return (
    <svg viewBox="0 0 300 120" className="h-full w-full" role="img" aria-label="Ảnh mẫu bề mặt vật liệu">
      <defs><linearGradient id={gradientId} x2="1" y2="0"><stop stopColor={tone} /><stop offset=".35" stopColor="#d5ccba" /><stop offset=".7" stopColor={tone} /><stop offset="1" stopColor="#c4baa7" /></linearGradient><filter id={textureId}><feTurbulence type="fractalNoise" baseFrequency=".025 .7" numOctaves="2" /></filter></defs>
      <rect width="300" height="120" fill={`url(#${gradientId})`} /><rect width="300" height="120" filter={`url(#${textureId})`} opacity=".1" />
      <path d="M0 15h300M0 32h300M0 78h300M0 101h300" stroke="#746e61" strokeWidth=".7" opacity=".13" />
    </svg>
  );
}

function Thumbnail({ image }: { image: SharedImage }) {
  const artwork: Record<ThumbnailKind, ReactNode> = {
    site: <SitePhoto />,
    drawing: <Blueprint />,
    elevation: <Blueprint elevation />,
    cabinet: <Cabinet imageId={image.id} />,
    material: <Material imageId={image.id} tone={image.tone ?? '#b8b09e'} />,
  };
  return <div className="h-[96px] overflow-hidden bg-white sm:h-[98px]">{artwork[image.kind]}</div>;
}

export default function NoiDungAnh({ group }: { group: ChatGroup }) {
  return (
    <section aria-label={`Ảnh trong ${group.name}`} className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-white p-2 sm:p-2.5">
      <div className="grid grid-cols-2 content-start gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {sharedImages.map((image) => (
          <article key={image.id} className="overflow-hidden rounded-lg border border-slate-300 bg-white transition-shadow hover:shadow-sm">
            <Thumbnail image={image} />
            <div className="px-1.5 py-1">
              <p className="truncate text-[10px] leading-3 text-slate-700">{image.sender}</p>
              <p className="mt-0.5 text-[9px] leading-3 text-slate-500">{image.time}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
