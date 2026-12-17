import type { MetadataRoute } from "next";
import { services } from "@/constants/services";
import { SITE_URL } from "@/constants/site";

const routes: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [{ path: "/", changeFrequency: "monthly", priority: 1 }];

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes = services.flatMap((service) =>
    service.kind === "layanan" && service.publicPath
      ? [
          {
            path: service.publicPath,
            changeFrequency: "monthly" as const,
            priority: 0.8,
          },
        ]
      : [],
  );
  const lastModified = new Date();

  return [...routes, ...serviceRoutes].map((route) => ({
    url: new URL(route.path, `${SITE_URL}/`).toString(),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
