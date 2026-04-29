import Link from "next/link";
import { siteConfig } from "@/lib/site";

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Contact", "/contact"],
] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="site-header">
        <div className="wrap nav">
          <Link href="/" className="brand">
            {siteConfig.name}
          </Link>
          <nav aria-label="Primary navigation">
            <ul>
              {navItems.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main className="wrap">{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <strong>{siteConfig.name}</strong>
            <p>{siteConfig.description}</p>
          </div>
          <div>
            <p>Built for fast conversions and search-friendly content.</p>
            <p>
              <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
