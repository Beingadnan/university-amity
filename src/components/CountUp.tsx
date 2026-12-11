"use client";

import { useEffect, useRef } from "react";

/**
 * Counts up to `to` the first time it scrolls into view. The server renders the final number,
 * so it is correct without scripting, for search engines and under reduced motion.
 */
export default function CountUp({ to, suffix = "", duration = 1400 }: { to: number; suffix?: string; duration?: number }) {
  const el = useRef<HTMLSpanElement>(null);
  const final = to.toLocaleString("en-IN") + suffix;

  useEffect(() => {
    const node = el.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only animate numbers that start below the fold; one already on screen stays put.
    if (node.getBoundingClientRect().top < innerHeight) return;
    node.textContent = "0" + suffix;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          node.textContent = Math.round(to * eased).toLocaleString("en-IN") + suffix;
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      node.textContent = final;
    };
  }, [to, suffix, duration, final]);

  return (
    <span ref={el} className="countup">
      {final}
    </span>
  );
}
