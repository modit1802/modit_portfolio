import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, HeartPulse, Network, Smartphone, Workflow } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const projectIcons = [Network, Code2, HeartPulse, Smartphone, Workflow];

export function Projects() {
  const selectedProjects = projects.filter((project) => project.featured);

  return (
    <section className="section" id="work">
      <div className="container">
        <Reveal><SectionHeading index="03" eyebrow="SELECTED WORK" title="A few things I&apos;ve built and contributed to." description="Case studies covering test automation, backend and mobile development, full-stack applications, and applied AI." /></Reveal>
        <div className="project-grid">
          {selectedProjects.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length];
            return (
              <Reveal key={project.slug} delay={(index % 2) * 0.08} className={`project-card-wrap ${index === 0 ? "project-card-featured" : ""}`}>
                <Link href={`/projects/${project.slug}`} className="project-card">
                  <div className="project-card-top">
                    <div className="project-icon"><Icon size={21} /></div>
                    <span className="project-number">{project.number} / {String(selectedProjects.length).padStart(2, "0")}</span>
                    <span className="project-link-icon"><ArrowUpRight size={18} /></span>
                  </div>
                  <div className="project-card-content">
                    <div className="project-category">{project.category}</div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <div className="project-card-footer">
                    <div className="tag-row">{project.stack.slice(0, 3).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                    <span className="project-year">{project.year}</span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
        <div className="project-bottom-note"><span>EVERY FEATURED ITEM HAS ITS OWN CASE STUDY.</span><Link href="/projects/english-to-isl-gloss">View AI internship work <ArrowRight size={15} /></Link></div>
      </div>
    </section>
  );
}
