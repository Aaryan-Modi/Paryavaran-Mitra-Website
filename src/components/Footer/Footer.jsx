import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import "./Footer.css";

const DEFAULT_FOOTER = {
  address:
    "502, Raj Avenue, Bhaikakanagar, Thaltej, Ahmedabad - 380059, Gujarat, India",
  email_primary: "paryavaranmitra@yahoo.com",
  email_secondary: "",
  phone_primary: "+91 97148 39280",
  phone_secondary: "+91 94271 73787",
  phone_tertiary: "+91 79 4895 0365",
  instagram_url: "https://www.instagram.com/paryavaran__mitra/",
  youtube_url: "https://www.youtube.com/channel/UCnioEwcmpxMU7DeywronzNA",
  linkedin_url:
    "https://www.linkedin.com/company/paryavaran-mitra/",
  human_quote:
    "We're always open to classrooms, collaborations, and conversations.",
  gujarati_quote: "વણ જોઈતું ન સંગ્રહીએ",
  gujarati_attr: "— Mahatma Gandhi",
  reg_number: "E/20934/Ahmedabad",
  pan: "AACTP8594L",
  g80_cert: "80G(5)389/PM/2016-17/587",
  cert_12aa: "AACTP8594L/713/15-16/T-917/12AA",
  guidestar_id: "690",
  brand_tagline: "Gujarat-based environmental NGO working since 1997",
};

export default function Footer() {
  const [nlEmail, setNlEmail] = useState("");
  const [nlError, setNlError] = useState("");
  const [nlStep, setNlStep] = useState("email"); // "email" | "pending"
  const [nlLoading, setNlLoading] = useState(false);
  const [content, setContent] = useState({});

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from("site_content")
      .select("key,value")
      .eq("section", "footer")
      .then(({ data }) => {
        if (!data) return;
        const map = {};
        data.forEach((row) => {
          map[row.key] = row.value;
        });
        setContent(map);
      });
  }, []);

  function fc(key) {
    return content[key] || DEFAULT_FOOTER[key] || "";
  }

  async function handleSubscribe(e) {
    e.preventDefault();
    if (!supabase) {
      setNlError("Newsletter not configured yet.");
      return;
    }
    setNlError("");
    setNlLoading(true);

    const trimmedEmail = nlEmail.trim().toLowerCase();

    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/subscribe-newsletter`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ email: trimmedEmail }),
        },
      );

      const result = await res.json();
      setNlLoading(false);

      if (!res.ok || result.error) {
        // Keep provider/server errors out of the UI (they can expose internal details).
        console.error("Newsletter subscribe error:", result.error);
        setNlError(
          "Sorry, we couldn't subscribe you right now. Please try again later.",
        );
      } else {
        setNlStep("pending");
      }
    } catch {
      setNlLoading(false);
      setNlError("Network error. Please check your connection and try again.");
    }
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__brand-name">Paryavaran Mitra</span>
            <span className="footer__brand-tagline">{fc("brand_tagline")}</span>
            <div className="footer__credentials">
              <p>Founded 1997</p>
              <p>Observer organization to UNFCCC</p>
              <p>Special Consultative Status with ECOSOC since 2018</p>
            </div>
          </div>
          <div className="footer__human-block">
            <p className="footer__human-line">"{fc("human_quote")}"</p>
            <p className="footer__gujarati-quote" lang="gu">
              {fc("gujarati_quote")}
              <span className="footer__gujarati-attr" lang="en">
                {fc("gujarati_attr")}
              </span>
            </p>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__grid">
          <div className="footer__col">
            <h4 className="footer__col-label">Quick Links</h4>
            <ul className="footer__links-list">
              <li>
                <a href="/about" className="footer__link">
                  About
                </a>
              </li>
              <li>
                <a href="/about/thrust-areas" className="footer__link">
                  Thrust Areas
                </a>
              </li>
              <li>
                <a href="/publications" className="footer__link">
                  Publications
                </a>
              </li>
              <li>
                <a href="/media" className="footer__link">
                  Media
                </a>
              </li>
              <li>
                <a href="/news" className="footer__link">
                  News
                </a>
              </li>
              <li>
                <a href="/projects" className="footer__link">
                  Projects
                </a>
              </li>
              <li>
                <a href="/contribute" className="footer__link">
                  Contribute
                </a>
              </li>
              <li>
                <a href="/donate" className="footer__link">
                  Donate
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-label">Contact Us</h4>
            <address className="footer__address">{fc("address")}</address>
            <div style={{ marginTop: "1rem" }}>
              {fc("email_primary") && (
                <p>
                  <a
                    href={`mailto:${fc("email_primary")}`}
                    className="footer__link"
                  >
                    {fc("email_primary")}
                  </a>
                </p>
              )}
              {fc("email_secondary") && (
                <p>
                  <a
                    href={`mailto:${fc("email_secondary")}`}
                    className="footer__link"
                  >
                    {fc("email_secondary")}
                  </a>
                </p>
              )}
              {fc("phone_primary") && (
                <p>
                  <a
                    href={`tel:${fc("phone_primary").replace(/\s/g, "")}`}
                    className="footer__link"
                  >
                    {fc("phone_primary")}
                  </a>
                </p>
              )}
              {fc("phone_secondary") && (
                <p>
                  <a
                    href={`tel:${fc("phone_secondary").replace(/\s/g, "")}`}
                    className="footer__link"
                  >
                    {fc("phone_secondary")}
                  </a>
                </p>
              )}
              {fc("phone_tertiary") && (
                <p>
                  <a
                    href={`tel:${fc("phone_tertiary").replace(/\s/g, "")}`}
                    className="footer__link"
                  >
                    {fc("phone_tertiary")}
                  </a>
                </p>
              )}
            </div>
            <div className="footer__social-links" aria-label="Social links">
              {fc("instagram_url") && (
                <a
                  href={fc("instagram_url")}
                  className="footer__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              )}
              {fc("youtube_url") && (
                <a
                  href={fc("youtube_url")}
                  className="footer__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube
                </a>
              )}
              {fc("linkedin_url") && (
                <a
                  href={fc("linkedin_url")}
                  className="footer__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-label">Registration</h4>
            <p>Registered under the Societies Registration Act, 1860</p>
            {fc("reg_number") && <p>Registration No.: {fc("reg_number")}</p>}
            {fc("pan") && <p>IT PAN: {fc("pan")}</p>}
            {fc("g80_cert") && <p>80G Certificate: {fc("g80_cert")}</p>}
            {fc("cert_12aa") && <p>12AA: {fc("cert_12aa")}</p>}
            {fc("guidestar_id") && <p>GuideStar ID: {fc("guidestar_id")}</p>}
          </div>

          <div className="footer__col footer__col--newsletter">
            <h4 className="footer__col-label">Newsletter</h4>

            {nlStep === "pending" ? (
              <p className="footer__nl-success">
                Please check your inbox to confirm your subscription!
              </p>
            ) : (
              <>
                <p>
                  Subscribe to get updates on our environmental initiatives.
                </p>
                <form
                  className="footer__newsletter-form"
                  onSubmit={handleSubscribe}
                >
                  <label htmlFor="footer-nl-email" className="visually-hidden">
                    Email address
                  </label>
                  <input
                    id="footer-nl-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Email address"
                    value={nlEmail}
                    onChange={(e) => setNlEmail(e.target.value)}
                    required
                  />
                  <button type="submit" disabled={nlLoading}>
                    {nlLoading ? "..." : "Subscribe"}
                  </button>
                </form>
                {nlError && (
                  <p className="footer__nl-error" role="alert">
                    {nlError}
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copy">
            Copyright 1997-{new Date().getFullYear()} Paryavaran Mitra. All
            rights reserved.
          </p>
          <div className="footer__legal">
            <a href="/privacy-policy">Privacy Policy</a>
            {" | "}
            <a href="/terms-and-conditions">Terms & Conditions</a>
            {" | "}
            <a href="/refund-policy">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
