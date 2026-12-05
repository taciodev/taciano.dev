import styles from "./Logo.module.css";

/** "taciano.dev" wordmark with a blinking block cursor. */
export function Logo() {
  return (
    <span className={styles.logo}>
      taciano<span className={styles.tld}>.dev</span>
      <span className={styles.cursor} aria-hidden="true" />
    </span>
  );
}
