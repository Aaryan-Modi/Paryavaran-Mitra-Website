import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/PageHero/PageHero";
import "./Donate.css";

const impactTiers = [
  {
    amount: 500,
    title: "Plant & Maintain",
    desc: "Plant and maintain 5 native saplings",
    icon: "🌱",
  },
  {
    amount: 2000,
    title: "Environmental Education",
    desc: "Fund an environmental workshop for 50 students",
    icon: "📚",
  },
  {
    amount: 5000,
    title: "Water Conservation",
    desc: "Support community rainwater harvesting initiative",
    icon: "💧",
  },
];

export default function Donate() {
  const location = useLocation();
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState("");

  useEffect(() => {
    const incomingAmount = location.state?.selectedAmount;
    if (incomingAmount) {
      if (impactTiers.some((t) => t.amount === incomingAmount)) {
        setSelectedAmount(incomingAmount);
      } else {
        setCustomAmount(incomingAmount.toString());
        setSelectedAmount("custom");
      }

      // Scroll to custom form if custom amount
      setTimeout(() => {
        document
          .getElementById("donate-form")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    }
  }, [location.state]);

  const handleImpactClick = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount("");
    document
      .getElementById("donate-form")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const currentDonationVal =
    selectedAmount === "custom" ? customAmount : selectedAmount;

  return (
    <main className=”donate-page”>
      <PageHero
        eyebrow=”Make a Difference”
        title=”Support Environmental Justice”
        subtitle='”The earth is what we all have in common.” — Wendell Berry'
        bgImage=”https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920”
      />

      <section className="donate-impact-section">
        <div className="donate-container">
          <div className="donate-impact-header">
            <h2>Select Your Impact</h2>
            <p>Choose how your contribution will fuel grassroots change.</p>
          </div>
          <div className="impact-cards-grid">
            {impactTiers.map((tier) => (
              <button
                key={tier.amount}
                className={`impact-donate-card ${selectedAmount === tier.amount ? "active" : ""}`}
                onClick={() => handleImpactClick(tier.amount)}
              >
                <div className="impact-icon">{tier.icon}</div>
                <h3 className="impact-price">
                  ₹{tier.amount.toLocaleString()}
                </h3>
                <h4 className="impact-title">{tier.title}</h4>
                <p className="impact-desc">{tier.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="donate-custom-section" id="donate-form">
        <div className="donate-container max-w-narrow">
          <div className="custom-donate-block">
            <h2>Choose Your Contribution</h2>
            <p className="custom-donate-text">
              Every rupee strengthens community voices and environmental
              protection.
            </p>

            <form
              className="donate-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Payment Gateway Simulated");
              }}
            >
              <div className="form-group amount-group">
                <label>Custom Amount (₹)</label>
                <input
                  type="number"
                  min="100"
                  placeholder="Enter amount"
                  value={
                    selectedAmount === "custom"
                      ? customAmount
                      : selectedAmount || ""
                  }
                  onChange={(e) => {
                    setSelectedAmount("custom");
                    setCustomAmount(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" placeholder="Your Phone" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address (Optional)</label>
                  <input type="email" placeholder="Your Email" />
                </div>
              </div>

              <div className="form-group">
                <label>Postal Address (Optional, for 80G receipt)</label>
                <textarea placeholder="Enter full address" rows={3}></textarea>
              </div>

              <button type="submit" className="donate-submit-btn">
                Donate {currentDonationVal ? `₹${currentDonationVal}` : ""}{" "}
                Securely
              </button>

              <p className="donate-security-text">
                🔒 80G Tax Exempted. Secure Payment Gateway.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
