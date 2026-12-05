"use client";

import { useEffect } from "react";
import { formatNumber } from "@/lib/format";
import { MOTION_CLASS, REVEALED_ATTR, selectors } from "./attributes";

const EASING = "cubic-bezier(.2,.7,.2,1)";
const COUNT_DURATION = 1200;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function animateCount(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const startedAt = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - startedAt) / COUNT_DURATION);
    el.textContent = formatNumber(Math.round(target * easeOutCubic(progress)));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function keyframesFor(el: HTMLElement): [Keyframe[], number] {
  if (el.hasAttribute("data-grow")) {
    return [[{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 800];
  }
  if (el.dataset.enter === "sheet") {
    return [[{ opacity: 0, transform: "translateY(28px) scale(.985)" }, { opacity: 1, transform: "none" }], 600];
  }
  if (el.dataset.enter === "fade") {
    return [[{ opacity: 0 }, { opacity: 1 }], 400];
  }
  return [[{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], 650];
}

function play(el: HTMLElement) {
  if (el.hasAttribute(REVEALED_ATTR)) return;
  el.setAttribute(REVEALED_ATTR, "");

  if (el.hasAttribute("data-count")) {
    animateCount(el);
    return;
  }

  const [keyframes, duration] = keyframesFor(el);
  el.animate(keyframes, {
    duration,
    delay: Number(el.dataset.delay ?? 0),
    easing: EASING,
    fill: "backwards",
  });
}

/**
 * Runs the entrance animations, timeline bars and counters marked with the
 * helpers in `./attributes`. Does nothing when `<html>` lacks the motion
 * class (reduced motion or unsupported browser), so content stays visible.
 */
export function MotionController() {
  useEffect(() => {
    if (!document.documentElement.classList.contains(MOTION_CLASS)) return;

    const onMount = document.querySelectorAll<HTMLElement>(selectors.enter);
    if (matchMedia("print").matches) {
      onMount.forEach((el) => el.setAttribute(REVEALED_ATTR, ""));
    } else {
      onMount.forEach(play);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          play(entry.target as HTMLElement);
        }
      },
      { threshold: 0.15 },
    );

    document
      .querySelectorAll<HTMLElement>([selectors.reveal, selectors.grow, selectors.count].join(","))
      .forEach((el) => {
        if (!el.hasAttribute(REVEALED_ATTR)) observer.observe(el);
      });

    return () => observer.disconnect();
  }, []);

  return null;
}
