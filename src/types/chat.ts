export interface User {
  id: string;
  username: string;
  fullName: string;
  avatar: string;
  status: 'online' | 'idle' | 'offline';
  bio: string;
  role: 'admin' | 'user' | 'bot';
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'file' | 'voice';
  readReceipt: 'sent' | 'delivered' | 'read';
  reactions?: { [emoji: string]: string[] }; // emoji -> array of userIds
  fileUrl?: string;
  fileName?: string;
  replyToId?: string;
}

export interface Channel {
  id: string;
  name: string;
  description: string;
  type: 'public' | 'private';
  membersCount: number;
  unreadCount: number;
}

export interface ChatSession {
  id: string;
  type: 'channel' | 'dm';
  name: string;
  avatar?: string;
  status?: string;
}
