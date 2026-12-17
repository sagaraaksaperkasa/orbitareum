import Link from "next/link";
import type { FooterColumnData, FooterLink } from "@/constants/footer";
import { footerCopy } from "@/constants/footer";
import { FooterServiceLink } from "./FooterServiceLink";
import styles from "./Footer.module.css";

interface FooterColumnProps {
  column: FooterColumnData;
}

function renderFooterLink(link: FooterLink) {
  switch (link.type) {
    case "service":
      if (!link.serviceId) {
        throw new Error(`Footer service link "${link.id}" harus memiliki serviceId.`);
      }
      return (
        <FooterServiceLink
          href={link.href}
          label={link.label}
          serviceId={link.serviceId}
          className={styles.link}
        />
      );
    case "anchor":
      return (
        <Link href={link.href} className={styles.link}>
          {link.label}
        </Link>
      );
    case "whatsapp":
      return (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={footerCopy.newTabLabel(link.label)}
          className={styles.link}
        >
          {link.label}
        </a>
      );
    case "email":
      return (
        <a href={link.href} className={styles.link}>
          {link.label}
        </a>
      );
    case "external":
      return (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={footerCopy.newTabLabel(link.label)}
          className={styles.link}
        >
          {link.label}
        </a>
      );
    case "text":
      return <span className={styles.text}>{link.label}</span>;
  }
}

export function FooterColumn({ column }: FooterColumnProps) {
  const headingId = `footer-${column.id}-heading`;
  const links = (
    <ul className={styles.linkList}>
      {column.links.map((link) => (
        <li key={link.id}>{renderFooterLink(link)}</li>
      ))}
    </ul>
  );

  return (
    <nav aria-labelledby={headingId} className={styles.column}>
      <h2 id={headingId} className={styles.columnHeading}>
        {column.title}
      </h2>
      {column.id === "contact" ? (
        <address className={styles.address}>{links}</address>
      ) : (
        links
      )}
    </nav>
  );
}
