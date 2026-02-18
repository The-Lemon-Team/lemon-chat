// Re-export data structures (aligned with 01_DATA_STRUCTURES.ts)

export type AttachmentType = "image" | "file";

export interface IAttachment {
  id: string;
  type: AttachmentType;
  url: string;
  name?: string;
  size?: number;
  mimeType?: string;
}

export interface IUser {
  id: string;
  firstName: string;
  lastName?: string;
  avatarUrl?: string;
  isOnline?: boolean;
  color?: string;
}

export interface IChatGroup {
  id: string;
  name: string;
  /** Unread count for this group; for "All chats" use totalUnreadCount from NavSidebar prop */
  unreadCount?: number;
}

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
  /** Optional: for filtering by folder/group in NavSidebar */
  groupId?: string;
}

export interface IMessage {
  id: string;
  senderId: string;
  content?: string;
  attachments?: IAttachment[];
  createdAt: Date;
  isRead: boolean;
  isEdited?: boolean;
  replyToId?: string;
}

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
  onScrollTop?: () => void;
}
