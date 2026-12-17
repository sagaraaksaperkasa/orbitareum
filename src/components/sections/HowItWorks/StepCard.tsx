import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import type { StepData } from "@/constants/howItWorks";
import styles from "./HowItWorks.module.css";

interface StepCardProps {
  step: StepData;
}

export function StepCard({ step }: StepCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.number} aria-hidden="true">
        {step.number}
      </span>
      <Title level={3} className={styles.cardTitle}>
        {step.title}
      </Title>
      <Paragraph className={styles.description}>{step.description}</Paragraph>
    </article>
  );
}
