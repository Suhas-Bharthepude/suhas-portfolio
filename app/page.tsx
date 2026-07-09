import { Hero } from "@/components/hero";
import { Experience } from "@/components/experience";
import { Publications } from "@/components/publications";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Experience />
      <Publications />
    </main>
  );
}