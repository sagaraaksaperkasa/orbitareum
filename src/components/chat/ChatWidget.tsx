"use client";

import dynamic from "next/dynamic";
import { MessageOutlined } from "@ant-design/icons";
import { useCallback, useEffect, useRef, useState } from "react";
import { chatCopy } from "@/constants/chat";
import styles from "./Chat.module.css";

const ChatPanel = dynamic(
  () => import("./ChatPanel").then((module) => module.ChatPanel),
  { ssr: false },
);

function wasTooltipShown(): boolean {
  try {
    return window.sessionStorage.getItem("orbitareum-chat-tip-shown") === "1";
  } catch {
    return false;
  }
}

function markTooltipShown(): void {
  try {
    window.sessionStorage.setItem("orbitareum-chat-tip-shown", "1");
  } catch {
    return;
  }
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (wasTooltipShown()) return;

    const timer = window.setTimeout(() => {
      markTooltipShown();
      setShowTooltip(true);
    }, 8_000);
    return () => window.clearTimeout(timer);
  }, []);

  const closeTooltip = useCallback(() => {
    markTooltipShown();
    setShowTooltip(false);
  }, []);

  const closePanel = useCallback(() => {
    setIsOpen(false);
    window.requestAnimationFrame(() => launcherRef.current?.focus());
  }, []);

  return (
    <div className={styles.widget}>
      {isOpen && <ChatPanel onClose={closePanel} />}
      {!isOpen && showTooltip && (
        <div className={styles.tooltip}>
          <span>{chatCopy.tooltip}</span>
          <button
            aria-label="Tutup pemberitahuan chat"
            className={styles.tooltipClose}
            onClick={closeTooltip}
            type="button"
          >
            ×
          </button>
        </div>
      )}
      <button
        ref={launcherRef}
        aria-controls="orbitareum-chat-panel"
        aria-expanded={isOpen}
        aria-label={chatCopy.launcherLabel}
        className={styles.launcher}
        onClick={() => {
          closeTooltip();
          setIsOpen(true);
        }}
        type="button"
      >
        <MessageOutlined aria-hidden="true" />
        <span className={styles.statusDot} aria-hidden="true" />
      </button>
    </div>
  );
}
