import {
  Users,
  Megaphone,
  UserCircle,
  Phone,
  Bookmark,
  Settings,
  PanelTopClose,
  PanelTop,
} from "lucide-react";
export interface AppMenuProps {
  isOpen: boolean;
  onClose: () => void;
  /** Floating window: open as floating */
  onOpenFloating?: () => void;
  /** Floating window: dock back */
  onDock?: () => void;
  isFloating?: boolean;
  onSettingsClick?: () => void;
  onNewGroup?: () => void;
  onNewChannel?: () => void;
  onContacts?: () => void;
  onCalls?: () => void;
  onSavedMessages?: () => void;
}

const MENU_WIDTH = 280;

/**
 * Application menu opened by burger icon. Slide-out panel with navigation items.
 */
export function AppMenu({
  isOpen,
  onClose,
  onOpenFloating,
  onDock,
  isFloating = false,
  onSettingsClick,
  onNewGroup,
  onNewChannel,
  onContacts,
  onCalls,
  onSavedMessages,
}: AppMenuProps) {
  if (!isOpen) return null;

  const handleItem = (fn?: () => void) => {
    fn?.();
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30"
        aria-hidden
        onClick={onClose}
      />
      <aside
        className="fixed left-0 top-0 z-50 flex h-full w-[280px] flex-col border-r border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800"
        style={{ width: MENU_WIDTH }}
        role="dialog"
        aria-modal="true"
        aria-label="Application menu"
      >
        <div className="flex flex-1 flex-col overflow-y-auto py-2">
          {/* New Group */}
          <button
            type="button"
            onClick={() => handleItem(onNewGroup)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <Users className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium">New Group</span>
          </button>

          {/* New Channel */}
          <button
            type="button"
            onClick={() => handleItem(onNewChannel)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <Megaphone className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium">New Channel</span>
          </button>

          {/* Contacts */}
          <button
            type="button"
            onClick={() => handleItem(onContacts)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <UserCircle className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium">Contacts</span>
          </button>

          {/* Calls */}
          <button
            type="button"
            onClick={() => handleItem(onCalls)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <Phone className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium">Calls</span>
          </button>

          {/* Saved Messages */}
          <button
            type="button"
            onClick={() => handleItem(onSavedMessages)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <Bookmark className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium">Saved Messages</span>
          </button>

          <div className="my-1 border-t border-gray-100 dark:border-gray-700" />

          {/* Floating window */}
          {(onOpenFloating || onDock) && (
            <button
              type="button"
              onClick={() => {
                if (isFloating && onDock) onDock();
                else if (!isFloating && onOpenFloating) onOpenFloating();
                onClose();
              }}
              className="flex w-full items-center gap-3 px-4 py-3 text-left text-telegram-primary hover:bg-telegram-primary/10 dark:hover:bg-telegram-primary/20"
            >
              {isFloating ? (
                <>
                  <PanelTopClose className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-medium">Dock window</span>
                </>
              ) : (
                <>
                  <PanelTop className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-medium">Open in floating window</span>
                </>
              )}
            </button>
          )}

          {/* Settings */}
          <button
            type="button"
            onClick={() => handleItem(onSettingsClick)}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <Settings className="h-5 w-5 shrink-0 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium">Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
}
