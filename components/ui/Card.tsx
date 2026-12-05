import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";
import styles from "./Card.module.css";

type Props = ComponentPropsWithoutRef<"article"> & {
  /** Brighter border, used by the featured project. */
  featured?: boolean;
};

/** Surface card that lifts on hover. Layout and padding come from `className`. */
export function Card({ featured, className, ...props }: Props) {
  return <article className={cx(styles.card, featured && styles.featured, className)} {...props} />;
}
