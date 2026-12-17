import type { ReactNode } from "react";
import { Layout } from "antd";
import { Content as LayoutContent } from "antd/es/layout/layout";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ServicesProvider } from "@/components/sections/Services/ServicesContext";
import styles from "./AppLayout.module.css";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <Layout className={styles.layout}>
      <Header />
      <ServicesProvider>
        <LayoutContent className={styles.main}>{children}</LayoutContent>
        <Footer />
      </ServicesProvider>
    </Layout>
  );
}
