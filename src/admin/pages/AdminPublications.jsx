import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"

const PUBLICATION_TYPES = ["magazine", "book"]

const initialForm = {
  title: "",
  type: "magazine",
  year: "",
  month: "",
  description: "",
  pdfUrl: "",
}

function formatDate(value) {
  if (!value) return "-"
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

function formatType(value) {
  if (value === "magazine") return "Magazine"
  if (value === "book") return "Book"
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : "-"
}

function getGoogleDriveFileId(url) {
  if (!url) return ""

  const trimmedUrl = url.trim()
  const fileMatch = trimmedUrl.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i)
  if (fileMatch?.[1]) return fileMatch[1]

  try {
    const parsedUrl = new URL(trimmedUrl)
    if (!parsedUrl.hostname.includes("drive.google.com")) return ""
    return parsedUrl.searchParams.get("id") || ""
  } catch {
    return ""
  }
}

function normalizeGoogleDrivePdfUrl(url) {
  const fileId = getGoogleDriveFileId(url)
  return fileId ? `https://drive.google.com/file/d/${fileId}/view` : ""
}

export default function AdminPublications() {
  const [publications, setPublications] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingPublication, setEditingPublication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function fetchPublications() {
    if (!supabase) {
      setError("Supabase is not configured. Add environment variables to manage publications.")
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    const { data, error: fetchError } = await supabase
      .from("publications")
      .select("id,title,type,year,month,description,cover_url,pdf_url,created_at")
      .order("created_at", { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setPublications(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let isCurrent = true

    Promise.resolve().then(() => {
      if (isCurrent) fetchPublications()
    })

    return () => {
      isCurrent = false
    }
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setSuccess("")

    if (!supabase) {
      setError("Supabase is not configured.")
      return
    }

    const normalizedPdfUrl = normalizeGoogleDrivePdfUrl(form.pdfUrl)
    if (!normalizedPdfUrl) {
      setError("Please paste a valid Google Drive PDF link.")
      return
    }

    setSaving(true)

    const payload = {
      title: form.title.trim(),
      type: form.type,
      year: form.year ? Number(form.year) : null,
      month: form.month ? Number(form.month) : null,
      description: form.description.trim(),
      pdf_url: normalizedPdfUrl,
    }
    // Don't wipe an existing cover when editing (cover_url was reset to "" on
    // every save). New rows start without a cover.
    if (!editingPublication) payload.cover_url = ""

    const query = editingPublication
      ? supabase.from("publications").update(payload).eq("id", editingPublication.id)
      : supabase.from("publications").insert(payload)

    const { error: saveError } = await query

    if (saveError) {
      setError(saveError.message)
    } else {
      setForm(initialForm)
      setEditingPublication(null)
      event.target.reset()
      setSuccess(editingPublication ? "Publication updated successfully." : "Publication link saved successfully.")
      await fetchPublications()
    }

    setSaving(false)
  }

  function handleEdit(publication) {
    setEditingPublication(publication)
    setError("")
    setSuccess("")
    setForm({
      title: publication.title || "",
      type: publication.type || "magazine",
      year: publication.year ? String(publication.year) : "",
      month: publication.month ? String(publication.month) : "",
      description: publication.description || "",
      pdfUrl: publication.pdf_url || "",
    })
  }

  function handleCancelEdit() {
    setEditingPublication(null)
    setForm(initialForm)
    setError("")
    setSuccess("")
  }

  async function handleDelete(publication) {
    const shouldDelete = window.confirm(`Delete "${publication.title}"? This cannot be undone.`)
    if (!shouldDelete || !supabase) return

    setDeletingId(publication.id)
    setError("")
    setSuccess("")

    const { error: deleteError } = await supabase
      .from("publications")
      .delete()
      .eq("id", publication.id)

    if (deleteError) {
      setError(deleteError.message)
      setDeletingId(null)
      return
    }

    setPublications((current) => current.filter((item) => item.id !== publication.id))
    setSuccess("Publication deleted.")
    setDeletingId(null)
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Publications</h1>
      <p className="admin-page-sub">Add and manage Google Drive links for magazines and books PDFs.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <section className="admin-panel">
        <h2 className="admin-section-title">{editingPublication ? "Edit Publication" : "Add Publication"}</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <label className="admin-form-field">
              <span>Title</span>
              <input
                className="admin-input"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </label>

            <label className="admin-form-field">
              <span>Type</span>
              <select className="admin-input" name="type" value={form.type} onChange={handleChange}>
                {PUBLICATION_TYPES.map((type) => (
                  <option key={type} value={type}>{formatType(type)}</option>
                ))}
              </select>
            </label>

            <label className="admin-form-field">
              <span>Year</span>
              <input
                className="admin-input"
                type="number"
                name="year"
                min="1900"
                max="2100"
                value={form.year}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-field">
              <span>Month</span>
              <input
                className="admin-input"
                type="number"
                name="month"
                min="1"
                max="12"
                value={form.month}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-field admin-form-field--full">
              <span>Description</span>
              <textarea
                className="admin-input admin-textarea"
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-field admin-form-field--full">
              <span>Google Drive PDF link</span>
              <input
                className="admin-input"
                type="url"
                name="pdfUrl"
                value={form.pdfUrl}
                onChange={handleChange}
                placeholder="https://drive.google.com/file/d/.../view"
                required
              />
            </label>
          </div>

          <div className="admin-form-actions">
            <button className="admin-btn admin-btn--primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : editingPublication ? "Update Publication" : "Save Publication"}
            </button>
            {editingPublication && (
              <button className="admin-btn" type="button" onClick={handleCancelEdit} disabled={saving}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Year</th>
              <th>Month</th>
              <th>Created Date</th>
              <th>PDF Link</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="admin-empty">Loading publications...</td>
              </tr>
            ) : publications.length === 0 ? (
              <tr>
                <td colSpan="7" className="admin-empty">No publications found.</td>
              </tr>
            ) : (
              publications.map((publication) => (
                <tr key={publication.id}>
                  <td>{publication.title}</td>
                  <td><span className="admin-badge admin-badge--green">{formatType(publication.type)}</span></td>
                  <td>{publication.year || "-"}</td>
                  <td>{publication.month || "-"}</td>
                  <td>{formatDate(publication.created_at)}</td>
                  <td>
                    {publication.pdf_url ? (
                      <a className="admin-link" href={publication.pdf_url} target="_blank" rel="noreferrer">
                        Open PDF
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    <button
                      className="admin-btn"
                      type="button"
                      onClick={() => handleEdit(publication)}
                      disabled={deletingId === publication.id}
                    >
                      Edit
                    </button>
                    <button
                      className="admin-btn admin-btn--danger"
                      type="button"
                      onClick={() => handleDelete(publication)}
                      disabled={deletingId === publication.id}
                    >
                      {deletingId === publication.id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}
