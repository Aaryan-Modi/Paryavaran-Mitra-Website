import { useEffect, useMemo, useState } from "react";
import PageHero from "../../components/PageHero/PageHero";
import ThrustTOC from "../../components/ThrustTOC/ThrustTOC";
import {
  BookOpen,
  CalendarDays,
  FileText,
  Globe,
  Leaf,
  Network,
  Scale,
  Users,
} from "lucide-react";
import "./ThrustAreas.css";

const lectureArchive = [
  {
    year: "Recent cycle",
    lectures: [
      "Climate change, public health and local governance",
      "Heat, water stress and urban vulnerability",
      "Youth participation in climate-responsive development",
    ],
  },
  {
    year: "Continuing archive",
    lectures: [
      "Understanding international climate negotiations",
      "Climate justice and community resilience",
      "Energy transition, livelihoods and environmental safeguards",
    ],
  },
  {
    year: "Foundation themes",
    lectures: [
      "Basics of climate science for citizens",
      "Adaptation planning at local institutions",
      "Sustainable development and environmental responsibility",
    ],
  },
];

const thrustAreas = [
  {
    id: "environmental-public-hearing",
    title: "Environmental Public Hearing",
    label: "Democratic environmental governance",
    icon: Leaf,
    image: "/work-community.jpg",
    summary:
      "Paryavaran Mitra has monitored and intervened in Environmental Public Hearings across Gujarat, treating the hearing process as a rare institutional space where communities can question proposed industrial development.",
    quote:
      "A public hearing is not a procedural formality. It is where local knowledge, environmental risk and public accountability meet.",
    stats: [
      { value: "939+", label: "public hearings monitored" },
      { value: "1997", label: "engagement began" },
      { value: "EIA", label: "clearance process tracked" },
    ],
    details: [
      {
        title: "How the work is organized",
        body: [
          "Reviewing project documents and environmental clearance notices.",
          "Helping affected residents understand the hearing process and submit concerns.",
          "Documenting procedural gaps, local testimony and follow-up requirements.",
        ],
      },
      {
        title: "EIA regulatory timeline",
        records: [
          {
            year: "1994",
            title: "Initial EIA Notification",
            text: "India's formal environmental clearance framework began to define project-level scrutiny.",
          },
          {
            year: "1997",
            title: "Public hearings introduced",
            text: "Public hearings became an important democratic step in the clearance process.",
          },
          {
            year: "2006",
            title: "Revised EIA Notification",
            text: "The clearance process was reorganized, increasing the need for public vigilance and legal literacy.",
          },
        ],
      },
    ],
  },
  {
    id: "awareness-programs",
    title: "Awareness Programs",
    label: "Education, dialogue and public literacy",
    icon: BookOpen,
    image: "/work-education.jpg",
    summary:
      "Awareness work turns environmental information into public understanding through lectures, school initiatives, community meetings and repeat engagement with young people.",
    quote:
      "Environmental awareness is strongest when it becomes part of everyday civic vocabulary, not a one-time campaign.",
    stats: [
      { value: "100+", label: "lectures and learning sessions" },
      { value: "Schools", label: "student-focused initiatives" },
      { value: "Gujarat", label: "community learning reach" },
    ],
    children: [
      {
        id: "climate-change-lecture-series",
        title: "Climate Change Lecture Series",
        summary:
          "A continuing public lecture archive for climate science, policy, justice and local adaptation.",
        type: "lecture",
      },
      {
        id: "my-class-my-forest",
        title: "My Class My Forest",
        summary:
          "A school-based initiative that connects classroom learning with ecological responsibility and local observation.",
        records: [
          {
            title: "Learning by observation",
            text: "Students are encouraged to notice biodiversity, waste, water, weather and tree cover around their own school environment.",
          },
          {
            title: "Forest as a classroom idea",
            text: "The programme frames environmental education as lived experience rather than a distant textbook subject.",
          },
        ],
      },
      {
        id: "school-awareness-initiatives",
        title: "School Awareness Initiatives",
        summary:
          "Workshops, classroom sessions and campaigns designed for young learners and teachers.",
        records: [
          {
            title: "Eco-club and classroom sessions",
            text: "Structured discussions on climate change, pollution, biodiversity and responsible citizenship.",
          },
          {
            title: "School campaigns",
            text: "Issue-based activities that help students connect local environmental problems with collective action.",
          },
        ],
      },
    ],
  },
  {
    id: "training-capacity-building",
    title: "Training & Capacity Building",
    label: "Skills for participation",
    icon: Users,
    image: "/work-research.jpg",
    summary:
      "Training programmes strengthen the ability of local actors, educators, social workers and students to read environmental processes, participate effectively and support communities.",
    quote:
      "Capacity building is the bridge between awareness and action.",
    stats: [
      { value: "60+", label: "workshops and training sessions" },
      { value: "4", label: "capacity-building streams" },
      { value: "Field", label: "practice-oriented learning" },
    ],
    children: [
      {
        id: "enviro-paralegal-training",
        title: "Enviro Paralegal Training",
        summary:
          "Legal-literacy training for people who support communities during hearings, complaints and environmental rights processes.",
        records: [
          {
            title: "Legal process orientation",
            text: "EIA notifications, consent processes, public hearing rights, documentation and follow-up routes.",
          },
          {
            title: "Community support role",
            text: "Training participants to help residents prepare questions, evidence and written representations.",
          },
        ],
      },
      {
        id: "teacher-training-programs",
        title: "Teacher Training Programs",
        summary:
          "Workshops that help educators translate environmental issues into classroom practice.",
        records: [
          {
            title: "Curriculum linkages",
            text: "Connecting climate, waste, water and biodiversity themes to age-appropriate activities.",
          },
          {
            title: "Local examples",
            text: "Using nearby environmental problems as teaching material for civic and ecological learning.",
          },
        ],
      },
      {
        id: "bed-student-environmental-training",
        title: "B.Ed Student Environmental Training",
        summary:
          "Environmental orientation for future teachers, with attention to pedagogy and community context.",
        records: [
          {
            title: "Teacher preparation",
            text: "Sessions designed to make environmental education practical, locally grounded and participatory.",
          },
        ],
      },
      {
        id: "social-worker-capacity-building",
        title: "Social Worker Capacity Building",
        summary:
          "Training social-sector workers to identify environmental harms, document community concerns and connect people with institutional remedies.",
        records: [
          {
            title: "Field documentation",
            text: "Basic methods for recording environmental complaints, affected groups and institutional responses.",
          },
          {
            title: "Referral and collaboration",
            text: "Helping social workers connect environmental issues with legal, administrative and campaign networks.",
          },
        ],
      },
    ],
  },
  {
    id: "advocacy-policy-intervention",
    title: "Advocacy & Policy Intervention",
    label: "Law, policy and accountability",
    icon: Scale,
    image: "/hero2.png",
    summary:
      "Advocacy work links local environmental harm with policy processes, legal remedies and sustained public pressure for better enforcement.",
    quote:
      "Environmental justice depends on laws being understood, used and enforced by the people most affected.",
    stats: [
      { value: "Policy", label: "inputs and representations" },
      { value: "Legal", label: "community support" },
      { value: "Public", label: "accountability focus" },
    ],
    details: [
      {
        title: "Advocacy channels",
        records: [
          {
            title: "Policy representations",
            text: "Submitting concerns, comments and recommendations on environmental governance processes.",
          },
          {
            title: "Community legal support",
            text: "Helping affected communities understand available remedies and institutional escalation routes.",
          },
          {
            title: "Implementation follow-up",
            text: "Tracking whether legal and administrative safeguards are respected after decisions are made.",
          },
        ],
      },
    ],
  },
  {
    id: "networking-collaboration",
    title: "Networking & Collaboration",
    label: "Collective environmental action",
    icon: Network,
    image: "/hero3.png",
    summary:
      "Paryavaran Mitra works as a bridge between grassroots groups, civil society organizations, educators, experts and public institutions.",
    quote:
      "Networks keep local struggles from becoming isolated stories.",
    stats: [
      { value: "Civil", label: "society networks" },
      { value: "Shared", label: "information systems" },
      { value: "Collective", label: "campaign support" },
    ],
    details: [
      {
        title: "Collaboration records",
        records: [
          {
            title: "Information sharing",
            text: "Circulating notices, legal updates, public hearing information and environmental education material.",
          },
          {
            title: "Campaign collaboration",
            text: "Supporting issue-based campaigns through documentation, research and network connections.",
          },
          {
            title: "Institutional dialogue",
            text: "Connecting community concerns with educators, researchers, public bodies and allied organizations.",
          },
        ],
      },
    ],
  },
  {
    id: "international-engagement",
    title: "International Engagement",
    label: "Global climate and development forums",
    icon: Globe,
    image: "/hero1.png",
    summary:
      "International engagement gives local environmental concerns a route into global climate, sustainable development and rights-based conversations.",
    quote:
      "Global participation matters when it carries local evidence, community experience and accountability questions.",
    stats: [
      { value: "UNEP", label: "observer organization" },
      { value: "UNFCCC", label: "observer organization" },
      { value: "2018", label: "ECOSOC consultative status" },
    ],
    children: [
      {
        id: "sdg-consultations",
        title: "SDG Consultations",
        summary:
          "Consultations and inputs that connect environmental justice with sustainable development goals.",
        records: [
          {
            title: "Localizing SDGs",
            text: "Emphasizing accountability, participation and ecological protection in development conversations.",
          },
        ],
      },
      {
        id: "cdm-research-work",
        title: "CDM Research Work",
        summary:
          "Research and analysis around Clean Development Mechanism projects and their implications for communities.",
        records: [
          {
            title: "Project scrutiny",
            text: "Reading climate finance and mitigation claims against local social and environmental realities.",
          },
        ],
      },
      {
        id: "unfccc-inputs",
        title: "UNFCCC Inputs",
        summary:
          "Inputs to climate negotiation spaces informed by environmental justice, rights and local vulnerability.",
        records: [
          {
            title: "Observer engagement",
            text: "Participation in climate-policy processes through an environmental justice perspective.",
          },
        ],
      },
      {
        id: "bangkok-climate-change-participation",
        title: "Bangkok Climate Change Participation",
        summary:
          "Participation in Bangkok climate change discussions as part of the organization's international climate engagement.",
        records: [
          {
            title: "International climate dialogue",
            text: "Bringing civil-society concerns into global climate forums and learning exchanges.",
          },
        ],
      },
    ],
  },
];

const impactStats = [
  { value: "100+", label: "total lectures" },
  { value: "939+", label: "total public hearings" },
  { value: "Gujarat-wide", label: "districts reached" },
  { value: "60+", label: "workshops conducted" },
];

const hashAliases = {
  hearings: "environmental-public-hearing",
  education: "awareness-programs",
  advocacy: "advocacy-policy-intervention",
  training: "training-capacity-building",
  networking: "networking-collaboration",
  international: "international-engagement",
};

function DisclosureBlock({ title, children, defaultOpen = false }) {
  return (
    <details className="thrust-disclosure" open={defaultOpen}>
      <summary>{title}</summary>
      <div className="thrust-disclosure__body">{children}</div>
    </details>
  );
}

function RecordList({ records }) {
  return (
    <div className="thrust-records">
      {records.map((record) => (
        <article className="thrust-record" key={`${record.year || ""}-${record.title}`}>
          {record.year ? <span className="thrust-record__year">{record.year}</span> : null}
          <div>
            <h5>{record.title}</h5>
            <p>{record.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function LectureArchive() {
  return (
    <div className="lecture-archive">
      <div className="lecture-archive__rule" aria-hidden="true" />
      {lectureArchive.map((group, index) => (
        <DisclosureBlock
          title={group.year}
          key={group.year}
          defaultOpen={index === 0}
        >
          <ol className="lecture-archive__list">
            {group.lectures.map((lecture) => (
              <li key={lecture}>
                <span className="lecture-archive__marker" />
                <span>{lecture}</span>
              </li>
            ))}
          </ol>
        </DisclosureBlock>
      ))}
    </div>
  );
}

function SectionChildren({ section }) {
  const items = section.children || [];
  if (!items.length) return null;

  return (
    <div className="thrust-subsections">
      {items.map((child) => (
        <section className="thrust-subsection" id={child.id} key={child.id}>
          <div className="thrust-subsection__header">
            <span className="thrust-subsection__kicker">Sub-thrust</span>
            <h3>{child.title}</h3>
            <p>{child.summary}</p>
          </div>

          {child.type === "lecture" ? (
            <LectureArchive />
          ) : (
            <DisclosureBlock title="Programme notes" defaultOpen>
              <RecordList records={child.records || []} />
            </DisclosureBlock>
          )}
        </section>
      ))}
    </div>
  );
}

function SectionDetails({ section }) {
  if (!section.details?.length) return null;

  return (
    <div className="thrust-detail-stack">
      {section.details.map((detail, index) => (
        <DisclosureBlock
          title={detail.title}
          key={detail.title}
          defaultOpen={index === 0}
        >
          {detail.body ? (
            <ul className="thrust-detail-list">
              {detail.body.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {detail.records ? <RecordList records={detail.records} /> : null}
        </DisclosureBlock>
      ))}
    </div>
  );
}

function MiniToc({ section }) {
  const links = section.children?.length
    ? section.children
    : section.details?.map((detail, index) => ({
        id: `${section.id}-detail-${index}`,
        title: detail.title,
      }));

  if (!links?.length || !section.children?.length) return null;

  return (
    <div className="thrust-section__mini" aria-label={`${section.title} links`}>
      <span>Inside this area</span>
      {links.map((link) => (
        <a href={`#${link.id}`} key={link.id}>
          {link.title}
        </a>
      ))}
    </div>
  );
}

function ImageStrip({ section }) {
  return (
    <div className="thrust-image-strip" aria-label={`${section.title} visual archive`}>
      <figure className="thrust-image-strip__primary">
        <img src={section.image} alt="" loading="lazy" />
      </figure>
      <div className="thrust-image-strip__notes">
        <div>
          <span>Archive format</span>
          <p>Field documentation, programme photographs and institutional records.</p>
        </div>
        <div>
          <span>Use in section</span>
          <p>Images sit with the relevant record instead of acting as decorative banners.</p>
        </div>
      </div>
    </div>
  );
}

export default function ThrustAreas() {
  const [activeSection, setActiveSection] = useState(thrustAreas[0].id);

  const navSections = useMemo(
    () =>
      thrustAreas.map((area) => ({
        id: area.id,
        title: area.title,
        children: area.children?.map((child) => ({
          id: child.id,
          title: child.title,
        })),
      })),
    [],
  );

  const observedIds = useMemo(
    () =>
      thrustAreas.flatMap((area) => [
        area.id,
        ...(area.children?.map((child) => child.id) || []),
      ]),
    [],
  );

  useEffect(() => {
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-120px 0px -58% 0px",
        threshold: [0, 0.2, 0.55],
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [observedIds]);

  useEffect(() => {
    const rawHash = window.location.hash.replace("#", "");
    if (!rawHash) return;

    const targetId = hashAliases[rawHash] || rawHash;
    window.setTimeout(() => {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, []);

  return (
    <main className="thrust-page">
      <PageHero
        eyebrow="About / Thrust Areas"
        title="Thrust Areas"
        subtitle="An institutional archive of Paryavaran Mitra's environmental governance, education, training, advocacy, network and global engagement work."
        bgImage="/work-research.jpg"
        align="left"
      >
        <div className="thrust-hero__links">
          <a href="#environmental-public-hearing">Start with public hearings</a>
          <a href="#climate-change-lecture-series">Lecture archive</a>
        </div>
      </PageHero>

      <section className="thrust-intro" aria-label="Thrust area overview">
        <div className="thrust-intro__inner">
          <div className="thrust-intro__copy">
            <span className="thrust-kicker">Knowledge architecture</span>
            <h2>Six areas, one continuous public-interest practice.</h2>
            <p>
              The work is organized as a readable report rather than a set of
              disconnected programme cards. Each area can hold field notes,
              images, timelines, training records and expandable archives as
              the organization continues to document its work.
            </p>
          </div>

          <div className="thrust-stat-strip">
            {impactStats.map((stat) => (
              <div className="thrust-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="thrust-content">
        <div className="thrust-content__layout">
          <aside className="thrust-content__nav">
            <ThrustTOC sections={navSections} activeId={activeSection} />
          </aside>

          <div className="thrust-content__spine" aria-hidden="true" />

          <div className="thrust-content__center">
            {thrustAreas.map((section, index) => {
              const Icon = section.icon;

              return (
                <article
                  id={section.id}
                  className="thrust-section"
                  key={section.id}
                >
                  <header className="thrust-section__header">
                    <div className="thrust-section__number">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="thrust-section__heading">
                      <span className="thrust-kicker">
                        <Icon size={15} strokeWidth={1.7} />
                        {section.label}
                      </span>
                      <h2>{section.title}</h2>
                      <p>{section.summary}</p>
                    </div>
                  </header>

                  <div className="thrust-section__body">
                    <aside className="thrust-highlight">
                      <FileText size={18} strokeWidth={1.5} />
                      <p>{section.quote}</p>
                    </aside>

                    <div className="thrust-section__stats">
                      {section.stats.map((stat) => (
                        <div key={stat.label}>
                          <strong>{stat.value}</strong>
                          <span>{stat.label}</span>
                        </div>
                      ))}
                    </div>

                    <ImageStrip section={section} />
                    <MiniToc section={section} />
                    <SectionDetails section={section} />
                    <SectionChildren section={section} />
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="thrust-context">
            <div className="thrust-context__box">
              <CalendarDays size={18} strokeWidth={1.6} />
              <h3>Document format</h3>
              <p>
                Long sections are broken into timelines, yearly groups and
                expandable records so dense information remains readable.
              </p>
            </div>
            <div className="thrust-context__box">
              <Scale size={18} strokeWidth={1.6} />
              <h3>Institutional logic</h3>
              <p>
                The page follows how the organization works: public process,
                education, training, advocacy, networks and international
                engagement.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
