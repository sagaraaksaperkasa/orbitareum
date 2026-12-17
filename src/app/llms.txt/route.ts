import {
  CONTACT_EMAIL,
  CONTACT_HOURS,
  WHATSAPP_NUMBER,
} from "@/constants/contact";
import { steps } from "@/constants/howItWorks";
import { services } from "@/constants/services";
import { defaultDescription } from "@/constants/seo";
import {
  SERVICE_AREA,
  SITE_NAME,
  SITE_URL,
} from "@/constants/site";

// llms.txt is optional and its impact is unproven; it provides AI agents a clean site summary.
export function GET(): Response {
  const serviceLines = services
    .filter((service) => service.kind === "layanan")
    .map((service) => `- **${service.title}:** ${service.description}`)
    .join("\n");
  const workLines = steps
    .map((step) => `${step.number}. **${step.title}:** ${step.description}`)
    .join("\n");

  const content = [
    `# ${SITE_NAME}`,
    "",
    `> ${defaultDescription}`,
    "",
    "## Layanan",
    "",
    serviceLines,
    "",
    "## Cara kerja",
    "",
    workLines,
    "",
    "## Kontak",
    "",
    `- Email: ${CONTACT_EMAIL}`,
    `- WhatsApp: +${WHATSAPP_NUMBER}`,
    `- Jam kerja: ${CONTACT_HOURS.label}`,
    `- Wilayah layanan: ${SERVICE_AREA}`,
    "",
    "## Tautan penting",
    "",
    `- Beranda: ${SITE_URL}`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
