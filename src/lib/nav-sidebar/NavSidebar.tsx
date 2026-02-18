import { useRef } from "react";
import { Menu, Folder, Settings, MessagesSquare } from "lucide-react";
import type { IChatGroup } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export interface NavSidebarProps {
  groups: IChatGroup[];
  activeGroupId: string | undefined;
  onGroupSelect: (groupId: string) => void;
  /** Total unread count for "All chats" (first group); shown as pill badge */
  totalUnreadCount?: number;
  /** Called when burger is clicked — parent should open app menu */
  onMenuClick?: () => void;
  /** Optional: Settings button click (e.g. open settings) */
  onSettingsClick?: () => void;
}

/** Fixed width: icon + label under */
const SIDEBAR_WIDTH = 80;

/** Id of the "All chats" group to render it with icon + badge above name */
const ALL_CHATS_ID = "all";

/**
 * Navigation sidebar (always narrow): Burger, "All chats", groups, Settings.
 * Fixed width; chat list and window are pinned to the right of this strip.
 */
export function NavSidebar({
  groups,
  activeGroupId,
  onGroupSelect,
  totalUnreadCount = 0,
  onMenuClick,
  onSettingsClick,
}: NavSidebarProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  const handleBurgerClick = () => {
    onMenuClick?.();
  };

  const allChatsGroup = groups.find((g) => g.id === ALL_CHATS_ID);
  const otherGroups = groups.filter((g) => g.id !== ALL_CHATS_ID);
  const allUnread = allChatsGroup ? totalUnreadCount : 0;

  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-gray-200",
        "bg-[#2b2d31] dark:bg-[#1e2023]"
      )}
      style={{ width: SIDEBAR_WIDTH }}
    >
      {/* Burger — opens app menu */}
      <div className="shrink-0 border-b border-white/10" ref={menuRef}>
        <button
          type="button"
          onClick={handleBurgerClick}
          className="flex h-14 w-full items-center justify-center gap-1.5 text-gray-400 hover:bg-white/5 hover:text-gray-200"
          aria-label="Open menu"
          aria-haspopup="dialog"
        >
          <Menu className="h-6 w-6 shrink-0" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-telegram-primary" aria-hidden />
        </button>
      </div>

      {/* All chats + groups — scrollable, fill remaining height */}
      <nav
        className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto py-2"
        aria-label="Chat groups"
      >
        {allChatsGroup && (
          <button
            type="button"
            onClick={() => onGroupSelect(allChatsGroup.id)}
            className={cn(
              "flex w-full flex-col items-center gap-1 px-0 py-3 transition-colors shrink-0",
              activeGroupId === allChatsGroup.id
                ? "bg-white/10 text-telegram-primary"
                : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
            )}
            title={allChatsGroup.name}
            aria-label={allChatsGroup.name}
            aria-current={activeGroupId === allChatsGroup.id ? "true" : undefined}
          >
            <span className="relative inline-flex shrink-0">
              <MessagesSquare
                className={cn(
                  "h-7 w-7 shrink-0",
                  activeGroupId === allChatsGroup.id ? "text-telegram-primary" : "text-gray-400"
                )}
              />
              {allUnread > 0 && (
                <span className="absolute -right-1.5 -top-1 flex h-4 min-w-[18px] items-center justify-center rounded-full bg-telegram-primary px-1 text-[10px] font-medium text-white">
                  {allUnread > 99 ? "99+" : allUnread}
                </span>
              )}
            </span>
            <span className="max-w-full truncate text-center text-[10px] leading-tight">
              {allChatsGroup.name}
            </span>
          </button>
        )}
        {otherGroups.map((group) => {
          const isActive = activeGroupId === group.id;
          const unread = group.unreadCount ?? 0;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => onGroupSelect(group.id)}
              className={cn(
                "flex w-full shrink-0 flex-col items-center gap-1 px-0 py-2.5 transition-colors",
                isActive
                  ? "bg-white/10 text-gray-100"
                  : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
              )}
              title={group.name}
              aria-label={group.name}
              aria-current={isActive ? "true" : undefined}
            >
              <span className="relative flex shrink-0">
                <Folder className="h-5 w-5 shrink-0" />
                {unread > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-telegram-primary px-1 text-[10px] font-medium text-white">
                    {unread > 99 ? "99+" : unread}
                  </span>
                )}
              </span>
              <span className="max-w-full truncate text-center text-[10px] leading-tight">
                {group.name}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Settings — прилипает к низу */}
      <button
        type="button"
        onClick={onSettingsClick}
        className="mt-auto shrink-0 border-t border-white/10 py-3 text-gray-400 hover:bg-white/5 hover:text-gray-200 flex h-14 w-full items-center justify-center"
        aria-label="Settings"
      >
        <Settings className="h-6 w-6 shrink-0" />
      </button>
    </aside>
  );
}
