import { useState } from "react";
import { Link } from "react-router-dom";
import TeamCarousel from "../components/TeamCarousel/TeamCarousel";
import PersonModal from "../components/PersonModal/PersonModal";
import "./About.css";

const teamData = [
  {
    name: "Mahesh Pandya",
    role: "Director",
    tagline: "Environmental & human rights activist, Editor since 1997",
    photoUrl: "",
    bio: [
      "Mahesh Pandya is an Environmental & human rights activist and has been the Editor of Paryavaran Mitra since 1997.",
      "His work bridges the gap between grassroots environmental concerns and policy-level interventions.",
    ],
  },
  {
    name: "Alka Palrecha Rawal",
    role: "Trustee",
    tagline: "Board Member",
    photoUrl: "",
    bio: [
      "Alka Palrecha Rawal is a dedicated member of the Board of Trustees, guiding the strategic direction of Paryavaran Mitra.",
    ],
  },
  {
    name: "Pankajbhai Buch",
    role: "Trustee",
    tagline: "Board Member",
    photoUrl: "",
    bio: [
      "Pankajbhai Buch serves on the Board of Trustees, contributing to the organization's governance.",
    ],
  },
  {
    name: "Persis Ginwala",
    role: "Trustee",
    tagline: "Board Member",
    photoUrl: "",
    bio: [
      "Persis Ginwala is a key advisor and Trustee on the Paryavaran Mitra Board.",
    ],
  },
];

export default function About() {
  const [selectedPerson, setSelectedPerson] = useState(null);

  return (
    <main className="about-page">
      {/* About Hero */}
      <section className="about-hero">
        <div className="about-hero__inner">
          <div className="about-hero__content">
            <h1 className="about-hero__title">About Paryavaran Mitra</h1>
            <p className="about-hero__intro">
              Paryavaran Mitra is a Gujarat-based non-profit organization
              working on environmental governance, public participation, and
              sustainable development. Founded in 1997, the organization engages
              with communities, policymakers, and institutions to strengthen
              environmental justice and ecological awareness.
            </p>
            <ul className="about-hero__credentials">
              <li>Observer organization to UNEP and UNFCCC</li>
              <li>Special Consultative Status with ECOSOC since 2018</li>
            </ul>
          </div>
          <div className="about-hero__visual">
            <img
              src="/hero1.png"
              alt="Environmental fieldwork"
              className="about-hero__img"
            />
          </div>
        </div>
      </section>

      {/* Organization History */}
      <section className="about-history">
        <div className="about-history__inner">
          <div className="about-history__text-block">
            <h2 className="about-section-heading">Our Journey</h2>
            <div className="about-history__narrative">
              <p>
                The organisation traces its origins to grassroots environmental
                struggles in Panchmahal district.
              </p>
              <p>
                Industrial pollution from Gujarat Fluorochemicals Ltd. released
                excessive fluoride, contaminating air, soil and water.
              </p>
              <p>Villagers experienced:</p>
              <ul className="about-history__list">
                <li>Unsafe groundwater</li>
                <li>Crop damage</li>
                <li>Environmental health risks</li>
              </ul>
              <p>
                Local communities sought legal intervention and environmental
                accountability.
              </p>
              <p>
                This environmental struggle eventually led to the institutional
                formation of Paryavaran Mitra, which continues to support
                environmental justice movements and community rights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Guiding Philosophy */}
      <section className="about-vision">
        <div className="about-vision__inner">
          <div className="about-vision__grid">
            <div className="about-vision__card">
              <h3>Vision</h3>
              <p>To create a sustainable and climate resilient society.</p>
            </div>
            <div className="about-vision__card">
              <h3>Mission</h3>
              <p>
                Striving for sustained and inclusive economic growth, social
                development, and environmental protection.
              </p>
            </div>
            <div className="about-vision__card about-vision__card--wide">
              <h3>Guiding Philosophy</h3>
              <p>
                Ecological balance and social justice must progress together
                through participatory governance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="about-objectives">
        <div className="about-objectives__inner">
          <h2 className="about-section-heading">Our Objectives</h2>
          <ol className="about-objectives__list">
            <li>
              Promote environmental education and awareness among youth, women
              and civil society.
            </li>
            <li>
              Encourage inclusive participation in environmental governance and
              decision making.
            </li>
            <li>
              Strengthen local community networks to address environmental
              challenges collectively.
            </li>
            <li>
              Support communities in accessing environmental justice and legal
              remedies.
            </li>
            <li>
              Encourage effective implementation and enforcement of
              environmental protection laws.
            </li>
          </ol>
        </div>
      </section>

      {/* Thrust Areas Summary */}
      <section className="about-thrust">
        <div className="about-thrust__inner">
          <div className="about-thrust__header">
            <h2 className="about-section-heading">Our Work Areas</h2>
            <p>
              We span multiple domains to ensure comprehensive environmental
              justice.
            </p>
          </div>
          <ul className="about-thrust__list">
            <li>
              <span className="thrust-icon">🌿</span>
              <Link to="/about/thrust-areas#hearings">
                Environmental Public Hearings
              </Link>
            </li>
            <li>
              <span className="thrust-icon">📚</span>
              <Link to="/about/thrust-areas#education">
                Environmental Awareness Programmes
              </Link>
            </li>
            <li>
              <span className="thrust-icon">⚖️</span>
              <Link to="/about/thrust-areas#advocacy">
                Advocacy & Legal Interventions
              </Link>
            </li>
            <li>
              <span className="thrust-icon">👥</span>
              <Link to="/about/thrust-areas#training">
                Training & Capacity Building
              </Link>
            </li>
            <li>
              <span className="thrust-icon">🔗</span>
              <Link to="/about/thrust-areas#networking">
                Networking Initiatives
              </Link>
            </li>
            <li>
              <span className="thrust-icon">🌍</span>
              <Link to="/about/thrust-areas#international">
                International Environmental Engagement
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Team Preview */}
      <section className="about-team-preview">
        <div className="about-team-preview__inner">
          <div className="about-team-preview__header">
            <h2 className="about-section-heading">Our Leadership</h2>
            <Link to="/about/team" className="about-team-preview__link">
              Meet the full team →
            </Link>
          </div>
          <TeamCarousel
            members={teamData}
            onMemberClick={(person) => setSelectedPerson(person)}
          />
        </div>
      </section>

      <PersonModal
        isOpen={!!selectedPerson}
        onClose={() => setSelectedPerson(null)}
        person={selectedPerson}
      />
    </main>
  );
}
