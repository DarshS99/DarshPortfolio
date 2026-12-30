import Hero from "@/components/Hero";
import Projects, { OtherProjects } from "@/components/Projects";
import Manufacturing from "@/components/Manufacturing";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <main id="work">
        <Projects />
        <Manufacturing />
        <OtherProjects />
      </main>
      <Contact />
    </>
  );
}
