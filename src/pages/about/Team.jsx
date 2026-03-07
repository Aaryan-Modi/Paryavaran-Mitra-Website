import { useState } from "react";
import { Link } from "react-router-dom";
import TeamCarousel from "../../components/TeamCarousel/TeamCarousel";
import PersonModal from "../../components/PersonModal/PersonModal";
import "./Team.css";

const teamData = [
  {
    name: "Mahesh Pandya",
    role: "Director",
    tagline: "Environmental & human rights activist, Editor since 1997",
    photoUrl: "",
    bio: [
      "Mahesh Pandya is an Environmental & human rights activist and has been the Editor of Paryavaran Mitra since 1997.",
      "His work bridges the gap between grassroots environmental concerns and policy-level interventions, actively engaging in environmental public hearings and public interest litigations in Gujarat.",
      "He believes in empowering communities through legal education and democratic participation.",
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

export default function Team() {
  const [selectedPerson, setSelectedPerson] = useState(null);

  return (
    <main className="team-page">
      <div className="team-page__print-area">
        <h1>Paryavaran Mitra - Board & Leadership</h1>
      </div>

      <header className="team-page__header">
        <div className="team-page__container">
          <Link to="/about" className="team-page__back">
            &larr; Back to About
          </Link>
          <h1 className="team-page__title">Our Team & Governance</h1>
          <p className="team-page__lead">
            Paryavaran Mitra is governed by a dedicated Board of Trustees drawn
            from diverse fields including social work, law, and environmental
            science. We operate with transparency and an unwavering commitment
            to grassroots empowerment.
          </p>

          <div className="team-stats">
            <div
              className="team-stats__badge"
              aria-label="939 public hearings monitored"
            >
              <span className="team-stats__num">939</span>
              <span className="team-stats__text">public hearings</span>
            </div>
            <div
              className="team-stats__badge"
              aria-label="Over 50,000 students engaged"
            >
              <span className="team-stats__num">50k+</span>
              <span className="team-stats__text">students</span>
            </div>
            <div
              className="team-stats__badge"
              aria-label="Over 25 years of impact"
            >
              <span className="team-stats__num">25+</span>
              <span className="team-stats__text">years</span>
            </div>
          </div>
        </div>
      </header>

      <section className="team-content">
        <div className="team-page__container">
          <div className="team-governance">
            <div className="team-governance__header">
              <h2 className="team-governance__title">Board of Trustees</h2>
              <button
                className="team-governance__print"
                onClick={() => window.print()}
              >
                Download Board PDF &darr;
              </button>
            </div>

            <ul className="team-trustees__list">
              <li>
                <strong>Mahesh Pandya</strong> – Director
              </li>
              <li>
                <strong>Alka Palrecha Rawal</strong> – Trustee
              </li>
              <li>
                <strong>Pankajbhai Buch</strong> – Trustee
              </li>
              <li>
                <strong>Persis Ginwala</strong> – Trustee
              </li>
            </ul>

            <p className="team-governance__note">
              The Board oversees the organization's strategic programmatic
              direction, ensures financial compliance, and holds an annual
              meeting to review operational impacts and policy advocacy
              strategies.
            </p>
          </div>

          <div className="team-leadership">
            <h2 className="team-leadership__title">Leadership Profiles</h2>
            <TeamCarousel
              members={teamData}
              onMemberClick={(person) => setSelectedPerson(person)}
            />
          </div>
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
