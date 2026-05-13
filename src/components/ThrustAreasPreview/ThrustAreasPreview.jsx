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
        <div className="thrust-preview__grid">
          {thrustAreas.map((area, i) => (
            <Link to={area.href} key={i} className="thrust-preview__card">
              <h3 className="thrust-preview__card-title">{area.title}</h3>
              <div className="thrust-preview__card-arrow">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    d="M5 12h14M12 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
