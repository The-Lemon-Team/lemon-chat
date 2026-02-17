// src/lib/types.ts

// 1. Basic Primitives
export type AttachmentType = "image" | "file";

export interface IAttachment {
  id: string;
  type: AttachmentType;
  url: string; // Blob URL or Remote URL
  name?: string; // For files
  size?: number; // In bytes
  mimeType?: string;
}

export interface IUser {
  id: string;
  firstName: string;
  lastName?: string;
  avatarUrl?: string;
  isOnline?: boolean;
  color?: string; // Fallback avatar color
}

// 2. Chat List Item
export interface IChatPreview {
  id: string;
  title: string;
  avatarUrl?: string;
  unreadCount: number;
  lastMessageContent: string;
  lastMessageDate: Date;
  isPinned: boolean;
  isMuted: boolean;
  status: "online" | "offline" | "typing...";
}

// 3. Message Bubble
export interface IMessage {
  id: string;
  senderId: string; // Compares with `currentUserId` to decide L/R alignment
  content?: string; // Text caption or message
  attachments?: IAttachment[];
  createdAt: Date;
  isRead: boolean;
  isEdited?: boolean;
  replyToId?: string;
}

// 4. Component Prop Interfaces (Examples)
export interface ChatListProps {
  chats: IChatPreview[];
  activeChatId?: string;
  onChatSelect: (id: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export interface MessageListProps {
  messages: IMessage[];
  currentUserId: string;
  onScrollTop?: () => void; // For infinite loading
}
