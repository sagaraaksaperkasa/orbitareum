import Paragraph from "antd/es/typography/Paragraph";
import Title from "antd/es/typography/Title";
import { Container } from "@/components/layout/Container";
import {
  channels,
  contactHeading,
  contactSubheading,
} from "@/constants/contact";
import { ContactChannelCard } from "./ContactChannelCard";
import { ContactCta } from "./ContactCta";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section
      id="kontak"
      className={styles.section}
      aria-labelledby="contact-heading"
    >
      <div aria-hidden="true" className={styles.glowLayer}>
        <span className={styles.glowBlue} />
        <span className={styles.glowPurple} />
      </div>
      <Container>
        <Title id="contact-heading" level={2} className={styles.heading}>
          {contactHeading}
        </Title>
        <Paragraph className={styles.subheading}>
          {contactSubheading}
        </Paragraph>
        <ul className={styles.channels}>
          {channels.map((channel) => (
            <li className={styles.channelItem} key={channel.id}>
              <ContactChannelCard channel={channel} />
            </li>
          ))}
        </ul>
        <ContactCta />
      </Container>
    </section>
  );
}
