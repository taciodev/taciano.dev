"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, type MouseEvent } from "react";
import { selectors } from "@/components/motion/attributes";

const EXIT_KEYFRAMES: Keyframe[] = [
  { opacity: 1, transform: "none" },
  { opacity: 0, transform: "translateY(-12px)" },
];
const EXIT_OPTIONS: KeyframeAnimationOptions = {
  duration: 220,
  easing: "cubic-bezier(.4,0,1,1)",
  fill: "forwards",
};

const isModifiedClick = (e: MouseEvent) =>
  e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

/**
 * Fades the current page out (220ms) before a client-side navigation.
 * Falls back to the default link behavior for modified clicks and reduced motion,
 * and cancels the exit animation when the page is restored from the bfcache.
 */
export function usePageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const exitAnimation = useRef<Animation | null>(null);

  useEffect(() => {
    const cancel = () => {
      exitAnimation.current?.cancel();
      exitAnimation.current = null;
    };
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) cancel();
    };
    addEventListener("pageshow", onPageShow);
    return () => {
      removeEventListener("pageshow", onPageShow);
      cancel();
    };
  }, [pathname]);

  return useCallback(
    (e: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (e.defaultPrevented || isModifiedClick(e)) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const root = document.querySelector<HTMLElement>(selectors.page);
      if (!root) return;

      e.preventDefault();
      exitAnimation.current = root.animate(EXIT_KEYFRAMES, EXIT_OPTIONS);
      exitAnimation.current.onfinish = () => router.push(href);
    },
    [router],
  );
}
