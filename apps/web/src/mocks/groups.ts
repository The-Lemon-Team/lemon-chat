import type { IChatGroup } from "@bubbles-chat/ui";

export const MOCK_GROUP_ALL_ID = "all";

export const mockGroups: IChatGroup[] = [
  { id: MOCK_GROUP_ALL_ID, name: "All Chats" },
  { id: "work", name: "Work", unreadCount: 15 },
  { id: "personal", name: "Personal", unreadCount: 1 },
];
