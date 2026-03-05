import { useState } from "react";
import DonationCard from "../components/donate/DonationCard";
import EventDonation from "../components/donate/EventDonation";
import "./Donate.css";

const donationTiers = [
  { amount: 1000, title: "Chota packet, bada dhamaka" },
  { amount: 10000, title: "Begani shaadi mein Abdullah deewana" },
  { amount: 100000, title: "Zindagi ke saath bhi, zindagi ke baad bhi" },
  { amount: "Custom", title: "Sabka saath, sabka vikas" },
];

export default function Donate() {
  return (
    <main className="donate-page">
      <section className="donate-hero">
        <div className="donate-hero__inner">
          <h1 className="donate-hero__title">Make a Contribution</h1>
          <p className="donate-hero__subtitle">
            "The earth is what we all have in common." — Wendell Berry
          </p>
        </div>
      </section>

      <section className="donate-section">
        <div className="donate-section__inner">
          <h2 className="donate-section__heading">Direct Donations</h2>
          <div className="donate-grid">
            {donationTiers.map((tier, idx) => (
              <DonationCard key={idx} tier={tier} />
            ))}
          </div>
        </div>
      </section>

      <section className="donate-section donate-section--events">
        <div className="donate-section__inner">
          <h2 className="donate-section__heading">Support Upcoming Events</h2>
          <div className="donate-events-list">
            <EventDonation
              title="Annual Tree Plantation Drive"
              date="Pune, June 5th 2026"
              description="Help us plant 5000 native saplings in degraded peri-urban areas around Pune."
              eventId="evt-tree-run"
            />
            <EventDonation
              title="School Eco-Club Equipment Fund"
              date="Maharashtra State, July 2026"
              description="Provide water testing kits and compost bins to 50 underfunded municipal schools."
              eventId="evt-eco-club"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
