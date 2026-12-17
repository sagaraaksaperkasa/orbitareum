import Text from "antd/es/typography/Text";
import { AppLayout } from "@/components/layout/AppLayout";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Services } from "@/components/sections/Services";
import { OperationsBento } from "@/components/sections/Services/OperationsBento";
import { Testimonials } from "@/components/sections/Testimonials";
import { navigationContent, navigationItems } from "@/constants/navigation";
import { createHomePageSchema } from "@/lib/schema";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <JsonLd data={createHomePageSchema()} />
      <AppLayout>
        <Hero />
        <Container>
          <Services />
          <OperationsBento />
          <HowItWorks />
          <Testimonials />
          {navigationItems
            .filter(
              (item) =>
                item.href !== "#layanan" &&
                item.href !== "#solusi" &&
                item.href !== "#cara-kerja" &&
                item.href !== "#testimoni" &&
                item.href !== "#kontak",
            )
            .map((item) => (
              <section
                aria-label={item.label}
                className={styles.placeholder}
                id={item.href.slice(1)}
                key={item.href}
              >
                <Text>{navigationContent.placeholderText}</Text>
              </section>
            ))}
          <Contact />
        </Container>
      </AppLayout>
    </>
  );
}
