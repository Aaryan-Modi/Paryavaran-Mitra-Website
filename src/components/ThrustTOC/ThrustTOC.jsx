import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import "./ThrustTOC.css";

export default function ThrustTOC({ sections, activeId, onCollapseChange }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const tocRef = useRef(null);

  const activeTitle = useMemo(() => {
    for (const section of sections) {
      if (section.id === activeId) return section.title;
      const child = section.children?.find((item) => item.id === activeId);
      if (child) return child.title;
    }
    return "Jump to section";
  }, [activeId, sections]);

  const jumpTo = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
    setIsMobileOpen(false);
  };

  useEffect(() => {
    const activeItem = tocRef.current?.querySelector("[data-active='true']");
    activeItem?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeId]);

  return (
    <>
      <div className="thrust-toc__mobile-toggle">
        <button
          type="button"
          aria-expanded={isMobileOpen}
          onClick={() => setIsMobileOpen((open) => !open)}
        >
          <span>{activeTitle}</span>
          <ChevronDown size={16} strokeWidth={1.6} />
        </button>
      </div>

      <nav
        ref={tocRef}
        className={`thrust-toc ${isMobileOpen ? "thrust-toc--open" : ""} ${
          isCollapsed ? "thrust-toc--collapsed" : ""
        }`}
        aria-label="Thrust areas table of contents"
      >
        <div className="thrust-toc__topline">
          <div className="thrust-toc__heading">Thrust areas</div>
          <button
            type="button"
            className="thrust-toc__collapse"
            aria-label={isCollapsed ? "Expand thrust areas navigation" : "Collapse thrust areas navigation"}
            aria-expanded={!isCollapsed}
            onClick={() => {
              setIsCollapsed((collapsed) => {
                const nextCollapsed = !collapsed;
                onCollapseChange?.(nextCollapsed);
                return nextCollapsed;
              });
            }}
          >
            {isCollapsed ? (
              <PanelLeftOpen size={16} strokeWidth={1.7} />
            ) : (
              <PanelLeftClose size={16} strokeWidth={1.7} />
            )}
          </button>
        </div>
        <ul className="thrust-toc__list">
          {sections.map((section, index) => {
            const childIsActive = section.children?.some(
              (item) => item.id === activeId,
            );
            const isActive = activeId === section.id || childIsActive;

            return (
              <li key={section.id} className="thrust-toc__item">
                <button
                  type="button"
                  className={`thrust-toc__link ${
                    isActive ? "thrust-toc__link--active" : ""
                  }`}
                  data-active={isActive ? "true" : undefined}
                  onClick={() => jumpTo(section.id)}
                >
                  <span className="thrust-toc__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </button>

                {section.children?.length ? (
                  <ul className="thrust-toc__sublist">
                    {section.children.map((child) => (
                      <li key={child.id}>
                        <button
                          type="button"
                          className={`thrust-toc__sublink ${
                            activeId === child.id
                              ? "thrust-toc__sublink--active"
                              : ""
                          }`}
                          data-active={activeId === child.id ? "true" : undefined}
                          onClick={() => jumpTo(child.id)}
                        >
                          {child.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
