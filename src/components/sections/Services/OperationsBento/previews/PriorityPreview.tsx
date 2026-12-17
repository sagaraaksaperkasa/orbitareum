import { operationsPreviewData } from "@/constants/services";
import { accentMap } from "../../serviceAccents";
import styles from "../OperationsBento.module.css";

export function PriorityPreview() {
  const { priority } = operationsPreviewData;
  return (
    <div className={styles.priority}>
      <div className={styles.priorityLevels}>
        {priority.levels.map((level) => (
          <span
            className={`${styles.priorityLevel} ${accentMap[level.accent]}`}
            key={level.label}
          >
            {level.label}
          </span>
        ))}
      </div>
      <span className={styles.priorityCaption}>{priority.caption}</span>
    </div>
  );
}
