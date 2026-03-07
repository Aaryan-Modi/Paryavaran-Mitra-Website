import { Link } from "react-router-dom";
import "./AboutPreview.css";

export default function AboutPreview({
  title,
  summary,
  linkTo,
  children,
  isHeroMode = false,
}) {
  return (
    <section
      className={`about-preview ${isHeroMode ? "about-preview--hero" : ""}`}
    >
      <div className="about-preview__content">
        <h2 className="about-preview__title">{title}</h2>
        {summary && <div className="about-preview__summary">{summary}</div>}
        {children && <div className="about-preview__extra">{children}</div>}

        {linkTo && (
          <div className="about-preview__action">
            <Link to={linkTo} className="about-preview__link">
              View more <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
