import { useState } from "react";
import DonationForm from "./DonationForm";
import "./EventDonation.css";

export default function EventDonation({ title, date, description, eventId }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <div className="event-donation">
        <div className="event-donation__info">
          <span className="event-donation__date">{date}</span>
          <h3 className="event-donation__title">{title}</h3>
          <p className="event-donation__desc">{description}</p>
        </div>
        <div className="event-donation__action">
          <button
            className="event-donation__btn"
            onClick={() => setShowForm(true)}
          >
            Support this Event
          </button>
        </div>
      </div>

      {showForm && (
        <DonationForm
          initialAmount=""
          eventId={eventId}
          onClose={() => setShowForm(false)}
        />
      )}
    </>
  );
}
