import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./ButtonLink.module.css";

type Props = {
  href: string;
  variant?: "primary" | "secondary";
  /** Opens in a new tab. */
  external?: boolean;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", external, children }: Props) {
  return (
    <a
      href={href}
      className={cx(styles.button, styles[variant])}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
