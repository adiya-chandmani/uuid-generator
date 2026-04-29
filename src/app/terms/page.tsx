import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for the UUID generator website.",
};

export default function TermsPage() {
  return (
    <section className="card prose-page">
      <div className="section-heading">
        <p className="eyebrow">Terms</p>
        <h1>Terms of Service</h1>
      </div>
      <p>
        This tool is provided for general informational and utility use only.
        While UUIDs are generated using standard browser capabilities, you should
        validate production requirements within your own systems.
      </p>
      <p>
        By using this website, you agree that the site owner is not responsible for
        losses resulting from reliance on generated values, formatting preferences,
        or downstream implementation decisions.
      </p>
    </section>
  );
}
