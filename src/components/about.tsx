import { ArrowRight, BookOpen, BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/data/portfolio";

const facts = [
  { icon: GraduationCap, label: "Education", value: "B.Tech + M.Tech · CSE", detail: "JIIT Noida · 2021–2026" },
  { icon: BriefcaseBusiness, label: "Experience", value: "3 internships", detail: "Ciena · MeasurePM · JIIT CoE-AI" },
  { icon: BookOpen, label: "CGPA", value: "8.13 / 10", detail: "Dual Degree graduate" },
  { icon: MapPin, label: "Location", value: "Noida, India", detail: "Open to engineering opportunities" },
];

export function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container">
        <Reveal><SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title="Curious by default. Engineer by choice." description="I like understanding how products work end to end — and finding practical ways to make them better." /></Reveal>
        <div className="about-layout">
          <Reveal className="about-intro">
            <p className="about-lead">I work across <span>software development</span>, <span>quality engineering</span>, and <span>applied AI</span>.</p>
            <p className="body-copy">I&apos;m a Computer Science graduate with a Dual Degree (B.Tech + M.Tech) from Jaypee Institute of Information Technology, Noida. Across three internships, I&apos;ve written Python automation, developed C#/.NET REST APIs, built Flutter and React experiences, and worked with Transformer-based NLP models.</p>
            <p className="body-copy">I enjoy moving between building features and testing how they behave. I&apos;m especially interested in reliable software, automation that removes repetitive work, and practical AI applications.</p>
            <div className="about-process">
              <span className="about-process-label">MY APPROACH</span>
              <div className="about-process-steps">
                <span>Build</span><ArrowRight size={14} aria-hidden="true" />
                <span>Test</span><ArrowRight size={14} aria-hidden="true" />
                <span>Improve</span>
              </div>
            </div>
            <div className="education-strip">
              <span className="education-icon"><GraduationCap size={18} /></span>
              <div><strong>{education.institution}</strong><span>{education.degree}</span></div>
              <b>{education.score}</b>
            </div>
          </Reveal>
          <div className="fact-grid">
            {facts.map((fact, index) => {
              const Icon = fact.icon;
              return (
                <Reveal
                  key={fact.label}
                  delay={index * 0.06}
                  className={`fact-card${fact.label === "Experience" ? " fact-card-featured" : ""}`}
                >
                  <div className="fact-icon"><Icon size={18} /></div>
                  <span className="fact-label">{fact.label}</span>
                  <strong>{fact.value}</strong>
                  <small>{fact.detail}</small>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
