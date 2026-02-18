import "./lib/styles.css";

export { TelegramLayout } from "./lib/layout/TelegramLayout";
export type { TelegramLayoutProps } from "./lib/layout/TelegramLayout";
export { MobileLayout } from "./lib/layout/MobileLayout";
export type { MobileLayoutProps } from "./lib/layout/MobileLayout";
export { FloatingChatWindow } from "./lib/floating-window";
export type { FloatingChatWindowProps } from "./lib/floating-window";
export { AppMenu } from "./lib/app-menu";
export type { AppMenuProps } from "./lib/app-menu";
export { NavSidebar } from "./lib/nav-sidebar";
export type { NavSidebarProps } from "./lib/nav-sidebar";
export { ChatInputArea } from "./lib/chat-input";
export type { ChatInputAreaProps } from "./lib/chat-input";
export { ChatListColumn, ChatPreviewItem } from "./lib/chat-list";
export type { ChatPreviewItemProps } from "./lib/chat-list";
export { MessageBubble, MessageList } from "./lib/message-bubble";
export type { MessageBubbleProps } from "./lib/message-bubble";
export { AttachmentModal } from "./lib/attachment-modal";
export type { AttachmentModalProps } from "./lib/attachment-modal";
export { ContainerBreakpoint } from "./lib/hooks/useContainerBreakpoint";
export type { ContainerBreakpointProps } from "./lib/hooks/useContainerBreakpoint";
export type {
  IChatGroup,
  IChatPreview,
  IMessage,
  IUser,
  IAttachment,
  AttachmentType,
  ChatListProps,
  MessageListProps,
} from "./lib/types";
