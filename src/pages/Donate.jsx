import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Leaf, BookOpen, Droplets, ShieldCheck, X } from "lucide-react";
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

export default function Donate() {
  const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");

    script.src =
      "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);

    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};
  const location = useLocation();

  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [formMessage, setFormMessage] = useState("");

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
          ?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
      }, 300);
    }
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

  const handleDonate = async (e) => {
    e.preventDefault();

    try {
      setFormMessage("");

      const formData = new FormData(e.currentTarget);

      const amount = Number(currentDonationVal);

      if (!amount || amount < 100) {
        setFormMessage(
          "Please enter valid donation amount"
        );
        return;
      }

      if (!window.Razorpay) {
        setFormMessage(
          "Payment system is loading. Please refresh and try again."
        );
        return;
      }

      const supabaseUrl =
        import.meta.env.VITE_SUPABASE_URL;

      if (!supabaseUrl) {
        setFormMessage(
          "Payment configuration error."
        );
        return;
      }

      const orderResponse = await fetch(
  "http://localhost:5000/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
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
            message: formData.get("address"),
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.id) {
        setFormMessage(
          orderData?.message ||
            "Failed to create order"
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

        handler: async function (response) {

  try {

    setFormMessage("Verifying payment...");

    const verifyResponse = await fetch(
      "http://localhost:5000/verify-payment",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(response),
      }
    );
console.log(import.meta.env.VITE_RAZORPAY_KEY_ID);
    const verifyData =
      await verifyResponse.json();

    if (verifyData?.success) {

      setFormMessage(
        "✅ Payment successful! Thank you for supporting Paryavaran Mitra."
      );

      e.target.reset();

      setSelectedAmount(null);

      setCustomAmount("");

    } else {

      setFormMessage(
        verifyData?.message ||
        "❌ Payment verification failed."
      );

    }

  } catch (error) {

    setFormMessage(
      "❌ Payment verification failed. Please try again."
    );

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
          ondismiss: function () {
            setFormMessage(
              "Payment cancelled."
            );
          },
        },
      };
      console.log("KEY", options.key);
      console.log("ORDER_ID", options.order_id);
      console.log("AMOUNT", options.amount);
      console.log("FULL OPTIONS", options);
      const loaded = await loadRazorpay();

if (!loaded) {
  setFormMessage(
    "Failed to load payment gateway."
  );
  return;
}
      const razor = new window.Razorpay(options);

      razor.open();

    } catch (error) {
      setFormMessage(
        "Something went wrong while processing payment."
      );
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
            a: "Yes. Donations to Paryavaran Mitra are eligible for tax deduction under Section 80G of the Income Tax Act, India. A receipt will be emailed to you after your contribution is confirmed."
          },
          {
            q: "What does my donation fund?",
            a: "Donations fund environmental public hearing documentation, school education programmes, legal aid for pollution-affected communities, and policy research and advocacy at national and international forums."
          },
          {
            q: "How can I donate to Paryavaran Mitra?",
            a: "You can donate online via UPI QR code or card payment through our secure donation page. All amounts are accepted — even small contributions sustain our field work."
          }
        ]}
      />
      <PageHero
        eyebrow="Make a Difference"
        title="Support Environmental Justice"
        subtitle="Your support can help us move towards a sustainable well-being and climate resilience society."
        bgImage="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920"
      />

      <section className="donate-impact-section">
        <div className="donate-container">
          <div className="donate-impact-header">
            <span className="donate-eyebrow">
              Your Contribution
            </span>

            <h2>Select Your Impact</h2>

            <p>
              Choose how your contribution
              will fuel grassroots environmental
              change.
            </p>
          </div>

          <div className="impact-cards-grid" data-reveal-children>
            {impactTiers.map((tier) => (
              <button
                key={tier.amount}
                className={`impact-donate-card ${
                  selectedAmount === tier.amount
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handleImpactClick(tier.amount)
                }
              >
                <div className="impact-icon-wrap">
                  <tier.Icon
                    size={24}
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="impact-price">
                  Rs. {tier.amount.toLocaleString()}
                </h3>

                <h4 className="impact-title">
                  {tier.title}
                </h4>

                <p className="impact-desc">
                  {tier.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="donate-bank-section">
        <div className="donate-container">
          <dl className="donate-bank-grid">
            <div className="donate-bank-intro">
              <span className="donate-eyebrow">
                Bank Transfer
              </span>

              <h2>Direct Bank Transfer Details</h2>

              <p>
                You can also support Paryavaran Mitra
                directly through bank transfer.
              </p>
            </div>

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
      </section>

      <section
        className="donate-custom-section"
        id="donate-form"
      >
        <div className="donate-container max-w-narrow">
          <div className="custom-donate-block">
            <h2>Complete Your Donation</h2>

            <p className="custom-donate-text">
              Every contribution strengthens
              community voices, environmental
              education, legal awareness, and
              public participation across Gujarat.
            </p>

            <form
              className="donate-form"
              onSubmit={handleDonate}
            >
              <div className="form-group amount-group">
                <label>
                  Donation Amount (Rs.)
                </label>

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
                  <label>Full Name</label>

                  <input
                    name="donor_name"
                    type="text"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>

                  <input
                    name="phone"
                    type="tel"
                    placeholder="Your Phone"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    Email Address
                    <span className="form-optional">
                      (optional)
                    </span>
                  </label>

                  <input
                    name="donor_email"
                    type="email"
                    placeholder="Your Email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>
                  Postal Address
                  <span className="form-optional">
                    (optional, for 80G receipt)
                  </span>
                </label>

                <textarea
                  name="address"
                  placeholder="Enter full address"
                  rows={3}
                ></textarea>
              </div>

              <button
                type="submit"
                className="donate-submit-btn"
              >
                Donate
                {currentDonationVal
                  ? ` Rs. ${currentDonationVal}`
                  : ""}
                {" "}Securely
              </button>

              <p className="donate-security-text">
                <ShieldCheck
                  size={14}
                  strokeWidth={2}
                />

                80G tax exemption available.
                Please share payment details for
                receipt processing.
              </p>

              {formMessage ? (
                <p className="donate-form-message">
                  {formMessage}
                </p>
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
                a: "Yes. Donations to Paryavaran Mitra are eligible for tax deduction under Section 80G of the Income Tax Act, India. A receipt will be emailed to you after your contribution is confirmed."
              },
              {
                q: "What does my donation fund?",
                a: "Donations fund environmental public hearing documentation, school education programmes, legal aid for pollution-affected communities, and policy research and advocacy at national and international forums."
              },
              {
                q: "How can I donate to Paryavaran Mitra?",
                a: "You can donate online via UPI QR code or card payment through our secure donation page. All amounts are accepted — even small contributions sustain our field work."
              }
            ].map(({q, a}, i) => (
              <div className="donate-faq__item" key={i}>
                <dt className="donate-faq__q">{q}</dt>
                <dd className="donate-faq__a">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {showQR && (
        <div
          className="qr-overlay"
          onClick={() => setShowQR(false)}
        >
          <div
            className="qr-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <button
              className="qr-close"
              onClick={() => setShowQR(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <span className="qr-eyebrow">
              Scan to Pay
            </span>

            <h3 className="qr-title">
              {currentDonationVal
                ? `Rs. ${currentDonationVal}`
                : "Any Amount"}
            </h3>

            <div className="qr-img-wrap">
              <img
                src="/donate-qr.png"
                alt="Payment QR Code"
                className="qr-img"
              />
            </div>

            <p className="qr-note">
              Scan with any UPI app:
              GPay, PhonePe, Paytm,
              or your bank app.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
