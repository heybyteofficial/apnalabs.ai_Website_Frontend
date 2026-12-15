import FooterSection from "@/components/FooterSection";
import { pageMeta } from "@/config/site";
import ContactHero from "./ContactHero";
import ContactSection from "./ContactSection";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Get in touch with Apna Labs to discuss your software, mobile, web, or cloud engineering project.",
  path: "/contact-us",
});

export default function ContactPage() {
  return (
    <div className="bg-paper text-ink">
      <ContactHero />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
