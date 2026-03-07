import { useEffect, useState } from "react";
import ThrustTOC from "../../components/ThrustTOC/ThrustTOC";
import PolicyTimeline from "../../components/PolicyTimeline/PolicyTimeline";
import ProcessFlow from "../../components/ProcessFlow/ProcessFlow";
import ContextBox from "../../components/ContextBox/ContextBox";
import { Link } from "react-router-dom";
import "./ThrustAreas.css";

export default function ThrustAreas() {
  const [activeSection, setActiveSection] = useState("eph");

  const sections = [
    { id: "eph", title: "Environmental Public Hearings" },
    { id: "awareness", title: "Awareness & Education" },
    { id: "advocacy", title: "Advocacy & Enviro-legal" },
    { id: "training", title: "Training & Capacity Building" },
    { id: "networking", title: "Networking & Information" },
    { id: "international", title: "International Participation" },
  ];

  const timelineEvents = [
    {
      year: "1994",
      title: "Initial EIA Notification",
      description: "First formal mandate for environmental clearance in India.",
    },
    {
      year: "1997",
      title: "Public Hearing Introduced",
      description:
        "Public hearings became mandatory for specific 29 categories of industries.",
    },
    {
      year: "2006",
      title: "Revised EIA Notification",
      description:
        "Decentralized clearance process into Category A (Central) and Category B (State).",
    },
  ];

  const ephProcess = [
    {
      title: "Review of Draft EIA",
      description:
        "Analyzing the Environmental Impact Assessment report in local languages.",
    },
    {
      title: "Community Mobilization",
      description:
        "Informing affected locals about the upcoming hearing date and venue.",
    },
    {
      title: "Public Hearing Participation",
      description:
        "Assisting locals in presenting their socio-economic and environmental concerns.",
    },
    {
      title: "Post-Hearing Follow Up",
      description:
        "Filing objections if procedures were violated and tracking the final clearance conditions.",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  return (
    <main className="thrust-page">
      <header className="thrust-page__header">
        <div className="thrust-page__container">
          <Link to="/about" className="thrust-page__back">
            &larr; Back to About
          </Link>
          <h1 className="thrust-page__title">Thrust Areas</h1>
          <p className="thrust-page__lead">
            Our comprehensive approach to ensuring environmental justice through
            grassroots mobilization, legal action, and policy advocacy.
          </p>
        </div>
      </header>

      <section className="thrust-content">
        <div className="thrust-content__layout">
          <aside className="thrust-content__left">
            <ThrustTOC sections={sections} activeId={activeSection} />
          </aside>

          <div className="thrust-content__center">
            <article id="eph" className="thrust-article">
              <h2>Environmental Public Hearings (EPH)</h2>
              <p>
                Since 1997, Paryavaran Mitra has actively monitored over 939
                Environmental Public Hearings (EPH) across Gujarat. We view the
                EPH not merely as a procedural hurdle, but as a critical
                democratic space where affected communities can voice their
                concerns regarding proposed industrial projects.
              </p>

              <h3>EIA Regulatory Timeline</h3>
              <PolicyTimeline events={timelineEvents} />

              <h3>Our Intervention Process</h3>
              <ProcessFlow steps={ephProcess} />

              <Link to="/projects/eph" className="thrust-article__cta">
                Read full EPH programme &rarr;
              </Link>
            </article>

            <article id="awareness" className="thrust-article">
              <h2>Awareness and Environmental Education</h2>
              <p>
                We conduct eco-camps, seminars, and distribution campaigns to
                sensitize students, women, and local leaders about climate
                change, biodiversity, and local environmental issues. Over
                50,000 students and citizens have participated in our awareness
                drives.
              </p>
            </article>

            <article id="advocacy" className="thrust-article">
              <h2>Advocacy and Enviro-legal Interventions</h2>
              <p>
                We believe in a rights-based approach. Our team files Public
                Interest Litigations (PILs) and applications in the National
                Green Tribunal (NGT) and High Courts when local environments or
                livelihoods are threatened by poorly planned industrial
                activities or negligence.
              </p>
              <Link to="/projects/advocacy" className="thrust-article__cta">
                View legal case studies &rarr;
              </Link>
            </article>

            <article id="training" className="thrust-article">
              <h2>Training and Capacity Building</h2>
              <p>
                Knowledge is power. We train civil society organizations,
                paralegal volunteers, and local panchayat members on
                environmental laws (e.g., EIA Notification 2006, Forest Rights
                Act) enabling them to audit industrial activities in their own
                regions.
              </p>
            </article>

            <article id="networking" className="thrust-article">
              <h2>Networking and Information Dissemination</h2>
              <p>
                We publish "Paryavaran Mitra", a Gujarati bi-monthly magazine,
                keeping thousands informed on regional environmental issues,
                policy updates, and grassroots struggles. We collaborate
                actively with national networks like the National Alliance of
                People’s Movements (NAPM).
              </p>
            </article>

            <article id="international" className="thrust-article">
              <h2>International Participation</h2>
              <p>
                As an observer to the UNEP and UNFCCC, and with ECOSOC
                consultative status, we carry grassroots voices to global
                climate platforms like the COP meetings, ensuring that
                international agreements reflect local realities and climate
                justice principles.
              </p>
            </article>
          </div>

          <aside className="thrust-content__right">
            <ContextBox title="The Institutional Space">
              <p>
                Public hearings remain one of the few institutional spaces in
                India where marginalized communities can legally challenge or
                demand modifications to major development projects before they
                break ground.
              </p>
            </ContextBox>

            <ContextBox title="Legal Empowerment">
              <p>
                Over 80% of environmental violations go unreported due to lack
                of legal knowledge. Our paralegal training bridges this gap.
              </p>
            </ContextBox>
          </aside>
        </div>
      </section>
    </main>
  );
}
