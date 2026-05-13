import { useEffect, useMemo, useState } from "react"
import { supabase } from "../../lib/supabase"

function formatDate(value) {
  if (!value) return "-"
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

function escapeCsv(value) {
  const text = String(value ?? "")
  return `"${text.replace(/"/g, '""')}"`
}

export default function AdminSubscribers() {
  const [subscribers, setSubscribers] = useState([])
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function fetchSubscribers() {
    if (!supabase) {
      setError("Supabase is not configured. Add environment variables to view subscribers.")
      setSubscribers([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    const { data, error: fetchError } = await supabase
      .from("newsletter_subscribers")
      .select("id,email,verified,subscribed_at")
      .order("subscribed_at", { ascending: false, nullsFirst: false })

    if (fetchError) {
      setError(fetchError.message)
      setSubscribers([])
    } else {
      setSubscribers(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let isCurrent = true

    Promise.resolve().then(() => {
      if (isCurrent) fetchSubscribers()
    })

    return () => {
      isCurrent = false
    }
  }, [])

  const filteredSubscribers = useMemo(() => {
    return verifiedOnly
      ? subscribers.filter((subscriber) => subscriber.verified)
      : subscribers
  }, [subscribers, verifiedOnly])

  function exportCsv() {
    const headers = ["Email", "Verified", "Subscribed Date"]
    const rows = filteredSubscribers.map((subscriber) => [
      subscriber.email,
      subscriber.verified ? "Verified" : "Unverified",
      subscriber.subscribed_at,
    ])
    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsv).join(","))
      .join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "paryavaran-mitra-subscribers.csv"
    link.click()
    URL.revokeObjectURL(url)
  }

  async function deleteOldUnverified() {
    const shouldDelete = window.confirm("Delete unverified subscribers older than 48 hours?")
    if (!shouldDelete || !supabase) return

    setDeleting(true)
    setError("")
    setSuccess("")

    const cutoff = new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString()
    const { error: deleteError } = await supabase
      .from("newsletter_subscribers")
      .delete()
      .eq("verified", false)
      .lt("subscribed_at", cutoff)

    if (deleteError) {
      setError(deleteError.message)
    } else {
      setSuccess("Old unverified subscribers deleted.")
      await fetchSubscribers()
    }

    setDeleting(false)
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Subscribers</h1>
      <p className="admin-page-sub">Review newsletter subscribers and export the filtered list.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <section className="admin-panel">
        <div className="admin-filter-grid admin-filter-grid--actions">
          <label className="admin-form-checkbox">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(event) => setVerifiedOnly(event.target.checked)}
            />
            <span>Verified only</span>
          </label>

          <div className="admin-filter-actions">
            <button className="admin-btn admin-btn--primary" type="button" onClick={exportCsv}>
              Export CSV
            </button>
            <button
              className="admin-btn admin-btn--danger"
              type="button"
              onClick={deleteOldUnverified}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete Unverified Older Than 48h"}
            </button>
          </div>
        </div>
      </section>

      <section className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Verified status</th>
              <th>Subscribed date</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="3" className="admin-empty">Loading subscribers...</td>
              </tr>
            ) : filteredSubscribers.length === 0 ? (
              <tr>
                <td colSpan="3" className="admin-empty">No subscribers found.</td>
              </tr>
            ) : (
              filteredSubscribers.map((subscriber) => (
                <tr key={subscriber.id}>
                  <td>{subscriber.email}</td>
                  <td>
                    <span className={`admin-badge ${subscriber.verified ? "admin-badge--green" : "admin-badge--red"}`}>
                      {subscriber.verified ? "Verified" : "Unverified"}
                    </span>
                  </td>
                  <td>{formatDate(subscriber.subscribed_at)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}
