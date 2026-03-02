import { useState, useEffect, useRef } from "react";
import "./Hero.css";

const slides = [
  {
    image: "/hero1.png",
    text: "Environmental education that lasts generations.",
  },
  {
    image: "/hero2.png",
    text: "Working with schools, communities, and policy since 1997.",
  },
  {
    image: "/hero3.png",
    text: "Change grows where understanding takes root.",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    if (animating || idx === active) return;
    setAnimating(true);
    setActive(idx);
    setTimeout(() => setAnimating(false), 900);
  };

  const prev = () => goTo((active - 1 + slides.length) % slides.length);
  const next = () => goTo((active + 1) % slides.length);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setAnimating(true);
      setActive((a) => (a + 1) % slides.length);
      setTimeout(() => setAnimating(false), 900);
    }, 7000);
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <section className="hero" aria-label="Hero">
      {/* Wordmark */}
      <div className="hero__wordmark">
        <span className="hero__wordmark-name">Paryavaran Mitra</span>
        <span className="hero__wordmark-since">Est. 1997</span>
      </div>

      {/* Blob */}
      <div className="hero__blob-wrap">
        <div className="hero__blob">
          <svg
            className="hero__blob-svg"
            viewBox="0 0 600 600"
            xmlns="http://www.w3.org/2000/svg"
          >
            <clipPath id="blob-clip">
              <path d="M300,60 C420,60 540,160 540,300 C540,430 440,540 300,540 C170,540 60,440 60,300 C60,160 180,60 300,60 Z" />
            </clipPath>
          </svg>

          {/* Slide images inside blob */}
          <div
            className="hero__slides"
            style={{ clipPath: "url(#blob-clip-inline)" }}
          >
            <svg width="0" height="0" style={{ position: "absolute" }}>
              <defs>
                <clipPath
                  id="blob-clip-inline"
                  clipPathUnits="objectBoundingBox"
                >
                  <path d="M0.5,0.1 C0.7,0.1 0.9,0.267 0.9,0.5 C0.9,0.717 0.733,0.9 0.5,0.9 C0.283,0.9 0.1,0.733 0.1,0.5 C0.1,0.267 0.3,0.1 0.5,0.1 Z" />
                </clipPath>
              </defs>
            </svg>

            {slides.map((slide, i) => (
              <div
                key={i}
                className={`hero__slide ${i === active ? "hero__slide--active" : ""}`}
                aria-hidden={i !== active}
              >
                <img
                  src={slide.image}
                  alt={slide.text}
                  className="hero__slide-img"
                />
              </div>
            ))}

            {/* Overlay tint */}
            <div className="hero__slide-overlay" />
          </div>

          {/* Blob breathing ring */}
          <div className="hero__blob-ring" />
        </div>

        {/* Slide text — OUTSIDE blob, below */}
        <div className="hero__caption-wrap">
          {slides.map((slide, i) => (
            <p
              key={i}
              className={`hero__caption ${i === active ? "hero__caption--active" : ""}`}
              aria-live={i === active ? "polite" : undefined}
            >
              {slide.text}
            </p>
          ))}
        </div>

        {/* Dots */}
        <div className="hero__dots" role="tablist" aria-label="Slides">
          {slides.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === active}
              className={`hero__dot ${i === active ? "hero__dot--active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        className="hero__arrow hero__arrow--prev"
        onClick={prev}
        aria-label="Previous slide"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            d="M15 18l-6-6 6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        className="hero__arrow hero__arrow--next"
        onClick={next}
        aria-label="Next slide"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            d="M9 18l6-6-6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Scroll cue */}
      <div className="hero__scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect
            x="6"
            y="4"
            width="4"
            height="8"
            rx="2"
            fill="currentColor"
            opacity="0.5"
          />
          <line
            x1="8"
            y1="17"
            x2="8"
            y2="22"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
}
