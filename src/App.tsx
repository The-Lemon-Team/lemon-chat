import { useState } from "react";
import { TelegramLayout } from "@/lib/layout/TelegramLayout";
import { ChatListColumn } from "@/lib/chat-list";
import { mockChats } from "@/mocks/chats";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeChatId, setActiveChatId] = useState<string | undefined>(undefined);

  return (
    <div className="h-screen w-screen">
      <TelegramLayout
        sidebarSlot={<div className="p-4 text-sm text-gray-500">Nav</div>}
        chatListSlot={
          <ChatListColumn
            chats={mockChats}
            activeChatId={activeChatId}
            onChatSelect={setActiveChatId}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        }
        chatWindowSlot={
          <div className="flex h-full items-center justify-center p-4 text-gray-500">
            {activeChatId ? `Chat ${activeChatId}` : "Select a chat"}
          </div>
        }
      />
    </div>
  );
}

export default App;
