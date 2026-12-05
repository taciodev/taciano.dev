import type { ReactNode } from "react";
import { reveal } from "@/components/motion/attributes";
import { cx } from "@/lib/cx";
import { MonoLabel } from "./MonoLabel";
import styles from "./Section.module.css";

type SectionProps = {
  id: string;
  /** Two-digit section number, e.g. "01". */
  index: string;
  label: string;
  /** Alternate background (`--color-surface`). */
  alt?: boolean;
  /** Hairline on top, separating it from the previous section. */
  bordered?: boolean;
  spacing?: "default" | "compact" | "contact";
  children: ReactNode;
};

/** Page section with the "01 — label" eyebrow and the shared content width. */
export function Section({ id, index, label, alt, bordered, spacing = "default", children }: SectionProps) {
  return (
    <section id={id} className={cx(bordered && styles.bordered, alt && styles.alt)}>
      <div className={cx(styles.inner, spacing !== "default" && styles[spacing])}>
        <MonoLabel>
          {index} — {label}
        </MonoLabel>
        {children}
      </div>
    </section>
  );
}

type TitleProps = {
  /** Balanced line breaks for multi-line titles. */
  balance?: boolean;
  /** Extra space below the title. */
  spaced?: boolean;
  children: ReactNode;
};

export function SectionTitle({ balance, spaced, children }: TitleProps) {
  return (
    <h2 {...reveal()} className={cx(styles.title, balance && styles.balance, spaced && styles.spaced)}>
      {children}
    </h2>
  );
}
