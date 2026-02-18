import { useRef, useEffect } from "react";
import { Paperclip, Send, Mic, Smile } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface ChatInputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onFileSelect?: (file: File) => void;
  onEmojiClick?: () => void;
  placeholder?: string;
  className?: string;
}

const LINE_HEIGHT = 24;
const MAX_ROWS = 6;

/**
 * Message input bar: Paperclip (left), auto-grow textarea, Emoji + Mic/Send (right).
 * Send is shown when there is text; otherwise Mic. Matches Telegram-style layout.
 */
export function ChatInputArea({
  value,
  onChange,
  onSend,
  onFileSelect,
  onEmojiClick,
  placeholder = "Write a message...",
  className,
}: ChatInputAreaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0";
    el.style.height = `${Math.min(el.scrollHeight, MAX_ROWS * LINE_HEIGHT)}px`;
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onFileSelect) onFileSelect(file);
    e.target.value = "";
  };

  const hasText = value.trim().length > 0;

  return (
    <div
      className={cn(
        "flex shrink-0 items-end gap-1 border-t border-gray-200 bg-white p-2 dark:border-gray-700 dark:bg-telegram-sidebar-dark",
        className
      )}
    >
      {/* Paperclip */}
      {onFileSelect && (
        <>
          <input
            type="file"
            id="chat-input-file"
            className="hidden"
            accept="image/*,.pdf,.doc,.docx"
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={() => document.getElementById("chat-input-file")?.click()}
            className="shrink-0 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-600 dark:hover:text-gray-300"
            aria-label="Attach file"
          >
            <Paperclip className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        className={cn(
          "min-h-[24px] max-h-[144px] flex-1 resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-500",
          "focus:border-telegram-primary focus:outline-none focus:ring-1 focus:ring-telegram-primary",
          "dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-400"
        )}
        aria-label="Message"
      />

      {/* Emoji + Mic or Send */}
      <div className="flex shrink-0 items-center gap-0.5">
        {onEmojiClick && (
          <button
            type="button"
            onClick={onEmojiClick}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-600 dark:hover:text-gray-300"
            aria-label="Emoji"
          >
            <Smile className="h-5 w-5" />
          </button>
        )}
        {hasText ? (
          <button
            type="button"
            onClick={onSend}
            className="rounded-full p-2 text-telegram-primary hover:bg-telegram-primary/15 dark:hover:bg-telegram-primary/25"
            aria-label="Send"
          >
            <Send className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-600 dark:hover:text-gray-300"
            aria-label="Voice message"
          >
            <Mic className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}
