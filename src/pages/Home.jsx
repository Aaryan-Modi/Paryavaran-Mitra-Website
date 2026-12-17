import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Hero from "../components/Hero/Hero";
import WhyNow from "../components/WhyNow/WhyNow";
import ThrustAreasPreview from "../components/ThrustAreasPreview/ThrustAreasPreview";
import ImpactNumbers from "../components/ImpactNumbers/ImpactNumbers";
import HomeNews, { AwardStrip } from "../components/News/HomeNews";
import SEO from "../components/SEO/SEO";
import "./Home.css";

const storyChapters = [
  { num: "01", phase: "Origins", title: "Ranjitnagar Village", detail: "1990s · Panchmahal" },
  { num: "02", phase: "Crisis", title: "The Fluoride Emergency", detail: "Industrial contamination" },
  { num: "03", phase: "Devastation", title: "Land, Water & Livelihood", detail: "Communities lose everything" },
  { num: "04", phase: "Resistance", title: "Legal Reckoning", detail: "Grassroots environmental law" },
  { num: "05", phase: "Formation", title: "Paryavaran Mitra", detail: "Founded 1997 · Ahmedabad" },
];

export default function Home() {
  return (
    <main>
      <SEO
        description="Paryavaran Mitra is a Gujarat-based environmental NGO working on ecological justice, environmental education, and policy advocacy since 1997. Observer to UNFCCC. ECOSOC Consultative Status."
        path="/"
      />
      <Hero />
      <AwardStrip />
      <ImpactNumbers />
      <WhyNow />

      {/* Story Teaser — replaces full Timeline */}
      <section className="story-teaser" id="our-story">
        <div className="story-teaser__inner">
          <div className="story-teaser__left">
            <span className="story-teaser__eyebrow eyebrow-serif">Our Story</span>
            <h2 className="story-teaser__heading">How we came to be</h2>
            <p className="story-teaser__body">
              Born from a real environmental emergency in the river valleys of
              Panchmahal, Paryavaran Mitra was founded in 1997 on a single
              conviction: no community should face ecological injustice without
              the knowledge, language, or allies to fight back.
            </p>
            <Link to="/about#journey" className="story-teaser__cta">
              Read our full journey
              <ArrowRight size={16} strokeWidth={1.7} />
            </Link>
          </div>

          <div className="story-teaser__chapters" data-reveal-children>
            {storyChapters.map((ch) => (
              <div className="story-teaser__chapter" key={ch.num}>
                <span className="story-teaser__chapter-num">{ch.num}</span>
                <div className="story-teaser__chapter-text">
                  <span className="story-teaser__chapter-phase">{ch.phase}</span>
                  <span className="story-teaser__chapter-title">{ch.title}</span>
                  <span className="story-teaser__chapter-detail">{ch.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeNews />
      <ThrustAreasPreview />
    </main>
  );
}
