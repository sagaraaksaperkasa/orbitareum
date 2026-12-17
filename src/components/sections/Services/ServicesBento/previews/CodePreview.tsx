import { bentoPreviews } from "@/constants/services";
import styles from "../ServicesBento.module.css";

export function CodePreview() {
  const code = bentoPreviews.code;
  return (
    <span className={styles.codePreview}>
      <code className={styles.codeLines}>
        <span>{code.firstLine}</span>
        <span>{code.secondLine}</span>
        <span>{code.thirdLine}</span>
      </code>
      <span className={styles.codeStatus}>{code.status}</span>
    </span>
  );
}
