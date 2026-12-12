"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const motionPauseKey = "navines:home-motion-paused";

export function HeroMotionControl() {
  const button = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    try {
      setPaused(window.localStorage.getItem(motionPauseKey) === "1");
    } catch { /* Storage can be unavailable in private browsing. */ }
  }, []);

  function toggleMotion() {
    const nextPaused = !paused;
    setPaused(nextPaused);
    try {
      if (nextPaused) window.localStorage.setItem(motionPauseKey, "1");
      else window.localStorage.removeItem(motionPauseKey);
    } catch { /* The control still works for this visit. */ }
  }
  useEffect(() => {
    const hero = button.current?.closest<HTMLElement>(".home-hero");
    if (!hero || !window.IntersectionObserver) return;
    let visible = false;
    const sync = () => { hero.dataset.motion = visible && !document.hidden && !paused ? "moving" : "paused"; };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(hero);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      delete hero.dataset.motion;
    };
  }, [paused]);
  const label = paused ? "הפעלת תנועת הרקע" : "עצירת תנועת הרקע";
  return <button ref={button} className="hero-motion-control" type="button" onClick={toggleMotion} aria-label={label} title={label}>
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      {paused ? <path d="M4 2.5v11L13 8z" /> : <path d="M4 3h3v10H4zm5 0h3v10H9z" />}
    </svg>
  </button>;
}

export function HomeExperience({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container || !window.IntersectionObserver || !Element.prototype.animate) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;
        // Content is visible in server HTML; motion is only progressive enhancement.
        const animation = entry.target.animate([
          { opacity: 0.72, transform: "translateY(16px)" },
          { opacity: 1, transform: "translateY(0)" },
        ], { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { threshold: 0.08 });

    container.querySelectorAll(".section-heading, .feature-band > div, .accounting-intro, .capability-column, .process-line li").forEach((element) => {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    });

    const stopMotion = () => {
      if (preference.matches) {
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    };
    preference.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stopMotion);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return <div className="home-experience" ref={root}>{children}</div>;
}
