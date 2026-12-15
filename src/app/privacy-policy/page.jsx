import { footerMeta, footerSocials } from "@/config/footer";
import { pageMeta } from "@/config/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "Privacy Policy for apnalabs.ai, a brand of Lakve Technologies Private Limited.",
  path: "/privacy-policy",
});

export default function Page() {
  const phone = footerSocials[0];
  const email = footerSocials[1];

  return (
    <article className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-20">
      <h1 className="text-4xl leading-tight sm:text-5xl">Privacy Policy</h1>
      <p className="mt-6 font-sans text-base leading-relaxed text-muted">{footerMeta.brandLine}</p>
      <p className="mt-4 font-sans text-base leading-relaxed text-muted">
        Questions about this policy can go to{" "}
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
