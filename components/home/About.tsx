import { Fragment, type ReactNode } from "react";
import { reveal } from "@/components/motion/attributes";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section, SectionTitle } from "@/components/ui/Section";
import { about, certifications, education, languages, practices, profile, sectionIds } from "@/lib/content";
import styles from "./About.module.css";

const factRows: [label: string, value: ReactNode][] = [
  ["base", profile.location],
  ...education.map((e): [string, ReactNode] => [e.inProgress ? "em curso" : "formação", `${e.course} · ${e.school}`]),
  [
    "certificações",
    certifications.map((cert, i) => (
      <Fragment key={cert}>
        {i > 0 && <br />}
        {cert}
      </Fragment>
    )),
  ],
  ...languages.map((l): [string, ReactNode] => [l.name.toLowerCase(), l.level]),
];

export function About() {
  return (
    <Section id={sectionIds.about} index="01" label="sobre">
      <div className={styles.columns}>
        <div className={styles.text}>
          <SectionTitle balance>{about.title}</SectionTitle>
          <p {...reveal(80)} className={styles.body}>
            {about.body}
          </p>
        </div>
        <dl {...reveal(160)} className={styles.facts}>
          {factRows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.practices}>
        <MonoLabel>frentes em que já atuei</MonoLabel>
        <div className={styles.practiceGrid}>
          {practices.map((practice, i) => (
            <div key={practice.title} {...reveal(i * 60)} className={styles.practice}>
              <span className={styles.practiceTitle}>{practice.title}</span>
              <span className={styles.practiceTechs}>{practice.techs.join(" · ")}</span>
              <span className={styles.practiceCompanies}>{practice.companies.join(" · ")}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
