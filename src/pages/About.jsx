import { useState } from "react";
import AboutPreview from "../components/AboutPreview/AboutPreview";
import TeamCarousel from "../components/TeamCarousel/TeamCarousel";
import PersonModal from "../components/PersonModal/PersonModal";
import "./About.css";

// Sample Team Data (Move to a separate file ideally)
const teamData = [
  {
    name: "Mahesh Pandya",
    role: "Director",
    tagline: "Environmental & human rights activist, Editor since 1997",
    photoUrl: "", // Add if image available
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

  const thrustAreas = [
    "Environmental Public Hearings",
    "Awareness and Environmental Education",
    "Advocacy and Enviro-legal Interventions",
    "Training and Capacity Building",
    "Networking and Information Dissemination",
  ];

  return (
    <main className="about-landing">
      <header className="about-landing__header">
        <div className="about-landing__container">
          <h1 className="about-landing__title">About Us</h1>
          <p className="about-landing__blurb">
            Paryavaran Mitra is a Gujarat-based non-profit (Regd No.:
            E/20934/Ahmedabad) founded 1997. We serve as an observer to
            UNEP/UNFCCC and have held ECOSOC consultative status since 2018.
          </p>
        </div>
      </header>

      <AboutPreview
        title="Vision & Values"
        linkTo="/about/vision"
        isHeroMode={true}
        summary="Guided by a commitment to equitable development, we envision a future where ecological balance and social justice go hand-in-hand."
      >
        <p>
          <strong>Vision:</strong> To create a sustainable and climate resilient
          society.
        </p>
        <p>
          <strong>Mission:</strong> Striving for sustained and inclusive
          economic growth, social development, and environmental protection.
        </p>
      </AboutPreview>

      <AboutPreview
        title="Thrust Areas"
        linkTo="/about/thrust-areas"
        summary="Our work spans multiple domains to ensure comprehensive environmental justice and sustainable policy implementation."
      >
        <ul className="about-landing__list">
          {thrustAreas.map((area, idx) => (
            <li key={idx}>{area}</li>
          ))}
        </ul>
      </AboutPreview>

      <AboutPreview
        title="Our Team"
        linkTo="/about/team"
        summary="A diverse board of trustees and leadership steering our mission forward."
      >
        <TeamCarousel
          members={teamData}
          onMemberClick={(person) => setSelectedPerson(person)}
        />
      </AboutPreview>

      <PersonModal
        isOpen={!!selectedPerson}
        onClose={() => setSelectedPerson(null)}
        person={selectedPerson}
      />
    </main>
  );
}
