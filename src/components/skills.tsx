import { Braces, BrainCircuit, Database, PanelsTopLeft, Wrench } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const icons = [Braces, PanelsTopLeft, Database, BrainCircuit, Wrench];

export function Skills() {
  return (
    <section className="section section-muted" id="skills">
      <div className="container">
        <Reveal><SectionHeading index="04" eyebrow="MY TOOLKIT" title="Technologies I&apos;ve used to build and test software." description="A resume-based snapshot of programming languages, frameworks, data tools, AI libraries, and engineering practices." /></Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={group.title} delay={index * 0.06}>
                <article className="skill-card">
                  <div className="skill-card-heading"><span className="skill-icon"><Icon size={19} /></span><span>0{index + 1}</span></div>
                  <h3>{group.title}</h3>
                  <div className="skill-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="skills-footnote">The list reflects technologies and tools included in my resume. My depth of experience varies by technology.</p>
      </div>
    </section>
  );
}
