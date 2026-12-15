import { colors } from "@/theme";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://apnalabs.ai").replace(/\/$/, "");

export const siteConfig = {
  name: "Apna Labs",
  shortName: "Apna Labs",
  title: "Apna Labs — An engineering studio for applied AI",
  description:
    "Apna Labs is an engineering studio. We shape models for one job, build the software around them, and leave the system with you.",
  keywords: [
    "Apna Labs",
    "apnalabs.ai",
    "AI engineering",
    "applied AI",
    "language models",
    "software studio",
  ],
  url: siteUrl,
  locale: "en",
  themeColor: colors.paper,
  ogImage: "/og-image.jpg",
  logo: "/favicon.ico",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@apnalabs.ai",
  whatsappUrl:
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    "https://wa.me/?text=Hi%2C%20I%27d%20like%20to%20talk%20with%20Apna%20Labs.",
  twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE || "",
  googleAnalyticsId: process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || "",
};

export function pageMeta({ title, description, path }) {
  const image = { url: siteConfig.ogImage, alt: siteConfig.name };
  const twitter = {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  };

  if (siteConfig.twitterHandle) {
    twitter.site = siteConfig.twitterHandle;
    twitter.creator = siteConfig.twitterHandle;
  }

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images: [image],
    },
    twitter,
  };
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  inLanguage: siteConfig.locale,
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}${siteConfig.logo}`,
  description: siteConfig.description,
  email: siteConfig.email,
};
