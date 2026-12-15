import { siteConfig } from "@/config/site";
import { colors } from "@/theme";

export default function manifest() {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: colors.paper,
    theme_color: colors.paper,
    lang: siteConfig.locale,
  };
}
