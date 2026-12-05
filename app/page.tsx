import { Hero } from "@/components/hero";
import { Experience } from "@/components/experience";
import { Publications } from "@/components/publications";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Experience />
      <Publications />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}