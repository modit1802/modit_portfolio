import { ArrowUpRight, Palette, Users } from "lucide-react";
import { leadership } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Leadership() {
  return (
    <section className="section" id="leadership">
      <div className="container">
        <Reveal><SectionHeading index="07" eyebrow="LEADERSHIP & COLLABORATION" title="Good work is a team effort." description="An experience beyond technical project work." /></Reveal>
        <Reveal>
          <article className="leadership-card">
            <div className="leadership-mark"><Palette size={23} /></div>
            <div className="leadership-copy">
              <span className="leadership-period">{leadership.period}</span>
              <h3>{leadership.role}</h3>
              <p className="leadership-org">{leadership.organisation}</p>
              <p>{leadership.description}</p>
            </div>
            <div className="leadership-stat"><Users size={18} /><strong>5</strong><span>team members led</span></div>
            <ArrowUpRight className="leadership-arrow" size={18} />
          </article>
        </Reveal>
      </div>
    </section>
  );
}
