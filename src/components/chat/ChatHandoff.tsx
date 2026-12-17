import { Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import styles from "./Chat.module.css";

interface ChatHandoffProps {
  href: string;
  label: string;
}

export function ChatHandoff({ href, label }: ChatHandoffProps) {
  return (
    <div className={styles.handoff}>
      <Button
        block
        className={styles.handoffButton}
        href={href}
        icon={<ArrowRightOutlined />}
        rel="noopener noreferrer"
        target="_blank"
        type="primary"
      >
        {label}
      </Button>
    </div>
  );
}
