import { useState } from "react";
import "./DonationForm.css";

export default function DonationForm({
  initialAmount,
  onClose,
  eventId = null,
}) {
  const [amount, setAmount] = useState(
    initialAmount === "Custom" ? "" : initialAmount,
  );
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    address: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you ${formData.name}! (Simulated Donation of ₹${amount}${eventId ? ` for event ${eventId}` : ""})`,
    );
    onClose();
  };

  return (
    <div className="donation-modal-overlay" onClick={onClose}>
      <div
        className="donation-modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-modal-title"
      >
        <button
          className="donation-modal-close"
          onClick={onClose}
          aria-label="Close form"
        >
          &times;
        </button>

        <h2 id="donation-modal-title" className="donation-form__title">
          {eventId ? "Support this Event" : "Make your Donation"}
        </h2>

        <form className="donation-form" onSubmit={handleSubmit}>
          <div className="donation-form__group">
            <label htmlFor="amount">Donation Amount (₹) *</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              min="100"
              placeholder="Enter amount"
              aria-required="true"
            />
          </div>

          <div className="donation-form__row">
            <div className="donation-form__group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                aria-required="true"
              />
            </div>

            <div className="donation-form__group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                aria-required="true"
              />
            </div>
          </div>

          <div className="donation-form__row">
            <div className="donation-form__group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="donation-form__group">
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min="18"
                aria-label="Age"
              />
            </div>
          </div>

          <div className="donation-form__group">
            <label htmlFor="address">Address (City/State)</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="donation-form__group">
            <label htmlFor="notes">Message / Notes</label>
            <textarea
              id="notes"
              name="notes"
              rows="3"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="donation-form__submit">
            Proceed with Donation
          </button>
        </form>
      </div>
    </div>
  );
}
