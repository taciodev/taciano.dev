/** Year and month in ISO format, e.g. "2026-03". */
export type YearMonth = `${number}-${string}`;

export type Tech = {
  name: string;
  /** Devicon class, e.g. "devicon-python-plain colored". */
  icon?: string;
  /** Emoji shown for technologies without a logo. */
  emoji?: string;
  /** Inline brand icon not available in Devicon. */
  brand?: "bitrix24";
};

export type NavItem = { id: string; label: string };

export type Stat = {
  prefix?: string;
  value: number;
  suffix?: string;
  caption: string;
  highlight?: boolean;
};

export type Practice = {
  title: string;
  techs: string[];
  companies: string[];
};

export type SkillGroup = {
  layer: string;
  items: Tech[];
  usedAt: string;
};

export type JobRole = "engineer" | "intern";

export type Job = {
  company: string;
  /** Full legal name, shown under the company name on the portfolio. */
  companyFullName?: string;
  /** Company name used on the resume, when different. */
  resumeCompany?: string;
  title: string;
  location: string;
  start: YearMonth;
  /** `null` means the job is current. */
  end: YearMonth | null;
  role: JobRole;
  timeline: { label: string; emphasis?: boolean };
  highlights: string[];
  /** Single condensed paragraph for the resume. */
  resumeSummary: string;
};

export type Education = { course: string; school: string; inProgress?: boolean };

export type Language = { name: string; level: string };

export type FeaturedProject = {
  label: string;
  title: string;
  /** Trailing part of the title that must not wrap. */
  titleNoWrap: string;
  description: string;
  tags: Tech[];
  metrics: Stat[];
};

export type ProjectCard = {
  label: string;
  title: string;
  description: string;
  facts: [label: string, value: string][];
  tags: Tech[];
};

export type CompactProject = {
  label: string;
  title: string;
  description: string;
  tags: Tech[];
};

export type CodeToken = { kind?: "keyword" | "name" | "string"; text: string };
export type CodeLine = CodeToken[];
