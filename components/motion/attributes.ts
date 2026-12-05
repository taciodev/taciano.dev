// Data attributes that mark elements for MotionController. Server components
// spread these helpers; the controller reads the same selectors.

export const MOTION_CLASS = "motion";

export const selectors = {
  reveal: "[data-reveal]",
  grow: "[data-grow]",
  count: "[data-count]",
  enter: "[data-enter]",
  page: "[data-page]",
} as const;

export const REVEALED_ATTR = "data-revealed";

const withDelay = (delay: number) => (delay ? { "data-delay": delay } : {});

/** Fades and slides in when scrolled into view. */
export const reveal = (delay = 0) => ({ "data-reveal": "", ...withDelay(delay) });

/** Timeline bar that grows from the left when scrolled into view. */
export const grow = (delay = 0) => ({ "data-grow": "", ...withDelay(delay) });

/** Plays on mount: `fade` (opacity) or `sheet` (resume sheet rise). */
export const enter = (variant: "fade" | "sheet", delay = 0) => ({
  "data-enter": variant,
  ...withDelay(delay),
});

/** Root element faded out by the page transition. */
export const pageRoot = { "data-page": "" };
