import { Link } from "react-router-dom";
import SEO from "../../components/SEO/SEO";
import "./VisionValues.css";

export default function VisionValues() {
  const values = [
    "Clarity in thought and action",
    "Evidence-based approach to advocacy",
    "Participation and inclusion in decision-making",
    "Rights-based approach to environmental justice",
    "Long-term commitment to sustainability",
  ];

  const objectives = [
    "To promote environment education and awareness among youth, women and civil society to sensitise them on environmental issues and take collective action.",
    "To promote inclusive participation in environmental governance where individuals, voluntary organizations, academic institutions, experts and other stakeholders contribute together in environmental decision-making.",
    "To empower communities and strengthen the local networks by jointly and effectively working towards the redressal of local environmental issues.",
    "To support access to environmental justice by assisting communities in coping and adapting with environmental issues, and in raising their concerns legally.",
    "To support effective enforcement of environmental protection laws and encourage the adoption of social audit systems.",
  ];

  return (
    <main className="vision-page">
      <SEO
        title="Vision & Values"
        description="Paryavaran Mitra's vision: an ecologically just Gujarat. Our values — equity, education, community, and accountability."
        path="/about/vision"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "About", url: "/about" }, { name: "Vision & Values", url: "/about/vision" }]}
      />
      <div className="vision-page__print-header">
        <h1>Paryavaran Mitra</h1>
        <p>Vision, Mission & Objectives</p>
      </div>

      <section className="vision-hero">
        <div className="vision-hero__container">
          <Link to="/about" className="vision-page__back">
            &larr; Back to About
          </Link>
          <h1 className="vision-hero__title">Vision & Values</h1>
          <p className="vision-hero__lead">
            Guided by a commitment to equitable development, we envision a
            future where ecological balance and social justice go hand-in-hand.
          </p>
        </div>
      </section>

      <section className="vision-content">
        <div className="vision-content__container">
          <div className="vision-block">
            <h2 className="vision-block__title">Our Vision</h2>
            <div className="vision-block__text vision-block__text--large">
              To create a sustainable and climate resilient society.
            </div>
          </div>

          <div className="vision-block">
            <h2 className="vision-block__title">Our Mission</h2>
            <div className="vision-block__text">
              Striving for sustained and inclusive economic growth, social
              development, and environmental protection.
            </div>
          </div>

          <div className="vision-block">
            <h2 className="vision-block__title">Objectives</h2>
            <ul className="vision-list vision-list--numbered">
              {objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>

          <div className="vision-block">
            <h2 className="vision-block__title">Core Values</h2>
            <ol className="vision-list">
              {values.map((val, idx) => (
                <li key={idx}>{val}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
