import { useEffect, useState } from "react";
import ThrustTOC from "../../components/ThrustTOC/ThrustTOC";
import PolicyTimeline from "../../components/PolicyTimeline/PolicyTimeline";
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
      description: "Public hearings made mandatory.",
    },
    {
      year: "2006",
      title: "Revised EIA Notification",
      description: "Decentralized environmental clearance process.",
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
      <section className="thrust-content">
        <div className="thrust-content__layout">
          {/* LEFT PANEL */}
          <aside className="thrust-content__left">
            <ThrustTOC sections={sections} activeId={activeSection} />
          </aside>

          {/* CENTER PANEL */}
          <div className="thrust-content__center">
            <header className="thrust-page__header-inline">
              <h1 className="thrust-page__title">Our Thrust Areas</h1>
            </header>

            <article id="eph" className="thrust-article">
              <h2>Environmental Public Hearings</h2>
              <p>
                Since 1997 Paryavaran Mitra has monitored more than 939
                Environmental Public Hearings across Gujarat.
              </p>
              <p>
                Environmental Public Hearings are democratic spaces where
                communities can raise concerns regarding industrial projects
                before environmental clearance.
              </p>

              <h3 className="thrust-article__sub">EIA Regulatory Timeline</h3>
              <PolicyTimeline events={timelineEvents} />
            </article>

            <article id="awareness" className="thrust-article">
              <h2>Awareness & Environmental Education</h2>
              <p>
                Programs that promote environmental awareness among youth and
                communities.
              </p>
              <ul>
                <li>eco-clubs</li>
                <li>workshops</li>
                <li>school environmental education programs</li>
              </ul>
            </article>

            <article id="advocacy" className="thrust-article">
              <h2>Advocacy & Enviro-legal Interventions</h2>
              <p>Key activities include:</p>
              <ul>
                <li>policy advocacy</li>
                <li>environmental litigation</li>
                <li>supporting community legal actions</li>
              </ul>
            </article>

            <article id="training" className="thrust-article">
              <h2>Training & Capacity Building</h2>
              <p>Programs that strengthen local governance. Examples:</p>
              <ul>
                <li>community leadership training</li>
                <li>environmental monitoring workshops</li>
                <li>policy literacy training</li>
              </ul>
            </article>

            <article id="networking" className="thrust-article">
              <h2>Networking & Information</h2>
              <p>Our core role involves:</p>
              <ul>
                <li>connecting grassroots groups</li>
                <li>sharing environmental information</li>
                <li>supporting collaborative campaigns</li>
              </ul>
            </article>

            <article id="international" className="thrust-article">
              <h2>International Participation</h2>
              <ul className="thrust-article__international-list">
                <li>Observer organization to UNEP</li>
                <li>Observer organization to UNFCCC</li>
                <li>Special consultative status with ECOSOC since 2018</li>
                <li>Participation in global climate negotiations</li>
              </ul>
            </article>
          </div>

          {/* RIGHT PANEL */}
          <aside className="thrust-content__right">
            <ContextBox title="Institutional Space">
              <p>
                Public hearings provide one of the few institutional spaces
                where marginalized communities can legally question industrial
                development projects.
              </p>
            </ContextBox>

            <ContextBox title="Legal Empowerment">
              <p>
                Environmental violations often go unreported because communities
                lack legal knowledge. Paryavaran Mitra trains local
                representatives and paralegal volunteers to participate
                effectively in hearings.
              </p>
            </ContextBox>
          </aside>
        </div>
      </section>
    </main>
  );
}
