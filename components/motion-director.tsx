"use client";

import { useEffect } from "react";

type MotionElement = HTMLElement | SVGElement;

export function MotionDirector() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};

    const start = () => {
      stop();
      const reveals = Array.from(document.querySelectorAll<MotionElement>("[data-reveal]"));
      const drawings = Array.from(document.querySelectorAll<SVGElement>("[data-draw]"));
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section, [data-motion-zone]"));
      const drifts = Array.from(document.querySelectorAll<MotionElement>("[data-drift]"));
      const root = document.documentElement;

      if (preference.matches || !("IntersectionObserver" in window)) {
        reveals.forEach(element => element.classList.remove("will-reveal"));
        drawings.forEach(element => element.classList.remove("will-draw"));
        root.classList.remove("motion-ready");
        return;
      }

      root.classList.add("motion-ready", "motion-preparing");
      const reveal = (element: Element) => {
        element.classList.add(element.hasAttribute("data-draw") ? "is-drawn" : "is-visible");
      };
      const entrances = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          reveal(entry.target);
          entrances.unobserve(entry.target);
        });
      }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });

      [...reveals, ...drawings].forEach(element => {
        element.style.setProperty("--reveal-delay", `${Number(element.getAttribute("data-delay") || 0)}ms`);
        element.classList.add(element.hasAttribute("data-draw") ? "will-draw" : "will-reveal");
        entrances.observe(element);
      });
      // Set the starting frames together, before enabling entry transitions.
      void document.body.offsetHeight;
      root.classList.remove("motion-preparing");

      const visible = new Set<HTMLElement>();
      const visibility = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const section = entry.target as HTMLElement;
          section.classList.toggle("is-in-view", entry.isIntersecting);
          if (entry.isIntersecting) visible.add(section);
          else visible.delete(section);
        });
        schedule();
      }, { rootMargin: "100px" });

      let frame = 0;
      const update = () => {
        frame = 0;
        const viewport = window.innerHeight;
        const scrollable = root.scrollHeight - viewport;
        root.style.setProperty("--reading-progress", `${scrollable > 0 ? window.scrollY / scrollable : 0}`);
        const positions = new Map<HTMLElement, DOMRect>();
        drifts.forEach(element => {
          const section = element.closest("section");
          if (!section || !visible.has(section)) return;
          let bounds = positions.get(section);
          if (!bounds) {
            bounds = section.getBoundingClientRect();
            positions.set(section, bounds);
          }
          const progress = Math.max(-1, Math.min(1, (viewport / 2 - bounds.top - bounds.height / 2) / (viewport + bounds.height) * 2));
          const strength = Number(element.getAttribute("data-drift")) || 0;
          element.style.setProperty("--drift-y", `${(progress * strength).toFixed(2)}px`);
        });
      };
      function schedule() {
        if (!frame) frame = window.requestAnimationFrame(update);
      }

      sections.forEach(section => visibility.observe(section));
      const onFocus = (event: FocusEvent) => {
        if (!(event.target instanceof Element)) return;
        event.target.closest("[data-reveal]")?.classList.add("is-visible");
      };
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      document.addEventListener("focusin", onFocus);
      schedule();

      stop = () => {
        entrances.disconnect();
        visibility.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        document.removeEventListener("focusin", onFocus);
        root.classList.remove("motion-ready", "motion-preparing");
        root.style.removeProperty("--reading-progress");
        reveals.forEach(element => element.classList.remove("will-reveal", "is-visible"));
        drawings.forEach(element => element.classList.remove("will-draw", "is-drawn"));
        sections.forEach(section => section.classList.remove("is-in-view"));
        drifts.forEach(element => element.style.removeProperty("--drift-y"));
      };
    };

    start();
    preference.addEventListener("change", start);
    return () => {
      stop();
      preference.removeEventListener("change", start);
    };
  }, []);

  return <div className="reading-progress" aria-hidden="true" />;
}
