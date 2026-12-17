import { useRef, useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import "./ImpactNumbers.css";

const FOUNDING_YEAR = 1997;

const stats = [
  {
    number: 939,
    suffix: "+",
    label: "Environmental Public Hearings",
    micro: "Monitored to ensure community voices are heard and recorded",
  },
  {
    // Calculated so it never goes stale (was hard-coded "25+").
    number: new Date().getFullYear() - FOUNDING_YEAR,
    suffix: "",
    label: "Years of Practice",
    micro: "Of sustained environmental advocacy and action",
  },
  {
    number: 50000,
    suffix: "+",
    label: "Students Reached",
    micro: "Through dedicated awareness and education programs",
  },
];

function useCountUp(target, duration, shouldStart) {
  // Start from the real value so screenshots, crawlers and slow devices never
  // see "0+"; the count-up runs only as an enhancement once visible.
  const [count, setCount] = useState(target);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!shouldStart || hasRun.current) return;
    hasRun.current = true;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(target);
    };
    requestAnimationFrame(tick);
  }, [shouldStart, target, duration]);

  return count;
}

function StatItem({ stat, shouldStart }) {
  const count = useCountUp(stat.number, 2200, shouldStart);
  return (
    <div className="impact__stat">
      <div className="impact__number stat">
        <span className="impact__num-value count">
          {count.toLocaleString("en-IN")}
        </span>
        <span className="impact__num-suffix">{stat.suffix}</span>
      </div>
      <div className="impact__label">{stat.label}</div>
      <div className="impact__micro">{stat.micro}</div>
    </div>
  );
}

export default function ImpactNumbers() {
  const { ref, inView } = useInView({ threshold: 0.6, triggerOnce: true });

  return (
    <section className="impact grain-texture" ref={ref} id="impact">
      <div className="impact__inner">
        <p className="impact__eyebrow">Impact, measured over decades</p>
        <div className="impact__grid">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} shouldStart={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
