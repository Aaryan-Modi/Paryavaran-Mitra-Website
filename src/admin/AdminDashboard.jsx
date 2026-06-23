import { useEffect, useState } from "react"
import { Leaf, HandCoins, ClipboardList, Users } from "lucide-react"
import { supabase } from "../lib/supabase"
import "./AdminDashboard.css"

const STAT_DEFS = [
  { key: "projects", label: "Projects", Icon: Leaf, table: "projects", color: "green" },
  { key: "payments", label: "Donations", Icon: HandCoins, table: "payments", color: "amber" },
  { key: "applications", label: "Applications", Icon: ClipboardList, table: "applications", color: "blue" },
  { key: "subscribers", label: "Subscribers", Icon: Users, table: "newsletter_subscribers", color: "teal" },
]

export default function AdminDashboard() {
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) { setLoading(false); return }

    async function fetchStats() {
      const results = await Promise.all(
        STAT_DEFS.map(async (s) => {
          const { count } = await supabase
            .from(s.table)
            .select("*", { count: "exact", head: true })
          return [s.key, count ?? 0]
        })
      )
      setStats(Object.fromEntries(results))
      setLoading(false)
    }

    fetchStats()
  }, [])

  return (
    <div className="admin-dashboard">
      <h1 className="admin-page-title">Dashboard</h1>
      <p className="admin-page-sub">Overview of site data and recent activity.</p>

      <div className="admin-stats-grid">
        {STAT_DEFS.map((s) => (
          <div key={s.key} className={`admin-stat-card admin-stat-card--${s.color}`}>
            <span className="admin-stat-card__icon"><s.Icon size={18} strokeWidth={1.75} /></span>
            <div>
              <p className="admin-stat-card__value">
                {loading ? "—" : (stats[s.key] ?? 0)}
              </p>
              <p className="admin-stat-card__label">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-dash-info">
        <div className="admin-dash-info__card">
          <h3 className="admin-dash-info__title">What you can manage</h3>
          <ul className="admin-dash-info__list">
            <li><strong>Projects</strong> — Add, edit or remove project cards</li>
            <li><strong>Publications</strong> — Upload PDFs of newsletters, magazines and archive issues</li>
            <li><strong>Job Openings</strong> — Post new openings with full details; they appear live on the Contribute pages</li>
            <li><strong>Applications</strong> — Review and update status of every incoming application</li>
            <li><strong>Donations</strong> — View all donation submissions from the public site</li>
            <li><strong>Media</strong> — Upload images and manage gallery</li>
            <li><strong>Site Content</strong> — Edit footer address, about text, team members — no developer needed</li>
            <li><strong>Subscribers</strong> — View and manage verified newsletter subscribers</li>
          </ul>
        </div>

        <div className="admin-dash-info__card">
          <h3 className="admin-dash-info__title">Developer-only areas</h3>
          <p className="admin-dash-info__note">
            The following are intentionally <em>NOT</em> editable from this panel:
          </p>
          <ul className="admin-dash-info__list">
            <li>Home page layout and hero images</li>
            <li>Payment gateway configuration</li>
            <li>Navigation menu structure</li>
          </ul>
          <p className="admin-dash-info__note">
            ... and a few more sophisticated controls.
          </p>
        </div>
      </div>
    </div>
  )
}
