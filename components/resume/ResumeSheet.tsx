import { Fragment, type ReactNode } from "react";
import { enter } from "@/components/motion/attributes";
import { certifications, contact, education, jobs, languages, profile, skillGroups } from "@/lib/content";
import { displayUrl, formatPeriod } from "@/lib/format";
import styles from "./ResumeSheet.module.css";

/** Printable one-page resume (A4), built from the same content as the portfolio. */
export function ResumeSheet() {
  return (
    <article {...enter("sheet", 80)} className={styles.sheet}>
      <header className={styles.header}>
        <div className={styles.identity}>
          <h1 className={styles.name}>{profile.name}</h1>
          <div className={styles.role}>
            {profile.title} · {profile.location}
          </div>
        </div>
        <address className={styles.contact}>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.phone}</span>
          <a href={contact.linkedin}>{displayUrl(contact.linkedin)}</a>
        </address>
      </header>

      <p className={styles.summary}>{profile.resumeSummary}</p>

      <div className={styles.columns}>
        <section className={styles.main}>
          <BlockTitle>Experiência</BlockTitle>
          {jobs.map((job) => (
            <div key={job.company} className={styles.job}>
              <div className={styles.jobHeader}>
                <span className={styles.jobCompany}>
                  {job.resumeCompany ?? job.company} <span>· {job.title}</span>
                </span>
                <span className={styles.jobPeriod}>{formatPeriod(job)}</span>
              </div>
              <p className={styles.text}>{job.resumeSummary}</p>
            </div>
          ))}
        </section>

        <aside className={styles.side}>
          <Block title="Competências">
            <dl className={styles.skills}>
              {skillGroups.map((group) => (
                <div key={group.layer}>
                  <dt>{group.layer}</dt>
                  <dd>{group.items.map((tech) => tech.name).join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block title="Formação">
            {education.map((item) => (
              <div key={item.course} className={styles.item}>
                <strong>{item.course}</strong>
                <br />
                <span>
                  {item.school}
                  {item.inProgress && " · em curso"}
                </span>
              </div>
            ))}
          </Block>

          <Block title="Certificações">
            <div className={styles.list}>
              {certifications.map((cert, i) => (
                <Fragment key={cert}>
                  {i > 0 && <br />}
                  {cert}
                </Fragment>
              ))}
            </div>
          </Block>

          <Block title="Idiomas">
            <div className={styles.list}>
              {languages.map((l) => `${l.name} ${l.level}`).join(" · ")}
            </div>
          </Block>
        </aside>
      </div>
    </article>
  );
}

function BlockTitle({ children }: { children: ReactNode }) {
  return <h2 className={styles.blockTitle}>{children}</h2>;
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.block}>
      <BlockTitle>{title}</BlockTitle>
      {children}
    </section>
  );
}
