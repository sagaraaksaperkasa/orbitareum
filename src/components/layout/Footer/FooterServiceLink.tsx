"use client";

import type { MouseEvent } from "react";
import { useOptionalServices } from "@/components/sections/Services/ServicesContext";

interface FooterServiceLinkProps {
  href: string;
  label: string;
  serviceId: string;
  className: string;
}

export function FooterServiceLink({
  href,
  label,
  serviceId,
  className,
}: FooterServiceLinkProps) {
  const servicesContext = useOptionalServices();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!servicesContext) return;
    event.preventDefault();
    servicesContext.selectService(serviceId);
  }

  return (
    <a href={href} className={className} onClick={handleClick}>
      {label}
    </a>
  );
}
