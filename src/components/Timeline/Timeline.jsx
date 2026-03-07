import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./Timeline.css";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "Origins",
    title: "Ranjitnagar Village",
    description:
      "The organisation traces its roots to grassroots environmental struggles in Panchmahal district.",
  },
  {
    year: "Crisis",
    title: "Industrial Pollution",
    description:
      "Local communities suffered from excessive fluoride released by Gujarat Fluorochemicals Ltd.",
  },
  {
    year: "Impact",
    title: "Contamination",
    description:
      "Air, water, and soil were contaminated. Crops were damaged and groundwater became unsafe.",
  },
  {
    year: "Action",
    title: "Legal Activism",
    description:
      "Driven by environmental health risks, communities sought legal intervention and environmental accountability.",
  },
  {
    year: "Formation",
    title: "Paryavaran Mitra",
    description:
      "This environmental struggle led to the institutional formation of Paryavaran Mitra to continue supporting environmental justice movements.",
  },
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;

      // Calculate how far we need to slide to show the end
      const getScrollAmount = () =>
        -(track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top 80px", // Just below navbar
        end: () => `+=${getScrollAmount() * -1}`, // Scroll distance equals slide distance
        pin: true,
        animation: tween,
        scrub: 1, // Smooth scrubbing
        invalidateOnRefresh: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="timeline" ref={sectionRef} id="timeline">
      <div className="timeline__head">
        <p className="timeline__hint">Scroll to move through time</p>
        <h2 className="timeline__heading">Our Journey</h2>
      </div>

      <div className="timeline__track-wrap">
        <div className="timeline__track" ref={trackRef}>
          {/* Hand-drawn SVG line directly moving with track */}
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
          {/* Fading end spacer */}
          <div className="timeline__end-spacer">
            <span>The journey continues...</span>
          </div>
        </div>
      </div>
    </section>
  );
}
