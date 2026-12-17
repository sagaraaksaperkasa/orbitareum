import type { CSSProperties } from "react";
import { operationsPreviewData } from "@/constants/services";
import styles from "../OperationsBento.module.css";

interface ChartBarStyle extends CSSProperties {
  "--h": string;
  "--bar-opacity": string;
}

export function ReportPreview() {
  const { report } = operationsPreviewData;
  return (
    <div className={styles.report}>
      <div className={styles.reportMeta}>
        <span>{report.uptimeLabel}</span>
        <span className={styles.reportPeriod}>{report.period}</span>
      </div>
      <strong className={styles.uptime}>{report.uptime}</strong>
      <div className={styles.chart} aria-hidden="true">
        {report.bars.map((height, index) => {
          const opacity = 0.45 + (0.55 * index) / (report.bars.length - 1);
          const style: ChartBarStyle = {
            "--h": `${height}%`,
            "--bar-opacity": `${opacity}`,
          };
          return <span className={styles.bar} key={`${height}-${index}`} style={style} />;
        })}
      </div>
    </div>
  );
}
