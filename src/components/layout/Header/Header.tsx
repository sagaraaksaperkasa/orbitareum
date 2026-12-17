"use client";

import { useState } from "react";
import { MenuOutlined } from "@ant-design/icons";
import { Button, Drawer, Flex, Layout, Menu } from "antd";
import type { MenuProps } from "antd";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/ui/Logo";
import { navigationContent, navigationItems } from "@/constants/navigation";
import styles from "./Header.module.css";

const menuItems: MenuProps["items"] = navigationItems.map((item) => ({
  key: item.href,
  label: <a href={item.href}>{item.label}</a>,
}));

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <Layout.Header className={styles.header}>
      <Container>
        <Flex align="center" justify="space-between" className={styles.bar}>
          <Logo
            ariaLabel={navigationContent.brandHomeLabel}
            className={styles.brand}
            imageClassName={styles.brandImage}
            priority
          />

          <nav
            aria-label={navigationContent.primaryNavigationLabel}
            className={styles.desktopNavigation}
          >
            <Menu
              className={styles.desktopMenu}
              mode="horizontal"
              selectable={false}
              items={menuItems}
            />
          </nav>

          <Button
            className={styles.desktopCta}
            href={navigationContent.headerCta.href}
            type="primary"
          >
            {navigationContent.headerCta.label}
          </Button>

          <Button
            aria-label={navigationContent.openMenuLabel}
            className={styles.mobileMenuButton}
            icon={<MenuOutlined />}
            onClick={() => setDrawerOpen(true)}
            type="text"
          />
        </Flex>
      </Container>

      <Drawer
        title={navigationContent.drawerTitle}
        placement="right"
        size="min(378px, 100%)"
        open={drawerOpen}
        onClose={closeDrawer}
        classNames={{ close: styles.drawerClose, body: styles.drawerBody }}
      >
        <nav aria-label={navigationContent.primaryNavigationLabel}>
          <Menu
            mode="vertical"
            selectable={false}
            items={menuItems}
            onClick={closeDrawer}
          />
        </nav>
        <Button
          block
          href={navigationContent.headerCta.href}
          onClick={closeDrawer}
          className={styles.drawerCta}
          type="primary"
        >
          {navigationContent.headerCta.label}
        </Button>
      </Drawer>
    </Layout.Header>
  );
}
