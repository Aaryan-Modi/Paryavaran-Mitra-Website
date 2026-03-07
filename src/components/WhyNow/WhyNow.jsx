import "./WhyNow.css";

export default function WhyNow() {
  return (
    <section className="whynow" id="why-now">
      <div className="whynow__inner">
        <h2 className="whynow__title">Why This Work Matters Now</h2>
        <div className="whynow__body">
          <p className="whynow__line">
            Environmental challenges today require citizens, teachers, and
            policymakers who understand ecological systems not only
            theoretically but practically. Education and civic engagement must
            function as preventive infrastructure for environmental protection.
          </p>
          <blockquote className="whynow__quote">
            "Education is not merely a response to environmental crisis.
            <br />
            It is the foundation that prevents it."
          </blockquote>
        </div>
      </div>
    </section>
  );
}
