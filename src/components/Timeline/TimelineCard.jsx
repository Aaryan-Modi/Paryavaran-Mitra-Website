import { useEffect, useRef } from "react";
import "./TimelineCard.css";

export default function TimelineCard({
  year,
  title,
  description,
  index,
  total,
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    // We use IntersectionObserver on the card itself to trigger the fade up
    // However, since it's scrolling horizontally while the page is pinned,
    // the true "intersection" with the viewport can be tricky if we don't watch carefully.
    // GSAP ScrollTrigger would be easier here, or we can use a basic observer.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("timeline-card--visible");
          } else {
            // "reverse on upward scroll" (or scrolling backward horizontally)
            if (entry.boundingClientRect.left > window.innerWidth / 2) {
              entry.target.classList.remove("timeline-card--visible");
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.3,
      },
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="timeline-card" ref={cardRef}>
      <div className="timeline-card__year">{year}</div>
      <h3 className="timeline-card__title">{title}</h3>
      <p className="timeline-card__desc">{description}</p>
    </div>
  );
}
