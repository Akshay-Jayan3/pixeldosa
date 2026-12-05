import type { MetadataRoute } from "next";

const siteUrl = "https://pixeldosa.akshayjayan.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/docs", priority: 0.9 },
    { path: "/docs/components", priority: 0.9 },
    { path: "/docs/ai", priority: 0.85 },
    { path: "/docs/tokens", priority: 0.85 },
    { path: "/labs", priority: 0.8 },
    { path: "/labs/failures", priority: 0.8 },
    { path: "/labs/sound", priority: 0.8 },
    { path: "/labs/motion", priority: 0.8 },
    { path: "/changelog", priority: 0.7 },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route.priority,
  }));
}
