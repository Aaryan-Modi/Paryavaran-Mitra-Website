import { NavLink, Outlet, useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"
import "./AdminLayout.css"

const NAV = [
  { to: "/admin", label: "Dashboard", icon: "⊞", end: true },
  { to: "/admin/projects", label: "Projects", icon: "🌱" },
  { to: "/admin/publications", label: "Publications", icon: "📄" },
  { to: "/admin/openings", label: "Job Openings", icon: "💼" },
  { to: "/admin/applications", label: "Applications", icon: "📋" },
  { to: "/admin/payments", label: "Donations", icon: "💰" },
  { to: "/admin/content", label: "Site Content", icon: "✏️" },
  { to: "/admin/subscribers", label: "Subscribers", icon: "📧" },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  async function handleLogout() {
    if (supabase) await supabase.auth.signOut()
    navigate("/admin/login")
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <span className="admin-sidebar__leaf">🌿</span>
          <div>
            <p className="admin-sidebar__org">Paryavaran Mitra</p>
            <p className="admin-sidebar__role">Admin Panel</p>
          </div>
        </div>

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
              <span className="admin-nav-link__icon">{item.icon}</span>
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
