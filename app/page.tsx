import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Projects } from "@/components/home/projects/Projects";
import { Skills } from "@/components/home/Skills";
import { StatsStrip } from "@/components/home/StatsStrip";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionController } from "@/components/motion/MotionController";
import { pageRoot } from "@/components/motion/attributes";

export default function HomePage() {
  return (
    <div {...pageRoot}>
      <SiteHeader current="home" />
      <main>
        <Hero />
        <StatsStrip />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <MotionController />
    </div>
  );
}
