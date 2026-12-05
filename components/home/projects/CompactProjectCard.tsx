import { reveal } from "@/components/motion/attributes";
import { Card } from "@/components/ui/Card";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { TagList } from "@/components/ui/TagList";
import type { CompactProject } from "@/lib/types";
import styles from "./CompactProjectCard.module.css";

/** Full-width single-row card. */
export function CompactProjectCard({ project }: { project: CompactProject }) {
  return (
    <Card {...reveal()} className={styles.card}>
      <MonoLabel className={styles.label}>{project.label}</MonoLabel>
      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
      </div>
      <TagList tags={project.tags} nowrap />
    </Card>
  );
}
