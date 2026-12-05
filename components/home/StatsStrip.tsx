import { Counter } from "@/components/motion/Counter";
import { reveal } from "@/components/motion/attributes";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { stats } from "@/lib/content";
import { cx } from "@/lib/cx";
import styles from "./StatsStrip.module.css";

export function StatsStrip() {
  return (
    <div className={styles.strip}>
      <div className={styles.grid}>
        {stats.map((stat, i) => (
          <div key={stat.caption} {...reveal(i * 80)} className={styles.item}>
            <span className={cx(styles.value, stat.highlight && styles.highlight)}>
              {stat.prefix}
              <Counter value={stat.value} />
              {stat.suffix}
            </span>
            <MonoLabel as="span">{stat.caption}</MonoLabel>
          </div>
        ))}
      </div>
    </div>
  );
}
