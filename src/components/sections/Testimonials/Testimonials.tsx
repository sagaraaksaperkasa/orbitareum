import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import {
  clients,
  testimonialsHeading,
  testimonialsSubheading,
} from "@/constants/testimonials";
import { TestimonialCard } from "./TestimonialCard";
import styles from "./Testimonials.module.css";

export function Testimonials() {
  return (
    <section
      id="testimoni"
      className={styles.section}
      aria-labelledby="testimonials-heading"
    >
      <Title
        id="testimonials-heading"
        level={2}
        className={styles.heading}
      >
        {testimonialsHeading}
      </Title>
      <Paragraph className={styles.subheading}>
        {testimonialsSubheading}
      </Paragraph>
      <ul className={styles.grid}>
        {clients.map((client) => (
          <li className={styles.item} key={client.id}>
            <TestimonialCard client={client} />
          </li>
        ))}
      </ul>
    </section>
  );
}
