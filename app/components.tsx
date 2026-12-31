import Link from "next/link";
import type { ReactNode } from "react";

export function Header({ current }: { current: "Home" | "Projects" }) {
  return (
    <header>
      <Link href="/" className="brand" aria-label="KJ AI Labs home">
        <span aria-hidden="true" className="mark" />
        KJ AI Labs
      </Link>
      <nav aria-label="Main">
        <Link href="/" aria-current={current === "Home" ? "page" : undefined}>Home</Link>
        <Link href="/projects" aria-current={current === "Projects" ? "page" : undefined}>Projects</Link>
        {["Blog", "Resume", "Contact"].map(label => (
          <span role="link" aria-disabled="true" key={label}>{label}</span>
        ))}
      </nav>
    </header>
  );
}

export function Illustration({ icon }: { icon: string }) {
  return <span aria-hidden="true" className="illustration" style={{backgroundImage: "url(/" + icon + ".webp)"}} />;
}

export function ExternalLink({ url, children }: { url: string; children: ReactNode }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
