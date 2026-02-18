import type { IMessage } from "@bubbles-chat/ui";

const now = new Date();
const minutesAgo = (m: number) => new Date(now.getTime() - m * 60 * 1000);

export const MOCK_CURRENT_USER_ID = "me";

export const mockMessages: IMessage[] = [
  {
    id: "m1",
    senderId: "other",
    content: "Hey, can you send the design file?",
    createdAt: minutesAgo(45),
    isRead: true,
  },
  {
    id: "m2",
    senderId: MOCK_CURRENT_USER_ID,
    content: "Sure, one sec.",
    createdAt: minutesAgo(44),
    isRead: true,
  },
  {
    id: "m3",
    senderId: MOCK_CURRENT_USER_ID,
    content: "Here it is",
    createdAt: minutesAgo(42),
    isRead: true,
    attachments: [
      {
        id: "a1",
        type: "image",
        url: "https://placehold.co/300x200?text=Preview",
        name: "design.png",
      },
    ],
  },
  {
    id: "m4",
    senderId: "other",
    content: "Thanks!",
    createdAt: minutesAgo(40),
    isRead: true,
  },
  {
    id: "m5",
    senderId: MOCK_CURRENT_USER_ID,
    content: "No problem. Let me know if you need anything else.",
    createdAt: minutesAgo(38),
    isRead: false,
    isEdited: true,
  },
];
