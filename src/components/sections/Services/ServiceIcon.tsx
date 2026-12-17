"use client";

import {
  ApiOutlined,
  CalendarOutlined,
  CodeOutlined,
  CustomerServiceOutlined,
  DatabaseOutlined,
  FileTextOutlined,
  MessageOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import type { AccentColor, ServiceIconName } from "@/constants/services";
import { accentMap } from "./serviceAccents";
import styles from "./Services.module.css";

const icons = {
  code: CodeOutlined,
  database: DatabaseOutlined,
  support: CustomerServiceOutlined,
  integration: ApiOutlined,
  warning: WarningOutlined,
  file: FileTextOutlined,
  calendar: CalendarOutlined,
  message: MessageOutlined,
} satisfies Record<ServiceIconName, typeof CodeOutlined>;

interface ServiceIconProps {
  icon: ServiceIconName;
  accent: AccentColor;
  size?: "small" | "large" | "shortcut";
}

export function ServiceIcon({ icon, accent, size = "small" }: ServiceIconProps) {
  const Icon = icons[icon];

  return (
    <span
      aria-hidden="true"
      className={[styles.icon, styles[size], accentMap[accent]].join(" ")}
    >
      <Icon />
    </span>
  );
}

