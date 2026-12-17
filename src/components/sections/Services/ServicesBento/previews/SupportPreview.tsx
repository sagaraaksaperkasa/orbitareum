import { bentoPreviews } from "@/constants/services";
import { accentMap } from "../../serviceAccents";
import styles from "../ServicesBento.module.css";

export function SupportPreview() {
  return (
    <span className={styles.previewStack}>
      {bentoPreviews.support.map((ticket) => (
        <span className={styles.ticketRow} key={ticket.id}>
          <span className={styles.ticketId}>{ticket.id}</span>
          <span className={styles.ticketTitle}>{ticket.title}</span>
          <span className={`${styles.ticketStatus} ${accentMap[ticket.accent]}`}>{ticket.status}</span>
        </span>
      ))}
    </span>
  );
}
