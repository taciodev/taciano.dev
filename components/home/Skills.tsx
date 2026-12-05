import { reveal } from "@/components/motion/attributes";
import { Section, SectionTitle } from "@/components/ui/Section";
import { TechLabel } from "@/components/ui/TechLabel";
import { sectionIds, skillGroups } from "@/lib/content";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <Section id={sectionIds.skills} index="02" label="skills" bordered>
      <SectionTitle>A stack, por camada, e onde cada uma rodou.</SectionTitle>
      <div className={styles.list}>
        {skillGroups.map((group) => (
          <div key={group.layer} {...reveal()} className={styles.row}>
            <span className={styles.layer}>{group.layer}</span>
            <div className={styles.chips}>
              {group.items.map((tech) => (
                <span key={tech.name} className={styles.chip}>
                  <TechLabel tech={tech} />
                </span>
              ))}
            </div>
            <span className={styles.usedAt}>{group.usedAt}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
