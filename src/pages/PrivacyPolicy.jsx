import { Helmet } from "react-helmet-async";

export default function PrivacyPolicy() {
  return (
    <main>
      <Helmet>
        <title>Privacy Policy – Paryavaran Mitra</title>
        <meta
          name="description"
          content="Paryavaran Mitra's Privacy Policy — how we collect, use, and protect your personal information in compliance with India's DPDP Act 2023."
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
        <h1 style={{ marginBottom: "0.5rem" }}>Privacy Policy</h1>
        <p style={{ color: "#666", marginBottom: "2.5rem" }}>
          <strong>Effective Date:</strong> 1 July 2025 &nbsp;|&nbsp;
          <strong>Last Updated:</strong> 27 June 2026
        </p>

        <p>
          Paryavaran Mitra ("<strong>we</strong>", "<strong>our</strong>", or "
          <strong>us</strong>") is a registered NGO based in Ahmedabad, Gujarat,
          India (Registration No. E/20934/Ahmedabad). We are committed to
          protecting the personal information of everyone who interacts with our
          website at{" "}
          <a href="https://paryavaranmitra.org.in">paryavaranmitra.org.in</a> ("
          <strong>Site</strong>"). This Policy is framed in accordance with
          India's{" "}
          <strong>Digital Personal Data Protection Act 2023 (DPDP Act)</strong>{" "}
          and applicable regulations.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>1. Information We Collect</h2>
        <h3>a) Donations</h3>
        <p>
          When you donate through our site we collect your name, email address,
          phone number, donation amount, and payment reference (Razorpay order
          and payment IDs). We do <strong>not</strong> store card or UPI
          credentials — all payment processing is handled by Razorpay under
          their own PCI-DSS framework.
        </p>

        <h3>b) Job / Internship Applications</h3>
        <p>
          When you apply for a position we collect your name, email, phone
          number, cover letter, and CV/resume file. Resume files are stored
          securely in Supabase Storage with access controls.
        </p>

        <h3>c) Newsletter Subscriptions</h3>
        <p>
          If you subscribe to our newsletter, we collect your email address and
          send a one-time verification link before adding you to our mailing
          list.
        </p>

        <h3>d) Usage Data</h3>
        <p>
          We may collect standard server logs (IP address, browser type, pages
          visited, timestamps) for security and performance monitoring. We do
          not currently use third-party behavioural analytics trackers.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>2. Legal Basis & Purpose of Processing</h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginBottom: "1rem",
          }}
        >
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th
                style={{
                  padding: "0.6rem 1rem",
                  textAlign: "left",
                  border: "1px solid #ddd",
                }}
              >
                Data
              </th>
              <th
                style={{
                  padding: "0.6rem 1rem",
                  textAlign: "left",
                  border: "1px solid #ddd",
                }}
              >
                Purpose
              </th>
              <th
                style={{
                  padding: "0.6rem 1rem",
                  textAlign: "left",
                  border: "1px solid #ddd",
                }}
              >
                Legal Basis
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "Donation details",
                "Process payment, issue 80G receipt",
                "Consent + Legitimate interest",
              ],
              [
                "Application data",
                "Review candidature",
                "Consent",
              ],
              [
                "Newsletter email",
                "Send environmental updates",
                "Explicit consent (double opt-in)",
              ],
              [
                "Usage logs",
                "Security & fraud prevention",
                "Legitimate interest",
              ],
            ].map(([d, p, l], i) => (
              <tr key={i}>
                <td style={{ padding: "0.6rem 1rem", border: "1px solid #ddd" }}>{d}</td>
                <td style={{ padding: "0.6rem 1rem", border: "1px solid #ddd" }}>{p}</td>
                <td style={{ padding: "0.6rem 1rem", border: "1px solid #ddd" }}>{l}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>3. Data Sharing</h2>
        <p>
          We do <strong>not</strong> sell, rent, or trade your personal data. We
          share data only with:
        </p>
        <ul>
          <li>
            <strong>Razorpay Financial Solutions Pvt. Ltd.</strong> — to process
            payments.
          </li>
          <li>
            <strong>Supabase Inc.</strong> — our cloud database and file-storage
            provider (data hosted on servers in the region selected at account
            setup).
          </li>
          <li>
            <strong>Resend Inc.</strong> — transactional email delivery (OTP,
            receipts).
          </li>
          <li>
            Government or regulatory bodies, only where required by law or court
            order.
          </li>
        </ul>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>4. Retention</h2>
        <ul>
          <li>
            <strong>Donation records</strong> — retained for 8 years as required
            by Indian tax and accounting law (Income Tax Act, FCRA).
          </li>
          <li>
            <strong>Applications</strong> — retained for 1 year after the
            position is closed, then deleted.
          </li>
          <li>
            <strong>Newsletter emails</strong> — retained until you unsubscribe.
          </li>
          <li>
            <strong>Usage logs</strong> — retained for up to 90 days.
          </li>
        </ul>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>5. Your Rights (DPDP Act 2023)</h2>
        <p>As a data principal under the DPDP Act you have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you.</li>
          <li>Correct inaccurate or incomplete data.</li>
          <li>
            Erase your data (where no statutory retention obligation applies).
          </li>
          <li>Withdraw consent at any time.</li>
          <li>Nominate a person to exercise rights on your behalf.</li>
          <li>
            Lodge a complaint with the <strong>Data Protection Board of India</strong>.
          </li>
        </ul>
        <p>
          To exercise any right, write to us at{" "}
          <a href="mailto:paryavaranmitra@yahoo.com">
            paryavaranmitra@yahoo.com
          </a>{" "}
          with subject line "<strong>Data Privacy Request</strong>". We will
          respond within 72 hours.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>6. Security</h2>
        <p>
          We use HTTPS/TLS for all data in transit, Supabase Row-Level Security
          for data at rest, and restrict admin access to authenticated staff
          only. Despite our best efforts no online system is 100% secure. Please
          contact us immediately if you suspect a breach.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>7. Cookies</h2>
        <p>
          This Site uses only essential session cookies required for Supabase
          authentication. We do not use advertising or tracking cookies.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>8. Children</h2>
        <p>
          Our Site is not directed at children under 18. We do not knowingly
          collect data from minors. If you believe a minor has submitted data to
          us, please contact us and we will delete it promptly.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>9. Changes to This Policy</h2>
        <p>
          We may update this Policy periodically. Material changes will be
          announced on this page with an updated "Last Updated" date. Continued
          use of the Site after changes constitutes acceptance.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>10. Contact</h2>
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