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
    body: "In the river valleys of Panchmahal, ordinary farming communities began to notice something wrong — with the air, the water, the crops. Their unease would become the seed of a movement.",
    detail: "1990s · Panchmahal, Gujarat",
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
    body: "Air, soil, and groundwater were contaminated in concentric circles outward from the plant. Farmers lost harvests they had tended for generations. Trust in the land — and in the state — collapsed.",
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
    detail: "Founded 1997 · Ahmedabad",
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
      const cards = track.querySelectorAll(".tl__card");

      const getScrollAmount = () =>
        -(track.scrollWidth - window.innerWidth + 96);

      // Stagger card reveal on initial scroll-in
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
        }
      );

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        onUpdate() {
          if (!progressRef.current) return;
          const progress =
            Math.abs(this.targets()[0]._gsap.x) / Math.abs(getScrollAmount());
          progressRef.current.style.setProperty(
            "--prog",
            Math.min(progress, 1)
          );
        },
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top 72px",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: true,
        animation: tween,
        scrub: 1.4,
        invalidateOnRefresh: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tl" ref={sectionRef} id="timeline">
      <div className="tl__head">
        <div className="tl__head-left">
          <span className="tl__eyebrow">Our Story</span>
          <h2 className="tl__heading">How we came to be</h2>
        </div>
        <div className="tl__progress" ref={progressRef}>
          {chapters.map((_, i) => (
            <span key={i} className="tl__prog-dot" style={{ "--idx": i }} />
          ))}
          <div className="tl__prog-bar" />
        </div>
      </div>

      <div className="tl__wrap">
        <div className="tl__track" ref={trackRef}>
          {chapters.map((ch, i) => (
            <article
              className="tl__card"
              key={i}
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
                          x1="0" y1="4" x2="100" y2="4"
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
        Scroll to move through time
      </p>
    </section>
  );
}
