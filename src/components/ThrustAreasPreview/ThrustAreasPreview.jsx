import { Link } from "react-router-dom";
import "./ThrustAreasPreview.css";

const thrustAreas = [
  {
    title: "Environmental Public Hearings",
    href: "/about/thrust-areas#hearings",
  },
  {
    title: "Awareness & Environmental Education",
    href: "/about/thrust-areas#education",
  },
  {
    title: "Advocacy & Enviro-Legal Interventions",
    href: "/about/thrust-areas#advocacy",
  },
  {
    title: "Training & Capacity Building",
    href: "/about/thrust-areas#training",
  },
  {
    title: "Networking & Information Sharing",
    href: "/about/thrust-areas#networking",
  },
  {
    title: "International Participation",
    href: "/about/thrust-areas#international",
  },
];

export default function ThrustAreasPreview() {
  return (
    <section className="thrust-preview" id="thrust-areas-preview">
      <div className="thrust-preview__inner">
        <span className="thrust-preview__eyebrow">What we do</span>
        <h2 className="thrust-preview__title">Our Thrust Areas</h2>
        <ol className="thrust-preview__list" data-reveal-children>
          {thrustAreas.map((area, i) => (
            <li key={i} className="thrust-preview__item">
              <Link to={area.href} className="thrust-preview__link">
                <span className="thrust-preview__item-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="thrust-preview__item-title">{area.title}</h3>
                <span className="thrust-preview__item-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
