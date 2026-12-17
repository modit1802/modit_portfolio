import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/portfolio";
import { CompanyLogo } from "@/components/company-logo";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section className="section section-muted" id="experience">
      <div className="container">
        <Reveal><SectionHeading index="02" eyebrow="WHERE I&apos;VE WORKED" title="Experience that shaped how I build." description="Three internships across network software, full-stack product development, and applied AI." /></Reveal>
        <div className="experience-list">
          {experience.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.08}>
              <article className="experience-card">
                <CompanyLogo company={item.company} />
                <div className="experience-main">
                  <div className="experience-meta"><span>{item.period}</span><span className="meta-dot" /><span>{item.location}</span></div>
                  <h3>{item.role}</h3>
                  <div className="experience-company">{item.company}</div>
                  <p>{item.summary}</p>
                  <ul className="check-list">
                    {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <div className="tag-row">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                  <Link href={item.project} className="text-link experience-project-link">View related case study <ArrowUpRight size={15} /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
