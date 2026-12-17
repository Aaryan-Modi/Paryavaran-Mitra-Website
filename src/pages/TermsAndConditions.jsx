import { Helmet } from "react-helmet-async";

export default function TermsAndConditions() {
  return (
    <main>
      <Helmet>
        <title>Terms &amp; Conditions – Paryavaran Mitra</title>
        <meta
          name="description"
          content="Terms and Conditions governing your use of the Paryavaran Mitra website, donation services, and job application portal."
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
        <h1 style={{ marginBottom: "0.5rem" }}>Terms &amp; Conditions</h1>
        <p style={{ color: "#666", marginBottom: "2.5rem" }}>
          <strong>Effective Date:</strong> 1 July 2025 &nbsp;|&nbsp;
          <strong>Last Updated:</strong> 27 June 2026
        </p>

        <p>
          Please read these Terms and Conditions ("Terms") carefully before
          using the website operated by{" "}
          <strong>Paryavaran Mitra</strong> (Registration No.
          E/20934/Ahmedabad), a non-profit organisation registered under the
          Societies Registration Act, 1860, with its registered office at 502,
          Raj Avenue, Bhaikakanagar, Thaltej, Ahmedabad – 380059, Gujarat,
          India. By accessing or using this Site, you agree to be bound by these
          Terms.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>1. Use of the Site</h2>
        <ul>
          <li>
            You must be at least 18 years old to make donations or submit
            applications. Minors may browse with parental supervision.
          </li>
          <li>
            You agree not to misuse this Site for any unlawful purpose, to
            transmit harmful code, or to impersonate any person or entity.
          </li>
          <li>
            All content on this Site (text, images, publications, research
            reports) is the intellectual property of Paryavaran Mitra or
            licensed to us and may not be reproduced for commercial purposes
            without written permission.
          </li>
        </ul>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>2. Donations</h2>
        <ul>
          <li>
            Donations made through this Site are processed securely by{" "}
            <strong>Razorpay</strong>. By donating you authorise the charge to
            your chosen payment method.
          </li>
          <li>
            All donations are voluntary contributions to a registered NGO and
            are eligible for tax exemption under{" "}
            <strong>Section 80G</strong> of the Income Tax Act, 1961.
          </li>
          <li>
            80G receipts will be emailed to the address provided at the time of
            donation within 7 working days.
          </li>
          <li>
            For refund and cancellation terms, see our{" "}
            <a href="/refund-policy">Refund Policy</a>.
          </li>
          <li>
            Paryavaran Mitra reserves the right to decline or refund any
            donation at its sole discretion.
          </li>
        </ul>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>3. Job &amp; Internship Applications</h2>
        <ul>
          <li>
            Submitting an application does not guarantee an interview or
            employment.
          </li>
          <li>
            Information provided in applications will be used solely for the
            purpose of candidate evaluation and will be handled in accordance
            with our <a href="/privacy-policy">Privacy Policy</a>.
          </li>
          <li>
            We do not charge any fee for submitting applications. Beware of
            fraudulent websites claiming to recruit on our behalf.
          </li>
        </ul>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>4. Disclaimer of Warranties</h2>
        <p>
          This Site and its content are provided "as is" without warranties of
          any kind, express or implied. Paryavaran Mitra does not warrant that
          the Site will be error-free, uninterrupted, or free of viruses.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>5. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, Paryavaran Mitra
          shall not be liable for any indirect, incidental, or consequential
          damages arising from your use of, or inability to use, this Site.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>6. Third-Party Links</h2>
        <p>
          Our Site may contain links to third-party websites. These links are
          provided for convenience; Paryavaran Mitra does not endorse and is not
          responsible for the content or privacy practices of those sites.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>7. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms are governed by the laws of India. Any dispute arising
          from these Terms shall be subject to the exclusive jurisdiction of the
          courts in <strong>Ahmedabad, Gujarat</strong>.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>8. Changes to These Terms</h2>
        <p>
          We reserve the right to modify these Terms at any time. Changes will
          be posted on this page with an updated "Last Updated" date. Continued
          use of the Site constitutes acceptance of the revised Terms.
        </p>

        <hr style={{ margin: "2rem 0", borderColor: "#e0e0e0" }} />

        <h2>9. Contact</h2>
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
        </address>
      </section>
    </main>
  );
}