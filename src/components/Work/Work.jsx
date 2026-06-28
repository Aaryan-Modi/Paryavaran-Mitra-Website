import { useRef, useEffect, useState } from "react";
import "./Work.css";

const thrustAreas = [
  {
    id: "eph",
    title: "Environmental\nPublic Hearing",
    subtitle: "Bridging the gap between communities and EIA.",
    body: "Public consultation is crucial for holding development accountable. Since 1999, we've intervened in over 939 Environmental Public Hearings, sharing accessible information with locals, submitting expert comments on EIA reports, and ensuring marginalized communities can effectively articulate their concerns.",
    image: "/work-community.jpg",
    imageAlt: "Public hearing engagement",
    details: [
      "Affected communities often struggle to participate meaningfully due to low awareness and highly technical EIA reports.",
      "We raise awareness by reviewing EIA executive summaries in simple terms.",
      "We conduct post-public hearing follow-ups with the MoEF and GPCB.",
    ]
  },
  {
    id: "awareness",
    title: "Awareness\nProgrammes",
    subtitle: "Education is fundamental to a sustainable society.",
    body: "Through the Climate Change Lecture Series (CCLS) and 'My Class My Forest' School Programme, we have engaged over 10,000 students and citizens. We explore forest ecosystems, carbon cycles, and climate impacts in fun, interactive, and interdisciplinary ways.",
    image: "/work-education.jpg",
    imageAlt: "School awareness program",
    details: [
      "CCLS delivered 71 expert lectures from 2008-2013 on the socio-economic impacts of climate change.",
      "Trained tutors to conduct interactive ecosystem and reforestation sessions in 71 Ahmedabad schools.",
    ]
  },
  {
    id: "advocacy",
    title: "Enviro-Legal\nAdvocacy",
    subtitle: "Ensuring proper implementation of environmental laws.",
    body: "For over two decades, our unique contribution has been supporting Public Interest Litigations (PILs) to increase government accountability and compensate affected people. We utilize the RTI, media, and judiciary to ensure sustainable development policies are enforced.",
    image: "/work-research.jpg",
    imageAlt: "Advocacy and legal support",
    details: [
      "We motivate legislative and judicial actions to bring effective laws and policy changes.",
      "We ensure presence and support in major environmental litigations across Gujarat."
    ]
  },
  {
    id: "training",
    title: "Training &\nCapacity Building",
    subtitle: "Empowering locals as Enviro-paralegals.",
    body: "Implementation of environmental law often fails due to a lack of awareness and technical knowledge. We train local citizens as 'Enviro-paralegals' who serve as a link between the judiciary and pollution-affected people to resolve issues independently.",
    image: "/work-community.jpg",
    imageAlt: "Training workshop",
    details: [
      "Trained over 60 paralegals who independently help locally resolve environmental issues.",
      "Organized 'Jidd Karo Paryavaran Bachavani' Teacher Training Programmes with GPCB to build awareness in primary educators."
    ]
  },
  {
    id: "networking",
    title: "Networking &\nCollaboration",
    subtitle: "Broadening outreach through shared goals.",
    body: "We mobilize grassroots organizations, academic institutions, and regional NGOs to avoid duplication of efforts. Networking grants us access to a broader spectrum of people, increasing inclusive public participation in local environmental decision-making.",
    image: "/work-education.jpg",
    imageAlt: "NGO networking and collaboration",
    details: [
      "Developed numerous national and regional linkages.",
      "Facilitate joint efforts in combating local ecological crises."
    ]
  },
  {
    id: "international",
    title: "International\nParticipation",
    subtitle: "SDGs, CDM, and Global Climate Platforms.",
    body: "Paryavaran Mitra serves as an observer organization to UNEP and UNFCCC. We support the localization of Sustainable Development Goals in Gujarat, advocate for transparency in Clean Development Mechanisms (CDM), and actively speak at COP negotiations globally.",
    image: "/work-research.jpg",
    imageAlt: "International COP participation",
    details: [
      "Special Consultative Status from ECOSOC (2018).",
      "Conducted comparative policy research on carbon markets and CDM in India, Brazil, and China.",
      "Participated and presented at COP24 (Poland) and COP25 (Spain)."
    ]
  }
];

export default function Work() {
  const blockRefs = useRef([]);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("work__block--visible");
          }
        });
      },
      { threshold: 0.15 },
    );

    document
      .querySelectorAll(".work__block")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="work" id="work">
      <div className="work__intro">
        <p className="work__eyebrow">Our Thrust Areas</p>
        <h2 className="work__heading">How we drive environmental justice.</h2>
      </div>

      <div className="work__blocks">
        {thrustAreas.map((block, i) => (
          <div
            key={block.id}
            className={`work__block work__block--${i % 2 === 0 ? "normal" : "reversed"}`}
            ref={(el) => (blockRefs.current[i] = el)}
          >
            <div className="work__text-side">
              <h3 className="work__block-title">
                {block.title.split("\n").map((line, j) => (
                  <span key={j} className="work__title-line">
                    {line}
                  </span>
                ))}
              </h3>
              <p className="work__block-subtitle">{block.subtitle}</p>
              <p className="work__block-body">{block.body}</p>

              {expandedId === block.id ? (
                <div className="work__block-details">
                  <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', color: 'var(--text-mid)' }}>
                    {block.details.map((detail, idx) => (
                      <li key={idx} style={{ marginBottom: '0.5rem' }}>{detail}</li>
                    ))}
                  </ul>
                  <button className="work__read-more" onClick={() => setExpandedId(null)}>Show Less ↑</button>
                </div>
              ) : (
                <button className="work__read-more" onClick={() => setExpandedId(block.id)}>Read More ↓</button>
              )}
            </div>
            <div className="work__image-side">
              <div className="work__image-inner">
                <img
                  src={block.image}
                  alt={block.imageAlt}
                  className="work__img"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.target.style.background = `var(--green-pale)`;
                    e.target.style.opacity = "0.6";
                    e.target.src = "";
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
