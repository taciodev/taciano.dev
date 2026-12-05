import { reveal } from "@/components/motion/attributes";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { contact, profile, sectionIds } from "@/lib/content";
import { CodeSnippet } from "./CodeSnippet";
import styles from "./Hero.module.css";

// "Taciano" on the first line, "da Hora" on the second.
const [firstName, ...lastNames] = profile.name.split(" ");

export function Hero() {
  return (
    <section id={sectionIds.hero} className={styles.hero}>
      <div className={styles.intro}>
        <div {...reveal()} className={styles.status}>
          <span className={styles.pulse} />
          {profile.title} · {profile.location}
        </div>
        <h1 {...reveal(80)} className={styles.name}>
          {firstName}
          <br />
          {lastNames.join(" ")}
        </h1>
        <p {...reveal(160)} className={styles.tagline}>
          {profile.tagline}
        </p>
        <div {...reveal(240)} className={styles.actions}>
          <ButtonLink href={`mailto:${contact.email}`}>{contact.email}</ButtonLink>
          <ButtonLink href={contact.github} variant="secondary" external>
            <i className="devicon-github-original" aria-hidden="true" />
            GitHub
          </ButtonLink>
          <ButtonLink href={contact.linkedin} variant="secondary" external>
            <i className="devicon-linkedin-plain colored" aria-hidden="true" />
            LinkedIn
          </ButtonLink>
        </div>
      </div>
      <CodeSnippet />
    </section>
  );
}
