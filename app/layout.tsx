import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abubakar Ibrahim — Full Stack Engineer",
  description: "Full Stack Engineer specializing in scalable web applications and developer tooling.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="noise-bg">{children}</body>
    </html>
  );
}
