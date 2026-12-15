import { Josefin_Sans, Poppins } from "next/font/google";
import { organizationSchema, siteConfig, websiteSchema } from "@/config/site";
import SiteHeader from "@/components/SiteHeader";
import { cssVariables } from "@/theme";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-josefin",
  display: "swap",
});

const ogImage = {
  url: siteConfig.ogImage,
  alt: siteConfig.name,
};

const twitter = {
  card: "summary_large_image",
  title: siteConfig.title,
  description: siteConfig.description,
  images: [ogImage],
};

if (siteConfig.twitterHandle) {
  twitter.site = siteConfig.twitterHandle;
  twitter.creator = siteConfig.twitterHandle;
}

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: siteConfig.logo }],
    shortcut: siteConfig.logo,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImage],
  },
  twitter,
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: siteConfig.themeColor,
};

function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }) {
  return (
    <html
      lang={siteConfig.locale}
      style={cssVariables}
      className={`${poppins.variable} ${josefin.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema) }}
        />
      </head>
      <body className="min-h-full bg-paper text-ink">
        <SiteHeader />
        <main id="content">{children}</main>
      </body>
    </html>
  );
}
