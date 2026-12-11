export interface ChatGroup {
  id: string;
  initial: string;
  avatarBg: string;
  name: string;
  description?: string;
  meta: string;
  preview: string;
  time: string;
  unread: boolean;
  pinned?: boolean;
  category: 'project' | 'specialty' | 'department';
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
}
