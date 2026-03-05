import { useState } from "react";
import DonationForm from "./DonationForm";
import "./DonationCard.css";

export default function DonationCard({ tier }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <div className="donation-card">
        <h3 className="donation-card__title">{tier.title}</h3>
        <p className="donation-card__amount">
          {typeof tier.amount === "number"
            ? `₹${tier.amount.toLocaleString()}`
            : tier.amount}
        </p>
        <button
          className="donation-card__btn"
          onClick={() => setShowForm(true)}
        >
          Donate
        </button>
      </div>

      {showForm && (
        <DonationForm
          initialAmount={tier.amount}
          onClose={() => setShowForm(false)}
        />
      )}
    </>
  );
}
