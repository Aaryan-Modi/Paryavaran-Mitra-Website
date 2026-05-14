import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./Timeline.css";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    num: "01",
    phase: "Origins",
    title: "Ranjitnagar Village",
    body: "In the river valleys of Panchmahal, ordinary farming communities began to notice something wrong - with the air, the water, the crops. Their unease would become the seed of a movement.",
    detail: "1990s - Panchmahal, Gujarat",
    accent: "#a3b18a",
  },
  {
    num: "02",
    phase: "Crisis",
    title: "The Fluoride Emergency",
    body: "Gujarat Fluorochemicals Ltd. discharged excessive fluoride into the surrounding environment. Cattle fell ill. Children's teeth turned brittle. The land itself bore the signature of industrial negligence.",
    detail: "A regional health emergency unfolds",
    accent: "#c87965",
  },
  {
    num: "03",
    phase: "Devastation",
    title: "Land, Water & Livelihood",
    body: "Air, soil, and groundwater were contaminated in concentric circles outward from the plant. Farmers lost harvests they had tended for generations. Trust in the land - and in the state - collapsed.",
    detail: "Communities lose what cannot be compensated",
    accent: "#588157",
  },
  {
    num: "04",
    phase: "Resistance",
    title: "Legal Reckoning",
    body: "Villagers and activists demanded accountability through the courts and public hearings. For the first time, environmental law was wielded as a tool of justice by those it was meant to protect.",
    detail: "A precedent for grassroots environmental law",
    accent: "#8b9973",
  },
  {
    num: "05",
    phase: "Formation",
    title: "Paryavaran Mitra",
    body: "Born from this struggle in 1997, Paryavaran Mitra was formed on a single conviction: no community should face environmental injustice without the knowledge, language, or allies to fight back.",
    detail: "Founded 1997 - Ahmedabad",
    accent: "#3a5a40",
    isLast: true,
  },
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const trackInnerRef = useRef(null);
  const releaseTimerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      const cards = track?.querySelectorAll(".tl__card") || [];

      gsap.fromTo(
        cards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const updateTrackState = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const cards = Array.from(track.querySelectorAll(".tl__card"));
      const isAtEnd = track.scrollLeft >= maxScroll - 12;
      const trackRect = track.getBoundingClientRect();
      const trackCenter = trackRect.left + trackRect.width / 2;
      const activeIndex = isAtEnd
        ? chapters.length - 1
        : cards.reduce(
            (closest, card, index) => {
              const cardRect = card.getBoundingClientRect();
              const distance = Math.abs(
                cardRect.left + cardRect.width / 2 - trackCenter,
              );
              return distance < closest.distance ? { index, distance } : closest;
            },
            { index: 0, distance: Number.POSITIVE_INFINITY },
          ).index;

      setActiveChapter(activeIndex);
      setCanScrollLeft(track.scrollLeft > 8);
      setCanScrollRight(track.scrollLeft < maxScroll - 8);
    };

    updateTrackState();
    track.addEventListener("scroll", updateTrackState, { passive: true });
    window.addEventListener("resize", updateTrackState);

    return () => {
      track.removeEventListener("scroll", updateTrackState);
      window.removeEventListener("resize", updateTrackState);
    };
  }, []);

  const scrollTrack = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector(".tl__card");
    const distance = card ? card.offsetWidth : track.clientWidth * 0.8;
    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  const releaseStretch = () => {
    window.clearTimeout(releaseTimerRef.current);
    releaseTimerRef.current = window.setTimeout(() => {
      trackInnerRef.current?.style.setProperty("--edge-pull", "0px");
    }, 140);
  };

  const handleWheel = (event) => {
    const track = trackRef.current;
    if (!track) return;

    const horizontalDelta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.shiftKey
          ? event.deltaY
          : 0;

    if (!horizontalDelta) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const pullingLeft = track.scrollLeft <= 0 && horizontalDelta < 0;
    const pullingRight = track.scrollLeft >= maxScroll - 1 && horizontalDelta > 0;

    if (!pullingLeft && !pullingRight) return;

    const direction = pullingLeft ? 1 : -1;
    const pull = direction * Math.min(48, Math.abs(horizontalDelta) * 0.28);
    trackInnerRef.current?.style.setProperty("--edge-pull", `${pull}px`);
    releaseStretch();
  };

  return (
    <section className="tl" ref={sectionRef} id="timeline">
      <div className="tl__head">
        <div className="tl__head-left">
          <span className="tl__eyebrow">Our Story</span>
          <h2 className="tl__heading">How we came to be</h2>
        </div>
        <div className="tl__progress">
          {chapters.map((_, i) => (
            <span
              key={i}
              className={`tl__prog-dot ${
                activeChapter === i ? "tl__prog-dot--active" : ""
              }`}
            />
          ))}
        </div>
      </div>

      <div className="tl__wrap">
        <button
          type="button"
          className="tl__nav tl__nav--left"
          aria-label="Previous story chapter"
          disabled={!canScrollLeft}
          onClick={() => scrollTrack(-1)}
        >
          <ChevronLeft size={24} strokeWidth={1.7} />
        </button>

        <div className="tl__track" ref={trackRef} onWheel={handleWheel}>
          <div className="tl__track-inner" ref={trackInnerRef}>
            {chapters.map((ch, i) => (
              <article
                className="tl__card"
                key={ch.num}
                style={{ "--accent": ch.accent }}
              >
                <span className="tl__ghost-num" aria-hidden="true">
                  {ch.num}
                </span>

                <div className="tl__card-inner">
                  <div className="tl__card-top">
                    <span className="tl__phase">{ch.phase}</span>
                    {i < chapters.length - 1 && (
                      <div className="tl__connector" aria-hidden="true">
                        <svg viewBox="0 0 100 8" xmlns="http://www.w3.org/2000/svg">
                          <line
                            x1="0"
                            y1="4"
                            x2="100"
                            y2="4"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="3 5"
                          />
                          <polygon points="96,1 100,4 96,7" fill="currentColor" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="tl__accent-bar" />
                  <h3 className="tl__title">{ch.title}</h3>
                  <p className="tl__body">{ch.body}</p>
                  <span className="tl__detail">{ch.detail}</span>

                  {ch.isLast && (
                    <Link to="/about" className="tl__cta">
                      Learn more about us
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M2 7h10M8 3l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  )}
                </div>
              </article>
            ))}

            <div className="tl__end" aria-hidden="true">
              <span>The journey continues</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="tl__nav tl__nav--right"
          aria-label="Next story chapter"
          disabled={!canScrollRight}
          onClick={() => scrollTrack(1)}
        >
          <ChevronRight size={24} strokeWidth={1.7} />
        </button>
      </div>

      <p className="tl__hint">
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
          <path
            d="M1 7h16M11 1l6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Swipe horizontally or use the buttons to move through time
      </p>
    </section>
  );
}
