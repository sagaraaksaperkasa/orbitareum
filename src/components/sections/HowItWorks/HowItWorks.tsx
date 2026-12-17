import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import {
  howItWorksHeading,
  howItWorksSubheading,
  steps,
} from "@/constants/howItWorks";
import { StepCard } from "./StepCard";
import styles from "./HowItWorks.module.css";

export function HowItWorks() {
  return (
    <section
      id="cara-kerja"
      className={styles.section}
      aria-labelledby="how-it-works-heading"
    >
      <Title
        id="how-it-works-heading"
        level={2}
        className={styles.heading}
      >
        {howItWorksHeading}
      </Title>
      <Paragraph className={styles.subheading}>
        {howItWorksSubheading}
      </Paragraph>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <li className={styles.step} key={step.id}>
            <StepCard step={step} />
          </li>
        ))}
      </ol>
    </section>
  );
}
