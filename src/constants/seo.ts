import { heroContent } from "@/constants/hero";
import { PRIMARY_CITY, SITE_NAME } from "@/constants/site";

export const defaultTitle =
  "Orbitareum | Partner IT untuk Software, Infrastruktur, IT Support & Integrasi Sistem";
export const titleTemplate = "%s | Orbitareum";
export const defaultDescription =
  "Orbitareum adalah partner IT satu pintu untuk perusahaan kecil hingga korporasi: software development, IT infrastructure, IT support, dan system integration.";

const baseKeywords = [
  "jasa IT perusahaan",
  "IT support",
  "software development",
  "IT infrastructure",
  "system integration",
  "integrasi ERP",
  "partner IT",
  "managed IT services",
];

const cityIsConfigured = !PRIMARY_CITY.startsWith("TODO:");

export const keywords = [
  ...baseKeywords,
  ...(cityIsConfigured
    ? baseKeywords.map((keyword) => `${keyword} ${PRIMARY_CITY}`)
    : []),
];

export const AI_TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
] as const;

export const ALLOW_AI_TRAINING = true;

export const ogImageHeadline = heroContent.headlineLines
  .map((line) => line.map((part) => part.text).join(""))
  .join(" ");
export const ogImageAlt = `${SITE_NAME} — ${ogImageHeadline}`;

export const ogImageColors = {
  background: "#0A0A0B",
  blueGlow: "#7D8BFF",
  purpleGlow: "#8B5CF6",
  text: "#FFFFFF",
};
