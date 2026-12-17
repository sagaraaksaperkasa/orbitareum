import type { ReactNode } from "react";
import { Layout } from "antd";
import { ChatWidgetMount } from "@/components/chat/ChatWidgetMount";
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
        <main className={styles.main}>{children}</main>
        <Footer />
      </ServicesProvider>
      <ChatWidgetMount />
    </Layout>
  );
}
