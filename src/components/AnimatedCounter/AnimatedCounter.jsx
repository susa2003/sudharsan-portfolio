import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

/**
 * AnimatedCounter
 * ----------------------------------------------------------------------------
 * Animates a verified numeric metric from 0 to `value` once visible in the
 * viewport. Falls back immediately to `value` when `prefers-reduced-motion`
 * is enabled or if IntersectionObserver is unavailable, preventing counters
 * from ever remaining stuck at `0`.
 *
 * @param {number} value - target number
 * @param {string} suffix - optional suffix appended after the number
 * @param {number} duration - animation duration in seconds
 * @param {number} decimals - decimal places to display (default 0)
 */
function AnimatedCounter({
  value,
  suffix = "",
  duration = 1.1,
  decimals = 0,
  className,
}) {
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setDisplayValue(value);
      return undefined;
    }

    let controls;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setDisplayValue(0);
      controls = animate(0, value, {
        duration,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          setDisplayValue(
            decimals > 0
              ? Number(latest.toFixed(decimals))
              : Math.round(latest)
          );
        },
      });
    };

    const rect = node.getBoundingClientRect();
    const isInitiallyVisible =
      rect.top < window.innerHeight && rect.bottom > 0;

    if (isInitiallyVisible) {
      runAnimation();
      return () => controls?.stop();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      controls?.stop();
    };
  }, [value, duration, decimals]);

  const formatted =
    decimals > 0 ? Number(displayValue).toFixed(decimals) : displayValue;

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}

export default AnimatedCounter;
