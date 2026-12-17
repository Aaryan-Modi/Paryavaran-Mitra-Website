import { useEffect, useState } from "react"
import { NavLink, Outlet, useNavigate } from "react-router-dom"
import {
  LayoutDashboard, Leaf, FileText, Briefcase, ClipboardList,
  HandCoins, PenLine, Users, Image, Newspaper
} from "lucide-react"
import { supabase } from "../lib/supabase"
import "./AdminLayout.css"

const NAV = [
  { to: "/admin", label: "Dashboard", Icon: LayoutDashboard, end: true },
  { to: "/admin/projects", label: "Projects", Icon: Leaf },
  { to: "/admin/news", label: "News & Press", Icon: Newspaper },
  { to: "/admin/publications", label: "Publications", Icon: FileText },
  { to: "/admin/openings", label: "Job Openings", Icon: Briefcase },
  { to: "/admin/applications", label: "Applications", Icon: ClipboardList },
  { to: "/admin/payments", label: "Donations", Icon: HandCoins },
  { to: "/admin/media", label: "Media Manager", Icon: Image },
  { to: "/admin/content", label: "Site Content", Icon: PenLine },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const [userEmail, setUserEmail] = useState("")

  useEffect(() => {
    if (!supabase) return

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.email) {
        setUserEmail(session.user.email)
      }
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email || "")
    })

    return () => subscription.unsubscribe()
  }, [])

  async function handleLogout() {
    if (supabase) await supabase.auth.signOut()
    navigate("/admin/login")
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <img src="/logo.png" alt="Paryavaran Mitra logo" className="admin-sidebar__logo" />
          <div>
            <p className="admin-sidebar__org">Paryavaran Mitra</p>
            <p className="admin-sidebar__role">Admin Panel</p>
          </div>
        </div>

        {userEmail && (
          <div className="admin-sidebar__user">
            <span className="admin-sidebar__user-label">Logged in as:</span>
            <span className="admin-sidebar__user-email" title={userEmail}>
              {userEmail}
            </span>
          </div>
        )}

        <nav className="admin-sidebar__nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `admin-nav-link${isActive ? " admin-nav-link--active" : ""}`
              }
            >
              <span className="admin-nav-link__icon">
                <item.Icon size={16} strokeWidth={1.75} />
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <a href="/" className="admin-sidebar__site-link" target="_blank" rel="noreferrer">
            View Public Site ↗
          </a>
          <button className="admin-sidebar__logout" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}
