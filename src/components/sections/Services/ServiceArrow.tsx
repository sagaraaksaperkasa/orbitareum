"use client";

import { ArrowRightOutlined, RightOutlined } from "@ant-design/icons";

interface ServiceArrowProps {
  variant: "arrow" | "chevron";
  className?: string;
}

export function ServiceArrow({ variant, className }: ServiceArrowProps) {
  const Icon = variant === "arrow" ? ArrowRightOutlined : RightOutlined;
  return <Icon aria-hidden="true" className={className} />;
}
