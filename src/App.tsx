import { useMemo, useState } from "react";
import { TelegramLayout } from "@/lib/layout/TelegramLayout";
import { MobileLayout } from "@/lib/layout/MobileLayout";
import { ContainerBreakpoint } from "@/lib/hooks/useContainerBreakpoint";
import { FloatingChatWindow } from "@/lib/floating-window";
import { AppMenu } from "@/lib/app-menu";
import { NavSidebar } from "@/lib/nav-sidebar";
import { ChatListColumn } from "@/lib/chat-list";
import { MessageList } from "@/lib/message-bubble";
import { ChatInputArea } from "@/lib/chat-input";
import { mockChats } from "@/mocks/chats";
import { mockGroups, MOCK_GROUP_ALL_ID } from "@/mocks/groups";
import { mockMessages, MOCK_CURRENT_USER_ID } from "@/mocks/messages";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeChatId, setActiveChatId] = useState<string | undefined>(
    undefined
  );
  const [activeGroupId, setActiveGroupId] = useState<string>(MOCK_GROUP_ALL_ID);
  const [inputValue, setInputValue] = useState("");
  const [isFloating, setIsFloating] = useState(false);
  const [appMenuOpen, setAppMenuOpen] = useState(false);

  const chatsInGroup = useMemo(() => {
    if (activeGroupId === MOCK_GROUP_ALL_ID) return mockChats;
    return mockChats.filter((c) => c.groupId === activeGroupId);
  }, [activeGroupId]);

  const totalUnreadCount = useMemo(
    () => mockChats.reduce((sum, c) => sum + c.unreadCount, 0),
    []
  );

  const renderLayout = (isMobile: boolean) =>
    isMobile ? (
      <MobileLayout
        groups={mockGroups}
        activeGroupId={activeGroupId}
        onGroupSelect={setActiveGroupId}
        chats={chatsInGroup}
        activeChatId={activeChatId}
        onChatSelect={setActiveChatId}
        onBackFromChat={() => setActiveChatId(undefined)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        totalUnreadCount={totalUnreadCount}
        onMenuClick={() => setAppMenuOpen(true)}
        messages={mockMessages}
        currentUserId={MOCK_CURRENT_USER_ID}
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSend={() => {
          if (inputValue.trim()) setInputValue("");
        }}
      />
    ) : (
      <TelegramLayout
        sidebarSlot={
          <NavSidebar
            groups={mockGroups}
            activeGroupId={activeGroupId}
            onGroupSelect={setActiveGroupId}
            totalUnreadCount={totalUnreadCount}
            onMenuClick={() => setAppMenuOpen(true)}
          />
        }
        chatListSlot={
          <ChatListColumn
            chats={chatsInGroup}
            activeChatId={activeChatId}
            onChatSelect={setActiveChatId}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        }
        chatWindowSlot={
          activeChatId ? (
            <div className="flex h-full flex-col bg-telegram-bg-light dark:bg-telegram-bg-dark">
              <MessageList
                messages={mockMessages}
                currentUserId={MOCK_CURRENT_USER_ID}
              />
              <ChatInputArea
                value={inputValue}
                onChange={setInputValue}
                onSend={() => {
                  if (inputValue.trim()) setInputValue("");
                }}
                onFileSelect={() => {}}
                onEmojiClick={() => {}}
                placeholder="Write a message..."
              />
            </div>
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-gray-500">
              Select a chat
            </div>
          )
        }
      />
    );

  return (
    <div className="h-screen w-screen">
      <AppMenu
        isOpen={appMenuOpen}
        onClose={() => setAppMenuOpen(false)}
        onOpenFloating={() => setIsFloating(true)}
        onDock={() => setIsFloating(false)}
        isFloating={isFloating}
        onSettingsClick={() => {}}
      />
      {isFloating ? (
        <FloatingChatWindow
          title="Chat"
          onDock={() => setIsFloating(false)}
          defaultWidth={920}
          defaultHeight={640}
        >
          <ContainerBreakpoint>
            {(isMobile) => renderLayout(isMobile)}
          </ContainerBreakpoint>
        </FloatingChatWindow>
      ) : (
        <ContainerBreakpoint>
          {(isMobile) => renderLayout(isMobile)}
        </ContainerBreakpoint>
      )}
    </div>
  );
}

export default App;
