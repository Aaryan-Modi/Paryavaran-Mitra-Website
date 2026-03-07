import "./PolicyTimeline.css";

export default function PolicyTimeline({ events }) {
  return (
    <div className="policy-timeline">
      <div className="policy-timeline__track"></div>
      <div className="policy-timeline__events">
        {events.map((event, index) => (
          <div key={index} className="policy-timeline__event">
            <div className="policy-timeline__dot"></div>
            <div className="policy-timeline__content">
              <div className="policy-timeline__year">{event.year}</div>
              <h4 className="policy-timeline__title">{event.title}</h4>
              <p className="policy-timeline__desc">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
