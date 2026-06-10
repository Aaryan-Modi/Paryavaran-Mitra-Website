import { useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, BookOpen, Scale, Users, Network, Globe } from "lucide-react";
import PageHero from "../components/PageHero/PageHero";
import TeamCarousel from "../components/TeamCarousel/TeamCarousel";
import PersonModal from "../components/PersonModal/PersonModal";
import SEO from "../components/SEO/SEO";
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
      <SEO
        title="About Us"
        description="Learn about Paryavaran Mitra's 27 years of environmental work in Gujarat — our mission, history, and the communities we serve."
        path="/about"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "About", url: "/about" }]}
        faqItems={[
          {
            q: "What does Paryavaran Mitra do?",
            a: "Paryavaran Mitra is an Ahmedabad-based environmental NGO that monitors environmental public hearings, conducts ecological education programmes for schools and communities, provides legal advocacy for pollution-affected communities, and participates in international climate policy forums. Founded in 1997."
          },
          {
            q: "Where is Paryavaran Mitra located?",
            a: "Paryavaran Mitra is headquartered in Thaltej, Ahmedabad, Gujarat, India, and works primarily across Gujarat with field presence in Panchmahal, Valsad, Surat, and Ahmedabad districts."
          },
          {
            q: "Is Paryavaran Mitra a registered NGO?",
            a: "Yes. Paryavaran Mitra has Special Consultative Status with the United Nations Economic and Social Council (ECOSOC) since 2018, and is an observer organisation to the UNFCCC (United Nations Framework Convention on Climate Change)."
          },
          {
            q: "How many environmental public hearings has Paryavaran Mitra monitored?",
            a: "Paryavaran Mitra has monitored over 939 environmental public hearings (EIA hearings) across Gujarat, ensuring community voices are documented and legally considered in industrial project approvals."
          }
        ]}
      />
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
      <section className="about-section about-section--paper about-history" id="journey">
        <div className="about-section__inner about-history__inner">
          <div className="about-section__label">Institutional history</div>
          <div className="about-history__text-block">
            <h2 className="about-section-heading">Our Journey</h2>
            <div className="about-history__narrative">

              <div className="about-journey__chapter">
                <div className="about-journey__chapter-header">
                  <span className="about-journey__num">01</span>
                  <div>
                    <span className="about-journey__phase">Origins</span>
                    <h3 className="about-journey__title">Ranjitnagar Village, Panchmahal</h3>
                    <span className="about-journey__detail">1990s · Panchmahal, Gujarat</span>
                  </div>
                </div>
                <p>
                  In the river valleys of Panchmahal, ordinary farming communities began to
                  notice something wrong — with the air, the water, the crops. Their
                  unease would become the seed of a movement. Villages close to industrial
                  zones found their livelihoods quietly unravelling, and there was no
                  organised body to help them name, document, or challenge what was happening.
                </p>
              </div>

              <div className="about-journey__chapter">
                <div className="about-journey__chapter-header">
                  <span className="about-journey__num">02</span>
                  <div>
                    <span className="about-journey__phase">Crisis</span>
                    <h3 className="about-journey__title">The Fluoride Emergency</h3>
                    <span className="about-journey__detail">A regional health emergency unfolds</span>
                  </div>
                </div>
                <p>
                  Gujarat Fluorochemicals Ltd. discharged excessive fluoride into the
                  surrounding environment. Cattle fell ill. Children's teeth turned brittle —
                  a condition called fluorosis — and farmers reported unusual blemishing in
                  their crops. The land itself bore the signature of industrial negligence,
                  written in the bones and soil of the people who depended on it. The
                  contamination was systematic, and the affected had no recourse.
                </p>
              </div>

              <div className="about-journey__chapter">
                <div className="about-journey__chapter-header">
                  <span className="about-journey__num">03</span>
                  <div>
                    <span className="about-journey__phase">Devastation</span>
                    <h3 className="about-journey__title">Land, Water &amp; Livelihood</h3>
                    <span className="about-journey__detail">Communities lose what cannot be compensated</span>
                  </div>
                </div>
                <p>
                  Air, soil, and groundwater were contaminated in concentric circles
                  outward from the plant. Farmers lost harvests they had tended for
                  generations. Trust in the land — and in the state — collapsed. Safe
                  drinking water became uncertain. The health of livestock, the staple
                  of rural income, deteriorated. Communities were left to cope without
                  information, without legal support, and without visibility in public
                  discourse.
                </p>
                <ul className="about-history__list">
                  <li>Groundwater rendered unsafe for drinking and irrigation</li>
                  <li>Crop yields severely damaged across multiple seasons</li>
                  <li>Livestock health deteriorated; rural income collapsed</li>
                  <li>Children affected by fluorosis — a preventable industrial disease</li>
                </ul>
              </div>

              <div className="about-journey__chapter">
                <div className="about-journey__chapter-header">
                  <span className="about-journey__num">04</span>
                  <div>
                    <span className="about-journey__phase">Resistance</span>
                    <h3 className="about-journey__title">Legal Reckoning</h3>
                    <span className="about-journey__detail">A precedent for grassroots environmental law</span>
                  </div>
                </div>
                <p>
                  Villagers and activists demanded accountability through the courts and
                  public environmental hearings. For the first time, environmental law was
                  wielded as a tool of justice by those it was meant to protect. These
                  communities — farmers, women, students — stood before regulatory bodies
                  and insisted that their voices be part of the official record. This
                  engagement with environmental public hearing processes would shape
                  the very institutional DNA of what came next.
                </p>
              </div>

              <div className="about-journey__chapter about-journey__chapter--last">
                <div className="about-journey__chapter-header">
                  <span className="about-journey__num">05</span>
                  <div>
                    <span className="about-journey__phase">Formation</span>
                    <h3 className="about-journey__title">Paryavaran Mitra is Born</h3>
                    <span className="about-journey__detail">Founded 1997 · Ahmedabad, Gujarat</span>
                  </div>
                </div>
                <p>
                  Born from this struggle in 1997, Paryavaran Mitra was formed on a
                  single conviction: no community should face environmental injustice
                  without the knowledge, language, or allies to fight back. What began
                  as a response to one industrial disaster became a sustained institution —
                  one that would go on to monitor over 939 environmental public hearings,
                  reach more than 50,000 students through awareness programmes, train
                  youth environmental leaders across 13 states, and earn a Special
                  Consultative Status with ECOSOC at the United Nations in 2018.
                </p>
                <p>
                  The organisation's name means "Friend of the Environment" in Hindi and
                  Gujarati. That friendship is not sentimental — it is legal, scientific,
                  participatory, and relentless.
                </p>
              </div>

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

      <section className="about-faq" aria-label="Frequently asked questions">
        <div className="about-faq__inner">
          <h2 className="about-faq__heading">Common Questions</h2>
          <dl className="about-faq__list">
            {[
              {
                q: "What does Paryavaran Mitra do?",
                a: "Paryavaran Mitra is an Ahmedabad-based environmental NGO that monitors environmental public hearings, conducts ecological education programmes for schools and communities, provides legal advocacy for pollution-affected communities, and participates in international climate policy forums. Founded in 1997."
              },
              {
                q: "Where is Paryavaran Mitra located?",
                a: "Paryavaran Mitra is headquartered in Thaltej, Ahmedabad, Gujarat, India, and works primarily across Gujarat with field presence in Panchmahal, Valsad, Surat, and Ahmedabad districts."
              },
              {
                q: "Is Paryavaran Mitra a registered NGO?",
                a: "Yes. Paryavaran Mitra has Special Consultative Status with the United Nations Economic and Social Council (ECOSOC) since 2018, and is an observer organisation to the UNFCCC (United Nations Framework Convention on Climate Change)."
              },
              {
                q: "How many environmental public hearings has Paryavaran Mitra monitored?",
                a: "Paryavaran Mitra has monitored over 939 environmental public hearings (EIA hearings) across Gujarat, ensuring community voices are documented and legally considered in industrial project approvals."
              }
            ].map(({q, a}, i) => (
              <div className="about-faq__item" key={i}>
                <dt className="about-faq__q">{q}</dt>
                <dd className="about-faq__a">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
