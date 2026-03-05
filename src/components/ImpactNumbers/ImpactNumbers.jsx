import { useRef, useState, useEffect, useCallback } from "react";
import { useInView } from "react-intersection-observer";
import "./ImpactNumbers.css";

const stats = [
  {
    number: 50000,
    suffix: "+",
    label: "Students Reached",
    micro: "Across 12 states through formal education programs",
  },
  {
    number: 25,
    suffix: "+",
    label: "Years of Practice",
    micro: "Of sustained, uninterrupted environmental education",
  },
  {
    number: 320,
    suffix: "+",
    label: "Partner Schools",
    micro: "In urban, peri-urban, and rural settings",
  },
  {
    number: 40,
    suffix: "+",
    label: "Published Studies",
    micro: "Contributing to evidence-based environmental policy",
  },
];

function useCountUp(target, duration, shouldStart) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!shouldStart || hasRun.current) return;
    hasRun.current = true;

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
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (inView && !started) setStarted(true);
  }, [inView, started]);

  return (
    <section className="impact grain-texture" ref={ref} id="impact">
      <div className="impact__inner">
        <p className="impact__eyebrow">Impact, measured over decades</p>
        <div className="impact__grid">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} shouldStart={started} />
          ))}
        </div>
      </div>
    </section>
  );
}
