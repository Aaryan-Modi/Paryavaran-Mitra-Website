import { useEffect, useMemo, useState } from "react"
import { supabase } from "../../lib/supabase"

const STATUSES = ["pending", "shortlisted", "rejected"]

const initialFilters = {
  openingId: "all",
  jobType: "all",
  status: "all",
}

function formatDate(value) {
  if (!value) return "-"
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

function formatDateTime(value) {
  if (!value) return "-"
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value))
}

function formatLabel(value) {
  return value ? value.replace("-", " ") : "-"
}

function getOpening(application) {
  return application.job_openings || null
}

function getStatusBadge(status) {
  if (status === "shortlisted") return "admin-badge--green"
  if (status === "rejected") return "admin-badge--red"
  return "admin-badge--amber"
}

export default function AdminApplications() {
  const [applications, setApplications] = useState([])
  const [filters, setFilters] = useState(initialFilters)
  const [selectedApplication, setSelectedApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function fetchApplications() {
    if (!supabase) {
      setError("Supabase is not configured. Add environment variables to view applications.")
      setApplications([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    const { data, error: fetchError } = await supabase
      .from("applications")
      .select(`
        id,
        opening_id,
        name,
        email,
        phone,
        resume_url,
        cover_letter,
        status,
        created_at,
        job_openings (
          id,
          title,
          type
        )
      `)
      .order("created_at", { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
      setApplications([])
    } else {
      setApplications(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let isCurrent = true

    Promise.resolve().then(() => {
      if (isCurrent) fetchApplications()
    })

    return () => {
      isCurrent = false
    }
  }, [])

  const openingOptions = useMemo(() => {
    const map = new Map()
    applications.forEach((application) => {
      const opening = getOpening(application)
      if (opening?.id) map.set(opening.id, opening.title || "Untitled opening")
    })
    return Array.from(map, ([id, title]) => ({ id, title }))
  }, [applications])

  const jobTypeOptions = useMemo(() => {
    const types = new Set()
    applications.forEach((application) => {
      const type = getOpening(application)?.type
      if (type) types.add(type)
    })
    return Array.from(types)
  }, [applications])

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const opening = getOpening(application)
      const matchesOpening = filters.openingId === "all" || application.opening_id === filters.openingId
      const matchesType = filters.jobType === "all" || opening?.type === filters.jobType
      const matchesStatus = filters.status === "all" || application.status === filters.status
      return matchesOpening && matchesType && matchesStatus
    })
  }, [applications, filters])

  function handleFilterChange(event) {
    const { name, value } = event.target
    setFilters((current) => ({ ...current, [name]: value }))
  }

  async function handleStatusChange(application, status) {
    if (!supabase || status === application.status) return

    setUpdatingId(application.id)
    setError("")
    setSuccess("")

    const { error: updateError } = await supabase
      .from("applications")
      .update({ status })
      .eq("id", application.id)

    if (updateError) {
      setError(updateError.message)
    } else {
      setApplications((current) =>
        current.map((item) => item.id === application.id ? { ...item, status } : item)
      )
      setSelectedApplication((current) =>
        current?.id === application.id ? { ...current, status } : current
      )
      setSuccess("Application status updated.")
    }

    setUpdatingId(null)
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Applications</h1>
      <p className="admin-page-sub">Review incoming applications and update their status.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <section className="admin-panel">
        <div className="admin-filter-grid">
          <label className="admin-form-field">
            <span>Opening</span>
            <select className="admin-input" name="openingId" value={filters.openingId} onChange={handleFilterChange}>
              <option value="all">All openings</option>
              {openingOptions.map((opening) => (
                <option key={opening.id} value={opening.id}>{opening.title}</option>
              ))}
            </select>
          </label>

          <label className="admin-form-field">
            <span>Job type</span>
            <select className="admin-input" name="jobType" value={filters.jobType} onChange={handleFilterChange}>
              <option value="all">All types</option>
              {jobTypeOptions.map((type) => (
                <option key={type} value={type}>{formatLabel(type)}</option>
              ))}
            </select>
          </label>

          <label className="admin-form-field">
            <span>Status</span>
            <select className="admin-input" name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="all">All statuses</option>
              {STATUSES.map((status) => (
                <option key={status} value={status}>{formatLabel(status)}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Applicant Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Opening</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="admin-empty">Loading applications...</td>
              </tr>
            ) : filteredApplications.length === 0 ? (
              <tr>
                <td colSpan="7" className="admin-empty">No applications found.</td>
              </tr>
            ) : (
              filteredApplications.map((application) => {
                const opening = getOpening(application)

                return (
                  <tr key={application.id}>
                    <td>{application.name}</td>
                    <td>{application.email}</td>
                    <td>{application.phone || "-"}</td>
                    <td>{opening?.title || "Unassigned"}</td>
                    <td>
                      <select
                        className="admin-input admin-status-select"
                        value={application.status}
                        onChange={(event) => handleStatusChange(application, event.target.value)}
                        disabled={updatingId === application.id}
                      >
                        {STATUSES.map((status) => (
                          <option key={status} value={status}>{formatLabel(status)}</option>
                        ))}
                      </select>
                    </td>
                    <td>{formatDate(application.created_at)}</td>
                    <td>
                      <button
                        className="admin-btn admin-btn--ghost"
                        type="button"
                        onClick={() => setSelectedApplication(application)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </section>

      {selectedApplication && (
        <div className="admin-modal-backdrop" role="presentation" onClick={() => setSelectedApplication(null)}>
          <div className="admin-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <h2 className="admin-section-title">Application Details</h2>
                <span className={`admin-badge ${getStatusBadge(selectedApplication.status)}`}>
                  {formatLabel(selectedApplication.status)}
                </span>
              </div>
              <button className="admin-btn admin-btn--ghost" type="button" onClick={() => setSelectedApplication(null)}>
                Close
              </button>
            </div>

            <div className="admin-detail-grid">
              <div className="admin-detail-item">
                <span>Applicant</span>
                <strong>{selectedApplication.name}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Email</span>
                <strong>{selectedApplication.email}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Phone</span>
                <strong>{selectedApplication.phone || "-"}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Applied role</span>
                <strong>{getOpening(selectedApplication)?.title || "Unassigned"}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Job type</span>
                <strong>{formatLabel(getOpening(selectedApplication)?.type)}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Submission date</span>
                <strong>{formatDateTime(selectedApplication.created_at)}</strong>
              </div>
            </div>

            <div className="admin-detail-block">
              <span>Cover letter</span>
              <p>{selectedApplication.cover_letter || "No cover letter provided."}</p>
            </div>

            <div className="admin-detail-block">
              <span>Resume</span>
              {selectedApplication.resume_url ? (
                <a className="admin-link" href={selectedApplication.resume_url} target="_blank" rel="noreferrer">
                  Open resume
                </a>
              ) : (
                <p>No resume link provided.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
