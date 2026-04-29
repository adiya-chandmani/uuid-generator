import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact page for the UUID generator website.",
};

export default function ContactPage() {
  return (
    <section className="card prose-page">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h1>Contact</h1>
      </div>
      <p>
        For feedback, corrections, or partnership questions, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
      <p>
        If you plan to launch this site publicly, replace the placeholder contact email in <code>src/lib/site.ts</code> before deployment.
      </p>
    </section>
  );
}
