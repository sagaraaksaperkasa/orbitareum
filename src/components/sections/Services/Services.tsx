import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import { servicesHeading, servicesSubheading } from "@/constants/services";
import { ServicesExplorer } from "./ServicesExplorer";
import { StatementBlock } from "./StatementBlock";
import { ServicesBento } from "./ServicesBento";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section id="layanan" className={styles.section} aria-labelledby="services-heading">
      <div className={styles.sectionInner}>
        <Title id="services-heading" level={2} className={styles.heading}>
          {servicesHeading}
        </Title>
        <Paragraph className={styles.subheading}>{servicesSubheading}</Paragraph>
        <ServicesExplorer />
        <StatementBlock />
        <ServicesBento />
      </div>
    </section>
  );
}
