import { StarOutlined } from "@ant-design/icons";
import { Avatar, Button } from "antd";
import ReactMarkdown from "react-markdown";
import { chatCopy } from "@/constants/chat";
import { buildWhatsAppUrl } from "@/lib/contactLinks";
import styles from "./Chat.module.css";

export interface ChatMessageData {
  id: string;
  role: "user" | "assistant";
  content: string;
  isIntro?: boolean;
  isError?: boolean;
  isLoading?: boolean;
  retryPrompt?: string;
}

interface ChatMessageProps {
  message: ChatMessageData;
  onRetry?: () => void;
}

export function ChatMessage({ message, onRetry }: ChatMessageProps) {
  const isUser = message.role === "user";
  return (
    <article
      className={`${styles.messageRow} ${isUser ? styles.userRow : styles.assistantRow}`}
    >
      {!isUser && (
        <Avatar
          aria-hidden="true"
          className={styles.botAvatar}
          icon={<StarOutlined />}
        />
      )}
      <div
        className={`${styles.messageBubble} ${isUser ? styles.userBubble : styles.assistantBubble} ${message.isError ? styles.errorBubble : ""}`}
      >
        {message.isLoading ? (
          <span aria-label="Asisten sedang mengetik" className={styles.typing}>
            <i />
            <i />
            <i />
          </span>
        ) : (
          isUser ? (
            <p>{message.content}</p>
          ) : (
            <ReactMarkdown>{message.content}</ReactMarkdown>
          )
        )}
        {message.isError && (
          <div className={styles.errorActions}>
            {onRetry && (
              <Button onClick={onRetry} size="small" type="link">
                {chatCopy.retryLabel}
              </Button>
            )}
            <a
              href={buildWhatsAppUrl()}
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
