import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"

const OPENING_TYPES = ["full-time", "part-time", "internship"]

const initialForm = {
  type: "full-time",
  title: "",
  department: "",
  description: "",
  requirements: "",
  salary: "",
  stipend: "",
  deadline: "",
  is_active: true,
}

function formatType(value) {
  return value ? value.replace("-", " ") : "-"
}

function formatDate(value) {
  if (!value) return "-"
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

export default function AdminOpenings() {
  const [openings, setOpenings] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function fetchOpenings() {
    if (!supabase) {
      setError("Supabase is not configured. Add environment variables to manage openings.")
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    const { data, error: fetchError } = await supabase
      .from("job_openings")
      .select("id,type,title,department,description,requirements,salary,stipend,deadline,is_active,created_at")
      .order("created_at", { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setOpenings(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let isCurrent = true

    Promise.resolve().then(() => {
      if (isCurrent) fetchOpenings()
    })

    return () => {
      isCurrent = false
    }
  }, [])

  function handleChange(event) {
    const { name, type, checked, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  function handleEdit(opening) {
    setEditingId(opening.id)
    setForm({
      type: opening.type || "full-time",
      title: opening.title || "",
      department: opening.department || "",
      description: opening.description || "",
      requirements: opening.requirements || "",
      salary: opening.salary || "",
      stipend: opening.stipend || "",
      deadline: opening.deadline || "",
      is_active: Boolean(opening.is_active),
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
      type: form.type,
      title: form.title.trim(),
      department: form.department.trim(),
      description: form.description.trim(),
      requirements: form.requirements.trim(),
      salary: form.salary.trim(),
      stipend: form.stipend.trim(),
      deadline: form.deadline || null,
      is_active: form.is_active,
    }

    const response = editingId
      ? await supabase.from("job_openings").update(payload).eq("id", editingId)
      : await supabase.from("job_openings").insert(payload)

    if (response.error) {
      setError(response.error.message)
    } else {
      setSuccess(editingId ? "Opening updated." : "Opening created.")
      resetForm()
      await fetchOpenings()
    }

    setSaving(false)
  }

  async function handleDelete(opening) {
    const shouldDelete = window.confirm(`Delete "${opening.title}"? This cannot be undone.`)
    if (!shouldDelete || !supabase) return

    setDeletingId(opening.id)
    setError("")
    setSuccess("")

    const { error: deleteError } = await supabase
      .from("job_openings")
      .delete()
      .eq("id", opening.id)

    if (deleteError) {
      setError(deleteError.message)
    } else {
      setOpenings((current) => current.filter((item) => item.id !== opening.id))
      if (editingId === opening.id) resetForm()
      setSuccess("Opening deleted.")
    }

    setDeletingId(null)
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Job Openings</h1>
      <p className="admin-page-sub">Create, edit, and manage openings shown on the Contribute pages.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <section className="admin-panel">
        <h2 className="admin-section-title">{editingId ? "Edit Opening" : "Create Opening"}</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <label className="admin-form-field">
              <span>Type</span>
              <select className="admin-input" name="type" value={form.type} onChange={handleChange}>
                {OPENING_TYPES.map((type) => (
                  <option key={type} value={type}>{formatType(type)}</option>
                ))}
              </select>
            </label>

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
              <span>Department</span>
              <input
                className="admin-input"
                name="department"
                value={form.department}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-field">
              <span>Deadline</span>
              <input
                className="admin-input"
                type="date"
                name="deadline"
                value={form.deadline}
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
              <span>Requirements</span>
              <textarea
                className="admin-input admin-textarea"
                name="requirements"
                value={form.requirements}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-field">
              <span>Salary</span>
              <input
                className="admin-input"
                name="salary"
                value={form.salary}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-field">
              <span>Stipend</span>
              <input
                className="admin-input"
                name="stipend"
                value={form.stipend}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-checkbox">
              <input
                type="checkbox"
                name="is_active"
                checked={form.is_active}
                onChange={handleChange}
              />
              <span>Active opening</span>
            </label>
          </div>

          <div className="admin-form-actions">
            <button className="admin-btn admin-btn--primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update Opening" : "Create Opening"}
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
              <th>Title</th>
              <th>Type</th>
              <th>Department</th>
              <th>Deadline</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="admin-empty">Loading openings...</td>
              </tr>
            ) : openings.length === 0 ? (
              <tr>
                <td colSpan="6" className="admin-empty">No job openings found.</td>
              </tr>
            ) : (
              openings.map((opening) => (
                <tr key={opening.id}>
                  <td>{opening.title}</td>
                  <td>{formatType(opening.type)}</td>
                  <td>{opening.department || "-"}</td>
                  <td>{formatDate(opening.deadline)}</td>
                  <td>
                    <span className={`admin-badge ${opening.is_active ? "admin-badge--green" : "admin-badge--gray"}`}>
                      {opening.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="admin-btn admin-btn--ghost" type="button" onClick={() => handleEdit(opening)}>
                        Edit
                      </button>
                      <button
                        className="admin-btn admin-btn--danger"
                        type="button"
                        onClick={() => handleDelete(opening)}
                        disabled={deletingId === opening.id}
                      >
                        {deletingId === opening.id ? "Deleting..." : "Delete"}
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
