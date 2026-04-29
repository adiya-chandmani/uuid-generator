import type { Metadata } from "next";
import { Converter } from "@/components/converter";
import { faqs, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free UUID Generator",
  description:
    "Generate random UUID v4 values online with batch output, one-click copy, and a fast mobile-friendly interface.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: siteConfig.name,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  description: siteConfig.description,
  url: siteConfig.url,
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">UUIDs without friction</p>
          <h1>Free UUID generator for clean random v4 IDs</h1>
          <p className="lede">
            Generate UUIDs for apps, databases, APIs, QA workflows, and internal tools in seconds without sending your data anywhere.
          </p>
          <div className="hero-points" role="list" aria-label="Tool benefits">
            <span role="listitem">Bulk UUID output</span>
            <span role="listitem">One-click copy</span>
            <span role="listitem">Works on mobile</span>
          </div>
        </div>
      </section>

      <Converter />

      <section className="grid two-up">
        <article className="card">
          <div className="section-heading">
            <p className="eyebrow">Why people search for this</p>
            <h2>Useful for development, testing, and data imports</h2>
          </div>
          <p>
            UUID generator searches stay popular because developers and operators regularly need safe unique identifiers for records, sessions, request tracing, mock data, and backend workflows.
          </p>
        </article>
        <article className="card">
          <div className="section-heading">
            <p className="eyebrow">Popular use cases</p>
            <h2>Common UUID tasks</h2>
          </div>
          <ul className="bullet-list">
            <li>Create unique IDs for database rows and document stores</li>
            <li>Generate sample data for testing and staging environments</li>
            <li>Assign reference IDs to API payloads or event logs</li>
            <li>Copy batches of UUIDs for spreadsheets or CSV imports</li>
          </ul>
        </article>
      </section>

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">FAQ</p>
          <h2>UUID generator questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
