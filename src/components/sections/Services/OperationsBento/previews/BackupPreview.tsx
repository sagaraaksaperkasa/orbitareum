import { operationsPreviewData } from "@/constants/services";
import { accentMap } from "../../serviceAccents";
import styles from "../OperationsBento.module.css";

export function BackupPreview() {
  return (
    <div className={styles.backup}>
      {operationsPreviewData.backup.map((entry) => (
        <div className={styles.backupRow} key={entry.day}>
          <span className={styles.backupBullet}>•</span>
          <span className={styles.backupDay}>{entry.day}</span>
          <span className={styles.backupTime}>{entry.time}</span>
          <span className={`${styles.backupSize} ${accentMap.green}`}>
            {entry.size}
          </span>
          <span className={`${styles.backupCheck} ${accentMap.green}`}>✓</span>
        </div>
      ))}
    </div>
  );
}
