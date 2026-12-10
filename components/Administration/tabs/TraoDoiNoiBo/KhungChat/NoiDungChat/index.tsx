'use client';

import { IconClock, IconFlag, IconPin } from '@tabler/icons-react';
import type { ChatGroup, ChatMessage } from '../types';

interface NoiDungChatProps {
  group: ChatGroup;
  messages: ChatMessage[];
}

const actionButtonClass = 'inline-flex h-7 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 transition-colors hover:bg-slate-50';

export default function NoiDungChat({ group, messages }: NoiDungChatProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-white px-3 py-3">
      <div className="flex max-w-[min(680px,90%)] items-start gap-2">
        <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${group.avatarBg} text-[11px] font-semibold text-white`}>{group.initial}</div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-500">
            <span className="font-medium text-slate-700">{group.name}</span>
            <span>{group.time}</span>
            <button type="button" className="hover:text-[#426889]">Like</button>
            <IconPin size={12} />
            <button type="button" className={`${actionButtonClass} ml-auto`}><IconClock size={12} /> Trả lời</button>
            <button type="button" className={actionButtonClass}><IconFlag size={12} /> Chuyển tiếp</button>
          </div>
          <div className="rounded-2xl rounded-tl-md bg-[#f2f5f7] px-3 py-2.5 text-[11px] leading-[1.55] text-slate-700"><p>{group.preview}</p></div>
        </div>
      </div>
      {messages.map((message) => (
        <div key={message.id} className="mt-3 flex justify-end">
          <div className="max-w-[min(680px,85%)] rounded-2xl rounded-tr-md bg-[#e8f1f7] px-3 py-2 text-[11px] leading-relaxed text-slate-700">
            <p>{message.text}</p><p className="mt-1 text-right text-[9px] text-slate-400">{message.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
