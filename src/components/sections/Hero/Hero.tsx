import { Button, Flex, Tag } from "antd";
import Paragraph from "antd/es/typography/Paragraph";
import Text from "antd/es/typography/Text";
import Title from "antd/es/typography/Title";
import { Container } from "@/components/layout/Container";
import { heroContent } from "@/constants/hero";
import { navigationContent } from "@/constants/navigation";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="beranda" className={styles.hero}>
      <div aria-hidden="true" className={styles.glowLayer}>
        <span className={styles.glowBlue} />
        <span className={styles.glowPurple} />
      </div>

      <Container>
        <Flex vertical align="center" className={styles.content}>
          <Tag className={styles.badge}>
            <Tag className={styles.partnerTag}>{heroContent.badgeTag}</Tag>
            <Text className={styles.badgeDescription}>
              {heroContent.badgeDescription}
            </Text>
            <svg
              aria-hidden="true"
              className={styles.badgeArrow}
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </Tag>

          <Title level={1} className={styles.headline}>
            {heroContent.headlineLines.map((line, lineIndex) => (
              <span className={styles.headlineLine} key={lineIndex}>
                {line.map((part, partIndex) => (
                  <span
                    className={part.emphasis ? styles.gradientText : undefined}
                    key={`${lineIndex}-${partIndex}`}
                  >
                    {part.text}
                  </span>
                ))}
              </span>
            ))}
          </Title>

          <Paragraph className={styles.subheading}>
            {heroContent.subheading}
          </Paragraph>

          <Button
            className={styles.heroCta}
            href={navigationContent.headerCta.href}
            icon={
              <svg
                aria-hidden="true"
                className={styles.arrowIcon}
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            }
            iconPlacement="end"
            type="primary"
          >
            {heroContent.ctaLabel}
          </Button>

          <Text className={styles.microcopy}>{heroContent.microcopy}</Text>
        </Flex>
      </Container>
    </section>
  );
}
