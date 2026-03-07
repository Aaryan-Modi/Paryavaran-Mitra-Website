import { useState } from "react";
import { Link } from "react-router-dom";
import TeamCarousel from "../../components/TeamCarousel/TeamCarousel";
import PersonModal from "../../components/PersonModal/PersonModal";
import "./Team.css";

const teamData = [
  {
    name: "Mahesh Pandya",
    role: "Director",
    tagline: "Environmental & human rights activist",
    photoUrl: "",
    bio: [
      "Mahesh Pandya is an Environmental & human rights activist and has been the Editor of Paryavaran Mitra since 1997.",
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

const staffData = [
  {
    name: "Aarti Patel",
    role: "Legal Coordinator",
    tagline: "Specializes in environmental litigation",
    photoUrl: "",
    bio: [
      "Aarti handles NGT applications and coordinates with pro-bono lawyers across Gujarat to ensure communities have legal representation.",
    ],
  },
  {
    name: "Rajesh Kumar",
    role: "Field Researcher",
    tagline: "Community mobilization expert",
    photoUrl: "",
    bio: [
      "Rajesh travels extensively to document environmental violations and prepare communities for Public Hearings.",
    ],
  },
  {
    name: "Sneha Shah",
    role: "Education Officer",
    tagline: "Youth awareness coordinator",
    photoUrl: "",
    bio: [
      "Sneha designs and implements school programs and eco-club activities reaching thousands of students annually.",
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
        </div>
      </header>

      <section className="team-content">
        <div className="team-page__container">
          {/* BOARD OF TRUSTEES */}
          <div className="team-section team-governance">
            <div className="team-governance__header">
              <h2 className="team-section__title">Board of Trustees</h2>
              <button
                className="team-governance__print"
                onClick={() => window.print()}
              >
                Download Board PDF &darr;
              </button>
            </div>

            <ul className="team-trustees__list">
              <li>
                <strong>Mahesh Pandya</strong>{" "}
                <span className="team-trustees__role">Director</span>
              </li>
              <li>
                <strong>Alka Palrecha Rawal</strong>{" "}
                <span className="team-trustees__role">Trustee</span>
              </li>
              <li>
                <strong>Pankajbhai Buch</strong>{" "}
                <span className="team-trustees__role">Trustee</span>
              </li>
              <li>
                <strong>Persis Ginwala</strong>{" "}
                <span className="team-trustees__role">Trustee</span>
              </li>
            </ul>

            <p className="team-governance__note">
              The Board oversees the organization's strategic programmatic
              direction, ensures financial compliance, and holds an annual
              meeting to review operational impacts and policy advocacy
              strategies.
            </p>
          </div>

          <hr className="team-divider" />

          {/* LEADERSHIP PROFILES */}
          <div className="team-section team-leadership">
            <h2 className="team-section__title">Leadership Profiles</h2>
            <TeamCarousel
              members={teamData}
              onMemberClick={(person) => setSelectedPerson(person)}
            />
          </div>

          <hr className="team-divider" />

          {/* FULL TIME STAFF */}
          <div className="team-section team-staff">
            <h2 className="team-section__title">Full-Time Staff</h2>
            <TeamCarousel
              members={staffData}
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
