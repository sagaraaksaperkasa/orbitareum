import Link from "next/link";
import Title from "antd/es/typography/Title";
import { servicesStatement } from "@/constants/services";
import { ServiceArrow } from "./ServiceArrow";
import styles from "./Services.module.css";

export function StatementBlock() {
  return (
    <div className={styles.statement}>
      <Title level={2} className={styles.statementTitle}>
        {servicesStatement.firstLine}
        <span className={styles.statementMuted}>{servicesStatement.secondLine}</span>
      </Title>
      <Link href={servicesStatement.href} className={styles.statementLink}>
        {servicesStatement.cta} <ServiceArrow variant="arrow" />
      </Link>
    </div>
  );
}
