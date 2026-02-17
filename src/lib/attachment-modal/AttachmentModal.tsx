import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";

export interface AttachmentModalProps {
  isOpen: boolean;
  file: File | null;
  onSend: (file: File, caption: string) => void;
  onCancel: () => void;
}

const isImageFile = (file: File) => file.type.startsWith("image/");

/**
 * Modal for confirming attachment send. Shows preview via URL.createObjectURL,
 * caption input, and Cancel / Send actions.
 */
export function AttachmentModal({
  isOpen,
  file,
  onSend,
  onCancel,
}: AttachmentModalProps) {
  const [caption, setCaption] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file || !isOpen) {
      setPreviewUrl(null);
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file, isOpen]);

  useEffect(() => {
    if (!isOpen) setCaption("");
  }, [isOpen]);

  const handleSend = () => {
    if (file) {
      onSend(file, caption.trim());
      setCaption("");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="attachment-modal-title"
      onClick={onCancel}
    >
      <div
        className={cn(
          "flex w-full max-w-md flex-col overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-800"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="attachment-modal-title" className="sr-only">
          Send attachment
        </h2>

        {/* Preview */}
        <div className="flex min-h-[200px] items-center justify-center bg-gray-100 p-4 dark:bg-gray-700/50">
          {file && isImageFile(file) && previewUrl ? (
            <img
              src={previewUrl}
              alt=""
              className="max-h-[280px] max-w-full rounded-lg object-contain"
            />
          ) : file ? (
            <div className="flex flex-col items-center gap-2 text-gray-500 dark:text-gray-400">
              <span className="text-4xl">📎</span>
              <span className="truncate text-sm font-medium">{file.name}</span>
              {file.size != null && (
                <span className="text-xs">
                  {(file.size / 1024).toFixed(1)} KB
                </span>
              )}
            </div>
          ) : null}
        </div>

        {/* Caption */}
        <div className="border-t border-gray-200 p-3 dark:border-gray-700">
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Add a caption..."
            className={cn(
              "w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm",
              "placeholder:text-gray-500 focus:border-telegram-primary focus:outline-none focus:ring-1 focus:ring-telegram-primary",
              "dark:border-gray-600 dark:bg-gray-700 dark:placeholder:text-gray-400"
            )}
            aria-label="Caption"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-2 border-t border-gray-200 p-3 dark:border-gray-700">
          <button
            type="button"
            onClick={onCancel}
            className={cn(
              "flex-1 rounded-lg border border-gray-200 bg-transparent px-4 py-2 text-sm font-medium text-gray-700",
              "hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            )}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSend}
            disabled={!file}
            className={cn(
              "flex-1 rounded-lg bg-telegram-primary px-4 py-2 text-sm font-medium text-white",
              "hover:opacity-90 disabled:opacity-50"
            )}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
