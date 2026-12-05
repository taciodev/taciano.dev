import { formatNumber } from "@/lib/format";

/** Number counted up by MotionController. The static HTML already holds the final value. */
export function Counter({ value }: { value: number }) {
  return <span data-count={value}>{formatNumber(value)}</span>;
}
