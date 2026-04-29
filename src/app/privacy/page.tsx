import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the UUID generator website.",
};

export default function PrivacyPage() {
  return (
    <section className="card prose-page">
      <div className="section-heading">
        <p className="eyebrow">Privacy</p>
        <h1>Privacy Policy</h1>
      </div>
      <p>We do not require account creation and we do not sell personal information.</p>
      <p>
        UUID generation happens in your browser. We do not need to store the values
        you create in order for the tool to work.
      </p>
      <p>
        Basic analytics or hosting logs may collect limited technical data such as
        browser type, device type, and approximate location for performance and
        security purposes.
      </p>
    </section>
  );
}
