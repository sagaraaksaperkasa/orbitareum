import { chatLimits } from "@/constants/chat";

export interface ChatRequestMessage {
  role: "user" | "assistant";
  content: string;
}

export type ChatValidationResult =
  | { success: true; messages: ChatRequestMessage[] }
  | { success: false; error: string };

export function validateChatRequest(value: unknown): ChatValidationResult {
  if (
    typeof value !== "object" ||
    value === null ||
    !("messages" in value) ||
    !Array.isArray(value.messages) ||
    value.messages.length === 0
  ) {
    return { success: false, error: "Kirim pesan terlebih dahulu." };
  }

  const parsedMessages: ChatRequestMessage[] = [];
  for (const message of value.messages) {
    if (typeof message !== "object" || message === null) {
      return { success: false, error: "Format percakapan tidak valid." };
    }

    const role = "role" in message ? message.role : undefined;
    const content = "content" in message ? message.content : undefined;
    if (role !== "user" && role !== "assistant") {
      return { success: false, error: "Peran pesan tidak valid." };
    }
    if (typeof content !== "string") {
      return { success: false, error: "Isi pesan harus berupa teks." };
    }

    const trimmedContent = content.trim();
    if (
      trimmedContent.length === 0 ||
      trimmedContent.length > chatLimits.maxMessageLength
    ) {
      return {
        success: false,
        error: "Pesan harus berisi 1–800 karakter.",
      };
    }
    parsedMessages.push({ role, content: trimmedContent });
  }

  if (parsedMessages.at(-1)?.role !== "user") {
    return { success: false, error: "Pesan terakhir harus dari Anda." };
  }

  return {
    success: true,
    messages: parsedMessages.slice(-chatLimits.maxMessages),
  };
}
