import { bentoPreviews } from "@/constants/services";
import styles from "../ServicesBento.module.css";

export function InfraPreview() {
  return (
    <span className={styles.previewStack}>
      {bentoPreviews.infra.map((server) => (
        <span className={styles.serverRow} key={server.name}>
          <span className={styles.serverDot} />
          <span className={styles.serverName}>{server.name}</span>
          <span className={styles.progressTrack}>
            <span className={styles.progressFill} style={{ width: `${server.progress}%` }} />
          </span>
        </span>
      ))}
    </span>
  );
}
