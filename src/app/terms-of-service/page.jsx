import { footerMeta, footerSocials } from "@/config/footer";
import { pageMeta } from "@/config/site";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "Terms of Service for apnalabs.ai, a brand of Lakve Technologies Private Limited.",
  path: "/terms-of-service",
});

export default function Page() {
  const phone = footerSocials[0];
  const email = footerSocials[1];

  return (
    <article className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-20">
      <h1 className="text-4xl leading-tight sm:text-5xl">Terms of Service</h1>
      <p className="mt-6 font-sans text-base leading-relaxed text-muted">{footerMeta.brandLine}</p>
      <p className="mt-4 font-sans text-base leading-relaxed text-muted">{footerMeta.copyright}</p>
      <p className="mt-4 font-sans text-base leading-relaxed text-muted">
        Questions about these terms can go to{" "}
        <a className="text-ink underline" href={email.href}>
          {email.label}
        </a>{" "}
        or{" "}
        <a className="text-ink underline" href={phone.href}>
          {phone.label}
        </a>
        .
      </p>
    </article>
  );
}
