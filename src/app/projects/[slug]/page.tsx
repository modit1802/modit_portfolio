import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Lightbulb } from "lucide-react";
import { projects } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found | Modit Grover" };
  return {
    title: `${project.title} | Modit Grover`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <section className="project-detail-hero">
        <div className="container">
          <Link href="/#work" className="back-link"><ArrowLeft size={15} /> Back to portfolio</Link>
          <div className="project-detail-eyebrow"><span /> {project.category}</div>
          <h1>{project.title}</h1>
          <p className="project-detail-lead">{project.description}</p>
          <div className="project-detail-meta">
            <span>{project.year}</span>
            <span>{project.status}</span>
            <span>{project.role}</span>
          </div>
        </div>
      </section>

      <section className="section project-detail-body">
        <div className="container project-detail-layout">
          <div className="project-detail-main">
            <article className="detail-block">
              <span className="detail-label">01 / OVERVIEW</span>
              <h2>Context & contribution</h2>
              <p>{project.overview}</p>
            </article>
            <article className="detail-block">
              <span className="detail-label">02 / THE CHALLENGE</span>
              <h2>What needed attention</h2>
              <p>{project.challenge}</p>
            </article>
            <article className="detail-block">
              <span className="detail-label">03 / APPROACH</span>
              <h2>What I worked on</h2>
              <ul className="detail-list">
                {project.approach.map((item) => <li key={item}><CheckCircle2 size={17} /> <span>{item}</span></li>)}
              </ul>
            </article>
            {project.outcomes.length > 0 && (
              <article className="detail-block">
                <span className="detail-label">04 / OUTCOMES</span>
                <h2>Impact at a glance</h2>
                <div className="outcome-grid">
                  {project.outcomes.map((outcome) => (
                    <div className="outcome-card" key={outcome.value + outcome.label}>
                      <strong>{outcome.value}</strong>
                      <span>{outcome.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            )}
            <article className="detail-block">
              <span className="detail-label">05 / REFLECTION</span>
              <h2>What I learned</h2>
              <ul className="detail-list learning-list">
                {project.learnings.map((item) => <li key={item}><Lightbulb size={17} /> <span>{item}</span></li>)}
              </ul>
            </article>
            {project.note && <p className="detail-note">{project.note}</p>}
          </div>

          <aside className="project-sidebar">
            <div className="sidebar-card">
              <span className="sidebar-label">TECH STACK</span>
              <div className="sidebar-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
            <div className="sidebar-card sidebar-next">
              <span className="sidebar-label">NEXT CASE STUDY</span>
              <h3>{nextProject.title}</h3>
              <p>{nextProject.summary}</p>
              <Link href={`/projects/${nextProject.slug}`} className="text-link">Explore project <ArrowUpRight size={15} /></Link>
            </div>
            <Link href="/#contact" className="button button-primary sidebar-contact">Discuss an opportunity <ArrowRight size={15} /></Link>
          </aside>
        </div>
      </section>
    </>
  );
}
