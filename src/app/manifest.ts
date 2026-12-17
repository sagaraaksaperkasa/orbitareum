import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_THEME_COLOR } from "@/constants/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    start_url: "/",
    display: "standalone",
    theme_color: SITE_THEME_COLOR,
    background_color: SITE_THEME_COLOR,
    lang: "id",
  };
}
