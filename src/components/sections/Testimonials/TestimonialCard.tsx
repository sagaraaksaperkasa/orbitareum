import Link from "next/link";
import Paragraph from "antd/es/typography/Paragraph";
import Text from "antd/es/typography/Text";
import type { ClientData } from "@/constants/testimonials";
import { testimonialsCopy } from "@/constants/testimonials";
import { ExternalLinkIcon } from "./ExternalLinkIcon";
import styles from "./Testimonials.module.css";

interface TestimonialCardProps {
  client: ClientData;
}

export function TestimonialCard({ client }: TestimonialCardProps) {
  return (
    <article className={styles.card}>
      <header className={styles.clientHeader}>
        <span className={styles.avatar} aria-hidden="true">
          {client.initials}
        </span>
        <span className={styles.clientIdentity}>
          <Text className={styles.clientName}>{client.name}</Text>
          <Text className={styles.category}>{client.category}</Text>
        </span>
      </header>

      <div className={styles.content}>
        {client.quote ? (
          <blockquote className={styles.quote}>
            <Paragraph className={styles.summary}>{client.quote}</Paragraph>
            {client.quoteAuthor && (
              <footer className={styles.quoteAuthor}>{client.quoteAuthor}</footer>
            )}
          </blockquote>
        ) : (
          <Paragraph className={styles.summary}>{client.summary}</Paragraph>
        )}
      </div>

      {(client.service || client.url) && (
        <footer className={styles.cardFooter}>
          {client.service && (
            <span className={styles.service}>{client.service}</span>
          )}
          {client.url && (
            <Link
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={testimonialsCopy.visitSiteAriaLabel(client.name)}
              className={styles.siteLink}
            >
              {testimonialsCopy.visitSite}
              <ExternalLinkIcon />
            </Link>
          )}
        </footer>
      )}
    </article>
  );
}
