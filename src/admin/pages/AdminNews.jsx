import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"
import { formatNewsDate } from "../../lib/useNews"

const CATEGORIES = [
  { value: "news", label: "News" },
  { value: "press", label: "In the press" },
]

const initialForm = {
  title: "",
  summary: "",
  published_on: "",
  category: "news",
  source: "",
  image_url: "",
  link: "",
  status: "draft",
}

export default function AdminNews() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function fetchItems() {
    if (!supabase) {
      setError("Supabase is not configured. Add environment variables to manage news.")
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    const { data, error: fetchError } = await supabase
      .from("news")
      .select("id,title,summary,published_on,category,source,image_url,link,status,created_at")
      .order("published_on", { ascending: false })

    if (fetchError) {
      setError(`${fetchError.message} (has migration 009_news_and_content_2026.sql been run?)`)
    } else {
      setItems(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let isCurrent = true

    Promise.resolve().then(() => {
      if (isCurrent) fetchItems()
    })

    return () => {
      isCurrent = false
    }
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleEdit(item) {
    setEditingId(item.id)
    setForm({
      title: item.title || "",
      summary: item.summary || "",
      published_on: item.published_on || "",
      category: item.category || "news",
      source: item.source || "",
      image_url: item.image_url || "",
      link: item.link || "",
      status: item.status || "draft",
    })
    setError("")
    setSuccess("")
  }

  function resetForm() {
    setEditingId(null)
    setForm(initialForm)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setSuccess("")

    if (!supabase) {
      setError("Supabase is not configured.")
      return
    }

    setSaving(true)

    const payload = {
      title: form.title.trim(),
      summary: form.summary.trim(),
      published_on: form.published_on,
      category: form.category,
      source: form.source.trim(),
      image_url: form.image_url.trim(),
      link: form.link.trim(),
      status: form.status,
      updated_at: new Date().toISOString(),
    }

    const response = editingId
      ? await supabase.from("news").update(payload).eq("id", editingId)
      : await supabase.from("news").insert(payload)

    if (response.error) {
      setError(response.error.message)
    } else {
      setSuccess(editingId ? "Item updated." : "Item created.")
      resetForm()
      await fetchItems()
    }

    setSaving(false)
  }

  async function handleDelete(item) {
    const shouldDelete = window.confirm(`Delete "${item.title}"? This cannot be undone.`)
    if (!shouldDelete || !supabase) return

    setDeletingId(item.id)
    setError("")
    setSuccess("")

    const { error: deleteError } = await supabase.from("news").delete().eq("id", item.id)

    if (deleteError) {
      setError(deleteError.message)
    } else {
      setItems((current) => current.filter((row) => row.id !== item.id))
      if (editingId === item.id) resetForm()
      setSuccess("Item deleted.")
    }

    setDeletingId(null)
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">News &amp; Press</h1>
      <p className="admin-page-sub">
        Items shown on /news, the latest three on the Home page, and press items under “In the press” on
        Publications. Only items marked Published are visible to the public.
      </p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <section className="admin-panel">
        <h2 className="admin-section-title">{editingId ? "Edit Item" : "Add Item"}</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <label className="admin-form-field admin-form-field--full">
              <span>Title</span>
              <input className="admin-input" name="title" value={form.title} onChange={handleChange} required />
            </label>

            <label className="admin-form-field">
              <span>Date</span>
              <input
                className="admin-input"
                type="date"
                name="published_on"
                value={form.published_on}
                onChange={handleChange}
                required
              />
            </label>

            <label className="admin-form-field">
              <span>Category</span>
              <select className="admin-input" name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </label>

            <label className="admin-form-field admin-form-field--full">
              <span>Summary (one or two sentences)</span>
              <textarea
                className="admin-input admin-textarea"
                name="summary"
                value={form.summary}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-field">
              <span>Source (e.g. Navgujarat Samay)</span>
              <input className="admin-input" name="source" value={form.source} onChange={handleChange} />
            </label>

            <label className="admin-form-field">
              <span>Link (post, article, video)</span>
              <input className="admin-input" type="url" name="link" value={form.link} onChange={handleChange} />
            </label>

            <label className="admin-form-field">
              <span>Image URL (optional; upload in Media Manager and paste its URL)</span>
              <input
                className="admin-input"
                name="image_url"
                value={form.image_url}
                onChange={handleChange}
                placeholder="https://... or /gallery/01-gallery.jpg"
              />
            </label>

            <label className="admin-form-field">
              <span>Status</span>
              <select className="admin-input" name="status" value={form.status} onChange={handleChange}>
                <option value="draft">Draft (hidden)</option>
                <option value="published">Published</option>
              </select>
            </label>
          </div>

          <div className="admin-form-actions">
            <button className="admin-btn admin-btn--primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update Item" : "Add Item"}
            </button>
            {editingId && (
              <button className="admin-btn admin-btn--ghost" type="button" onClick={resetForm} disabled={saving}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="admin-empty">Loading news...</td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan="5" className="admin-empty">No news items found.</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{formatNewsDate(item.published_on)}</td>
                  <td>{item.title}</td>
                  <td>{item.category === "press" ? "In the press" : "News"}</td>
                  <td>
                    <span className={`admin-badge ${item.status === "published" ? "admin-badge--green" : "admin-badge--gray"}`}>
                      {item.status === "published" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="admin-btn admin-btn--ghost" type="button" onClick={() => handleEdit(item)}>
                        Edit
                      </button>
                      <button
                        className="admin-btn admin-btn--danger"
                        type="button"
                        onClick={() => handleDelete(item)}
                        disabled={deletingId === item.id}
                      >
                        {deletingId === item.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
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
