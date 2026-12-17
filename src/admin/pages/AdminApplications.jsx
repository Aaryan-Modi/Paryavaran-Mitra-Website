import { useEffect, useMemo, useState } from "react"
import { supabase } from "../../lib/supabase"

const STATUSES = ["pending", "shortlisted", "rejected"]

const initialFilters = {
  openingId: "all",
  jobType: "all",
  status: "all",
  kind: "all",
}

// New applications store the path inside the private "resumes" bucket;
// older rows may hold a full URL. Paths are opened through a 10-minute signed URL.
async function openResume(resumeUrl) {
  if (/^https?:\/\//.test(resumeUrl)) {
    window.open(resumeUrl, "_blank", "noopener")
    return
  }
  const win = window.open("", "_blank")
  const { data, error } = await supabase.storage.from("resumes").createSignedUrl(resumeUrl, 600)
  if (error || !data?.signedUrl) {
    if (win) win.close()
    window.alert("Could not open this resume. It may have been deleted.")
    return
  }
  if (win) win.location.href = data.signedUrl
  else window.location.href = data.signedUrl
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

function isGeneralInquiry(application) {
  return !application.opening_id
}

function parseCoverLetter(text) {
  if (!text) return []
  return text.split("\n").map((line) => {
    const colon = line.indexOf(": ")
    if (colon === -1) return { key: null, value: line }
    return { key: line.slice(0, colon), value: line.slice(colon + 2) }
  }).filter((item) => item.value.trim())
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
    return () => { isCurrent = false }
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
      const matchesKind =
        filters.kind === "all" ||
        (filters.kind === "inquiry" && isGeneralInquiry(application)) ||
        (filters.kind === "application" && !isGeneralInquiry(application))
      return matchesOpening && matchesType && matchesStatus && matchesKind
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

  const generalCount = applications.filter(isGeneralInquiry).length
  const applicationCount = applications.filter((a) => !isGeneralInquiry(a)).length

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Applications</h1>
      <p className="admin-page-sub">Review incoming applications and general inquiries. Click any row for full details.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <section className="admin-panel">
        <div className="admin-app-summary">
          <div className="admin-app-summary__item">
            <span className="admin-badge admin-badge--amber">General Inquiries</span>
            <strong>{generalCount}</strong>
          </div>
          <div className="admin-app-summary__item">
            <span className="admin-badge admin-badge--green">Role Applications</span>
            <strong>{applicationCount}</strong>
          </div>
        </div>

        <div className="admin-filter-grid">
          <label className="admin-form-field">
            <span>Type</span>
            <select className="admin-input" name="kind" value={filters.kind} onChange={handleFilterChange}>
              <option value="all">All entries</option>
              <option value="inquiry">General inquiries only</option>
              <option value="application">Role applications only</option>
            </select>
          </label>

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
              <th>Kind</th>
              <th>Applicant Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Opening</th>
              <th>Status</th>
              <th>Resume</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" className="admin-empty">Loading applications...</td>
              </tr>
            ) : filteredApplications.length === 0 ? (
              <tr>
                <td colSpan="9" className="admin-empty">No applications found.</td>
              </tr>
            ) : (
              filteredApplications.map((application) => {
                const opening = getOpening(application)
                const inquiry = isGeneralInquiry(application)

                return (
                  <tr key={application.id}>
                    <td>
                      <span className={`admin-badge ${inquiry ? "admin-badge--amber" : "admin-badge--green"}`}>
                        {inquiry ? "Inquiry" : "Application"}
                      </span>
                    </td>
                    <td>{application.name}</td>
                    <td>{application.email}</td>
                    <td>{application.phone || "-"}</td>
                    <td>{opening?.title || <span style={{ color: "var(--text-mid)", fontStyle: "italic" }}>General</span>}</td>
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
                    <td>
                      {application.resume_url ? (
                        <button type="button" className="admin-link" onClick={() => openResume(application.resume_url)} style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}>View resume</button>
                      ) : (
                        <span style={{ color: "var(--text-mid)" }}>—</span>
                      )}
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
          <div className="admin-modal admin-modal--large" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                <h2 className="admin-section-title">
                  {isGeneralInquiry(selectedApplication) ? "General Inquiry" : "Role Application"}
                </h2>
                <span className={`admin-badge ${isGeneralInquiry(selectedApplication) ? "admin-badge--amber" : "admin-badge--green"}`}>
                  {isGeneralInquiry(selectedApplication) ? "No specific role" : getOpening(selectedApplication)?.type ? formatLabel(getOpening(selectedApplication).type) : "Role"}
                </span>
                <span className={`admin-badge ${getStatusBadge(selectedApplication.status)}`}>
                  {formatLabel(selectedApplication.status)}
                </span>
              </div>
              <button className="admin-btn admin-btn--ghost" type="button" onClick={() => setSelectedApplication(null)}>
                Close
              </button>
            </div>

            <div className="admin-modal-section-label">Contact Information</div>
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
                <strong>{selectedApplication.phone || "—"}</strong>
              </div>
              <div className="admin-detail-item">
                <span>Submission date</span>
                <strong>{formatDateTime(selectedApplication.created_at)}</strong>
              </div>
            </div>

            {!isGeneralInquiry(selectedApplication) && (
              <>
                <div className="admin-modal-section-label">Applied Role</div>
                <div className="admin-detail-grid">
                  <div className="admin-detail-item">
                    <span>Role title</span>
                    <strong>{getOpening(selectedApplication)?.title || "Unassigned"}</strong>
                  </div>
                  <div className="admin-detail-item">
                    <span>Role type</span>
                    <strong>{formatLabel(getOpening(selectedApplication)?.type)}</strong>
                  </div>
                </div>
              </>
            )}

            <div className="admin-modal-section-label">Form Responses</div>
            {selectedApplication.cover_letter ? (
              <div className="admin-cover-fields">
                {parseCoverLetter(selectedApplication.cover_letter).map((item, i) => (
                  <div className="admin-detail-item" key={i}>
                    {item.key ? (
                      <>
                        <span>{item.key.replace(/_/g, " ")}</span>
                        <strong>{item.value}</strong>
                      </>
                    ) : (
                      <strong style={{ gridColumn: "1/-1" }}>{item.value}</strong>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--text-mid)", fontSize: "0.875rem", padding: "0.5rem 0" }}>No additional form responses.</p>
            )}

            <div className="admin-modal-section-label">Resume / CV</div>
            {selectedApplication.resume_url ? (
              <div className="admin-detail-block">
                <button
                  type="button"
                  className="admin-btn admin-btn--primary"
                  onClick={() => openResume(selectedApplication.resume_url)}
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
                >
                  Open Resume
                </button>
              </div>
            ) : (
              <p style={{ color: "var(--text-mid)", fontSize: "0.875rem", padding: "0.5rem 0" }}>No resume attached.</p>
            )}

            <div className="admin-modal-section-label">Update Status</div>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {STATUSES.map((status) => (
                <button
                  key={status}
                  className={`admin-btn ${selectedApplication.status === status ? "admin-btn--primary" : "admin-btn--ghost"}`}
                  type="button"
                  onClick={() => handleStatusChange(selectedApplication, status)}
                  disabled={updatingId === selectedApplication.id}
                >
                  {formatLabel(status)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
