import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "@/components/social-icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/#top" className="footer-brand">M<span>.</span></Link>
        <p>Designed & built with intention. © {new Date().getFullYear()} {siteConfig.name}.</p>
        <div className="footer-links">
          <a href={siteConfig.githubUrl} aria-label="GitHub" target="_blank" rel="noreferrer"><GithubIcon size={17} /></a>
          <a href={siteConfig.linkedinUrl} aria-label="LinkedIn" target="_blank" rel="noreferrer"><LinkedinIcon size={17} /></a>
          <a href="#top" aria-label="Back to top"><ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
