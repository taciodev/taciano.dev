import { Counter } from "@/components/motion/Counter";
import { reveal } from "@/components/motion/attributes";
import { Card } from "@/components/ui/Card";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { TagList } from "@/components/ui/TagList";
import { cx } from "@/lib/cx";
import type { FeaturedProject } from "@/lib/types";
import styles from "./FeaturedProjectCard.module.css";

/** Full-width card with large headline metrics. */
export function FeaturedProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <Card featured {...reveal()} className={styles.card}>
      <div className={styles.content}>
        <MonoLabel>{project.label}</MonoLabel>
        <h3 className={styles.title}>
          {project.title} <span className={styles.noWrap}>{project.titleNoWrap}</span>
        </h3>
        <p className={styles.description}>{project.description}</p>
        <TagList tags={project.tags} tone="strong" className={styles.tags} />
      </div>
      <div className={styles.metrics}>
        {project.metrics.map((metric) => (
          <div key={metric.caption} className={styles.metric}>
            <span className={cx(styles.value, metric.highlight && styles.highlight)}>
              <Counter value={metric.value} />
              {metric.suffix}
            </span>
            <MonoLabel as="span">{metric.caption}</MonoLabel>
          </div>
        ))}
      </div>
    </Card>
  );
}
