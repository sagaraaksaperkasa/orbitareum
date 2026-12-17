"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useServices } from "../ServicesContext";
import styles from "./ServicesBento.module.css";

interface BentoCardProps {
  serviceId?: string;
  href?: string;
  children: ReactNode;
}

export function BentoCard({ serviceId, href, children }: BentoCardProps) {
  const { selectService } = useServices();
  if (serviceId) {
    return (
      <button type="button" className={styles.card} onClick={() => selectService(serviceId)}>
        {children}
      </button>
    );
  }
  if (!href) {
    throw new Error("Kartu bento memerlukan serviceId atau href");
  }
  return <Link href={href} className={styles.card}>{children}</Link>;
}
