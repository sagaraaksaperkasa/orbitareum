import type { ReactNode } from "react";
import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import type { OperationsCardData } from "@/constants/services";
import styles from "./OperationsBento.module.css";

interface OperationsCardProps {
  card: OperationsCardData;
  children: ReactNode;
}

export function OperationsCard({ card, children }: OperationsCardProps) {
  return (
    <article className={styles.card} data-size={card.size}>
      <div className={styles.preview} aria-hidden="true">
        {children}
      </div>
      <span className={styles.visuallyHidden}>{card.srText}</span>
      <Title level={4} className={styles.cardTitle}>
        {card.title}
      </Title>
      <Paragraph className={styles.description}>{card.description}</Paragraph>
    </article>
  );
}
