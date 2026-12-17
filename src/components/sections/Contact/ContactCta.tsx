import { Button, Flex } from "antd";
import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import { contactCopy, contactCta } from "@/constants/contact";
import { ContactIcon } from "./ContactIcon";
import styles from "./Contact.module.css";

export function ContactCta() {
  return (
    <div className={styles.cta}>
      <div aria-hidden="true" className={styles.ctaGlow} />
      <span aria-hidden="true" className={styles.ctaIcon}>
        {contactCta.icon}
      </span>
      <Title level={2} className={styles.ctaHeading}>
        {contactCta.heading}
      </Title>
      <Paragraph className={styles.ctaSubheading}>
        {contactCta.subheading}
      </Paragraph>
      <Flex className={styles.ctaButtons} justify="center" wrap>
        <Button
          type="primary"
          href={contactCta.primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={contactCopy.whatsappCtaAriaLabel}
          icon={<ContactIcon type="arrow" />}
          iconPlacement="end"
          className={styles.primaryButton}
        >
          {contactCta.primaryLabel}
        </Button>
        <Button href={contactCta.secondaryHref} className={styles.secondaryButton}>
          {contactCta.secondaryLabel}
        </Button>
      </Flex>
    </div>
  );
}
