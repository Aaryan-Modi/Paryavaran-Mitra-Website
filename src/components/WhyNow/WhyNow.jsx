import "./WhyNow.css";

export default function WhyNow() {
  return (
    <section className="whynow" id="why-now">
      <div className="whynow__inner">
        <div className="whynow__left">
          <span className="whynow__eyebrow eyebrow-ruled">The Case for Now</span>
          <h2 className="whynow__title">Why This Work<br />Matters Now</h2>
          <p className="whynow__line">
            Environmental challenges today require citizens, teachers, and
            policymakers who understand ecological systems — not only
            theoretically, but through lived practice. Education and civic
            engagement must function as preventive infrastructure for
            environmental protection.
          </p>
          <p className="whynow__line">
            Gujarat's industrial expansion has accelerated pollution, displaced
            communities, and eroded biodiversity at an unprecedented pace.
            Without informed public participation, regulatory gaps widen into
            irreversible damage.
          </p>
        </div>

        <div className="whynow__right">
          <blockquote className="whynow__quote">
            "Education is not merely a response to environmental crisis.
            It is the foundation that prevents it."
          </blockquote>
          <div className="whynow__pillars" data-reveal-children>
            <div className="whynow__pillar">
              <span className="whynow__pillar-num">01</span>
              <div>
                <h4>Civic Literacy</h4>
                <p>Communities that understand their environmental rights are communities that can defend them in court, in hearings, and in policy rooms.</p>
              </div>
            </div>
            <div className="whynow__pillar">
              <span className="whynow__pillar-num">02</span>
              <div>
                <h4>Systemic Change</h4>
                <p>Lasting ecological justice requires sustained advocacy — from grassroots schools to national legislative forums.</p>
              </div>
            </div>
            <div className="whynow__pillar">
              <span className="whynow__pillar-num">03</span>
              <div>
                <h4>Intergenerational Action</h4>
                <p>Today's students become tomorrow's policymakers. Investing in environmental education is the highest-leverage intervention available.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
