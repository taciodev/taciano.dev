import { reveal } from "@/components/motion/attributes";
import { Section } from "@/components/ui/Section";
import { contact, profile, sectionIds, site } from "@/lib/content";
import styles from "./Contact.module.css";

const externalLink = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Contact() {
  return (
    <Section id={sectionIds.contact} index="05" label="contato" bordered alt spacing="contact">
      <div className={styles.callout}>
        <p {...reveal()} className={styles.prompt}>
          Tem um problema de software para resolver?
        </p>
        <a {...reveal(100)} href={`mailto:${contact.email}`} className={styles.email}>
          {contact.email}
        </a>
      </div>
      <footer className={styles.footer}>
        <div className={styles.links}>
          <a href={contact.github} {...externalLink}>
            <i className="devicon-github-original" aria-hidden="true" />
            GitHub ↗
          </a>
          <a href={contact.linkedin} {...externalLink}>
            <i className="devicon-linkedin-plain colored" aria-hidden="true" />
            LinkedIn ↗
          </a>
          <span className={styles.phone}>{contact.phone}</span>
        </div>
        <div>
          {profile.location} · {site.year}
        </div>
      </footer>
    </Section>
  );
}
