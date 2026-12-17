import PageHero from "../components/PageHero/PageHero";
import SEO from "../components/SEO/SEO";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NewsletterConfirmed() {
  return (
    <main className="newsletter-confirmed-page">
      <SEO
        title="Subscription Confirmed"
        description="Thank you for subscribing to Paryavaran Mitra's newsletter."
        path="/newsletter-confirmed"
      />
      {/* Brevo redirects here after the confirmation link is clicked; the page
          itself cannot verify anything, so keep it out of search results and
          word it conditionally. */}
      <Helmet>
        <meta name="robots" content="noindex" />
      </Helmet>
      <PageHero
        eyebrow="Newsletter"
        title="Thank you for subscribing"
        subtitle="Thank you for joining our movement."
      />
      <section
        style={{
          padding: "var(--spacing-section) var(--container-padding)",
          minHeight: "350px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          background: "var(--off-white)"
        }}
      >
        <CheckCircle size={64} color="var(--green-mid)" style={{ marginBottom: "1.5rem" }} />
        <h2 style={{ fontFamily: "var(--font-serif)", color: "var(--green-deep)", marginBottom: "1rem" }}>
          Welcome to the Paryavaran Mitra newsletter
        </h2>
        <p style={{ fontFamily: "var(--font-sans)", color: "var(--green-deep)", maxWidth: "500px", marginBottom: "2rem", lineHeight: "1.6" }}>
          If you arrived here from the confirmation link in our email, your subscription is now active. You will receive updates on our environmental initiatives, campaigns, and publications in Gujarat.
        </p>
        <Link to="/" style={{ textDecoration: "none", display: "inline-block", background: "var(--green-deep)", color: "var(--off-white)", padding: "12px 24px", borderRadius: "4px", fontWeight: "600", fontFamily: "var(--font-sans)" }}>
          Back to Home
        </Link>
      </section>
    </main>
  );
}
