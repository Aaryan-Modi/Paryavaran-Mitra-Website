import { useState, useRef } from "react";
import "./TeamCarousel.css";

export default function TeamCarousel({ members, onMemberClick }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === "left" ? -300 : 300;
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="team-carousel">
      <div className="team-carousel__controls">
        <button
          className="team-carousel__btn team-carousel__btn--left"
          onClick={() => scroll("left")}
          aria-label="Scroll left"
        >
          &larr;
        </button>
        <button
          className="team-carousel__btn team-carousel__btn--right"
          onClick={() => scroll("right")}
          aria-label="Scroll right"
        >
          &rarr;
        </button>
      </div>

      <div
        className="team-carousel__track"
        ref={scrollRef}
        role="region"
        aria-label="Team members carousel"
        tabIndex="0"
      >
        {members.map((member, idx) => (
          <button
            key={idx}
            className="team-carousel__item"
            onClick={() => onMemberClick(member)}
            aria-label={`View biography of ${member.name}`}
          >
            <div className="team-carousel__photo">
              {member.photoUrl ? (
                <img src={member.photoUrl} alt="" />
              ) : (
                <div className="team-carousel__placeholder"></div>
              )}
            </div>
            <div className="team-carousel__info">
              <h4 className="team-carousel__name">{member.name}</h4>
              <p className="team-carousel__role">{member.role}</p>
              <p className="team-carousel__tagline">{member.tagline}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
