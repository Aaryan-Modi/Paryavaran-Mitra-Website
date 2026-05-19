import { useState } from "react"
import "./Footer.css"

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL

async function callEdgeFunction(fnName, body) {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/${fnName}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  return res.json()
}

export default function Footer() {
  const [nlStep, setNlStep] = useState("email")
  const [nlEmail, setNlEmail] = useState("")
  const [nlCode, setNlCode] = useState("")
  const [nlError, setNlError] = useState("")
  const [nlLoading, setNlLoading] = useState(false)

  async function handleSubscribe(e) {
    e.preventDefault()
    if (!SUPABASE_URL) {
      setNlError("Newsletter not configured yet.")
      return
    }
    setNlError("")
    setNlLoading(true)
    const data = await callEdgeFunction("send-otp", { email: nlEmail })
    setNlLoading(false)
    if (data.error) {
      setNlError(data.error)
    } else {
      setNlStep("otp")
    }
  }

  async function handleVerify(e) {
    e.preventDefault()
    setNlError("")
    setNlLoading(true)
    const data = await callEdgeFunction("verify-otp", { email: nlEmail, code: nlCode })
    setNlLoading(false)
    if (data.error) {
      setNlError(data.error)
    } else {
      setNlStep("done")
    }
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__brand-name">Paryavaran Mitra</span>
            <span className="footer__brand-tagline">
              Gujarat-based environmental NGO working since 1997
            </span>
            <div className="footer__credentials">
              <p>Founded 1997</p>
              <p>Observer organization to UNFCCC</p>
              <p>Special Consultative Status with ECOSOC since 2018</p>
            </div>
          </div>
          <div className="footer__human-block">
            <p className="footer__human-line">
              "We're always open to classrooms, collaborations, and conversations."
            </p>
            <p className="footer__gujarati-quote">
              વણ જોઈતું ન સંગ્રહીએ
              <span className="footer__gujarati-attr">— Mahatma Gandhi</span>
            </p>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__grid">
          <div className="footer__col">
            <h4 className="footer__col-label">Quick Links</h4>
            <ul className="footer__links-list">
              <li><a href="/about" className="footer__link">About</a></li>
              <li><a href="/about/thrust-areas" className="footer__link">Thrust Areas</a></li>
              <li><a href="/publications" className="footer__link">Publications</a></li>
              <li><a href="/media" className="footer__link">Media</a></li>
              <li><a href="/projects" className="footer__link">Projects</a></li>
              <li><a href="/contribute" className="footer__link">Contribute</a></li>
              <li><a href="/donate" className="footer__link">Donate</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-label">Contact Us</h4>
            <address className="footer__address">
              502, Raj Avenue, Bhaikakanagar,<br />
              Thaltej, Ahmedabad - 380059<br />
              Gujarat, India
            </address>
            <div style={{ marginTop: "1rem" }}>
              <p>
                <a href="mailto:paryavaranmitra@yahoo.com" className="footer__link">
                  paryavaranmitra@yahoo.com
                </a>
              </p>
              <p>
                <a href="tel:+919714839280" className="footer__link">
                  +91 97148 39280
                </a>
              </p>
              <p>
                <a href="tel:+919427173787" className="footer__link">
                  +91 94271 73787
                </a>
              </p>
            </div>
            <div className="footer__social-links" aria-label="Social links">
              <a href="https://www.facebook.com/janvikas.paryavaranmitra" className="footer__link" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://www.instagram.com/paryavaran__mitra/" className="footer__link" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://www.youtube.com/channel/UCnioEwcmpxMU7DeywronzNA" className="footer__link" target="_blank" rel="noreferrer">YouTube</a>
              <a href="https://www.linkedin.com/company/paryavaran-mitra/?viewAsMember=true" className="footer__link" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-label">Registration</h4>
            <p>Registered under the Societies Registration Act, 1860</p>
            <p>Registration No.: E/20934/Ahmedabad</p>
            <p>IT PAN: AACTP8594L</p>
            <p>80G Certificate: 80G(5)389/PM/2016-17/587</p>
            <p>12AA: AACTP8594L/713/15-16/T-917/12AA</p>
            <p>GuideStar ID: 690</p>
          </div>

          <div className="footer__col footer__col--newsletter">
            <h4 className="footer__col-label">Newsletter</h4>

            {nlStep === "email" && (
              <>
                <p>Subscribe to get updates on our environmental initiatives.</p>
                <form className="footer__newsletter-form" onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    placeholder="Email address"
                    value={nlEmail}
                    onChange={(e) => setNlEmail(e.target.value)}
                    required
                  />
                  <button type="submit" disabled={nlLoading}>
                    {nlLoading ? "..." : "Subscribe"}
                  </button>
                </form>
                {nlError && <p className="footer__nl-error">{nlError}</p>}
              </>
            )}

            {nlStep === "otp" && (
              <>
                <p className="footer__nl-hint">
                  A 6-digit code was sent to <strong>{nlEmail}</strong>. Enter it below.
                </p>
                <form className="footer__newsletter-form" onSubmit={handleVerify}>
                  <input
                    type="text"
                    placeholder="6-digit code"
                    value={nlCode}
                    onChange={(e) => setNlCode(e.target.value)}
                    maxLength={6}
                    required
                    inputMode="numeric"
                    pattern="\d{6}"
                  />
                  <button type="submit" disabled={nlLoading}>
                    {nlLoading ? "..." : "Verify"}
                  </button>
                </form>
                {nlError && <p className="footer__nl-error">{nlError}</p>}
                <button
                  className="footer__nl-back"
                  onClick={() => { setNlStep("email"); setNlError("") }}
                >
                  Change email
                </button>
              </>
            )}

            {nlStep === "done" && (
              <p className="footer__nl-success">
                You're subscribed. Thank you for joining the movement.
              </p>
            )}
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copy">
            Copyright 1997-2025 Paryavaran Mitra. All rights reserved.
          </p>
          <p className="footer__legal">
            Not-for-profit | Registered in India | 80G tax exemption available
          </p>
          <a href="/admin/login" className="footer__staff-link">Staff Login</a>
        </div>
      </div>
    </footer>
  )
}
