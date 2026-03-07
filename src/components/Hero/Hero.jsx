import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

const slides = [
  { image: "/hero1.png", alt: "Environmental fieldwork" },
  { image: "/hero2.png", alt: "Community engagement" },
  { image: "/hero3.png", alt: "Understanding nature" },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    setActive(idx);
    setIsPlaying(false);
  };

  useEffect(() => {
    if (!isPlaying) {
      clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, [isPlaying]);

  return (
    <section className="hero" id="home">
      <div className="hero__content">
        <div className="hero__text-area">
          <h1 className="hero__title">
            Change grows where understanding takes root.
          </h1>
          <p className="hero__tagline">
            Paryavaran Mitra is an environmental education organization working
            alongside communities, schools, and policymakers to build a
            sustainable future.
          </p>
          <div className="hero__ctas">
            <Link
              to="/about/thrust-areas"
              className="hero__btn hero__btn--primary"
            >
              Explore Our Work
            </Link>
            <Link to="/donate" className="hero__btn hero__btn--secondary">
              Support Our Mission
            </Link>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__slider">
            {slides.map((slide, i) => (
              <div
                key={i}
                className={`hero__slide ${i === active ? "hero__slide--active" : ""}`}
                aria-hidden={i !== active}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="hero__image"
                />
              </div>
            ))}

            <div className="hero__slider-controls">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`hero__dot ${i === active ? "hero__dot--active" : ""}`}
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
