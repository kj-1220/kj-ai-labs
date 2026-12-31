import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/libre-baskerville/latin-600.css";
import "@fontsource/libre-baskerville/latin-400.css";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-700.css";
import "./style.css";

export const metadata: Metadata = {
  title: { default: "KJ AI Labs", template: "%s | KJ AI Labs" },
  description: "Data science, artificial intelligence and applied analytics projects from KJ AI Labs.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="site">{children}</div>
      </body>
    </html>
  );
}
