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
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);

  const scrollLeftBtn = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRightBtn = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  const onMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeftPos(trackRef.current.scrollLeft);
  };

  const onMouseLeave = () => {
    setIsDragging(false);
  };

  const onMouseUp = () => {
    setIsDragging(false);
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 2; // scroll-fast multiplier
    trackRef.current.scrollLeft = scrollLeftPos - walk;
  };

  return (
    <section className="timeline-container">
      <div className="timeline-sticky-wrap">
        <div className="timeline__head">
          <div>
            <p className="timeline__hint">Swipe, drag, or use buttons to move through time</p>
            <h2 className="timeline__heading">Our History</h2>
          </div>
        </div>

        <div className="timeline-track-wrapper">
          <button className="timeline__arrow-btn timeline__arrow-btn--left" onClick={scrollLeftBtn} aria-label="Previous timeline item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>

          <div
            className={`timeline-track ${isDragging ? "is-dragging" : ""}`}
            ref={trackRef}
            onMouseDown={onMouseDown}
            onMouseLeave={onMouseLeave}
            onMouseUp={onMouseUp}
            onMouseMove={onMouseMove}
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
            <div className="timeline-card timeline-card--closing">
              <h3 className="timeline-card__title">The journey continues...</h3>
            </div>
          </div>

          <button className="timeline__arrow-btn timeline__arrow-btn--right" onClick={scrollRightBtn} aria-label="Next timeline item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
