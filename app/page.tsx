import { Hero } from "@/components/hero";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Activities } from "@/components/activities";
import { Publications } from "@/components/publications";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Resume } from "@/components/resume";
import { Contact } from "@/components/contact";
import { ScrollRail } from "@/components/scroll-rail";

export default function Home() {
  return (
    <>
      <ScrollRail />
      <main id="main-content">
        <Hero />
        <Education />
        <Experience />
        <Activities />
        <Publications />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </main>
    </>
  );
}
