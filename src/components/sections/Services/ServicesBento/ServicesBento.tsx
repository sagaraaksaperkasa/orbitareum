import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import { bentoCards, bentoHeading, bentoSubheading } from "@/constants/services";
import { ServiceArrow } from "../ServiceArrow";
import { ServiceIcon } from "../ServiceIcon";
import { BentoCard } from "./BentoCard";
import { ChatPreview } from "./previews/ChatPreview";
import { CodePreview } from "./previews/CodePreview";
import { InfraPreview } from "./previews/InfraPreview";
import { IntegrationPreview } from "./previews/IntegrationPreview";
import { SupportPreview } from "./previews/SupportPreview";
import styles from "./ServicesBento.module.css";

const previews = {
  code: CodePreview,
  infra: InfraPreview,
  support: SupportPreview,
  integration: IntegrationPreview,
  chat: ChatPreview,
};

export function ServicesBento() {
  return (
    <div>
      <Title level={2} className={styles.heading}>{bentoHeading}</Title>
      <Paragraph className={styles.subheading}>{bentoSubheading}</Paragraph>
      <div className={styles.grid}>
        {bentoCards.map((card) => {
          const Preview = previews[card.preview];
          return (
            <BentoCard key={card.id} serviceId={card.serviceId} href={card.href}>
              <span className={styles.cardHeader}>
                <ServiceIcon icon={card.icon} accent={card.accent} />
                <span className={styles.cardTitle}>{card.title}</span>
                <ServiceArrow variant="chevron" className={styles.chevron} />
              </span>
              <span className={styles.description}>{card.description}</span>
              <span className={styles.visuallyHidden}>{card.previewDescription}</span>
              <span className={styles.preview} aria-hidden="true"><Preview /></span>
            </BentoCard>
          );
        })}
      </div>
    </div>
  );
}
