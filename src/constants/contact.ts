import { createElement, type ReactNode } from "react";
import type { AccentColor } from "@/constants/services";
import {
  ContactIcon,
  type ContactIconType,
} from "@/components/sections/Contact/ContactIcon";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contactLinks";

export interface ContactChannel {
  id: "whatsapp" | "email";
  title: string;
  detail: string;
  description: string;
  actionLabel: string;
  accent: AccentColor;
  icon: ReactNode;
  href: string;
  external: boolean;
}

export const WHATSAPP_NUMBER = "6281293181810"; // TODO: Ganti hanya jika nomor WhatsApp resmi berubah.
export const CONTACT_EMAIL = "info@orbitareum.com"; // TODO: Ganti hanya jika email kontak resmi berubah.
export const WHATSAPP_DEFAULT_MESSAGE =
  "Halo Orbitareum, saya ingin berkonsultasi tentang kebutuhan IT perusahaan kami.";
export const EMAIL_DEFAULT_SUBJECT = "Permintaan penawaran / brief proyek";
export const CONTACT_HOURS = {
  label: "Senin–Jumat 08:00–17:00 WIB",
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "08:00",
  closes: "17:00",
} as const;

export const contactHeading = "Hubungi tim kami.";
export const contactSubheading = "Pilih kanal yang paling sesuai.";

export const contactCopy = {
  externalChannelLabel: (actionLabel: string) => `${actionLabel} (tab baru)`,
  whatsappCtaAriaLabel: "Tulis Pesan (membuka tab baru)",
};

function contactIcon(type: ContactIconType): ReactNode {
  return createElement(ContactIcon, { type });
}

export const channels: ContactChannel[] = [
  {
    id: "whatsapp",
    title: "WhatsApp",
    detail: "Hari kerja 08:00–17:00 WIB",
    description: "Untuk diskusi cepat dan laporan gangguan.",
    actionLabel: "Buka WhatsApp",
    accent: "green",
    icon: contactIcon("message"),
    href: buildWhatsAppUrl(),
    external: true,
  },
  {
    id: "email",
    title: "Email",
    detail: CONTACT_EMAIL,
    description: "Untuk brief proyek dan permintaan penawaran.",
    actionLabel: "Kirim Email",
    accent: "slate",
    icon: contactIcon("email"),
    href: buildMailtoUrl(),
    external: false,
  },
];

export const contactCta = {
  icon: contactIcon("message"),
  heading: "Mulai dari satu pesan.",
  subheading: "Ceritakan kebutuhan Anda, kami siapkan langkah berikutnya.",
  primaryLabel: "Tulis Pesan",
  primaryHref: buildWhatsAppUrl(),
  secondaryLabel: "Lihat Layanan",
  secondaryHref: "#layanan",
};
