import type { MetadataRoute } from "next";
import {
  AI_TRAINING_BOTS,
  ALLOW_AI_TRAINING,
} from "@/constants/seo";
import { SITE_URL } from "@/constants/site";

const SEARCH_AND_ASSISTANT_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Claude-SearchBot",
  "Claude-User",
  "Googlebot",
  "Bingbot",
  "Applebot",
];

export default function robots(): MetadataRoute.Robots {
  const rules: NonNullable<MetadataRoute.Robots["rules"]> = [
    { userAgent: "*", allow: "/", disallow: "/api/" },
    { userAgent: SEARCH_AND_ASSISTANT_BOTS, allow: "/" },
  ];

  // Training crawlers follow the default allow unless explicitly opted out here.
  if (!ALLOW_AI_TRAINING) {
    rules.push(
      ...AI_TRAINING_BOTS.map((userAgent) => ({
        userAgent,
        disallow: "/",
      })),
    );
  }

  return {
    rules,
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: new URL(SITE_URL).host,
  };
}
