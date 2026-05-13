import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Leaf } from "lucide-react"
import { supabase } from "../lib/supabase"
import "./AdminLogin.css"

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    if (!supabase) {
      setError("Database not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local")
      return
    }
    setError("")
    setLoading(true)
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (authError) {
      setError(authError.message)
    } else {
      navigate("/admin")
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

        <form className="admin-login__form" onSubmit={handleLogin}>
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
          />

          <label className="admin-login__label" htmlFor="al-password">Password</label>
          <input
            id="al-password"
            type="password"
            className="admin-login__input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />

          {error && <p className="admin-login__error">{error}</p>}

          <button className="admin-login__btn" type="submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="admin-login__back">
          <a href="/">← Back to main site</a>
        </p>
      </div>
    </div>
  )
}
