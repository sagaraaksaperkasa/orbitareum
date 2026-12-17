import Link from "next/link";
import { ContactIcon } from "./ContactIcon";
import { contactCopy, type ContactChannel } from "@/constants/contact";
import { accentMap } from "@/components/sections/Services/serviceAccents";
import styles from "./Contact.module.css";

interface ContactChannelCardProps {
  channel: ContactChannel;
}

export function ContactChannelCard({ channel }: ContactChannelCardProps) {
  return (
    <Link
      href={channel.href}
      className={styles.channelCard}
      target={channel.external ? "_blank" : undefined}
      rel={channel.external ? "noopener noreferrer" : undefined}
      aria-label={
        channel.external
          ? contactCopy.externalChannelLabel(channel.actionLabel)
          : undefined
      }
    >
      <span className={styles.channelTop}>
        <span className={styles.channelIdentity}>
          <span
            aria-hidden="true"
            className={[
              styles.channelIcon,
              accentMap[channel.accent],
              channel.id === "email" ? styles.emailIcon : "",
            ].join(" ")}
          >
            {channel.icon}
          </span>
          <span className={styles.channelText}>
            <span className={styles.channelTitle}>{channel.title}</span>
            <span className={styles.channelDetail}>{channel.detail}</span>
          </span>
        </span>
        <span className={styles.channelAction}>
          {channel.actionLabel}
          <ContactIcon type="arrow" />
        </span>
      </span>
      <span className={styles.channelDescription}>{channel.description}</span>
    </Link>
  );
}
