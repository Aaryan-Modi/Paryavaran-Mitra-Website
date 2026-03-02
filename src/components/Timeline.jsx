import { useRef, useEffect } from "react";
import "./Timeline.css";

const milestones = [
  {
    year: "1997",
    title: "Founded in Pune",
    description:
      "Paryavaran Mitra began as a two-person initiative focused on environmental curriculum for municipal schools.",
    image: null,
  },
  {
    year: "2002",
    title: "First State Partnership",
    description:
      "Formal collaboration with the Maharashtra education board. Programs reached 80 schools in the first year.",
    image: null,
  },
  {
    year: "2008",
    title: "Community Outreach Expands",
    description:
      "Work extended beyond classrooms into rural communities. Launched the first village watershed education program.",
    image: null,
  },
  {
    year: "2013",
    title: "Research Wing Established",
    description:
      "A dedicated research and policy team formed, publishing findings that informed state environmental syllabi.",
    image: null,
  },
  {
    year: "2018",
    title: "National Recognition",
    description:
      "Received the National Environment Award. Programs now active across 12 states, 320 partner schools.",
    image: null,
  },
  {
    year: "2024",
    title: "Still Here. Still Learning.",
    description:
      "Continuing quiet, consistent work — with schools, communities, and policy spaces across India.",
    image: null,
  },
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const scrollStateRef = useRef({ locked: false });

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const handleWheel = (e) => {
      const rect = section.getBoundingClientRect();
      const inView = rect.top <= 80 && rect.bottom >= window.innerHeight * 0.2;
      if (!inView) return;

      const maxScroll = track.scrollWidth - track.clientWidth;
      const atStart = track.scrollLeft <= 0;
      const atEnd = track.scrollLeft >= maxScroll - 2;

      if ((atStart && e.deltaY < 0) || (atEnd && e.deltaY > 0)) return;

      e.preventDefault();
      track.scrollLeft += e.deltaY * 1.4;
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <section className="timeline" ref={sectionRef} id="timeline">
      <div className="timeline__head">
        <p className="timeline__hint">Scroll to move through time</p>
        <h2 className="timeline__heading">Our History</h2>
      </div>

      <div className="timeline__track-wrap" ref={trackRef}>
        {/* Hand-drawn SVG line */}
        <div className="timeline__line-wrap" aria-hidden="true">
          <svg
            className="timeline__line-svg"
            viewBox="0 0 1600 40"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,20 C60,18 110,22 180,19 C240,16 290,23 370,21 C450,19 500,22 580,20 C660,18 710,23 790,20 C870,17 930,22 1010,20 C1090,18 1140,23 1220,21 C1300,19 1360,22 1430,20 C1500,18 1560,21 1600,20"
              stroke="var(--green-soft)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="timeline__track">
          {milestones.map((m, i) => (
            <div className="timeline__item" key={i}>
              <div className="timeline__dot" />
              <div className="timeline__year">{m.year}</div>
              <div className="timeline__content">
                <h3 className="timeline__title">{m.title}</h3>
                <p className="timeline__desc">{m.description}</p>
              </div>
            </div>
          ))}
          {/* End spacer */}
          <div className="timeline__end-spacer" />
        </div>
      </div>
    </section>
  );
}
