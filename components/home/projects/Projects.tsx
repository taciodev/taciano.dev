import { reveal } from "@/components/motion/attributes";
import { Section, SectionTitle } from "@/components/ui/Section";
import { compactProject, featuredProject, projectCards, sectionIds } from "@/lib/content";
import { CompactProjectCard } from "./CompactProjectCard";
import { FeaturedProjectCard } from "./FeaturedProjectCard";
import { ProjectCard } from "./ProjectCard";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <Section id={sectionIds.projects} index="04" label="projetos" bordered spacing="compact">
      <SectionTitle spaced>Quatro casos de produção.</SectionTitle>
      <FeaturedProjectCard project={featuredProject} />
      <div className={styles.grid}>
        {projectCards.map((project, i) => (
          <ProjectCard key={project.label} project={project} {...reveal(i * 100)} />
        ))}
      </div>
      <CompactProjectCard project={compactProject} />
    </Section>
  );
}
