import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Leaf, Eye, EyeOff } from "lucide-react"
import { supabase } from "../lib/supabase"
import "./AdminLogin.css"

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  // OTP states
  const [loginMethod, setLoginMethod] = useState("password") // "password" or "otp"
  const [otpStep, setOtpStep] = useState("request") // "request" or "verify"
  const [otp, setOtp] = useState("")
  const [timer, setTimer] = useState(0)

  useEffect(() => {
    let interval = null
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
    } else if (interval) {
      clearInterval(interval)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [timer])

  async function handleResetPassword() {
    if (!supabase) {
      setError("Database not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local")
      return
    }
    if (!email) {
      setError("Please enter your email address to receive a password reset link.")
      return
    }
    setError("")
    setMessage("")
    setLoading(true)
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/admin/update-password",
    })
    setLoading(false)
    if (resetError) {
      setError(resetError.message)
    } else {
      setMessage("If this email is registered, a password reset link was sent.")
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!supabase) {
      setError("Database not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local")
      return
    }
    setError("")
    setMessage("")

    if (loginMethod === "password") {
      setLoading(true)
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
      setLoading(false)
      if (authError) {
        setError(authError.message)
      } else {
        navigate("/admin")
      }
    } else if (loginMethod === "otp") {
      if (otpStep === "request") {
        setLoading(true)
        const { error: authError } = await supabase.auth.signInWithOtp({ email })
        setLoading(false)
        if (authError) {
          setError(authError.message)
        } else {
          setOtpStep("verify")
          setTimer(60)
          setMessage("If this email is registered, an OTP was sent.")
        }
      } else if (otpStep === "verify") {
        setLoading(true)
        const { data, error: verifyError } = await supabase.auth.verifyOtp({ email, token: otp, type: "email" })
        setLoading(false)
        if (verifyError) {
          setError(verifyError.message)
        } else {
          navigate("/admin")
        }
      }
    }
  }

  async function handleResendOtp() {
    if (timer > 0 || !email) return
    setError("")
    setMessage("")
    setLoading(true)
    const { error: authError } = await supabase.auth.signInWithOtp({ email })
    setLoading(false)
    if (authError) {
      setError(authError.message)
    } else {
      setTimer(60)
      setMessage("A new OTP has been sent.")
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login__card">
        <div className="admin-login__brand">
          <span className="admin-login__leaf"><Leaf size={22} strokeWidth={1.5} /></span>
          <div>
            <p className="admin-login__org">Paryavaran Mitra</p>
            <p className="admin-login__role">Staff Portal</p>
          </div>
        </div>

        <h1 className="admin-login__title">Sign In</h1>
        <p className="admin-login__sub">Access is restricted to authorised staff only.</p>

        <form className="admin-login__form" onSubmit={handleSubmit}>
          <label className="admin-login__label" htmlFor="al-email">Email address</label>
          <input
            id="al-email"
            type="email"
            className="admin-login__input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@paryavaranmitra.org.in"
            required
            autoComplete="email"
            disabled={loginMethod === "otp" && otpStep === "verify"}
          />

          {loginMethod === "password" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "6px" }}>
                <label className="admin-login__label" htmlFor="al-password" style={{ marginBottom: 0 }}>Password</label>
                <button 
                  type="button" 
                  onClick={handleResetPassword}
                  style={{ background: "none", border: "none", color: "var(--green-mid)", fontSize: "0.85rem", cursor: "pointer", padding: 0, textDecoration: "underline", fontFamily: "inherit" }}
                  disabled={loading}
                >
                  Forgot password?
                </button>
              </div>
              <div style={{ position: "relative" }}>
                <input
                  id="al-password"
                  type={showPassword ? "text" : "password"}
                  className="admin-login__input"
                  style={{ paddingRight: "40px" }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required={loginMethod === "password"}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--green-soft)", cursor: "pointer", padding: 0, display: "flex" }}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </>
          )}

          {loginMethod === "otp" && otpStep === "verify" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "6px" }}>
                <label className="admin-login__label" htmlFor="al-otp" style={{ marginBottom: 0 }}>One-Time Password (OTP)</label>
              </div>
              <input
                id="al-otp"
                type="text"
                className="admin-login__input"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                required={loginMethod === "otp" && otpStep === "verify"}
                maxLength={6}
                autoComplete="one-time-code"
              />
              <div style={{ textAlign: "right", marginTop: "8px" }}>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={timer > 0 || loading}
                  style={{ background: "none", border: "none", color: timer > 0 ? "var(--green-soft)" : "var(--green-mid)", fontSize: "0.85rem", cursor: timer > 0 ? "default" : "pointer", padding: 0, textDecoration: timer > 0 ? "none" : "underline", fontFamily: "inherit" }}
                >
                  {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
                </button>
              </div>
            </>
          )}

          {error && <p className="admin-login__error">{error}</p>}
          {message && <p className="admin-login__error" style={{ color: "var(--green-deep)", backgroundColor: "var(--green-pale)", borderColor: "var(--green-soft)" }}>{message}</p>}

          <button className="admin-login__btn" type="submit" disabled={loading} style={{ marginTop: "16px" }}>
            {loginMethod === "password" 
              ? (loading ? "Signing in…" : "Sign in")
              : otpStep === "request"
                ? (loading ? "Sending…" : "Send OTP")
                : (loading ? "Verifying…" : "Verify OTP")}
          </button>
        </form>

        <div style={{ marginTop: "24px", textAlign: "center", borderTop: "1px solid var(--green-pale)", paddingTop: "16px" }}>
          <button
            type="button"
            onClick={() => {
              setLoginMethod(prev => prev === "password" ? "otp" : "password")
              setOtpStep("request")
              setError("")
              setMessage("")
              setTimer(0)
            }}
            style={{ background: "none", border: "none", color: "var(--green-deep)", fontSize: "0.95rem", cursor: "pointer", textDecoration: "none", fontFamily: "inherit", fontWeight: "bold" }}
          >
            {loginMethod === "password" ? "Sign in with Email (OTP)" : "Sign in with Password"}
          </button>
        </div>

        <p className="admin-login__back" style={{ marginTop: "16px" }}>
          <a href="/">← Back to main site</a>
        </p>
      </div>
    </div>
  )
}
