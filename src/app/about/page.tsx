import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn what this UUID generator does and who it helps.",
};

export default function AboutPage() {
  return (
    <section className="card prose-page">
      <div className="section-heading">
        <p className="eyebrow">About</p>
        <h1>About this UUID generator</h1>
      </div>
      <p>
        UUID Generator is a lightweight microtool built to help developers,
        analysts, testers, and technical teams create random UUID v4 values quickly.
      </p>
      <p>
        The site focuses on speed, accessibility, and practical search intent. It
        works well for coding tasks, QA workflows, CSV imports, prototyping, and
        backend operations.
      </p>
    </section>
  );
}
