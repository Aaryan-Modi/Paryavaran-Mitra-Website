import { useState, useEffect } from "react";
import "./ThrustTOC.css";

export default function ThrustTOC({ sections, activeId }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile TOC on section click
  useEffect(() => {
    setIsMobileOpen(false);
  }, [activeId]);

  return (
    <>
      <div className="thrust-toc__mobile-toggle">
        <button onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? "Close Index" : "Jump to section"}
        </button>
      </div>

      <nav
        className={`thrust-toc ${isMobileOpen ? "thrust-toc--open" : ""}`}
        aria-label="Table of Contents"
      >
        <ul className="thrust-toc__list">
          {sections.map((section) => (
            <li key={section.id} className="thrust-toc__item">
              <a
                href={`#${section.id}`}
                className={`thrust-toc__link ${activeId === section.id ? "thrust-toc__link--active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(section.id)
                    ?.scrollIntoView({ behavior: "smooth" });
                  setIsMobileOpen(false);
                }}
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
