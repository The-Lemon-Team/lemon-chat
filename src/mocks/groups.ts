import type { IChatGroup } from "@/lib/types";

/** "All" has empty id or special id so we show all chats when selected */
export const MOCK_GROUP_ALL_ID = "all";

export const mockGroups: IChatGroup[] = [
  { id: MOCK_GROUP_ALL_ID, name: "All Chats" },
  { id: "work", name: "Work", unreadCount: 15 },
  { id: "personal", name: "Personal", unreadCount: 1 },
];
