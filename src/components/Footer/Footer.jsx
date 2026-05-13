import { useState } from "react"
import { supabase } from "../../lib/supabase"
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
  const [nlStep, setNlStep] = useState("email") // "email" | "otp" | "done"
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
        {/* Top: Wordmark + human line */}
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__brand-name">Paryavaran Mitra</span>
            <span className="footer__brand-tagline">
              NGO based in Ahmedabad, Gujarat
            </span>
            <div className="footer__credentials">
              <p>Founded 1997</p>
              <p>Observer organization to UNEP and UNFCCC</p>
              <p>Special Consultative Status with ECOSOC since 2018</p>
            </div>
          </div>
          <p className="footer__human-line">
            "We're always open to classrooms, collaborations, and conversations."
          </p>
        </div>

        <div className="footer__divider" />

        {/* Main grid */}
        <div className="footer__grid">
          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-label">Quick Links</h4>
            <ul className="footer__links-list">
              <li><a href="/about" className="footer__link">About</a></li>
              <li><a href="/about/thrust-areas" className="footer__link">Thrust Areas</a></li>
              <li><a href="/publications" className="footer__link">Publications</a></li>
              <li><a href="/projects" className="footer__link">Projects</a></li>
              <li><a href="/contribute" className="footer__link">Contribute</a></li>
              <li><a href="#footer" className="footer__link">Contact</a></li>
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="footer__col">
            <h4 className="footer__col-label">Contact Us</h4>
            <address className="footer__address">
              502, Raj Avenue, Bhaikakanagar,<br />
              Thaltej, Ahmedabad – 380059<br />
              Gujarat, India
            </address>
            <div style={{ marginTop: "1rem" }}>
              <p>
                <a href="mailto:connect@paryavaranmitra.org" className="footer__link">
                  connect@paryavaranmitra.org
                </a>
              </p>
              <p>
                <a href="tel:+917926851321" className="footer__link">
                  +91 79 2685 1321
                </a>
              </p>
            </div>
          </div>

          {/* Registration */}
          <div className="footer__col">
            <h4 className="footer__col-label">Registration</h4>
            <p>Registered under the Societies Registration Act, 1860</p>
            <p>Regd No: E/20934/Ahmedabad</p>
            <p>Registration No.: MH/892/1997/Pune</p>
            <p>80G Certificate: AACTP2344LF20214</p>
            <p>FCRA: 083780245</p>
          </div>

          {/* Newsletter */}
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
                    {nlLoading ? "…" : "Subscribe"}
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
                    {nlLoading ? "…" : "Verify"}
                  </button>
                </form>
                {nlError && <p className="footer__nl-error">{nlError}</p>}
                <button
                  className="footer__nl-back"
                  onClick={() => { setNlStep("email"); setNlError("") }}
                >
                  ← Change email
                </button>
              </>
            )}

            {nlStep === "done" && (
              <p className="footer__nl-success">
                ✓ You're subscribed. Thank you for joining the movement.
              </p>
            )}
          </div>
        </div>

        <div className="footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © 1997–2025 Paryavaran Mitra Environmental Education Trust. All rights reserved.
          </p>
          <p className="footer__legal">
            Not-for-profit · Registered in India · FCRA Compliant
          </p>
          <a href="/admin/login" className="footer__staff-link">Staff Login</a>
        </div>
      </div>
    </footer>
  )
}
