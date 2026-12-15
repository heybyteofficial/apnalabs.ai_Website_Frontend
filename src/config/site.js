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
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hi@heybyte.in",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 99638 48414",
  whatsappUrl:
    "https://wa.me/919963848414?text=Hi%2C%20interested%20in%20your%20software%20services.%20Free%20for%20a%20quick%20call%3F",
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/heybyte/",
    youtube: "https://youtube.com/@heybyte",
    twitter: "https://twitter.com/heybyte",
    instagram: "https://www.instagram.com/heybyteofficial",
  },
  twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE || "@heybyte",
  officeLocations: [
    {
      city: "RAJAMAHENDRAVARAM",
      address:
        "D.No - 79, 04R, 16, Smalamma Temple Area, Syamala Nagar, Postal Colony, Gandhipuram, Rajamahendravaram, Andhra Pradesh 533103",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=17.0005,81.8040",
    },
  ],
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
