import { useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, BookOpen, Scale, Users, Network, Globe } from "lucide-react";
import PageHero from "../components/PageHero/PageHero";
import TeamCarousel from "../components/TeamCarousel/TeamCarousel";
import PersonModal from "../components/PersonModal/PersonModal";
import "./About.css";

const teamData = [
  {
    name: "Mahesh Pandya",
    role: "Director",
    tagline: "Environmental & human rights activist, Editor since 1997",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Mahesh Pandya is an Environmental & human rights activist and has been the Editor of Paryavaran Mitra since 1997.",
      "His work bridges the gap between grassroots environmental concerns and policy-level interventions.",
      "The original organization structure identifies the Director as responsible for the overall direction of the NGO and day-to-day activities.",
    ],
  },
  {
    name: "Alka Palrecha Rawal",
    role: "Trustee",
    tagline: "Board Member",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Alka Palrecha Rawal is listed on the original website as a member of the Board of Trustees.",
      "As a trustee, she contributes to the governance structure that approves and monitors annual plans, planning and strategy for Paryavaran Mitra.",
    ],
  },
  {
    name: "Pankajbhai Buch",
    role: "Trustee",
    tagline: "Board Member",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Pankajbhai Buch is listed on the original website as a member of the Board of Trustees.",
      "As a trustee, he contributes to Board oversight, planning and strategy for the organization's environmental education and advocacy work.",
    ],
  },
  {
    name: "Persis Ginwala",
    role: "Trustee",
    tagline: "Board Member",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Persis Ginwala is listed on the original website as a member of the Board of Trustees.",
      "As a trustee, she contributes to the governance structure supporting Paryavaran Mitra's public participation, ecological justice and environmental awareness work.",
    ],
  },
];

export default function About() {
  const [selectedPerson, setSelectedPerson] = useState(null);

  return (
    <main className="about-page">
      <PageHero
        eyebrow="Since 1997"
        title="About Paryavaran Mitra"
        subtitle="Gujarat-based environmental organization working on governance, public participation, and ecological justice."
        bgImage="https://paryavaranmitra.org.in/wp-content/uploads/2024/07/01.jpg"
      >
        <ul className="about-hero__credentials">
          <li>Observer organization to UNEP and UNFCCC</li>
          <li>Special Consultative Status with ECOSOC since 2018</li>
        </ul>
      </PageHero>

      {/* Organization History */}
      <section className="about-section about-section--paper about-history">
        <div className="about-section__inner about-history__inner">
          <div className="about-section__label">Institutional history</div>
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
      <section className="about-section about-section--tint about-vision">
        <div className="about-section__inner about-vision__inner">
          <div className="about-section__label">Founding orientation</div>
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
      <section className="about-section about-section--deep about-objectives">
        <div className="about-section__inner about-objectives__inner">
          <div className="about-section__label">Public purpose</div>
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
      <section className="about-section about-section--paper about-thrust">
        <div className="about-section__inner about-thrust__inner">
          <div className="about-thrust__header">
            <div className="about-section__label">Thrust areas</div>
            <h2 className="about-section-heading">Our Work Areas</h2>
            <p>
              We span multiple domains to ensure comprehensive environmental
              justice.
            </p>
          </div>
          <ul className="about-thrust__list">
            <li>
              <span className="thrust-icon"><Leaf size={16} strokeWidth={1.5} /></span>
              <Link to="/about/thrust-areas#environmental-public-hearing">
                Environmental Public Hearings
              </Link>
            </li>
            <li>
              <span className="thrust-icon"><BookOpen size={16} strokeWidth={1.5} /></span>
              <Link to="/about/thrust-areas#awareness-programs">
                Environmental Awareness Programmes
              </Link>
            </li>
            <li>
              <span className="thrust-icon"><Scale size={16} strokeWidth={1.5} /></span>
              <Link to="/about/thrust-areas#advocacy-policy-intervention">
                Advocacy & Legal Interventions
              </Link>
            </li>
            <li>
              <span className="thrust-icon"><Users size={16} strokeWidth={1.5} /></span>
              <Link to="/about/thrust-areas#training-capacity-building">
                Training & Capacity Building
              </Link>
            </li>
            <li>
              <span className="thrust-icon"><Network size={16} strokeWidth={1.5} /></span>
              <Link to="/about/thrust-areas#networking-collaboration">
                Networking Initiatives
              </Link>
            </li>
            <li>
              <span className="thrust-icon"><Globe size={16} strokeWidth={1.5} /></span>
              <Link to="/about/thrust-areas#international-engagement">
                International Environmental Engagement
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Team Preview */}
      <section className="about-section about-section--tint about-team-preview">
        <div className="about-section__inner about-team-preview__inner">
          <div className="about-team-preview__header">
            <div>
              <div className="about-section__label">Leadership</div>
              <h2 className="about-section-heading">Our Leadership</h2>
            </div>
            <Link to="/about/team" className="about-team-preview__link">
              Meet the full team
            </Link>
          </div>
          <TeamCarousel
            members={teamData}
            onMemberClick={(person) => setSelectedPerson(person)}
            showPhotos={false}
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
