import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Leaf, BookOpen, Droplets, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero/PageHero";
import SEO from "../components/SEO/SEO";
import "./Donate.css";

const impactTiers = [
  {
    amount: 500,
    title: "Awareness Material",
    desc: "Help circulate environmental education and public-interest resources",
    Icon: Leaf,
  },
  {
    amount: 2000,
    title: "Magazine Outreach",
    desc: "Support the bi-monthly Paryavaran Mitra magazine and public updates",
    Icon: BookOpen,
  },
  {
    amount: 5000,
    title: "Community Support",
    desc: "Strengthen environmental hearings, trainings, and field follow-up",
    Icon: Droplets,
  },
];

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function getInitialDonationState(locationState) {
  const incomingAmount = locationState?.selectedAmount;

  if (!incomingAmount) {
    return { selectedAmount: null, customAmount: "" };
  }

  if (impactTiers.some((tier) => tier.amount === incomingAmount)) {
    return { selectedAmount: incomingAmount, customAmount: "" };
  }

  return {
    selectedAmount: "custom",
    customAmount: incomingAmount.toString(),
  };
}

export default function Donate() {
  const location = useLocation();
  const initialDonation = getInitialDonationState(location.state);
  const [selectedAmount, setSelectedAmount] = useState(initialDonation.selectedAmount);
  const [customAmount, setCustomAmount] = useState(initialDonation.customAmount);
  const [formMessage, setFormMessage] = useState("");
  const [wantsReceipt, setWantsReceipt] = useState(false);

  useEffect(() => {
    if (!location.state?.selectedAmount) return;

    const timeout = setTimeout(() => {
      document
        .getElementById("donate-form")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
    }, 300);

    return () => clearTimeout(timeout);
  }, [location.state]);

  const handleImpactClick = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount("");

    document
      .getElementById("donate-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  };

  const currentDonationVal =
    selectedAmount === "custom"
      ? customAmount
      : selectedAmount;

  const handleDonate = async (event) => {
    event.preventDefault();

    // Capture the form now: event.currentTarget is null by the time the
    // Razorpay success handler runs, and calling reset() on it threw, which
    // replaced "Payment successful" with "Payment verification failed".
    const form = event.currentTarget;

    try {
      setFormMessage("");

      const formData = new FormData(form);
      const amount = Number(currentDonationVal);

      if (!amount || amount < 100) {
        setFormMessage("The minimum online donation is Rs. 100.");
        return;
      }

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        setFormMessage("Payment configuration error.");
        return;
      }

      setFormMessage("Loading secure payment gateway...");
      const loaded = await loadRazorpay();

      if (!loaded || !window.Razorpay) {
        setFormMessage("Failed to load payment gateway.");
        return;
      }

      const orderResponse = await fetch(
        `${supabaseUrl}/functions/v1/create-razorpay-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: supabaseAnonKey,
            Authorization: `Bearer ${supabaseAnonKey}`,
          },
          body: JSON.stringify({
            amount,
            donor_name: formData.get("donor_name"),
            donor_email: formData.get("donor_email"),
            donor_phone: formData.get("phone"),
            tier:
              selectedAmount === "custom"
                ? "custom"
                : String(selectedAmount || ""),
            // Tax-receipt details are sent as their own fields (the address used
            // to be stored in a generic "message" field).
            wants_receipt: wantsReceipt,
            donor_address: wantsReceipt ? formData.get("address") : "",
            donor_id_type: wantsReceipt ? formData.get("id_type") : "",
            donor_id_number: wantsReceipt
              ? String(formData.get("id_number") || "").trim().toUpperCase()
              : "",
          }),
        },
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.id) {
        setFormMessage(
          orderData?.message ||
            "Failed to create order",
        );
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Paryavaran Mitra",
        description: "Donation",
        order_id: orderData.id,
        handler: async (response) => {
          try {
            setFormMessage("Verifying payment...");

            const verifyResponse = await fetch(
              `${supabaseUrl}/functions/v1/verify-razorpay-payment`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  apikey: supabaseAnonKey,
                  Authorization: `Bearer ${supabaseAnonKey}`,
                },
                body: JSON.stringify(response),
              },
            );

            const verifyData = await verifyResponse.json();

            if (verifyData?.success) {
              setFormMessage(
                "Payment successful! Thank you for supporting Paryavaran Mitra.",
              );
              form.reset();
              setWantsReceipt(false);
              setSelectedAmount(null);
              setCustomAmount("");
            } else {
              setFormMessage(
                verifyData?.message ||
                  "Payment verification failed.",
              );
            }
          } catch {
            setFormMessage("Payment verification failed. Please try again.");
          }
        },
        prefill: {
          name: formData.get("donor_name"),
          email: formData.get("donor_email"),
          contact: formData.get("phone"),
        },
        theme: {
          color: "#3a5a40",
        },
        modal: {
          ondismiss: () => {
            setFormMessage("Payment cancelled.");
          },
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch {
      setFormMessage("Something went wrong while processing payment.");
    }
  };

  return (
    <main className="donate-page">
      <SEO
        title="Donate"
        description="Support Paryavaran Mitra's environmental work in Gujarat. Your donation funds public hearings, education programmes, and legal advocacy."
        path="/donate"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Donate", url: "/donate" }]}
        faqItems={[
          {
            q: "Is my donation to Paryavaran Mitra tax-deductible?",
            a: "Yes. Donations to Paryavaran Mitra are eligible for tax deduction under Section 80G of the Income Tax Act, India. Tick \"I want a tax-deduction receipt\" and give your email, address and ID number, and the receipt will be emailed to you after your contribution is confirmed.",
          },
          {
            q: "What does my donation fund?",
            a: "Donations fund environmental public hearing documentation, school education programmes, legal aid for pollution-affected communities, and policy research and advocacy at national and international forums.",
          },
          {
            q: "How can I donate to Paryavaran Mitra?",
            a: "You can donate online by UPI, debit or credit card, or net banking through Razorpay's secure payment window (online donations start at Rs. 100), or by bank transfer using the details on this page.",
          },
        ]}
      />
      <PageHero
        eyebrow="Make a Difference"
        title="Support Environmental Justice"
        subtitle="Your support can help us move towards a sustainable well-being and climate resilience society."
        bgImage="/gallery/02-gallery.jpg"
      />

      <section className="donate-impact-section">
        <div className="donate-container">
          <div className="donate-impact-header">
            <span className="donate-eyebrow">Your Contribution</span>
            <h2>Select Your Impact</h2>
            <p>Choose how your contribution will fuel grassroots environmental change.</p>
          </div>

          <div className="impact-cards-grid" data-reveal-children>
            {impactTiers.map((tier) => (
              <button
                key={tier.amount}
                className={`impact-donate-card ${
                  selectedAmount === tier.amount ? "active" : ""
                }`}
                onClick={() => handleImpactClick(tier.amount)}
              >
                <div className="impact-icon-wrap">
                  <tier.Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="impact-price">Rs. {tier.amount.toLocaleString()}</h3>
                <h4 className="impact-title">{tier.title}</h4>
                <p className="impact-desc">{tier.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="donate-bank-section">
        <div className="donate-container">
          {/* Intro kept inside the grid for layout but outside <dl> semantics. */}
          <div className="donate-bank-grid">
            <div className="donate-bank-intro">
              <span className="donate-eyebrow">Bank Transfer</span>
              <h2>Direct Bank Transfer Details</h2>
              <p>You can also support Paryavaran Mitra directly through bank transfer.</p>
            </div>
            <dl style={{ display: "contents" }}>
            <div className="donate-bank-item">
              <dt>Account Name</dt>
              <dd>Paryavaran Mitra</dd>
            </div>
            <div className="donate-bank-item">
              <dt>Account Number</dt>
              <dd>919010029077212</dd>
            </div>
            <div className="donate-bank-item">
              <dt>IFSC Code</dt>
              <dd>UTIB0002998</dd>
            </div>
            <div className="donate-bank-item">
              <dt>Bank Name</dt>
              <dd>Axis Bank</dd>
            </div>
            <div className="donate-bank-item">
              <dt>Branch</dt>
              <dd>Thaltej Branch</dd>
            </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="donate-custom-section" id="donate-form">
        <div className="donate-container max-w-narrow">
          <div className="custom-donate-block">
            <h2>Complete Your Donation</h2>
            <p className="custom-donate-text">
              Every contribution strengthens community voices, environmental
              education, legal awareness, and public participation across Gujarat.
            </p>

            <form className="donate-form" onSubmit={handleDonate}>
              <div className="form-group amount-group">
                <label htmlFor="donate-amount">Donation Amount (Rs.)</label>
                <input
                  id="donate-amount"
                  type="number"
                  min="100"
                  placeholder="Enter amount (minimum Rs. 100)"
                  value={
                    selectedAmount === "custom"
                      ? customAmount
                      : selectedAmount || ""
                  }
                  onChange={(event) => {
                    setSelectedAmount("custom");
                    setCustomAmount(event.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="donate-name">Full Name</label>
                  <input id="donate-name" name="donor_name" type="text" placeholder="Your Name" autoComplete="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="donate-phone">Phone Number</label>
                  <input id="donate-phone" name="phone" type="tel" placeholder="Your Phone" autoComplete="tel" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="donate-email">
                    Email Address
                    {!wantsReceipt ? <span className="form-optional">(optional)</span> : null}
                  </label>
                  <input
                    id="donate-email"
                    name="donor_email"
                    type="email"
                    placeholder="Your Email"
                    autoComplete="email"
                    required={wantsReceipt}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="donate-wants-receipt" style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", cursor: "pointer" }}>
                  <input
                    id="donate-wants-receipt"
                    type="checkbox"
                    checked={wantsReceipt}
                    onChange={(event) => setWantsReceipt(event.target.checked)}
                    style={{ width: "auto", marginTop: "0.25rem" }}
                  />
                  <span>
                    I want a tax-deduction (80G) receipt
                    <span className="form-optional" style={{ display: "block" }}>
                      We report your donation to the Income Tax department so you can claim the deduction. This needs your email, postal address and one ID number.
                    </span>
                  </span>
                </label>
              </div>

              {wantsReceipt ? (
                <>
                  <div className="form-group">
                    <label htmlFor="donate-address">Postal Address</label>
                    <textarea id="donate-address" name="address" placeholder="Enter full address" rows={3} autoComplete="street-address" required></textarea>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="donate-id-type">ID Type</label>
                      <select id="donate-id-type" name="id_type" defaultValue="PAN" required>
                        <option value="PAN">PAN</option>
                        <option value="Aadhaar">Aadhaar</option>
                        <option value="Passport">Passport</option>
                        <option value="Driving Licence">Driving Licence</option>
                        <option value="Voter ID">Voter ID</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="donate-id-number">ID Number</label>
                      <input id="donate-id-number" name="id_number" type="text" autoComplete="off" required style={{ textTransform: "uppercase" }} />
                    </div>
                  </div>
                  <p className="form-optional" style={{ marginTop: "-0.5rem" }}>
                    Your full name above must match the name on this ID exactly.
                  </p>
                </>
              ) : null}

              <button type="submit" className="donate-submit-btn">
                Donate
                {currentDonationVal ? ` Rs. ${currentDonationVal}` : ""}
                {" "}Securely
              </button>

              <p className="donate-security-text">
                <ShieldCheck size={14} strokeWidth={2} />
                Secure payment by Razorpay: UPI, cards or net banking. 80G
                receipt available on request (tick the box above).
              </p>

              {formMessage ? (
                <p className="donate-form-message" role="status">{formMessage}</p>
              ) : null}
            </form>
          </div>
        </div>
      </section>

      <section className="donate-faq" aria-label="Frequently asked questions">
        <div className="donate-faq__inner">
          <h2 className="donate-faq__heading">Common Questions</h2>
          <dl className="donate-faq__list">
            {[
              {
                q: "Is my donation to Paryavaran Mitra tax-deductible?",
                a: "Yes. Donations to Paryavaran Mitra are eligible for tax deduction under Section 80G of the Income Tax Act, India. Tick \"I want a tax-deduction receipt\" and give your email, address and ID number, and the receipt will be emailed to you after your contribution is confirmed.",
              },
              {
                q: "What does my donation fund?",
                a: "Donations fund environmental public hearing documentation, school education programmes, legal aid for pollution-affected communities, and policy research and advocacy at national and international forums.",
              },
              {
                q: "How can I donate to Paryavaran Mitra?",
                a: "You can donate online by UPI, debit or credit card, or net banking through Razorpay's secure payment window (online donations start at Rs. 100), or by bank transfer using the details on this page.",
              },
            ].map(({ q, a }) => (
              <div className="donate-faq__item" key={q}>
                <dt className="donate-faq__q">{q}</dt>
                <dd className="donate-faq__a">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
