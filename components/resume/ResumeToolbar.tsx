import { enter } from "@/components/motion/attributes";
import { PrintButton } from "./PrintButton";
import styles from "./ResumeToolbar.module.css";

/** Bar above the sheet; hidden when printing. */
export function ResumeToolbar() {
  return (
    <div {...enter("fade")} className={styles.toolbar} data-no-print>
      <span>currículo · uma página</span>
      <PrintButton />
    </div>
  );
}
