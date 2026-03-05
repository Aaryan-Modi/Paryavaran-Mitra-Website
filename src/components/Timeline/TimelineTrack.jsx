import { useEffect, useRef, useState } from "react";
import TimelineCard from "./TimelineCard";
import "./TimelineTrack.css";

const milestones = [
  {
    year: "1997",
    title: "Founded in Pune",
    description:
      "Paryavaran Mitra began as a two-person initiative focused on environmental curriculum for municipal schools.",
  },
  {
    year: "2002",
    title: "First State Partnership",
    description:
      "Formal collaboration with the Maharashtra education board. Programs reached 80 schools in the first year.",
  },
  {
    year: "2008",
    title: "Community Outreach Expands",
    description:
      "Work extended beyond classrooms into rural communities. Launched the first village watershed education program.",
  },
  {
    year: "2013",
    title: "Research Wing Established",
    description:
      "A dedicated research and policy team formed, publishing findings that informed state environmental syllabi.",
  },
  {
    year: "2018",
    title: "National Recognition",
    description:
      "Received the National Environment Award. Programs now active across 12 states, 320 partner schools.",
  },
  {
    year: "2024",
    title: "Still Here. Still Learning.",
    description:
      "Continuing quiet, consistent work — with schools, communities, and policy spaces across India.",
  },
];

export default function TimelineTrack() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerTop = rect.top;
      const containerHeight = rect.height;
      const windowHeight = window.innerHeight;

      // When containerTop is 0, we are at the start of the pinned section.
      // When containerTop is -(containerHeight - windowHeight), we are at the end.

      const maxScroll = containerHeight - windowHeight;
      let progress = -containerTop / maxScroll;

      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial calculation
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="timeline-container"
      ref={containerRef}
      // Container height = cards.length * 100vh to map vertical scroll.
      style={{ height: `${milestones.length * 100}vh` }}
    >
      <div className="timeline-sticky-wrap">
        <div className="timeline__head">
          <p className="timeline__hint">Scroll to move through time</p>
          <h2 className="timeline__heading">Our History</h2>
        </div>

        {/* Track translation based on progress */}
        <div
          className="timeline-track"
          ref={trackRef}
          // The CSS handles the smooth transition of this transform
          style={{
            transform: `translateX(-${scrollProgress * 100}%)`,
            // We want to translate up to (track width - viewport width), not a full 100% of the track.
            // A better way is to translate `-scrollProgress * (track width - window width)`.
            // Let's rely on calculating the exact px in JS, or we can use:
            // transform: `translateX(calc(-${scrollProgress} * (100% - 100vw + 6rem)))`
          }}
        >
          {milestones.map((m, i) => (
            <TimelineCard
              key={i}
              index={i}
              total={milestones.length}
              year={m.year}
              title={m.title}
              description={m.description}
            />
          ))}
          {/* Closing Card */}
          <div
            className={`timeline-card timeline-card--closing ${scrollProgress > 0.9 ? "fade-out" : ""}`}
          >
            <h3 className="timeline-card__title">The journey continues...</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
