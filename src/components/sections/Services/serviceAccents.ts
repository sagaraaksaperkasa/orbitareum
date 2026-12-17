import type { AccentColor } from "@/constants/services";
import styles from "./Services.module.css";

export const accentMap: Record<AccentColor, string> = {
  indigo: styles.indigo,
  green: styles.green,
  orange: styles.orange,
  red: styles.red,
  slate: styles.slate,
};
