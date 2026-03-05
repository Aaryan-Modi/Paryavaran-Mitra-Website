import "./WhyNow.css";

export default function WhyNow() {
  return (
    <section className="whynow" id="why-now">
      <div className="whynow__inner">
        <p className="whynow__eyebrow">Why this work matters now</p>
        <div className="whynow__body">
          <p className="whynow__line">
            Environmental challenges are entering classrooms and policy spaces
            simultaneously. The decisions made in the next decade will require
            citizens, teachers, and leaders who understand the natural world —
            not in abstract, but practically.
          </p>
          <p className="whynow__line whynow__line--emphasis">
            Education is not a response to the crisis. It is preventative
            infrastructure.
          </p>
          <p className="whynow__line">
            We have been building that infrastructure — long before it felt
            urgent.
          </p>
        </div>
      </div>
    </section>
  );
}
