import type { CSSProperties } from "react";
import { grow } from "@/components/motion/attributes";
import { jobs, timeline } from "@/lib/content";
import { cx } from "@/lib/cx";
import { isCurrent, timelineBar, timelineYears } from "@/lib/format";
import type { Job } from "@/lib/types";
import styles from "./ExperienceTimeline.module.css";

type BarKind = "current" | "engineer" | "intern";

const barKind = (job: Job): BarKind => (isCurrent(job) ? "current" : job.role);

const legend: { kind: BarKind; label: string }[] = [
  { kind: "current", label: "atual" },
  { kind: "engineer", label: "engenheiro" },
  { kind: "intern", label: "estágio" },
];

/** Bars grow from the oldest job (bottom) to the newest (top), 100ms apart. */
const growDelay = (index: number) => (jobs.length - 1 - index) * 100;

/** Gantt-style chart of every job over the timeline range. */
export function ExperienceTimeline() {
  const years = timelineYears(timeline);
  return (
    <div className={styles.chart} style={{ "--year-count": years.length } as CSSProperties}>
      <div className={styles.axis}>
        <span />
        <div className={styles.years}>
          {years.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>
      </div>

      {jobs.map((job, i) => {
        const { left, width } = timelineBar(job, timeline);
        return (
          <div key={job.company} className={styles.row}>
            <span className={cx(isCurrent(job) && styles.currentLabel, job.timeline.emphasis && styles.emphasis)}>
              {job.timeline.label}
            </span>
            <div className={styles.track}>
              <div
                {...grow(growDelay(i))}
                className={cx(styles.bar, styles[barKind(job)])}
                style={{ left: `${left}%`, width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}

      <div className={styles.legend}>
        {legend.map(({ kind, label }) => (
          <span key={kind}>
            <i className={styles[kind]} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
