import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Leaf, Eye, EyeOff } from "lucide-react"
import { supabase } from "../lib/supabase"
import "./AdminLogin.css"

export default function AdminUpdatePassword() {
  const navigate = useNavigate()
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Optional: check if user is actually authenticated
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/admin/login")
      }
    })
  }, [navigate])

  async function handleUpdatePassword(e) {
    e.preventDefault()
    if (!supabase) {
      setError("Database not configured.")
      return
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }
    setError("")
    setMessage("")
    setLoading(true)
    
    const { error: updateError } = await supabase.auth.updateUser({ password })
    
    setLoading(false)
    if (updateError) {
      setError(updateError.message)
    } else {
      setMessage("Password updated successfully. Redirecting to login...")
      setTimeout(async () => {
        await supabase.auth.signOut()
        navigate("/admin/login")
      }, 2000)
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

        <h1 className="admin-login__title">Update Password</h1>
        <p className="admin-login__sub">Enter your new password below.</p>

        <form className="admin-login__form" onSubmit={handleUpdatePassword}>
          <label className="admin-login__label" htmlFor="new-password">New Password</label>
          <div style={{ position: "relative", marginBottom: "16px" }}>
            <input
              id="new-password"
              type={showPassword ? "text" : "password"}
              className="admin-login__input"
              style={{ paddingRight: "40px", marginBottom: 0 }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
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

          <label className="admin-login__label" htmlFor="confirm-password">Confirm Password</label>
          <div style={{ position: "relative" }}>
            <input
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              className="admin-login__input"
              style={{ paddingRight: "40px" }}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--green-soft)", cursor: "pointer", padding: 0, display: "flex" }}
              title={showConfirmPassword ? "Hide password" : "Show password"}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <p className="admin-login__error">{error}</p>}
          {message && <p className="admin-login__error" style={{ color: "var(--green-mid)", backgroundColor: "var(--green-pale)", borderColor: "var(--green-soft)" }}>{message}</p>}

          <button className="admin-login__btn" type="submit" disabled={loading}>
            {loading ? "Updating…" : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  )
}
