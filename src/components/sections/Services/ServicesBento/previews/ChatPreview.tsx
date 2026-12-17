import { bentoPreviews } from "@/constants/services";
import styles from "../ServicesBento.module.css";

export function ChatPreview() {
  return (
    <span className={styles.chat}>
      {bentoPreviews.chat.map((message) => (
        <span className={`${styles.bubble} ${styles[message.side]}`} key={message.text}>
          {message.text}
        </span>
      ))}
    </span>
  );
}
