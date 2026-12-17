"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/social-icons";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-glow" aria-hidden="true" />
            <div className="contact-content">
              <div className="section-index"><span>08</span><i /> WHAT&apos;S NEXT?</div>
              <h2>Have something<br /><span>interesting in mind?</span></h2>
              <p>For software engineering roles, QA automation opportunities, research discussions, or projects worth building, feel free to reach out.</p>
              <div className="contact-actions">
                <a className="button button-primary" href={`mailto:${siteConfig.email}`}>Email me <Send size={15} /></a>
                <a className="button button-ghost" href={siteConfig.resumePath} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={15} /></a>
                <button className="copy-email-button" type="button" onClick={copyEmail} aria-live="polite">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Email copied" : "Copy email"}
                </button>
              </div>
              <div className="contact-socials">
                <a href={`mailto:${siteConfig.email}`}><Mail size={16} /> {siteConfig.email}</a>
                <a href={`tel:${siteConfig.phoneHref}`}><Phone size={15} /> {siteConfig.phone}</a>
                <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer"><GithubIcon size={16} /> GitHub</a>
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noreferrer"><LinkedinIcon size={16} /> LinkedIn</a>
              </div>
            </div>
            <div className="contact-decoration"><span>LET&apos;S CONNECT</span><ArrowUpRight size={48} strokeWidth={1} /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
