import { reveal } from "@/components/motion/attributes";
import { codeSnippet } from "@/lib/content";
import type { CodeLine } from "@/lib/types";
import styles from "./CodeSnippet.module.css";

/** Lines enter one by one: 300ms, then +60ms per line. */
const lineDelay = (index: number) => 300 + index * 60;

const tokenClass = {
  keyword: styles.keyword,
  name: styles.name,
  string: styles.string,
} as const;

export function CodeSnippet() {
  const { fileName, language, lines } = codeSnippet;
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.file}>
          <i className="devicon-python-plain" aria-hidden="true" />
          {fileName}
        </span>
        <span>{language}</span>
      </div>
      <div className={styles.body}>
        {lines.map((line, i) => (
          <div key={i} {...reveal(lineDelay(i))} className={styles.line}>
            <span className={styles.lineNumber}>{i + 1}</span>
            <Code line={line} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Code({ line }: { line: CodeLine }) {
  return (
    <span className={styles.code}>
      {line.map((token, i) =>
        token.kind ? (
          <span key={i} className={tokenClass[token.kind]}>
            {token.text}
          </span>
        ) : (
          token.text
        ),
      )}
    </span>
  );
}
