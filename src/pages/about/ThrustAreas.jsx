import { useEffect, useMemo, useState } from "react";
import PageHero from "../../components/PageHero/PageHero";
import SEO from "../../components/SEO/SEO";
import ThrustTOC from "../../components/ThrustTOC/ThrustTOC";
import {
  BookOpen,
  CalendarDays,
  FileText,
  Globe,
  GraduationCap,
  Leaf,
  Network,
  Scale,
  Users,
} from "lucide-react";
import {
  cclsArchive,
  cdmProjectRecords,
  publicHearingYearlyRecords,
} from "../../data/thrustAreas";
import "./ThrustAreas.css";

const originalMediaImages = [
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/01.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/02.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/03-610x380-1.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/04-610x380-1.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/05.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/06.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/07-610x380-1.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/08-610x380-1.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/09-610x380-1.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/10-610x380-1.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/11-610x380-1.jpg",
  "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/12-610x380-1.jpg",
];

const thrustAreas = [
  {
    id: "environmental-public-hearing",
    title: "Environmental Public Hearing",
    label: "Environmental clearance and public participation",
    icon: Leaf,
    image: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/01.jpg",
    summary:
      "Paryavaran Mitra's Environmental Public Hearing work is rooted in the Environmental Impact Assessment process, local participation and environmental justice across Gujarat.",
    quote:
      "Public Hearing enables affected communities and other stakeholders to participate in environmental decision-making.",
    stats: [
      { value: "939", label: "EPH interventions recorded" },
      { value: "1998-2018", label: "yearly records available" },
      { value: "1232", label: "total hearings organized" },
    ],
    details: [
      {
        title: "EIA and public consultation context",
        body: [
          "Environmental Impact Assessment was introduced in India under the Environmental Protection Act, 1986.",
          "The formal environmental clearance framework came into effect through the 27 January 1994 EIA notification.",
          "Public Hearing was introduced through the first amendment and later strengthened through S.O. No. 318(E) dated 10 April 1997.",
          "The environmental clearance process includes screening, scoping, public consultation and appraisal, where applicable.",
          "Public consultation includes public hearing for local people and written submissions from other plausible stakeholders.",
        ],
      },
      {
        title: "Reason for intervention",
        body: [
          "Affected communities often lacked awareness of project proposals and the public hearing process.",
          "Technical EIA reports were difficult for communities with limited EIA literacy to understand.",
          "District-level EIA capacity and local organizational support were often limited.",
          "Paryavaran Mitra intervened to help communities understand reports, raise concerns and participate effectively.",
        ],
      },
      {
        title: "Institutional contribution",
        body: [
          "Sharing information about upcoming projects with local communities.",
          "Reviewing executive summaries and helping affected residents understand EIA reports.",
          "Encouraging public comments and participation in hearings.",
          "Submitting comments on EIA reports as plausible stakeholders in Gujarat.",
          "Using local voluntary organizations, groups and individuals to reach rural and remote areas.",
          "Making legal interventions in selected hearings that required intensive guidance and follow-up.",
          "Following up after hearings where local concerns were not properly addressed.",
          "Serving as a bridge between government, project proponents and affected people.",
        ],
      },
    ],
    archiveType: "hearing",
    mediaLabels: ["hearing proceedings", "community meetings", "EIA report review"],
  },
  {
    id: "awareness-programs",
    title: "Awareness Programs",
    label: "Public climate and ecological literacy",
    icon: BookOpen,
    image: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/02.jpg",
    summary:
      "Awareness programs create public platforms for environmental discussion through lectures, school sessions and classroom-based ecological learning.",
    quote:
      "The Climate Change Lecture Series was a public platform for climate discussion across sectors.",
    stats: [
      { value: "71", label: "CCLS lectures" },
      { value: "212", label: "My Class My Forest sessions" },
      { value: "10,040", label: "students reached" },
    ],
    children: [
      {
        id: "climate-change-lecture-series",
        title: "Climate Change Lecture Series",
        label: "2008-2013 public lecture archive",
        summary:
          "Initiated on 22 November 2008, the CCLS initially organized two lectures per month and continued till March 2013 with 71 lectures.",
        stats: [
          { value: "22 Nov 2008", label: "series initiated" },
          { value: "Mar 2013", label: "continued till" },
          { value: "71", label: "lectures conducted" },
        ],
        body: [
          "The series involved environmental experts, academicians, lawyers, journalists, consultants, activists, government officials and other representatives.",
          "Topics included climate change science, economy and ecology, EIA, agriculture, biodiversity, ozone depletion, environmental law, food security, water, climate justice, COP discussions, CDM, waste management, urban impacts and public participation.",
          "Students, faculty members, civil society organizations, consultants and people interested in environmental change were among the participants.",
        ],
        type: "lecture",
        mediaLabels: ["lecture sessions", "speaker forums", "public discussions"],
      },
      {
        id: "my-class-my-forest",
        title: "My Class My Forest",
        label: "School-based forest learning",
        summary:
          "A 2016-17 collaboration with Reforestation Up2Green, France, focused on 6th and 7th standard students in Ahmedabad.",
        stats: [
          { value: "2016-17", label: "project period" },
          { value: "71", label: "schools" },
          { value: "10,040", label: "students" },
        ],
        body: [
          "The project aimed to build awareness about forests, biodiversity, climate, urbanisation and reforestation.",
          "Reforestation Up2Green provided materials while Paryavaran Mitra approached schools, trained tutors, conducted sessions and reported the work.",
          "The project conducted 212 sessions with around 50 students per session, reaching approximately 10,040 students across 71 schools.",
          "Teachers and tutors were actively involved as facilitators.",
          "Students created tree drawings that were uploaded to india.myclassmyforest.org, forming a virtual forest initiative.",
        ],
        records: [
          {
            title: "Session format",
            text: "Sessions included a 45-minute interactive presentation on the importance of trees and forest ecosystems.",
          },
          {
            title: "Learning themes",
            text: "Forest ecosystems, biodiversity, water cycle, carbon cycle, urbanisation and the need for reforestation.",
          },
          {
            title: "School reach",
            text: "Primary schools run by Ahmedabad Municipal Corporation and private schools were approached, with emphasis on schools from economically weaker sectors.",
          },
        ],
        type: "story",
        mediaLabels: ["classroom sessions", "student drawings", "virtual forest archive"],
      },
      {
        id: "school-awareness-programs",
        title: "School awareness programs",
        label: "Environmental learning with schools",
        summary:
          "School awareness programs connected students and teachers with climate, biodiversity, pollution and everyday environmental responsibility.",
        body: [
          "Programs used classroom sessions, workshops and practical examples to introduce environmental themes to young learners.",
          "Teachers and tutors were treated as important facilitators for long-term educational continuity.",
        ],
        records: [
          {
            title: "School and college lectures",
            text: "Sessions helped students relate local environmental questions to larger issues such as climate change, waste, water, biodiversity and public participation.",
          },
        ],
        mediaLabels: ["school workshops", "student activities", "teacher facilitation"],
      },
    ],
    mediaLabels: ["lectures", "school programs", "classroom sessions"],
  },
  {
    id: "training-capacity-building",
    title: "Training & Capacity Building",
    label: "Environmental law, pedagogy and field capacity",
    icon: Users,
    image: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/06.jpg",
    summary:
      "Training work builds the capacity of community intermediaries, teachers, B.Ed students and social workers to understand environmental law, EIA processes and public participation.",
    quote:
      "Capacity building turns environmental awareness into practical ability to read documents, ask questions and support affected communities.",
    stats: [
      { value: "Nov 2005-Jan 2006", label: "first enviro paralegal course" },
      { value: "30", label: "initial participants" },
      { value: "4", label: "training streams" },
    ],
    children: [
      {
        id: "enviro-paralegal-training",
        title: "Enviro Paralegal Training",
        label: "Local legal and community intermediaries",
        summary:
          "The Enviro Paralegal Training created environmentally aware local intermediaries who could support pollution-affected communities.",
        stats: [
          { value: "Nov 2005-Jan 2006", label: "first course" },
          { value: "IIPLS", label: "collaboration" },
          { value: "30", label: "initial participants" },
        ],
        body: [
          "The three-month course was conducted in collaboration with Indian Institute of Paralegal Studies.",
          "The first course was held in Rajula and Zagadiya regions with 30 participants.",
          "The training later expanded to Padra and Khambhat, with periodic refresher training organized for updates.",
        ],
        records: [
          {
            title: "Environmental law awareness",
            text: "Participants were oriented to environmental laws, technical aspects of pollution and social impacts.",
          },
          {
            title: "Stakeholder dialogue",
            text: "The course aimed to develop networks between stakeholders and create dialogue among them.",
          },
          {
            title: "Gram sabha and panchayat empowerment",
            text: "Sessions built awareness of gram sabha powers and educated panchayats about their role and authority.",
          },
          {
            title: "Pollution mitigation",
            text: "Participants were trained to understand pollution problems and communicate mitigative measures to concerned people.",
          },
        ],
        mediaLabels: ["paralegal training", "community legal literacy", "refresher sessions"],
      },
      {
        id: "teacher-training-programs",
        title: "Teacher Training / B.Ed Programs",
        label: "Environmental education for educators",
        summary:
          "Teacher and B.Ed programs helped educators translate environmental themes into practical classroom learning.",
        body: [
          "Collaborations included GPCB, Paryavaraniya Vikas Kendra and Aditya Birla Group.",
          'Programs included "Jidd Karo Paryavaran Bachavani", primary teacher environmental training and B.Ed environmental awareness training.',
          "Themes included waste management, environmental laws, Environmental Public Hearing understanding and practical environmental education.",
        ],
        records: [
          {
            title: "Primary teacher environmental training",
            text: "Training modules focused on environmental awareness and classroom application for primary educators.",
          },
          {
            title: "B.Ed student awareness",
            text: "Future teachers were oriented to environmental issues, laws, waste management and participatory education methods.",
          },
          {
            title: "Session architecture",
            text: "Schedules can be maintained as modular sessions by theme, resource person and learning outcome instead of large raw tables.",
          },
        ],
        mediaLabels: ["teacher training", "B.Ed sessions", "resource-person sessions"],
      },
      {
        id: "social-worker-environment-training",
        title: "Social Worker Environmental Capacity Building",
        label: "Environmental capacity for social-sector workers",
        summary:
          "Training for social workers focused on the environmental dimensions of community work and development processes.",
        body: [
          "Themes included environmental legislation, public participation, climate change and socio-political environmental dimensions.",
          "Training also covered the environmental clearance process and methods for analyzing EIA reports.",
        ],
        records: [
          {
            title: "Public participation",
            text: "Participants studied how communities can use public processes to raise environmental concerns.",
          },
          {
            title: "EIA analysis",
            text: "Sessions introduced the structure of EIA reports and the questions social workers can ask while supporting communities.",
          },
          {
            title: "Socio-political dimensions",
            text: "Environmental issues were treated as social, legal, political and livelihood concerns, not only technical matters.",
          },
        ],
        mediaLabels: ["social worker training", "EIA analysis sessions", "field capacity workshops"],
      },
    ],
    mediaLabels: ["training workshops", "teacher programs", "capacity building"],
  },
  {
    id: "advocacy-policy-intervention",
    title: "Advocacy & Policy Intervention",
    label: "Law, policy and accountability",
    icon: Scale,
    image: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/07-610x380-1.jpg",
    summary:
      "Advocacy work links local environmental harm with policy processes, legal remedies and public accountability.",
    quote:
      "Environmental justice depends on affected people being able to understand, use and question institutional processes.",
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
    mediaLabels: ["policy submissions", "legal follow-up", "public accountability records"],
  },
  {
    id: "networking-collaboration",
    title: "Networking & Collaboration",
    label: "Collective environmental action",
    icon: Network,
    image: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/08-610x380-1.jpg",
    summary:
      "Paryavaran Mitra works as a bridge between grassroots groups, civil society organizations, educators, experts and public institutions.",
    quote:
      "Networks keep local environmental concerns connected to wider knowledge, legal and institutional support.",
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
    mediaLabels: ["network meetings", "campaign records", "institutional dialogue"],
  },
  {
    id: "international-engagement",
    title: "International Engagement",
    label: "SDGs, CDM and climate forums",
    icon: Globe,
    image: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/09-610x380-1.jpg",
    summary:
      "International engagement connects local environmental evidence with sustainable development, climate negotiations and carbon-market accountability.",
    quote:
      "Global participation matters when it carries local evidence, community experience and accountability questions.",
    stats: [
      { value: "2015", label: "western India SDG consultation" },
      { value: "2009", label: "Bangkok climate talks" },
      { value: "101", label: "CDM projects reviewed" },
    ],
    children: [
      {
        id: "sdg-consultations",
        title: "SDG Consultations",
        label: "Localization and indicator consultations",
        summary:
          "Paryavaran Mitra participated in regional, state-level and national consultations on Sustainable Development Goals.",
        body: [
          "The organization contributed to SDG localization and consultations, including environmental protection advocacy linked to Goal 13.",
          "Its SDG work also engaged Goal 16 discussions on peaceful and inclusive societies, access to justice and accountable institutions.",
        ],
        records: [
          {
            year: "6-7 July 2015",
            title: "Western India SDG consultation, Ahmedabad",
            text: "A consultation on nationalizing the SDGs for economic, social and environmental sustainability in western India was organized by 11 organizations including Paryavaran Mitra. Around 50 participants from Rajasthan, Madhya Pradesh and Gujarat participated.",
          },
          {
            year: "13 March 2016",
            title: "SDG 16 conference, Ahmedabad",
            text: "Mahesh Pandya delivered an opening statement on environmental issues and access to justice at a conference jointly organized by Centre for Social Justice and Wada Na Todo Abhiyan.",
          },
          {
            year: "22 October 2015",
            title: "National Pre-COP Consultation",
            text: "Mr. Mahesh Pandya participated in the National Pre-COP Consultation organized by PAIRVI, CECOEDECON and Beyond Copenhagen in collaboration with Oxfam India.",
          },
          {
            year: "27 November 2016",
            title: "Budget Analysis Workshop on SDGs",
            text: 'Mahesh Pandya spoke on "Advocating for Goal 13: Exploring Avenues for Environmental Protect" with civil society participants from over nine states.',
          },
          {
            year: "4 April 2017",
            title: "State-level SDG indicator consultation, Ahmedabad",
            text: "Paryavaran Mitra and other NGOs organized a consultation on the initial draft National Indicator Framework for SDGs with around 35 civil society participants from Gujarat.",
          },
          {
            year: "6 April 2017",
            title: "National indicators consultation, Delhi",
            text: "Mr. Mahesh Pandya represented Gujarat at the Consultation on the National Indicators for the SDGs Implementation and submitted suggestions on Goal 6 indicators.",
          },
        ],
        mediaLabels: ["SDG consultation", "policy documentation", "regional participation"],
      },
      {
        id: "cdm-research-work",
        title: "CDM Research",
        label: "Carbon-market transparency",
        summary:
          "Paryavaran Mitra studied CDM legal frameworks, reviewed local project processes and worked for transparency in CDM projects.",
        body: [
          "The organization conducted comparative legal framework studies of CDM in India, Brazil and China.",
          "It worked on transparency and awareness in CDM projects in Gujarat and monitored public notice and consultation processes at local level.",
          "Paryavaran Mitra collaborated with CDM Watch, Germany, including a three-day workshop on CDM on 16 September 2009.",
        ],
        records: [
          {
            title: "Comparative CDM study",
            text: "Research compared legal frameworks for CDM in India, Brazil and China to understand legal systems, revenue structures and government roles.",
          },
          {
            title: "Local implementation monitoring",
            text: "The work monitored public notice and public consultation procedures, including the need for local-language communication.",
          },
        ],
        type: "cdm",
        mediaLabels: ["CDM workshop", "project review records", "local consultation process"],
      },
      {
        id: "unfccc-participation",
        title: "UNFCCC Participation",
        label: "Climate-policy inputs",
        summary:
          "UNFCCC work included comments to public-input processes and participation informed by environmental justice concerns.",
        body: [
          "Comments were submitted to UNFCCC calls for public input on validation processes in August 2011 and policy dialogue in January 2012.",
          "Inputs were informed by CDM transparency work, public consultation questions and local environmental accountability.",
        ],
        records: [
          {
            year: "August 2011",
            title: "UNFCCC public input on validation process",
            text: "Paryavaran Mitra submitted comments to the UNFCCC call for public input for the validation process.",
          },
          {
            year: "January 2012",
            title: "UNFCCC public input on policy dialogue",
            text: "Paryavaran Mitra submitted comments for UNFCCC inputs on the policy dialogue.",
          },
        ],
        mediaLabels: ["UNFCCC submissions", "policy comments", "climate documentation"],
      },
      {
        id: "bangkok-climate-talks",
        title: "Bangkok Climate Talks",
        label: "2009 international climate engagement",
        summary:
          "Paryavaran Mitra participated in the Bangkok Climate Change Talks in 2009 as part of its international climate engagement.",
        body: [
          "The organization participated in meetings of AWG-KP and AWG-LCA from 28 September to 9 October 2009 at Bangkok, Thailand.",
          "A CDM advocacy paper was prepared based on research work on CDM in India, Brazil and China.",
          "Paryavaran Mitra became a member of CANSA, Climate Action Network - South Asia.",
        ],
        records: [
          {
            title: "Bangkok Climate Change Talks 2009",
            text: "Participation included AWG-KP and AWG-LCA meetings in Bangkok, Thailand, and conversations on CDM-related questions.",
          },
          {
            title: "CANSA network",
            text: "Paryavaran Mitra is a member of CANSA, Climate Action Network - South Asia.",
          },
        ],
        mediaLabels: ["Bangkok climate talks", "conference participation", "CANSA network"],
      },
    ],
    mediaLabels: ["consultations", "conferences", "international forums"],
  },
];

const impactStats = [
  { value: "939", label: "public hearing interventions" },
  { value: "71", label: "CCLS lectures" },
  { value: "10,040", label: "students in My Class My Forest" },
  { value: "101", label: "CDM projects reviewed" },
];

const hashAliases = {
  hearings: "environmental-public-hearing",
  education: "awareness-programs",
  advocacy: "advocacy-policy-intervention",
  training: "training-capacity-building",
  networking: "networking-collaboration",
  international: "international-engagement",
  cdm: "cdm-research-work",
  unfccc: "unfccc-participation",
  bangkok: "bangkok-climate-talks",
};

function DisclosureBlock({ title, children, defaultOpen = false, meta }) {
  return (
    <details className="thrust-disclosure" open={defaultOpen}>
      <summary>
        <span>{title}</span>
        {meta ? <small>{meta}</small> : null}
      </summary>
      <div className="thrust-disclosure__body">{children}</div>
    </details>
  );
}

function RecordList({ records }) {
  if (!records?.length) return null;

  return (
    <div className="thrust-records">
      {records.map((record) => (
        <article
          className="thrust-record"
          key={`${record.year || ""}-${record.title}`}
        >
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

function StatGrid({ stats }) {
  if (!stats?.length) return null;

  return (
    <div className="thrust-section__stats">
      {stats.map((stat) => (
        <div key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

function TextList({ items }) {
  if (!items?.length) return null;

  return (
    <ul className="thrust-detail-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function HearingTimeline() {
  return (
    <div className="hearing-timeline">
      {publicHearingYearlyRecords.map((record) => (
        <article className="hearing-timeline__item" key={record.year}>
          <div>
            <span>{record.year}</span>
            <strong>{record.hearings}</strong>
            <small>No. of EPH</small>
          </div>
          <div>
            <strong>{record.organized}</strong>
            <small>Total organized</small>
          </div>
        </article>
      ))}
    </div>
  );
}

function LectureArchive() {
  return (
    <div className="lecture-archive">
      {cclsArchive.map((group, index) => (
        <DisclosureBlock
          title={group.year}
          key={group.year}
          defaultOpen={index === 0}
          meta={`${group.lectures.length} records`}
        >
          <p className="lecture-archive__note">{group.note}</p>
          <div className="lecture-cards">
            {group.lectures.map((lecture) => (
              <article className="lecture-card" key={`${lecture.no}-${lecture.date}`}>
                <div className="lecture-card__number">{lecture.no}</div>
                <div className="lecture-card__body">
                  <span>{lecture.date}</span>
                  <h5>{lecture.title}</h5>
                  <p>{lecture.speaker}</p>
                </div>
              </article>
            ))}
          </div>
        </DisclosureBlock>
      ))}
    </div>
  );
}

function CDMStats() {
  const maxProjects = Math.max(...cdmProjectRecords.map((record) => record.projects));

  return (
    <div className="cdm-stats">
      {cdmProjectRecords.map((record) => (
        <article className="cdm-stat" key={record.year}>
          <div className="cdm-stat__bar">
            <span style={{ "--bar-height": `${(record.projects / maxProjects) * 100}%` }} />
          </div>
          <div>
            <strong>{record.projects}</strong>
            <span>{record.year}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function ArchiveMedia({ labels = [], title }) {
  return (
    <div className="archive-media" aria-label={`${title} original media archive`}>
      {labels.map((label, index) => (
        <figure className="archive-media__slot" key={label}>
          <div>
            <img
              src={originalMediaImages[index % originalMediaImages.length]}
              alt={label}
              loading="lazy"
            />
          </div>
          <figcaption>{label}</figcaption>
        </figure>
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
          defaultOpen={index === 0 && !detail.records}
        >
          <TextList items={detail.body} />
          <RecordList records={detail.records} />
        </DisclosureBlock>
      ))}
    </div>
  );
}

function ChildContent({ child }) {
  return (
    <>
      <StatGrid stats={child.stats} />
      <TextList items={child.body} />
      <ArchiveMedia labels={child.mediaLabels} title={child.title} />
      {child.type === "lecture" ? <LectureArchive /> : null}
      {child.type === "cdm" ? <CDMStats /> : null}
      {child.records?.length ? (
        <DisclosureBlock title="Programme records">
          <RecordList records={child.records} />
        </DisclosureBlock>
      ) : null}
    </>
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
            <span className="thrust-subsection__kicker">{child.label || "Sub-thrust"}</span>
            <h3>{child.title}</h3>
            <p>{child.summary}</p>
          </div>
          <ChildContent child={child} />
        </section>
      ))}
    </div>
  );
}

function MiniToc({ section }) {
  const links = section.children || [];
  if (!links.length) return null;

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
          <p>Future archival photographs can be added beside the exact programme or record they document.</p>
        </div>
        <div>
          <span>Image use</span>
          <p>Hearing, workshop, lecture, training, classroom, consultation and conference photographs have dedicated regions.</p>
        </div>
      </div>
    </div>
  );
}

function SectionArchive({ section }) {
  if (section.archiveType !== "hearing") return null;

  return (
    <DisclosureBlock title="Year-wise public hearing record">
      <HearingTimeline />
    </DisclosureBlock>
  );
}

export default function ThrustAreas() {
  const [activeSection, setActiveSection] = useState(thrustAreas[0].id);
  const [isNavCollapsed, setIsNavCollapsed] = useState(false);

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
    let frameId = 0;

    const updateActiveSection = () => {
      const readingLine = 150;
      const sections = observedIds
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .map((element) => ({
          id: element.id,
          top: element.getBoundingClientRect().top,
        }));

      const current =
        sections
          .filter((section) => section.top <= readingLine)
          .sort((a, b) => b.top - a.top)[0] ||
        sections.sort(
          (a, b) =>
            Math.abs(a.top - readingLine) - Math.abs(b.top - readingLine),
        )[0];

      if (current?.id) {
        setActiveSection((previous) =>
          previous === current.id ? previous : current.id,
        );
      }
    };

    const scheduleUpdate = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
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
      <SEO
        title="Thrust Areas"
        description="Our six thrust areas: environmental public hearings, awareness and education, advocacy, training, networking, and international participation."
        path="/about/thrust-areas"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "About", url: "/about" }, { name: "Thrust Areas", url: "/about/thrust-areas" }]}
      />
      <PageHero
        eyebrow="About / Thrust Areas"
        title="Thrust Areas"
        subtitle="An institutional archive of Paryavaran Mitra's environmental governance, education, training, advocacy, network and global engagement work."
        bgImage="https://paryavaranmitra.org.in/wp-content/uploads/2024/07/06.jpg"
        align="left"
      >
        <div className="thrust-hero__links">
          <a href="#environmental-public-hearing">Public hearings</a>
          <a href="#climate-change-lecture-series">Lecture archive</a>
          <a href="#cdm-research-work">CDM / UNFCCC</a>
        </div>
      </PageHero>

      <section className="thrust-intro" aria-label="Thrust area overview">
        <div className="thrust-intro__inner">
          <div className="thrust-intro__copy">
            <span className="thrust-kicker">
              <GraduationCap size={15} strokeWidth={1.7} />
              Knowledge architecture
            </span>
            <h2>Archival records organized for careful reading.</h2>
            <p>
              The page keeps institutional facts, programme records and yearly
              archives readable through expandable blocks, responsive timelines
              and dedicated image regions for future documentation.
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
        <div
          className={`thrust-content__layout ${
            isNavCollapsed ? "thrust-content__layout--nav-collapsed" : ""
          }`}
        >
          <aside className="thrust-content__nav">
            <ThrustTOC
              sections={navSections}
              activeId={activeSection}
              onCollapseChange={setIsNavCollapsed}
            />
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

                    <StatGrid stats={section.stats} />
                    <ImageStrip section={section} />
                    <ArchiveMedia labels={section.mediaLabels} title={section.title} />
                    <MiniToc section={section} />
                    <SectionDetails section={section} />
                    <SectionArchive section={section} />
                    <SectionChildren section={section} />
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="thrust-context">
            <div className="thrust-context__box">
              <CalendarDays size={18} strokeWidth={1.6} />
              <h3>Readable archives</h3>
              <p>
                Yearly records are presented as expandable blocks and cards,
                with condensed desktop layouts and stacked mobile views.
              </p>
            </div>
            <div className="thrust-context__box">
              <Scale size={18} strokeWidth={1.6} />
              <h3>Factual handling</h3>
              <p>
                The content preserves names, years, collaborations and counts
                without adding unverified achievements.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
