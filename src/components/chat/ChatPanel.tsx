"use client";

import {
  CloseOutlined,
  ExportOutlined,
  MessageOutlined,
  ReloadOutlined,
  SendOutlined,
  StopOutlined,
} from "@ant-design/icons";
import { Avatar, Badge, Button, Flex, Grid, Input, Typography } from "antd";
import type { TextAreaRef } from "antd/es/input/TextArea";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { chatCopy, chatLimits } from "@/constants/chat";
import { buildWhatsAppUrl } from "@/lib/contactLinks";
import { formatAssistantText } from "@/lib/formatAssistantText";
import { ChatHandoff } from "./ChatHandoff";
import { ChatMessage, type ChatMessageData } from "./ChatMessage";
import { ChatSuggestions } from "./ChatSuggestions";
import styles from "./Chat.module.css";

interface ChatPanelProps {
  onClose: () => void;
}

interface ErrorPayload {
  error?: unknown;
}

interface MobileViewport {
  height: number;
  top: number;
}

const { Text } = Typography;

async function getErrorMessage(response: Response): Promise<string> {
  try {
    const payload: ErrorPayload = await response.json();
    return typeof payload.error === "string" && payload.error.length > 0
      ? payload.error
      : chatCopy.genericError;
  } catch {
    return chatCopy.genericError;
  }
}

export function ChatPanel({ onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessageData[]>([
    {
      id: "welcome",
      role: "assistant",
      content: chatCopy.welcome,
      isIntro: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showHandoff, setShowHandoff] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [mobileViewport, setMobileViewport] =
    useState<MobileViewport | null>(null);
  const screens = Grid.useBreakpoint();
  const isMobileOrTablet = !screens.lg;
  const textareaRef = useRef<TextAreaRef>(null);
  const panelRef = useRef<HTMLElement>(null);
  const conversationRef = useRef<HTMLDivElement>(null);
  const shouldAutoScrollRef = useRef(true);
  const abortControllerRef = useRef<AbortController | null>(null);
  const userMessages = messages.filter(
    (message) => message.role === "user" && !message.isError,
  );

  useEffect(() => {
    if (screens.lg) textareaRef.current?.focus();
  }, [screens.lg]);

  useEffect(() => {
    const handleDocumentKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusableElements =
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), textarea:not([disabled]), a[href]',
        );
      if (focusableElements.length === 0) return;
      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (!panelRef.current.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleDocumentKeyDown);
    return () => document.removeEventListener("keydown", handleDocumentKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!isMobileOrTablet) return;

    const viewport = window.visualViewport;
    const updateViewport = () => {
      const height = viewport?.height ?? window.innerHeight;
      const top = viewport?.offsetTop ?? 0;
      setMobileViewport((current) =>
        current?.height === height && current.top === top
          ? current
          : { height, top },
      );
    };

    updateViewport();
    viewport?.addEventListener("resize", updateViewport);
    viewport?.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);
    return () => {
      viewport?.removeEventListener("resize", updateViewport);
      viewport?.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
    };
  }, [isMobileOrTablet]);

  useEffect(() => {
    const body = document.body;
    body.classList.toggle("chat-scroll-locked", isMobileOrTablet);
    return () => {
      body.classList.remove("chat-scroll-locked");
    };
  }, [isMobileOrTablet]);

  useEffect(
    () => () => {
      abortControllerRef.current?.abort();
    },
    [],
  );

  useEffect(() => {
    if (messages.length === 1 && messages[0]?.isIntro) return;
    if (shouldAutoScrollRef.current && conversationRef.current) {
      conversationRef.current.scrollTop = conversationRef.current.scrollHeight;
    }
  }, [messages]);

  const addErrorMessage = useCallback(
    (errorMessage: string, prompt: string, assistantId: string) => {
      setMessages((current) => [
        ...current.filter((message) => message.id !== assistantId),
        {
          id: `${assistantId}-error`,
          role: "assistant",
          content: errorMessage,
          isError: true,
          retryPrompt: prompt,
        },
      ]);
      setAnnouncement(errorMessage);
    },
    [],
  );

  const sendMessage = useCallback(
    async (rawMessage: string) => {
      const content = rawMessage.trim();
      if (!content || isStreaming || content.length > chatLimits.maxMessageLength) {
        return;
      }

      const userMessage: ChatMessageData = {
        id: crypto.randomUUID(),
        role: "user",
        content,
      };
      const assistantId = crypto.randomUUID();
      const priorMessages = messages
        .filter(
          (message) =>
            !message.isIntro &&
            !message.isError &&
            message.content.trim().length > 0,
        )
        .map(({ role, content: messageContent }) => ({
          role,
          content: messageContent,
        }));
      const requestMessages = [...priorMessages, userMessage]
        .slice(-chatLimits.maxMessages)
        .map(({ role, content: messageContent }) => ({
          role,
          content: messageContent,
        }));

      setMessages((current) => [
        ...current.filter((message) => !message.isError),
        userMessage,
        { id: assistantId, role: "assistant", content: "", isLoading: true },
      ]);
      setInput("");
      setHasSubmitted(true);
      setAnnouncement("");
      setIsStreaming(true);

      const abortController = new AbortController();
      abortControllerRef.current = abortController;
      let responseText = "";

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: requestMessages }),
          signal: abortController.signal,
        });

        if (!response.ok) {
          addErrorMessage(
            await getErrorMessage(response),
            content,
            assistantId,
          );
          return;
        }
        if (!response.body) throw new Error("Chat stream tidak tersedia.");

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          responseText += decoder.decode(value, { stream: true });
          setMessages((current) =>
            current.map((message) =>
              message.id === assistantId
                ? {
                    ...message,
                    content: responseText,
                    isLoading: false,
                  }
                : message,
            ),
          );
        }
        responseText += decoder.decode();
        if (responseText.length === 0) {
          addErrorMessage(chatCopy.genericError, content, assistantId);
          return;
        }

        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId
              ? { ...message, content: responseText, isLoading: false }
              : message,
          ),
        );
        setAnnouncement(formatAssistantText(responseText));
        setShowHandoff(
          userMessages.length + 1 >= 2 ||
            /hubungi tim|whatsapp|menghubungi|permintaan penawaran/i.test(
              responseText,
            ),
        );
      } catch {
        if (!abortController.signal.aborted) {
          addErrorMessage(chatCopy.genericError, content, assistantId);
        } else {
          setMessages((current) =>
            current.map((message) =>
              message.id === assistantId
                ? {
                    ...message,
                    content: responseText || "Respons dihentikan.",
                    isLoading: false,
                  }
                : message,
            ),
          );
          setAnnouncement(
            formatAssistantText(responseText) || "Respons dihentikan.",
          );
        }
      } finally {
        if (abortControllerRef.current === abortController) {
          abortControllerRef.current = null;
        }
        setIsStreaming(false);
      }
    },
    [addErrorMessage, isStreaming, messages, userMessages],
  );

  const startNewConversation = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    shouldAutoScrollRef.current = true;
    if (conversationRef.current) conversationRef.current.scrollTop = 0;
    setIsStreaming(false);
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: chatCopy.welcome,
        isIntro: true,
      },
    ]);
    setInput("");
    setHasSubmitted(false);
    setShowHandoff(false);
    setAnnouncement("");
  };

  const handleSubmit = () => {
    void sendMessage(input);
  };

  const firstUserMessage = userMessages[0]?.content.slice(0, 200) ?? "";
  const handoffUrl = buildWhatsAppUrl(
    `Halo Orbitareum, saya baru chat di website. Kebutuhan saya: ${firstUserMessage}`,
  );

  return (
    <section
      ref={panelRef}
      id="orbitareum-chat-panel"
      aria-label="Chat dengan asisten Orbitareum"
      aria-modal="true"
      className={`${styles.panel} ${isMobileOrTablet ? styles.fullScreen : ""}`}
      role="dialog"
      style={
        isMobileOrTablet && mobileViewport
          ? { height: mobileViewport.height, top: mobileViewport.top }
          : undefined
      }
    >
      <header className={styles.header}>
        <Flex align="center" className={styles.headerContent}>
          <Avatar
            aria-hidden="true"
            className={styles.headerIcon}
            icon={<MessageOutlined />}
          />
          <Flex className={styles.headerText} vertical>
            <Text strong>{chatCopy.assistantName}</Text>
            <Badge
              className={styles.headerStatus}
              status="success"
              text={chatCopy.assistantStatus}
            />
          </Flex>
          <Button
            aria-label={chatCopy.newConversationLabel}
            className={styles.iconButton}
            icon={<ReloadOutlined />}
            onClick={startNewConversation}
            title={chatCopy.newConversationLabel}
            type="text"
          />
          <Button
            aria-label={chatCopy.closeLabel}
            className={styles.iconButton}
            icon={<CloseOutlined />}
            onClick={onClose}
            title={chatCopy.closeLabel}
            type="text"
          />
        </Flex>
      </header>

      <div
        ref={conversationRef}
        className={styles.conversation}
        onScroll={(event) => {
          const element = event.currentTarget;
          shouldAutoScrollRef.current =
            element.scrollHeight - element.scrollTop - element.clientHeight <
            120;
        }}
      >
        <div
          aria-label="Pesan percakapan"
          aria-live="off"
          className={styles.messages}
          role="log"
        >
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              onRetry={
                message.retryPrompt
                  ? () => void sendMessage(message.retryPrompt ?? "")
                  : undefined
              }
            />
          ))}
          {hasSubmitted && !isStreaming && messages.length === 1 && (
            <ChatMessage
              message={{
                id: "unavailable",
                role: "assistant",
                content: chatCopy.unavailable,
                isError: true,
              }}
            />
          )}
        </div>

        {!hasSubmitted && (
          <ChatSuggestions
            disabled={isStreaming}
            onSelect={(suggestion) => void sendMessage(suggestion)}
          />
        )}

        {showHandoff && firstUserMessage && (
          <ChatHandoff href={handoffUrl} label={chatCopy.handoffLabel} />
        )}
      </div>

      <form
        className={styles.composer}
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit();
        }}
      >
        <Input.TextArea
          ref={textareaRef}
          aria-label={chatCopy.placeholder}
          autoSize={{ minRows: 1, maxRows: 4 }}
          className={styles.input}
          disabled={isStreaming}
          maxLength={chatLimits.maxMessageLength}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSubmit();
            }
          }}
          placeholder={chatCopy.placeholder}
          value={input}
        />
        <Button
          aria-label={chatCopy.sendLabel}
          className={styles.sendButton}
          disabled={isStreaming}
          htmlType="submit"
          icon={<SendOutlined />}
          type="primary"
        />
        {isStreaming && (
          <Button
            aria-label={chatCopy.stopLabel}
            className={styles.stopButton}
            icon={<StopOutlined />}
            onClick={() => abortControllerRef.current?.abort()}
            type="text"
          >
            {chatCopy.stopLabel}
          </Button>
        )}
      </form>

      <footer className={styles.footer}>
        <Flex align="center" className={styles.footerContent}>
          <Text>{chatCopy.footerNote}</Text>
          <a
            href={buildWhatsAppUrl()}
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp
            <ExportOutlined aria-hidden="true" />
          </a>
        </Flex>
      </footer>
      <span className={styles.visuallyHidden} aria-live="polite">
        {announcement}
      </span>
    </section>
  );
}
