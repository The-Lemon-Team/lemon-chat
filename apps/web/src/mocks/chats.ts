import type { IChatPreview } from "@bubbles-chat/ui";

const now = new Date();
const today = (h: number, m: number) => {
  const d = new Date(now);
  d.setHours(h, m, 0, 0);
  return d;
};
const yesterday = (h: number, m: number) => {
  const d = new Date(now);
  d.setDate(d.getDate() - 1);
  d.setHours(h, m, 0, 0);
  return d;
};
const daysAgo = (days: number, h: number, m: number) => {
  const d = new Date(now);
  d.setDate(d.getDate() - days);
  d.setHours(h, m, 0, 0);
  return d;
};

export const mockChats: IChatPreview[] = [
  {
    id: "1",
    title: "Design Team",
    groupId: "work",
    unreadCount: 2,
    lastMessageContent: "Can we move the meeting to 3pm?",
    lastMessageDate: today(14, 22),
    isPinned: true,
    isMuted: false,
    status: "online",
  },
  {
    id: "2",
    title: "Anna",
    groupId: "personal",
    unreadCount: 0,
    lastMessageContent: "Thanks for the link!",
    lastMessageDate: today(13, 45),
    isPinned: true,
    isMuted: true,
    status: "offline",
  },
  {
    id: "3",
    title: "Dev Channel",
    groupId: "work",
    unreadCount: 12,
    lastMessageContent: "New build is ready for QA",
    lastMessageDate: yesterday(18, 0),
    isPinned: false,
    isMuted: false,
    status: "typing...",
  },
  {
    id: "4",
    title: "Mom",
    groupId: "personal",
    unreadCount: 0,
    lastMessageContent: "Call me when you're free",
    lastMessageDate: yesterday(9, 15),
    isPinned: false,
    isMuted: false,
    status: "online",
  },
  {
    id: "5",
    title: "Support Bot",
    groupId: "work",
    unreadCount: 1,
    lastMessageContent: "Your ticket #4421 has been resolved.",
    lastMessageDate: daysAgo(2, 11, 30),
    isPinned: false,
    isMuted: false,
    status: "offline",
  },
  {
    id: "6",
    title: "Book Club",
    groupId: "personal",
    unreadCount: 0,
    lastMessageContent: "Next meeting: Saturday at the usual place",
    lastMessageDate: daysAgo(3, 19, 0),
    isPinned: false,
    isMuted: true,
    status: "offline",
  },
];
