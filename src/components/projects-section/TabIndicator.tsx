'use client'

import { useEffect, useRef } from "react";

export default function TabIndicator() {
  const ref = useRef<HTMLSpanElement>(null);
  const lastLeft = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    const container = el?.parentElement;
    if (!el || !container) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const place = (animate: boolean) => {
      const active = container.querySelector<HTMLElement>(
        '[role="tab"][aria-selected="true"]'
      );
      if (!active) {
        el.style.opacity = "0";
        return;
      }

      const left = active.offsetLeft;
      const right = container.clientWidth - left - active.offsetWidth;

      if (!animate || reduceMotion || lastLeft.current === null) {
        el.style.transition = "none";
      } else {

        const lead = "0.22s cubic-bezier(0.2, 0.8, 0.3, 1)";
        const trail = "0.55s cubic-bezier(0.5, 0, 0.2, 1.25) 0.06s";
        el.style.transition =
          left > lastLeft.current
            ? `right ${lead}, left ${trail}`
            : `left ${lead}, right ${trail}`;
      }

      el.style.top = `${active.offsetTop}px`;
      el.style.height = `${active.offsetHeight}px`;
      el.style.left = `${left}px`;
      el.style.right = `${right}px`;
      el.style.opacity = "1";
      lastLeft.current = left;
    };

    place(false);

    // Animate whenever the selected tab changes
    const observer = new MutationObserver(() => place(true));
    observer.observe(container, {
      attributes: true,
      attributeFilter: ["aria-selected"],
      subtree: true,
      childList: true,
    });

    // Re-measure without animation on window resize / font load
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute z-0 rounded-full opacity-0 shadow-[-2px_0_2px_rgba(0,0,0,0.7),inset_-3px_3px_10px_rgba(0,0,0,0.6)]"
    />
  );
}