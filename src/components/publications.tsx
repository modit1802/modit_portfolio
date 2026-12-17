import { ArrowUpRight, BookOpenText } from "lucide-react";
import { publications } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Publications() {
  return (
    <section className="section section-muted" id="publications">
      <div className="container">
        <Reveal><SectionHeading index="06" eyebrow="PUBLICATIONS" title="Research contributions." description="Co-authored conference publications listed in my resume." /></Reveal>
        <div className="publication-list">
          {publications.map((publication, index) => (
            <Reveal key={publication.title} delay={index * 0.08}>
              <article className="publication-card">
                <div className="publication-icon"><BookOpenText size={20} /></div>
                <div className="publication-main">
                  <span className="publication-meta">{publication.detail} <i /> {publication.venue} · {publication.year}</span>
                  <h3>{publication.title}</h3>
                </div>
                <ArrowUpRight className="publication-arrow" size={19} />
              </article>
            </Reveal>
          ))}
        </div>
        <p className="skills-footnote">Publication titles and venues are reproduced from the resume. DOI and paper links can be added when verified.</p>
      </div>
    </section>
  );
}
