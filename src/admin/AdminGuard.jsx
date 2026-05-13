import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import { supabase } from "../lib/supabase"

const DEV_BYPASS = true

export default function AdminGuard({ children }) {
  if (DEV_BYPASS) {
    return children
  }

  const [checking, setChecking] = useState(true)
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    if (!supabase) {
      setChecking(false)
      return
    }

    supabase.auth.getSession().then(({ data }) => {
      setAuthed(!!data.session)
      setChecking(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setAuthed(!!session)
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  if (checking) {
    return (
      <div className="admin-checking">
        <span className="admin-checking__dot" />
      </div>
    )
  }

  if (!authed) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}