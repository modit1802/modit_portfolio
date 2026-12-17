"use client";

import { CompanyLogo } from "@/components/company-logo";
import { useRef, type MouseEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, Phone, Terminal } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/social-icons";

export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);

  function handleVisualMove(event: MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const visual = visualRef.current;
    if (!visual) return;
    const bounds = visual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    visual.style.setProperty("--tilt-x", `${y * -5}deg`);
    visual.style.setProperty("--tilt-y", `${x * 7}deg`);
  }

  function resetVisual() {
    visualRef.current?.style.setProperty("--tilt-x", "0deg");
    visualRef.current?.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <section className="hero-section" id="top">
      <div className="hero-grid-glow" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <Reveal>
            <div className="eyebrow-pill"><span className="status-dot" /> SOFTWARE ENGINEER <span className="eyebrow-separator">/</span> QA AUTOMATION <span className="eyebrow-separator">/</span> AI RESEARCH</div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1>Building software.<br /><span>Making it dependable.</span></h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="hero-description">
              I&apos;m <strong>Modit Grover</strong>, a Computer Science graduate from JIIT Noida. I&apos;ve worked across Python automation, C#/.NET APIs, web and mobile applications, and applied AI — with a focus on solving practical engineering problems.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="hero-ctas">
              <a href="#work" className="button button-primary">Explore my work <ArrowRight size={16} /></a>
              <a href={siteConfig.resumePath} className="button button-ghost" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16} /></a>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="hero-socials">
              <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer"><GithubIcon size={16} /> GitHub</a>
              <a href={siteConfig.linkedinUrl} target="_blank" rel="noreferrer"><LinkedinIcon size={16} /> LinkedIn</a>
              <a href={`mailto:${siteConfig.email}`}><Mail size={16} /> Email</a>
              <a href={`tel:${siteConfig.phoneHref}`}><Phone size={15} /> Phone</a>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-visual-wrap" delay={0.18}>
          <div
            ref={visualRef}
            className="hero-visual"
            onMouseMove={handleVisualMove}
            onMouseLeave={resetVisual}
          >
            <div className="visual-topbar">
              <div className="window-dots"><i /><i /><i /></div>
              <span>modit@portfolio: ~</span>
              <Terminal size={15} />
            </div>
            <div className="terminal-content">
              <div className="terminal-line"><span className="terminal-muted">01</span><span className="terminal-prompt">$</span> whoami</div>
              <div className="terminal-output">modit-grover<span className="terminal-cursor">_</span></div>
              <div className="terminal-line terminal-gap"><span className="terminal-muted">02</span><span className="terminal-prompt">$</span> focus --areas</div>
              <div className="terminal-tags">
                <span>software-engineering</span><span>qa-automation</span><span>ai-research</span>
              </div>
              <div className="terminal-line terminal-gap"><span className="terminal-muted">03</span><span className="terminal-prompt">$</span> stack --core</div>
              <div className="terminal-tags terminal-tags-secondary">
                <span>Python</span><span>C# / .NET</span><span>JavaScript</span><span>SQL</span>
              </div>
              <div className="terminal-line terminal-gap"><span className="terminal-muted">04</span><span className="terminal-prompt">$</span> status</div>
              <div className="terminal-status"><span className="status-dot" /> Curious, collaborative, and always learning.</div>
            </div>
            <div className="visual-bottom">
              <div className="visual-bottom-icon"><Terminal size={17} /></div>
              <div><span>Engineering mindset</span><strong>Build · Test · Improve</strong></div>
              <ArrowUpRight size={17} />
            </div>
            <div className="floating-code floating-code-one">{`{ reliability: true }`}</div>
            <div className="floating-code floating-code-two">Python / .NET / React</div>
          </div>
        </Reveal>
      </div>
      <div className="container worked-at">
        <p>Where I&apos;ve worked</p>
        {[["Ciena India", "Ciena"], ["Measure Practice Management", "Measure"], ["CoE AI, JIIT Noida", "JIIT"]].map(([name, key]) => (
          <a href="#experience" key={key}><CompanyLogo company={key} />{name}</a>
        ))}
      </div>
      <div className="container hero-bottom-row">
        <span>NOIDA, INDIA <i /> COMPUTER SCIENCE · JIIT 2026</span>
        <a href="#about">SCROLL TO EXPLORE <ArrowDown size={13} /></a>
      </div>
    </section>
  );
}
