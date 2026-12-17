import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Research } from "@/components/research";
import { Publications } from "@/components/publications";
import { Leadership } from "@/components/leadership";
import { Contact } from "@/components/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Research />
      <Publications />
      <Leadership />
      <Contact />
    </>
  );
}
