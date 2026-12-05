import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./MonoLabel.module.css";

type Props = {
  as?: "div" | "span";
  className?: string;
  children: ReactNode;
};

/** Small monospaced caption: section eyebrows, card labels, stat captions. */
export function MonoLabel({ as: Tag = "div", className, children }: Props) {
  return <Tag className={cx(styles.label, className)}>{children}</Tag>;
}
