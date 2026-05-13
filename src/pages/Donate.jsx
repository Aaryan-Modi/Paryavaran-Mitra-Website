import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Leaf, BookOpen, Droplets, ShieldCheck, X } from "lucide-react";
import PageHero from "../components/PageHero/PageHero";
import "./Donate.css";

const impactTiers = [
  {
    amount: 500,
    title: "Plant & Maintain",
    desc: "Plant and maintain 5 native saplings in community green spaces",
    Icon: Leaf,
  },
  {
    amount: 2000,
    title: "Environmental Education",
    desc: "Fund an environmental workshop for 50 students",
    Icon: BookOpen,
  },
  {
    amount: 5000,
    title: "Water Conservation",
    desc: "Support a community rainwater harvesting initiative",
    Icon: Droplets,
  },
];

export default function Donate() {
  const location = useLocation();
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState("");
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    const incomingAmount = location.state?.selectedAmount;
    if (incomingAmount) {
      if (impactTiers.some((t) => t.amount === incomingAmount)) {
        setSelectedAmount(incomingAmount);
      } else {
        setCustomAmount(incomingAmount.toString());
        setSelectedAmount("custom");
      }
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

  const handleDonate = (e) => {
    e.preventDefault();
    setShowQR(true);
  };

  return (
    <main className="donate-page">
      <PageHero
        eyebrow="Make a Difference"
        title="Support Environmental Justice"
        subtitle='"The earth is what we all have in common." — Wendell Berry'
        bgImage="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920"
      />

      <section className="donate-impact-section">
        <div className="donate-container">
          <div className="donate-impact-header">
            <span className="donate-eyebrow">Your Contribution</span>
            <h2>Select Your Impact</h2>
            <p>Choose how your contribution will fuel grassroots environmental change.</p>
          </div>
          <div className="impact-cards-grid">
            {impactTiers.map((tier) => (
              <button
                key={tier.amount}
                className={`impact-donate-card ${selectedAmount === tier.amount ? "active" : ""}`}
                onClick={() => handleImpactClick(tier.amount)}
              >
                <div className="impact-icon-wrap">
                  <tier.Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="impact-price">₹{tier.amount.toLocaleString()}</h3>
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
            <h2>Complete Your Donation</h2>
            <p className="custom-donate-text">
              Every rupee strengthens community voices and environmental protection across Gujarat.
            </p>

            <form className="donate-form" onSubmit={handleDonate}>
              <div className="form-group amount-group">
                <label>Donation Amount (₹)</label>
                <input
                  type="number"
                  min="100"
                  placeholder="Enter amount"
                  value={selectedAmount === "custom" ? customAmount : selectedAmount || ""}
                  onChange={(e) => {
                    setSelectedAmount("custom");
                    setCustomAmount(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="Your Phone" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address <span className="form-optional">(optional)</span></label>
                  <input type="email" placeholder="Your Email" />
                </div>
              </div>

              <div className="form-group">
                <label>Postal Address <span className="form-optional">(optional, for 80G receipt)</span></label>
                <textarea placeholder="Enter full address" rows={3}></textarea>
              </div>

              <button type="submit" className="donate-submit-btn">
                Donate{currentDonationVal ? ` ₹${currentDonationVal}` : ""} Securely
              </button>

              <p className="donate-security-text">
                <ShieldCheck size={14} strokeWidth={2} />
                80G Tax Exempted. Secure Payment.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* QR Code Modal */}
      {showQR && (
        <div className="qr-overlay" onClick={() => setShowQR(false)}>
          <div className="qr-modal" onClick={(e) => e.stopPropagation()}>
            <button className="qr-close" onClick={() => setShowQR(false)} aria-label="Close">
              <X size={20} />
            </button>
            <span className="qr-eyebrow">Scan to Pay</span>
            <h3 className="qr-title">
              {currentDonationVal ? `₹${currentDonationVal}` : "Any Amount"}
            </h3>
            <div className="qr-img-wrap">
              <img src="/donate-qr.png" alt="Payment QR Code" className="qr-img" />
            </div>
            <p className="qr-note">
              Scan with any UPI app — GPay, PhonePe, Paytm, or your bank app.
            </p>
            <p className="qr-note qr-note--small">
              After payment, please send your transaction ID to <strong>info@paryavaranmitra.org.in</strong> for your 80G receipt.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
