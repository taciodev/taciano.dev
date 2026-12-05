import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionController } from "@/components/motion/MotionController";
import { pageRoot } from "@/components/motion/attributes";
import { ResumeSheet } from "@/components/resume/ResumeSheet";
import { ResumeToolbar } from "@/components/resume/ResumeToolbar";
import { profile, site } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: site.resumeTitle,
  description: `Currículo de ${profile.name}, ${profile.title} em ${profile.location}. ${profile.resumeSummary}`,
};

export default function ResumePage() {
  return (
    <div {...pageRoot}>
      <SiteHeader current="resume" />
      <main className={styles.main}>
        <ResumeToolbar />
        <ResumeSheet />
      </main>
      <MotionController />
    </div>
  );
}
