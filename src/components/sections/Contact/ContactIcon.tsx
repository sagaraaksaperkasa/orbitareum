"use client";

import {
  ArrowRightOutlined,
  MailOutlined,
  MessageOutlined,
} from "@ant-design/icons";

export type ContactIconType = "message" | "email" | "arrow";

interface ContactIconProps {
  type: ContactIconType;
}

const icons = {
  message: MessageOutlined,
  email: MailOutlined,
  arrow: ArrowRightOutlined,
};

export function ContactIcon({ type }: ContactIconProps) {
  const Icon = icons[type];
  return <Icon aria-hidden="true" />;
}
