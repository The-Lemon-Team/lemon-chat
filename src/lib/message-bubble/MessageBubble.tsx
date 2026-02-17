import { Check, CheckCheck } from "lucide-react";
import type { IMessage, IAttachment } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { formatMessageTime } from "./formatMessageTime";

export interface MessageBubbleProps {
  message: IMessage;
  currentUserId: string;
}

const isSent = (message: IMessage, currentUserId: string) =>
  message.senderId === currentUserId;

function MessageImage({ attachment }: { attachment: IAttachment }) {
  return (
    <img
      src={attachment.url}
      alt={attachment.name ?? "Image"}
      className="max-w-[300px] rounded-lg object-cover"
    />
  );
}

/**
 * Single message bubble. Variants: sent (right, green) / received (left, white-gray).
 * Content: text only, image(s) only, or image + caption (mixed).
 * Footer: time + read checkmarks (Check / CheckCheck).
 */
export function MessageBubble({ message, currentUserId }: MessageBubbleProps) {
  const sent = isSent(message, currentUserId);
  const imageAttachments = message.attachments?.filter((a) => a.type === "image") ?? [];
  const hasImages = imageAttachments.length > 0;
  const hasText = Boolean(message.content?.trim());

  return (
    <div
      className={cn(
        "flex w-full",
        sent ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3 py-2 shadow-sm",
          sent
            ? "rounded-br-md bg-telegram-sent-bg dark:bg-telegram-sent-bg"
            : "rounded-bl-md bg-telegram-received-bg-light dark:bg-telegram-received-bg-dark"
        )}
      >
        {/* Content: images first, then text (mixed or text-only) */}
        <div className="space-y-1.5">
          {hasImages && (
            <div className="space-y-1.5">
              {imageAttachments.map((att) => (
                <MessageImage key={att.id} attachment={att} />
              ))}
            </div>
          )}
          {hasText && (
            <p className="whitespace-pre-wrap break-words text-sm text-gray-900 dark:text-gray-100">
              {message.content}
            </p>
          )}
        </div>

        {/* Footer: time + edited + checkmarks (sent only) */}
        <div
          className={cn(
            "mt-1 flex items-center justify-end gap-1",
            sent ? "flex-row" : "flex-row-reverse"
          )}
        >
          {sent && (
            <span className="text-telegram-primary" aria-hidden>
              {message.isRead ? (
                <CheckCheck className="h-4 w-4" />
              ) : (
                <Check className="h-4 w-4" />
              )}
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            {message.isEdited && (
              <span className="italic">(edited)</span>
            )}
            <time dateTime={message.createdAt.toISOString()}>
              {formatMessageTime(message.createdAt)}
            </time>
          </span>
        </div>
      </div>
    </div>
  );
}
