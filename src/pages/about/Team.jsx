import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import TeamCarousel from "../../components/TeamCarousel/TeamCarousel";
import PersonModal from "../../components/PersonModal/PersonModal";
import { supabase } from "../../lib/supabase";
import SEO from "../../components/SEO/SEO";
import "./Team.css";

const directorData = [
  {
    name: "Mahesh Pandya",
    role: "Director",
    tagline: "Environmental and human rights activist, Editor since 1997",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Mahesh Pandya is Director of Paryavaran Mitra and has been associated with the organisation's environmental advocacy and publication work since 1997.",
      "The original internship archive records his role in mentoring students on EIA reports, environmental public hearings, research work, and environmental justice questions.",
      "The original organisation structure identifies the Director as responsible for the overall direction of the NGO and day-to-day management of activities.",
      "As Director, he is responsible for the overall direction of the NGO and day-to-day management of its activities.",
    ],
  },
];

const trusteesData = [
  {
    name: "Mahesh Pandya",
    role: "Director / Trustee",
    tagline: "Board of Trustees",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Listed on the original website as Shri. Mahesh Pandya (Director) in the Board of Trustees.",
      "He contributes to governance as Director / Trustee and is responsible for overall direction and day-to-day activities of the NGO.",
      "His project involvement includes environmental public hearings, EIA report mentoring, SDG discussions, carbon market case discussions, and the UK-India collaborative research partnership.",
    ],
  },
  {
    name: "Alka Palrecha Rawal",
    role: "Trustee",
    tagline: "Board of Trustees",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Listed on the original website as Shri. Alka Palrecha Rawal in the Board of Trustees.",
      "As a trustee, Alka Palrecha Rawal contributes to the governance structure that approves and monitors annual plans, planning and strategy for Paryavaran Mitra.",
    ],
  },
  {
    name: "Pankajbhai Buch",
    role: "Trustee",
    tagline: "Board of Trustees",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Listed on the original website as Shri. Pankajbhai Buch in the Board of Trustees.",
      "As a trustee, Pankajbhai Buch contributes to the Board's oversight role in planning, strategy and monitoring of the organization's work.",
    ],
  },
  {
    name: "Persis Ginwala",
    role: "Trustee",
    tagline: "Board of Trustees",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Listed on the original website as Shri. Persis Ginwala in the Board of Trustees.",
      "As a trustee, Persis Ginwala contributes to the governance structure that supports Paryavaran Mitra's environmental education, advocacy and public participation work.",
    ],
  },
];

const advisorsData = [
  {
    name: "Prof. (Dr.) Gitanjali Nain Gill",
    role: "Advisor",
    tagline: "Professor of Environmental Law, Northumbria University",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Prof. Gitanjali Nain Gill is Professor of Environmental Law at Northumbria University.",
      "Her research focuses on access to environmental justice, specialised environmental tribunals and courts, climate change, human rights, public interest litigation, and sustainable development in the Indian context.",
      "She is a recipient of British Academy/Leverhulme Research Grants, including work on the National Green Tribunal of India and on Rehabilitation and Resettlement provisions under the LARR Act.",
      "She led the UK-India Collaborative Research Project from Northumbria University as Principal Investigator.",
    ],
  },
  {
    name: "Prof. (Dr.) Madhuri Parikh",
    role: "Advisor",
    tagline: "Director and Dean (I/c.), Institute of Law, Nirma University",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Prof. Madhuri Parikh works in environmental law, forest law, legal research, and law of torts.",
      "Her research includes environment and forest law, Coastal Regulation Zone notification implementation, and public participation in environmental decision-making.",
      "She has worked on stakeholder engagement and implementation questions around Sustainable Development Goals.",
    ],
  },
  {
    name: "Ms. Eva Flizmoser",
    role: "Advisor",
    tagline: "Climate, environment, and development policy professional",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Eva Flizmoser has more than 10 years of experience in climate, environment and development policy strategies, NGO management, and project development.",
      "Her work includes climate and environmental law, campaigns influencing EU and international policy, and sustainable climate solutions that protect human rights and promote development in the Global South.",
    ],
  },
  {
    name: "Ramesh Sharma",
    role: "Advisor",
    tagline: "National Coordinator, Ekta Parishad",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Ramesh Sharma works as the National Coordinator of Ekta Parishad, a people's movement for land rights.",
      "His work includes campaign planning, advocacy, peace-building initiatives, land rights, farmers' rights, tribal and dalit community rights, and women land rights.",
      "He has been associated with research and advocacy projects connected to FAO, Cambridge University, Rutgers University, and LBS National Academy of Administration.",
    ],
  },
  {
    name: "Dr. Chirag Bhimani",
    role: "Advisor",
    tagline: "Sustainability and climate change mitigation professional",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Dr. Chirag Bhimani has more than 25 years of experience in pollution control, sustainability, and climate change mitigation.",
      "His areas of interest include coastal carbon capture, climate and environmental policy, data analytics, market-based instruments, carbon and water credit, and environmental management technologies.",
    ],
  },
  {
    name: "Piyush Mohapatra",
    role: "Advisor",
    tagline: "Chemicals, health, and environmental policy specialist",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "Piyush Mohapatra has a background in Botany, Environmental Toxicology, law, biodiversity, intellectual property rights, and GM technology policy.",
      "Since 2006, he has been associated with Toxics Link and has contributed to research on chemical safety, POPs, heavy metals, endocrine disrupting chemicals, and related conventions.",
      "He works on chemicals and health with a focus on research and policy aspects of chemical management.",
    ],
  },
];

const contributorsData = [
  {
    name: "Contributors / Team",
    role: "Programme contributors, volunteers, interns, and collaborators",
    tagline: "Original page currently lists this category without individual names",
    photoUrl: "",
    hidePhoto: true,
    bio: [
      "The original Contributors / Team page is present in the navigation but does not publish an individual roster in the available page content.",
      "This section is reserved for verified programme contributors, staff, volunteers, interns, and collaborators once their names, roles, and permissions are confirmed.",
      "Until then, the page avoids adding placeholder staff identities.",
    ],
  },
];

export default function Team() {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [dbMembers, setDbMembers] = useState([]);
  const [dbNotice, setDbNotice] = useState("");

  useEffect(() => {
    let isCurrent = true;

    async function fetchTeamMembers() {
      if (!supabase) return;

      const { data, error } = await supabase
        .from("team_members")
        .select("id,name,role,bio,photo_url,sort_order,is_active,created_at")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (!isCurrent) return;

      if (error) {
        setDbNotice("Showing local team records because the database query failed.");
        return;
      }

      setDbMembers(
        (data || []).map((member) => ({
          name: member.name,
          role: member.role || "Team Member",
          tagline: member.role || "Paryavaran Mitra",
          photoUrl: member.photo_url || "",
          hidePhoto: true,
          bio: member.bio
            ? member.bio.split(/\n{2,}/).map((paragraph) => paragraph.trim()).filter(Boolean)
            : [`${member.name} is listed as ${member.role || "a team member"} in the database.`],
        })),
      );
      setDbNotice("");
    }

    fetchTeamMembers();

    return () => {
      isCurrent = false;
    };
  }, []);

  const dynamicTeam = useMemo(() => {
    const byRole = (pattern) =>
      dbMembers.filter((member) => pattern.test(member.role || ""));

    const directors = byRole(/director/i);
    const trustees = byRole(/trustee|board/i);
    const advisors = byRole(/advisor/i);
    const categorized = new Set([...directors, ...trustees, ...advisors]);
    const contributors = dbMembers.filter((member) => !categorized.has(member));

    return {
      directors: directors.length ? directors : directorData,
      trustees: trustees.length ? trustees : trusteesData,
      advisors: advisors.length ? advisors : advisorsData,
      contributors: contributors.length ? contributors : contributorsData,
    };
  }, [dbMembers]);

  return (
    <main className="team-page">
      <SEO
        title="Our Team"
        description="Meet the team behind Paryavaran Mitra — our leadership, coordinators, and long-standing field staff."
        path="/about/team"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "About", url: "/about" }, { name: "Our Team", url: "/about/team" }]}
      />
      <div className="team-page__print-area">
        <h1>Paryavaran Mitra - Governance, Advisors & Team</h1>
      </div>

      <header className="team-page__header">
        <div className="team-page__container">
          <Link to="/about" className="team-page__back">
            &larr; Back to About
          </Link>
          <h1 className="team-page__title">Governance, Advisors & Team</h1>
          <p className="team-page__lead">
            Paryavaran Mitra is governed by a Board of Trustees and supported
            by advisors who provide specialised guidance on law, climate,
            policy, land rights, sustainability, and environmental health.
          </p>
          {dbNotice ? <p className="team-page__lead team-page__lead--notice">{dbNotice}</p> : null}
        </div>
      </header>

      <section className="team-content">
        <div className="team-page__container">
          <div className="team-section team-governance">
            <div className="team-governance__header">
              <h2 className="team-section__title">Organisation Structure</h2>
              <button
                className="team-governance__print"
                onClick={() => window.print()}
              >
                Download PDF
              </button>
            </div>

            <p className="team-governance__note">
              Paryavaran Mitra is governed by a Board of Trustees which
              approves and monitors the annual plan, takes decisions on planning
              and strategy, and is assisted by a Board of Advisors who provide
              special advice as required. The Director is responsible for the
              overall direction and day-to-day activities of the NGO. Trustee
              Board meetings are held at least once a year or as required.
            </p>
          </div>

          <hr className="team-divider" />

          <div className="team-section">
            <h2 className="team-section__title">Director</h2>
            <TeamCarousel
              members={dynamicTeam.directors}
              onMemberClick={(person) => setSelectedPerson(person)}
              showPhotos={false}
            />
          </div>

          <hr className="team-divider" />

          <div className="team-section team-governance">
            <h2 className="team-section__title">Board of Trustees</h2>
            <ul className="team-trustees__list">
              {dynamicTeam.trustees.map((member) => (
                <li key={member.name}>
                  <strong>{member.name}</strong>
                  <span className="team-trustees__role">{member.role}</span>
                </li>
              ))}
            </ul>
            <TeamCarousel
              members={dynamicTeam.trustees}
              onMemberClick={(person) => setSelectedPerson(person)}
              showPhotos={false}
            />
          </div>

          <hr className="team-divider" />

          <div className="team-section team-advisors">
            <h2 className="team-section__title">Advisors</h2>
            <TeamCarousel
              members={dynamicTeam.advisors}
              onMemberClick={(person) => setSelectedPerson(person)}
              showPhotos={false}
            />
          </div>

          <hr className="team-divider" />

          <div className="team-section team-contributors">
            <h2 className="team-section__title">Contributors / Team</h2>
            {!dbMembers.length ? <div className="team-contributors__note">
              <p>
                The original website includes a Contributors / Team page, but
                the available page content does not publish individual names.
                This section is therefore kept as a verified category rather
                than filled with placeholder staff.
              </p>
            </div> : null}
            <TeamCarousel
              members={dynamicTeam.contributors}
              onMemberClick={(person) => setSelectedPerson(person)}
              showPhotos={false}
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
