import type { Tech } from "@/lib/types";
import { BitrixIcon } from "./BitrixIcon";

/** Technology icon (Devicon, brand SVG or emoji) followed by its name. */
export function TechLabel({ tech }: { tech: Tech }) {
  if (tech.emoji) return <>{`${tech.emoji} ${tech.name}`}</>;
  return (
    <>
      {tech.icon && <i className={tech.icon} aria-hidden="true" />}
      {tech.brand === "bitrix24" && <BitrixIcon />}
      {tech.name}
    </>
  );
}
