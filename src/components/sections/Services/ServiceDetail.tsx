import { Button, Typography } from "antd";
import { servicesCopy, type ExplorerItem } from "@/constants/services";
import { ServiceIcon } from "./ServiceIcon";
import styles from "./Services.module.css";

interface ServiceDetailProps {
  item: ExplorerItem;
}

export function ServiceDetail({ item }: ServiceDetailProps) {
  return (
    <div className={styles.detailContent}>
      <ServiceIcon icon={item.icon} accent={item.accent} size="large" />
      <Typography.Title level={3} className={styles.detailTitle}>
        {item.title}
      </Typography.Title>
      <Typography.Paragraph className={styles.detailDescription}>
        {item.description}
      </Typography.Paragraph>

      <div className={styles.details}>
        <div className={styles.detailLabel}>{servicesCopy.detailHeading}</div>
        <dl className={styles.detailRows}>
          {item.details.map((row) => (
            <div className={styles.detailRow} key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {item.cta && (
        <Button type="primary" href={item.cta.href} className={styles.detailCta}>
          {item.cta.label}
        </Button>
      )}
    </div>
  );
}
