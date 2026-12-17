import { Helmet } from "react-helmet-async";

export default function RefundPolicy() {
  return (
    <main>
      <Helmet>
        <title>Refund &amp; Cancellation Policy – Paryavaran Mitra</title>
        <meta
          name="description"
          content="Paryavaran Mitra's refund and cancellation policy for online donations processed via Razorpay."
        />
      </Helmet>

      <section
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "8rem 1.5rem 5rem",
          lineHeight: "1.8",
          color: "#1a1a1a",
        }}
      >
        <h1 style={{ marginBottom: "0.5rem" }}>Refund &amp; Cancellation Policy</h1>
        <p style={{ color: "#666", marginBottom: "2.5rem" }}>
          <strong>Effective Date:</strong> 1 July 2025 &nbsp;|&nbsp;
          <strong>Last Updated:</strong> 27 June 2026
        </p>

        <p>
          This policy governs donations made through the Paryavaran Mitra
          website ("Site") and processed via <strong>Razorpay</strong>. Please
          read this policy carefully before making a donation.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>1. General Principle</h2>
        <p>
          Donations to Paryavaran Mitra are voluntary contributions to a
          registered non-profit organisation. As a general rule, donations are{" "}
          <strong>non-refundable</strong> once processed, as funds are
          immediately allocated to our environmental programmes. However, we
          handle genuine cases with care and fairness.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>2. Eligibility for Refund</h2>
        <p>
          A refund may be considered in the following circumstances:
        </p>
        <ul>
          <li>
            <strong>Duplicate payment:</strong> If you were charged more than
            once for a single intended donation.
          </li>
          <li>
            <strong>Technical error:</strong> If your payment was deducted but
            our system did not receive a confirmed transaction.
          </li>
          <li>
            <strong>Incorrect amount:</strong> If a significantly incorrect
            amount was charged due to a technical fault on our side.
          </li>
          <li>
            <strong>Unauthorised transaction:</strong> If you did not authorise
            the payment (and can provide supporting evidence).
          </li>
        </ul>
        <p>
          Refunds are <strong>not</strong> granted for change of mind after a
          successful donation.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>3. How to Request a Refund</h2>
        <ol>
          <li>
            Email us at{" "}
            <a href="mailto:paryavaranmitra@yahoo.com">
              paryavaranmitra@yahoo.com
            </a>{" "}
            with the subject line <strong>"Refund Request – [Your Name]"</strong>.
          </li>
          <li>
            Include: your full name, email address used at time of donation,
            donation date, amount, and Razorpay Payment ID (found in your
            confirmation email or bank statement).
          </li>
          <li>
            We will acknowledge your request within <strong>2 working days</strong> and
            communicate our decision within <strong>7 working days</strong>.
          </li>
        </ol>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>4. Refund Process &amp; Timeline</h2>
        <ul>
          <li>
            Approved refunds are processed back to the original payment method
            via Razorpay.
          </li>
          <li>
            Refunds typically reflect in your account within{" "}
            <strong>5–10 business days</strong> after approval, depending on
            your bank or payment provider.
          </li>
          <li>
            80G receipts issued for refunded donations will be revoked. If you
            have already filed for tax exemption using a revoked receipt, you
            must consult your tax advisor.
          </li>
        </ul>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>5. Cancellation of Recurring Donations</h2>
        <p>
          Currently, all donations through this Site are one-time payments. If
          we introduce recurring donations in the future, you will be able to
          cancel at any time from your account settings, with effect from the
          next billing cycle.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>6. Contact</h2>
        <address style={{ fontStyle: "normal" }}>
          <strong>Paryavaran Mitra</strong>
          <br />
          502, Raj Avenue, Bhaikakanagar, Thaltej
          <br />
          Ahmedabad – 380059, Gujarat, India
          <br />
          Email:{" "}
          <a href="mailto:paryavaranmitra@yahoo.com">
            paryavaranmitra@yahoo.com
          </a>
          <br />
          Phone: +91 97148 39280
        </address>
      </section>
    </main>
  );
}