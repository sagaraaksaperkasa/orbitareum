import { Fragment } from "react";
import { bentoPreviews } from "@/constants/services";
import styles from "../ServicesBento.module.css";

export function IntegrationPreview() {
  return (
    <span className={styles.integration}>
      {bentoPreviews.integration.rows.map((row) => (
        <span className={styles.nodeRow} key={row[0].label}>
          {row.map((node, index) => (
            <Fragment key={node.label}>
              {index > 0 && <span className={styles.connector}>—</span>}
              <span className={`${styles.node} ${node.highlighted ? styles.nodeHighlighted : ""}`}>
                {node.label}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
      <span className={styles.integrationCaption}>{bentoPreviews.integration.caption}</span>
    </span>
  );
}
