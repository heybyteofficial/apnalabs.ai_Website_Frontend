import { siteConfig } from "@/config/site";

const routes = [
  { path: "", priority: 1 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms-of-service", priority: 0.3 },
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
