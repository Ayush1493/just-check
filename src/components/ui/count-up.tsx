"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the final value on the server (SEO / no-JS safe) and animates up to it
 * once the number scrolls into view. Ranges such as "₹25–30" are left as they are.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!el || !m || /[–-]\d/.test(m[3]) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, numStr, post] = m;
    const target = parseFloat(numStr.replace(/,/g, ""));
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const grouped = numStr.includes(",");
    const fmt = (n: number) => {
      const fixed = n.toFixed(decimals);
      return grouped ? Number(fixed).toLocaleString("en-IN", { minimumFractionDigits: decimals }) : fixed;
    };

    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const k = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - k, 4);
          el.textContent = pre + fmt(target * eased) + post;
          if (k < 1) raf = requestAnimationFrame(tick);
          else el.textContent = value;
        };
        el.textContent = pre + fmt(0) + post;
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
