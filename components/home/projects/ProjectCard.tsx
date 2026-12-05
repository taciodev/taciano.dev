import type { ComponentPropsWithoutRef } from "react";
import { Card } from "@/components/ui/Card";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { TagList } from "@/components/ui/TagList";
import type { ProjectCard as Project } from "@/lib/types";
import styles from "./ProjectCard.module.css";

type Props = { project: Project } & ComponentPropsWithoutRef<"article">;

/** Grid card with a small facts table. */
export function ProjectCard({ project, ...props }: Props) {
  return (
    <Card {...props} className={styles.card}>
      <MonoLabel>{project.label}</MonoLabel>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>
      <dl className={styles.facts}>
        {project.facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <TagList tags={project.tags} />
    </Card>
  );
}
