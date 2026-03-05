import { useRef, useEffect } from "react";
import "./Work.css";

const blocks = [
  {
    id: "education",
    title: "Education",
    subtitle: "Learning that changes behaviour, not just scores.",
    body: "We design environmental curricula that are embedded in the school day — not treated as extras. Students in our programs show measurable improvement in ecological literacy and sustain those changes into adulthood. Outcomes are documented, not assumed.",
    image: "/work-education.jpg",
    imageAlt: "Children studying in a forest setting",
  },
  {
    id: "community",
    title: "Community\nEngagement",
    subtitle: "Local voices. Local action. Lasting ownership.",
    body: "Communities participate in designing solutions to the environmental problems they live with. Our role is facilitation — not prescription. Village groups, women's collectives, and local youth networks have led watershed restoration, waste reduction, and green space initiatives that have persisted for over a decade.",
    image: "/work-community.jpg",
    imageAlt: "Community members working along a river",
  },
  {
    id: "research",
    title: "Research\n& Policy",
    subtitle: "Evidence that decision-makers can rely on.",
    body: "Our research team documents what works and what doesn't — with rigour. Findings are published, shared with state education boards, and have directly informed revisions to environmental science syllabi in three states. We believe that good policy begins with careful observation.",
    image: "/work-research.jpg",
    imageAlt: "Researcher taking notes in the field",
  },
];

export default function Work() {
  const blockRefs = useRef([]);

  useEffect(() => {
    const images = document.querySelectorAll(".work__image-inner");
    const texts = document.querySelectorAll(".work__text-side");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("work__block--visible");
          }
        });
      },
      { threshold: 0.3 },
    );

    document
      .querySelectorAll(".work__block")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="work" id="work">
      <div className="work__intro">
        <p className="work__eyebrow">What we do</p>
        <h2 className="work__heading">Three areas of practice.</h2>
      </div>

      <div className="work__blocks">
        {blocks.map((block, i) => (
          <div
            key={block.id}
            className={`work__block work__block--${i % 2 === 0 ? "normal" : "reversed"}`}
            ref={(el) => (blockRefs.current[i] = el)}
          >
            <div className="work__text-side">
              <h3 className="work__block-title">
                {block.title.split("\n").map((line, j) => (
                  <span key={j} className="work__title-line">
                    {line}
                  </span>
                ))}
              </h3>
              <p className="work__block-subtitle">{block.subtitle}</p>
              <p className="work__block-body">{block.body}</p>
            </div>
            <div className="work__image-side">
              <div className="work__image-inner">
                <img
                  src={block.image}
                  alt={block.imageAlt}
                  className="work__img"
                  onError={(e) => {
                    // Graceful fallback with a colored placeholder
                    e.target.style.background = `var(--green-pale)`;
                    e.target.style.opacity = "0.6";
                    e.target.src = "";
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
