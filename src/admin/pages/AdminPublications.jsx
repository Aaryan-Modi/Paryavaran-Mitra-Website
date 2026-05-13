import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"

const PUBLICATION_TYPES = ["newsletter", "magazine", "book", "archive"]

const initialForm = {
  title: "",
  type: "newsletter",
  year: "",
  month: "",
  description: "",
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
  return value ? value.replace("-", " ") : "-"
}

function getStoragePathFromUrl(url) {
  if (!url) return null
  const marker = "/storage/v1/object/public/publications/"
  const [, path] = url.split(marker)
  return path ? decodeURIComponent(path) : null
}

function sanitizeFileName(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
}

export default function AdminPublications() {
  const [publications, setPublications] = useState([])
  const [form, setForm] = useState(initialForm)
  const [pdfFile, setPdfFile] = useState(null)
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
      .select("id,title,type,year,month,description,pdf_url,created_at")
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

    if (!pdfFile) {
      setError("Please choose a PDF file to upload.")
      return
    }

    if (pdfFile.type && pdfFile.type !== "application/pdf") {
      setError("Only PDF files are supported.")
      return
    }

    setSaving(true)

    const safeName = sanitizeFileName(pdfFile.name)
    const filePath = `${form.type}/${Date.now()}-${safeName}`
    const { error: uploadError } = await supabase.storage
      .from("publications")
      .upload(filePath, pdfFile, { contentType: "application/pdf", upsert: false })

    if (uploadError) {
      setError(uploadError.message)
      setSaving(false)
      return
    }

    const { data: publicUrlData } = supabase.storage
      .from("publications")
      .getPublicUrl(filePath)

    const payload = {
      title: form.title.trim(),
      type: form.type,
      year: form.year ? Number(form.year) : null,
      month: form.month ? Number(form.month) : null,
      description: form.description.trim(),
      pdf_url: publicUrlData.publicUrl,
      cover_url: "",
    }

    const { error: insertError } = await supabase
      .from("publications")
      .insert(payload)

    if (insertError) {
      await supabase.storage.from("publications").remove([filePath])
      setError(insertError.message)
    } else {
      setForm(initialForm)
      setPdfFile(null)
      event.target.reset()
      setSuccess("Publication uploaded successfully.")
      await fetchPublications()
    }

    setSaving(false)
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

    const storagePath = getStoragePathFromUrl(publication.pdf_url)
    if (storagePath) {
      await supabase.storage.from("publications").remove([storagePath])
    }

    setPublications((current) => current.filter((item) => item.id !== publication.id))
    setSuccess("Publication deleted.")
    setDeletingId(null)
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Publications</h1>
      <p className="admin-page-sub">Upload and manage newsletters, magazines, books, and archive PDFs.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <section className="admin-panel">
        <h2 className="admin-section-title">Upload Publication</h2>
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
              <span>PDF file</span>
              <input
                className="admin-input"
                type="file"
                accept="application/pdf,.pdf"
                onChange={(event) => setPdfFile(event.target.files?.[0] || null)}
                required
              />
            </label>
          </div>

          <div className="admin-form-actions">
            <button className="admin-btn admin-btn--primary" type="submit" disabled={saving}>
              {saving ? "Uploading..." : "Upload Publication"}
            </button>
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
