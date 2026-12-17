import { operationsPreviewData } from "@/constants/services";
import { accentMap } from "../../serviceAccents";
import styles from "../OperationsBento.module.css";

export function WhatsAppPreview() {
  return (
    <div className={styles.whatsapp}>
      {operationsPreviewData.whatsapp.map((message, index) => (
        <span
          className={[
            styles.message,
            message.side === "right" ? styles.messageRight : styles.messageLeft,
            message.side === "right" ? accentMap.green : "",
          ].join(" ")}
          key={`${message.side}-${index}`}
        >
          {message.text}
        </span>
      ))}
    </div>
  );
}
