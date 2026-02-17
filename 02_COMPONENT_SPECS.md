# UI Component Specifications

Use Shadcn UI as the base. Use `lucide-react` for all icons.

## 1. Layout (`TelegramLayout`)

- **Structure:** CSS Grid with 3 areas: `[nav] [list] [main]`.
- **Responsiveness:**
  - Mobile: Show only one column active at a time.
  - Desktop: Show all three.
- **Props:** `sidebarSlot`, `chatListSlot`, `chatWindowSlot`.

## 2. Navigation Sidebar (`NavSidebar`)

- **Width:** Narrow (~70px) or Wide (~250px).
- **Icons (Lucide):** `Menu` (Burger), `Folder` (Chat groups), `Settings` (Cog).
- **Behavior:** Clicking a folder filters the Chat List.

## 3. Chat List (`ChatListColumn`)

- **Search:** Input field at top with `Search` icon.
- **Item (`ChatPreviewItem`):**
  - Avatar (Circle).
  - Title (Bold, truncated).
  - Last Message (Grey, truncated).
  - Meta: Time (top right), Badge (blue pill), Pin icon (`Pin` from Lucide).
  - **Virtualization:** Prepare for `react-window` integration if list > 50 items.

## 4. Message Bubble (`MessageBubble`)

- **Variants:** `sent` (Right, Light Green), `received` (Left, White/Gray).
- **Content Logic:**
  - **Text:** Standard wrapping.
  - **Image:** Rounded corners, max-width 300px.
  - **File:** `FileIcon` + Filename + Size + Download Arrow.
  - **Mixed:** Image with caption below it.
- **Footer:** Time + Checkmarks (`Check` / `CheckCheck` from Lucide).

## 5. Message Input & Upload (`ChatInputArea`)

- **Components:**
  - `Paperclip` button (Left).
  - Textarea (Auto-grow).
  - `Mic` or `Send` button (Right, animates between them).
- **Upload Flow:**
  - User clicks Paperclip -> File Input triggers.
  - **Events:** `onFileSelect(file)`.

## 6. Upload Confirmation Modal (`AttachmentModal`)

- **Trigger:** Controlled by parent via props (`isOpen`, `file`).
- **UI:**
  - Preview Image (centered).
  - Input field: "Add a caption..." (under image).
  - Actions: "Cancel" (Ghost), "Send" (Primary).
- **Events:** `onSend(file, caption)`, `onCancel()`.
