import type { Tech } from "@/lib/types";
import { cx } from "@/lib/cx";
import { TechLabel } from "./TechLabel";
import styles from "./TagList.module.css";

type Props = {
  tags: Tech[];
  /** `strong` uses the brighter border, for the featured card. */
  tone?: "default" | "strong";
  nowrap?: boolean;
  className?: string;
};

export function TagList({ tags, tone = "default", nowrap, className }: Props) {
  return (
    <div className={cx(styles.list, nowrap && styles.nowrap, className)}>
      {tags.map((tech) => (
        <span key={tech.name} className={cx(styles.tag, tone === "strong" && styles.strong)}>
          <TechLabel tech={tech} />
        </span>
      ))}
    </div>
  );
}
