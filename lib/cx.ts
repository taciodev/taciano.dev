/** Joins class names, skipping falsy values. Returns undefined when empty. */
export function cx(...classes: (string | false | null | undefined)[]): string | undefined {
  return classes.filter(Boolean).join(" ") || undefined;
}
