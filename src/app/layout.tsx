import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.role}`,
  description: "Portfolio of Modit Grover: software engineering, QA automation, backend and mobile development, and applied AI research.",
  applicationName: "Modit Grover Portfolio",
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: ["Modit Grover", "Software Engineer", "QA Automation", "Python", "C#", ".NET", "REST APIs", "AI Research", "JIIT"],
  openGraph: {
    title: `${siteConfig.name} — Software Engineer | QA Automation | AI Research`,
    description: "Building software, automating workflows, and exploring applied AI.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080b08" },
    { media: "(prefers-color-scheme: light)", color: "#edf3e8" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <SiteNav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
