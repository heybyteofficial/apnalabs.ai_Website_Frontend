import { siteConfig } from "@/config/site";

const routes = [{ path: "", priority: 1 }];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
