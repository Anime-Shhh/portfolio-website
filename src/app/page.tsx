import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import ProjectCarousel from "@/components/ProjectCarousel";
import TechSkills from "@/components/TechSkills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Experience />
      <ProjectCarousel />
      <TechSkills />
      <Contact />
    </main>
  );
}
