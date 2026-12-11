"use client";

import { useEffect } from "react";

/** One reveal for sections and the sticky mobile bar's visibility. Content stays visible without scripting. */
export default function PageEffects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const hero = document.querySelector("[data-hero]");
    const bar = document.querySelector(".stickybar");
    let heroObs: IntersectionObserver | undefined;
    if (hero && bar) {
      heroObs = new IntersectionObserver(([e]) => bar.classList.toggle("is-shown", !e.isIntersecting), { threshold: 0 });
      heroObs.observe(hero);
    }
    return () => {
      io.disconnect();
      heroObs?.disconnect();
    };
  }, []);
  return null;
}
