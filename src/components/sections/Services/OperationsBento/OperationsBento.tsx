import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import {
  operationsCards,
  operationsHeading,
} from "@/constants/services";
import { OperationsCard } from "./OperationsCard";
import { BackupPreview } from "./previews/BackupPreview";
import { DocsPreview } from "./previews/DocsPreview";
import { PriorityPreview } from "./previews/PriorityPreview";
import { ReportPreview } from "./previews/ReportPreview";
import { WhatsAppPreview } from "./previews/WhatsAppPreview";
import styles from "./OperationsBento.module.css";

const previews = {
  report: ReportPreview,
  whatsapp: WhatsAppPreview,
  priority: PriorityPreview,
  backup: BackupPreview,
  docs: DocsPreview,
};

export function OperationsBento() {
  return (
    <section
      id="solusi"
      className={styles.section}
      aria-labelledby="operations-heading"
    >
      <Title id="operations-heading" level={3} className={styles.heading}>
        {operationsHeading.title}
      </Title>
      <Paragraph className={styles.subheading}>
        {operationsHeading.subtitle}
      </Paragraph>
      <div className={styles.grid}>
        {operationsCards.map((card) => {
          const Preview = previews[card.preview];
          return (
            <OperationsCard key={card.id} card={card}>
              <Preview />
            </OperationsCard>
          );
        })}
      </div>
    </section>
  );
}
