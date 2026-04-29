"use client";

import { useMemo, useState } from "react";

function generateUuid() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = Math.floor(Math.random() * 16);
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

export function Converter() {
  const [count, setCount] = useState("5");
  const [uppercase, setUppercase] = useState(false);
  const [copied, setCopied] = useState<string>("");
  const [refreshKey, setRefreshKey] = useState(0);

  const total = Math.min(50, Math.max(1, Number(count) || 1));

  const uuids = useMemo(() => {
    return Array.from({ length: total }, () => {
      const value = generateUuid();
      return uppercase ? value.toUpperCase() : value;
    });
  }, [refreshKey, total, uppercase]);

  async function copyText(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("Copy failed");
    }
  }

  return (
    <section className="card converter" aria-labelledby="converter-heading">
      <div className="section-heading">
        <p className="eyebrow">Free developer tool</p>
        <h2 id="converter-heading">Generate random UUIDs instantly</h2>
        <p>
          Create one or many UUID v4 values for databases, APIs, test fixtures,
          user records, and internal tools right in your browser.
        </p>
      </div>

      <div className="converter-grid uuid-grid">
        <label>
          Number of UUIDs
          <input
            type="number"
            min="1"
            max="50"
            step="1"
            value={count}
            onChange={(event) => setCount(event.target.value)}
            aria-describedby="uuid-count-help"
          />
          <span id="uuid-count-help" className="status">Choose 1 to 50 UUIDs per batch.</span>
        </label>

        <label className="toggle">
          <span>Formatting</span>
          <button
            type="button"
            className="toggle-button"
            aria-pressed={uppercase}
            onClick={() => setUppercase((current) => !current)}
          >
            {uppercase ? "Uppercase UUIDs" : "Lowercase UUIDs"}
          </button>
        </label>

        <label className="toggle">
          <span>Actions</span>
          <button type="button" className="toggle-button" onClick={() => setRefreshKey((value) => value + 1)}>
            Generate new batch
          </button>
        </label>
      </div>

      <div className="result" aria-live="polite">
        <strong>{total} UUID{total === 1 ? "" : "s"} ready</strong>
        <p>{copied ? `${copied} copied.` : "Copy any single UUID or copy the full batch below."}</p>
      </div>

      <div className="batch-actions">
        <button type="button" className="primary-button" onClick={() => copyText(uuids.join("\n"), "Batch")}>Copy batch</button>
        <button type="button" className="secondary-button" onClick={() => setRefreshKey((value) => value + 1)}>Refresh UUIDs</button>
      </div>

      <ol className="uuid-list" aria-label="Generated UUID list">
        {uuids.map((uuid, index) => (
          <li key={`${uuid}-${index}`} className="uuid-item">
            <code>{uuid}</code>
            <button type="button" className="secondary-button" onClick={() => copyText(uuid, `UUID ${index + 1}`)}>
              Copy
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
