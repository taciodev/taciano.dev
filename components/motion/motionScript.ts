import { MOTION_CLASS } from "./attributes";

/**
 * Inline script run before first paint: enables entrance animations only when
 * motion is allowed and supported, so content never flashes or stays hidden.
 */
export const motionScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window&&'animate' in Element.prototype)document.documentElement.classList.add('${MOTION_CLASS}')}catch(e){}`;
