import { useEffect, useRef, useState } from "react";
import TimelineCard from "./TimelineCard";
import "./TimelineTrack.css";

const milestones = [
  {
    year: "1989",
    title: "GFL Pollution Crisis",
    description:
      "Gujarat Fluorochemicals Ltd. released excessive fluoride in Ranjitnagar, Panchmahal district, damaging crops and contaminating groundwater, threatening the livelihood of local villagers.",
  },
  {
    year: "1995",
    title: "Public Interest Litigation",
    description:
      "The marginalized communities approached the Gujarat High Court with a PIL (SCA 5280/1995) seeking justice against the environmental damage.",
  },
  {
    year: "1997",
    title: "Birth of Paryavaran Mitra",
    description:
      "In light of the deprivation of their right to healthy living, Paryavaran Mitra was born to provide scientific, legal, and organizational support to defend the rights of the affected villagers.",
  },
  {
    year: "2001",
    title: "An Independent Entity",
    description:
      "Paryavaran Mitra became an independent entity, carrying forward its mission of systematically working towards environmental issues, supporting legal actions, and raising public awareness.",
  },
  {
    year: "2015",
    title: "Autonomous Trust",
    description:
      "The organization became a fully autonomous trust (Regd no. E/20934/Ahmedabad) with its own governance and financial structures to further a movement for environmental justice in Gujarat.",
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
