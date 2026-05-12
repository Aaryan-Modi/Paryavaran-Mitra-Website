import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./Timeline.css";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    num: "01",
    phase: "Origins",
    title: "Ranjitnagar Village",
    body: "The organisation traces its roots to the Panchmahal district — where ordinary communities first raised their voices against ecological destruction.",
    accent: "#a3b18a",
  },
  {
    num: "02",
    phase: "Crisis",
    title: "Industrial Pollution",
    body: "Gujarat Fluorochemicals Ltd. released excessive fluoride into the environment. What began as a local concern quickly became a regional health emergency.",
    accent: "#c87965",
  },
  {
    num: "03",
    phase: "Impact",
    title: "Land, Water & Crops",
    body: "Air, soil, and groundwater were contaminated. Farmers lost harvests. Communities lost trust in the land they had cultivated for generations.",
    accent: "#588157",
  },
  {
    num: "04",
    phase: "Action",
    title: "Legal Activism",
    body: "Communities sought legal intervention and demanded environmental accountability — setting a precedent for grassroots environmental justice in India.",
    accent: "#8b9973",
  },
  {
    num: "05",
    phase: "Formation",
    title: "Paryavaran Mitra",
    body: "Born from this struggle, Paryavaran Mitra was formed to ensure no community faces environmental injustice alone. We have been working since 1997.",
    accent: "#3a5a40",
    isLast: true,
  },
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;

      const getScrollAmount = () =>
        -(track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        onUpdate() {
          if (!progressRef.current) return;
          const progress = Math.abs(this.targets()[0]._gsap.x) / Math.abs(getScrollAmount());
          progressRef.current.style.setProperty("--prog", Math.min(progress, 1));
        },
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top 72px",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: true,
        animation: tween,
        scrub: 1.2,
        invalidateOnRefresh: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tl" ref={sectionRef} id="timeline">
      {/* Section header */}
      <div className="tl__head">
        <span className="tl__eyebrow">Our Story</span>
        <h2 className="tl__heading">How we came to be</h2>
        <div className="tl__progress" ref={progressRef}>
          {chapters.map((_, i) => (
            <span key={i} className="tl__prog-dot" style={{ "--idx": i }} />
          ))}
          <div className="tl__prog-bar" />
        </div>
      </div>

      {/* Horizontal track */}
      <div className="tl__wrap">
        <div className="tl__track" ref={trackRef}>
          {chapters.map((ch, i) => (
            <article className="tl__card" key={i} style={{ "--accent": ch.accent }}>
              {/* Ghost chapter number */}
              <span className="tl__ghost-num" aria-hidden="true">{ch.num}</span>

              <div className="tl__card-inner">
                {/* Phase badge */}
                <span className="tl__phase">{ch.phase}</span>

                {/* Decorative dot-line connector */}
                {i < chapters.length - 1 && (
                  <div className="tl__connector" aria-hidden="true">
                    <svg viewBox="0 0 80 8" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="4" x2="80" y2="4" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                    </svg>
                  </div>
                )}

                {/* Accent bar */}
                <div className="tl__accent-bar" />

                <h3 className="tl__title">{ch.title}</h3>
                <p className="tl__body">{ch.body}</p>

                {ch.isLast && (
                  <Link to="/about" className="tl__cta">
                    Learn more about us
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                )}
              </div>
            </article>
          ))}

          {/* End spacer */}
          <div className="tl__end" aria-hidden="true">
            <span>The journey continues</span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <p className="tl__hint">
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
          <path d="M1 7h16M11 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Scroll to move through time
      </p>
    </section>
  );
}
