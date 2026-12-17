import { CONTACT_EMAIL } from "@/constants/contact";
import { services } from "@/constants/services";
import { BRAND_NAME } from "@/constants/site";
import { buildMailtoUrl, buildWhatsAppUrl, formatWhatsAppDisplay } from "@/lib/contactLinks";

export interface FooterLink {
  id: string;
  label: string;
  href: string;
  type: "anchor" | "service" | "whatsapp" | "email" | "text" | "external";
  serviceId?: string;
}

export interface FooterColumnData {
  id: string;
  title: string;
  links: FooterLink[];
}

export const COMPANY_ADDRESS =
  "Kavling 24, JI. Radin Inten II No.2, RT.2/RW.7, Duren Sawit, Kec. Duren Sawit, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13440";
export const COMPANY_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_ADDRESS)}`;

const serviceColumn: FooterColumnData = {
  id: "services",
  title: "LAYANAN",
  links: services.map((service) => ({
    id: service.id,
    label: service.title,
    href: "#layanan",
    type: "service",
    serviceId: service.id,
  })),
};

const companyColumn: FooterColumnData = {
  id: "company",
  title: "PERUSAHAAN",
  links: [
    // TODO: Ubah ke #tentang saat section Tentang Kami dibuat.
    { id: "about", label: "Tentang Kami", href: "#beranda", type: "anchor" },
    { id: "how-it-works", label: "Cara Kerja", href: "#cara-kerja", type: "anchor" },
    { id: "testimonials", label: "Testimoni", href: "#testimoni", type: "anchor" },
  ],
};

const contactColumn: FooterColumnData = {
  id: "contact",
  title: "KONTAK",
  links: [
    {
      id: "whatsapp",
      label: formatWhatsAppDisplay(),
      href: buildWhatsAppUrl(),
      type: "whatsapp",
    },
    {
      id: "email",
      label: CONTACT_EMAIL,
      href: buildMailtoUrl(),
      type: "email",
    },
    {
      id: "address",
      label: COMPANY_ADDRESS,
      href: COMPANY_MAPS_URL,
      type: COMPANY_MAPS_URL ? "external" : "text",
    },
  ],
};

export const footerColumns = [serviceColumn, companyColumn, contactColumn];
export const footerMeta = ["99.9", "12:00", "AC280", "12800", "00000", "50380"];
export const footerCopy = {
  homeLabel: `${BRAND_NAME}, kembali ke beranda`,
  copyright: "Semua hak dilindungi.",
  newTabLabel: (label: string) => `${label} (membuka tab baru)`,
};
