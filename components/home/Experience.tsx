import { reveal } from "@/components/motion/attributes";
import { Section, SectionTitle } from "@/components/ui/Section";
import { jobs, sectionIds } from "@/lib/content";
import { cx } from "@/lib/cx";
import { formatPeriod, isCurrent } from "@/lib/format";
import { ExperienceTimeline } from "./ExperienceTimeline";
import styles from "./Experience.module.css";

export function Experience() {
  return (
    <Section id={sectionIds.experience} index="03" label="experiência" bordered alt>
      <SectionTitle>Seis execuções, algumas em paralelo.</SectionTitle>
      <ExperienceTimeline />

      <ol className={styles.list}>
        {jobs.map((job) => (
          <li key={job.company} {...reveal()} className={styles.job}>
            <span className={cx(styles.period, isCurrent(job) && styles.current)}>{formatPeriod(job)}</span>
            <div className={styles.company}>
              <h3 className={styles.companyName}>{job.company}</h3>
              {job.companyFullName && <span className={styles.fullName}>{job.companyFullName}</span>}
              <span className={styles.title}>{job.title}</span>
              <span className={styles.location}>{job.location}</span>
            </div>
            <div className={styles.highlights}>
              {job.highlights.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
