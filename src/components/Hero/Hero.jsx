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
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    if (animating || idx === active) return;
    setAnimating(true);
    setActive(idx);
    setIsPlaying(false); // Pause on manual interaction
    setTimeout(() => setAnimating(false), 900);
  };

  const prev = () => goTo((active - 1 + slides.length) % slides.length);
  const next = () => goTo((active + 1) % slides.length);

  useEffect(() => {
    if (!isPlaying) {
      clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setAnimating(true);
      setActive((a) => (a + 1) % slides.length);
      setTimeout(() => setAnimating(false), 900);
    }, 7000);
    return () => clearInterval(timerRef.current);
  }, [isPlaying]);

  return (
    <section className="hero" id="home" aria-label="Hero">
      {/* Blob */}
      <div className="hero__blob-wrap">
        <div className="hero__slider-container">
          {/* Slide images */}
          <div
            className="hero__slides"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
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
          </div>

          {/* Overlay tint */}
          <div className="hero__slide-overlay" />

          {/* Slide text — INSIDE slider, overlaying image */}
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
          {/* Slider Controls (Dots + Play/Pause) */}
          <div className="hero__controls">
            <button
              className="hero__play-pause"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pause slider" : "Play slider"}
            >
              {isPlaying ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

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
    </section >
  );
}
