import { Footer as LayoutFooter } from "antd/es/layout/layout";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/ui/Logo";
import { footerColumns, footerCopy, footerMeta } from "@/constants/footer";
import { LEGAL_NAME, TAGLINE } from "@/constants/site";
import { FooterColumn } from "./FooterColumn";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <LayoutFooter className={styles.footer}>
      <div className={styles.panel}>
        <Container className={styles.panelInner}>
          <div className={styles.footerGrid}>
            <div className={styles.brandColumn}>
              <Logo
                ariaLabel={footerCopy.homeLabel}
                className={styles.brand}
                imageClassName={styles.brandImage}
              />
              <p className={styles.tagline}>{TAGLINE}</p>
            </div>
            {footerColumns.map((column) => (
              <FooterColumn key={column.id} column={column} />
            ))}
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.copyright}>
              © {year} {LEGAL_NAME}. {footerCopy.copyright}
            </p>
            <span className={styles.meta} aria-hidden="true">
              {footerMeta.join("   ")}
            </span>
          </div>
        </Container>
      </div>
    </LayoutFooter>
  );
}
