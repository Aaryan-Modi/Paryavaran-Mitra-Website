import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"

const PROJECT_STATUSES = ["active", "completed"]

const initialForm = {
  title: "",
  subtitle: "",
  body: "",
  status: "active",
  tags: "",
  partner: "",
  image_url: "",
  sort_order: "",
}

function formatStatus(value) {
  return value === "completed" ? "Completed" : "Active"
}

function getStatusBadge(status) {
  return status === "completed" ? "admin-badge--gray" : "admin-badge--green"
}

function createSlug(title) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `project-${Date.now()}`
}

function tagsToString(tags) {
  return Array.isArray(tags) ? tags.join(", ") : ""
}

function stringToTags(value) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export default function AdminProjects() {
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [orderingId, setOrderingId] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function fetchProjects() {
    if (!supabase) {
      setError("Supabase is not configured. Add environment variables to manage projects.")
      setProjects([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    const { data, error: fetchError } = await supabase
      .from("projects")
      .select("id,slug,title,subtitle,body,status,tags,partner,image_url,featured,sort_order,created_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
      setProjects([])
    } else {
      setProjects(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let isCurrent = true

    Promise.resolve().then(() => {
      if (isCurrent) fetchProjects()
    })

    return () => {
      isCurrent = false
    }
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function resetForm() {
    setEditingId(null)
    setForm(initialForm)
  }

  function handleEdit(project) {
    setEditingId(project.id)
    setForm({
      title: project.title || "",
      subtitle: project.subtitle || "",
      body: project.body || "",
      status: project.status || "active",
      tags: tagsToString(project.tags),
      partner: project.partner || "",
      image_url: project.image_url || "",
      sort_order: project.sort_order ?? "",
    })
    setError("")
    setSuccess("")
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
      subtitle: form.subtitle.trim(),
      body: form.body.trim(),
      status: form.status,
      tags: stringToTags(form.tags),
      partner: form.partner.trim(),
      image_url: form.image_url.trim(),
      sort_order: form.sort_order ? Number(form.sort_order) : 99,
    }

    const response = editingId
      ? await supabase.from("projects").update(payload).eq("id", editingId)
      : await supabase.from("projects").insert({
        ...payload,
        slug: createSlug(payload.title),
      })

    if (response.error) {
      setError(response.error.message)
    } else {
      setSuccess(editingId ? "Project updated." : "Project created.")
      resetForm()
      await fetchProjects()
    }

    setSaving(false)
  }

  async function handleDelete(project) {
    const shouldDelete = window.confirm(`Delete "${project.title}"? This cannot be undone.`)
    if (!shouldDelete || !supabase) return

    setDeletingId(project.id)
    setError("")
    setSuccess("")

    const { error: deleteError } = await supabase
      .from("projects")
      .delete()
      .eq("id", project.id)

    if (deleteError) {
      setError(deleteError.message)
    } else {
      setProjects((current) => current.filter((item) => item.id !== project.id))
      if (editingId === project.id) resetForm()
      setSuccess("Project deleted.")
    }

    setDeletingId(null)
  }

  async function moveProject(index, direction) {
    if (!supabase) {
      setError("Supabase is not configured.")
      return
    }

    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= projects.length) return

    const currentProject = projects[index]
    const targetProject = projects[targetIndex]
    setOrderingId(currentProject.id)
    setError("")
    setSuccess("")

    const currentOrder = currentProject.sort_order ?? index + 1
    const targetOrder = targetProject.sort_order ?? targetIndex + 1

    const { error: firstError } = await supabase
      .from("projects")
      .update({ sort_order: targetOrder })
      .eq("id", currentProject.id)

    const { error: secondError } = await supabase
      .from("projects")
      .update({ sort_order: currentOrder })
      .eq("id", targetProject.id)

    if (firstError || secondError) {
      setError(firstError?.message || secondError?.message)
    } else {
      const nextProjects = [...projects]
      nextProjects[index] = { ...targetProject, sort_order: currentOrder }
      nextProjects[targetIndex] = { ...currentProject, sort_order: targetOrder }
      setProjects(nextProjects)
      setSuccess("Project order updated.")
    }

    setOrderingId(null)
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Projects</h1>
      <p className="admin-page-sub">Manage the project records that will power the public projects page.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <section className="admin-panel">
        <h2 className="admin-section-title">{editingId ? "Edit Project" : "Create Project"}</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <label className="admin-form-field">
              <span>Title</span>
              <input className="admin-input" name="title" value={form.title} onChange={handleChange} required />
            </label>

            <label className="admin-form-field">
              <span>Status</span>
              <select className="admin-input" name="status" value={form.status} onChange={handleChange}>
                {PROJECT_STATUSES.map((status) => (
                  <option key={status} value={status}>{formatStatus(status)}</option>
                ))}
              </select>
            </label>

            <label className="admin-form-field">
              <span>Partner</span>
              <input className="admin-input" name="partner" value={form.partner} onChange={handleChange} />
            </label>

            <label className="admin-form-field">
              <span>Sort Order</span>
              <input
                className="admin-input"
                type="number"
                name="sort_order"
                value={form.sort_order}
                onChange={handleChange}
              />
            </label>

            <label className="admin-form-field admin-form-field--full">
              <span>Subtitle</span>
              <input className="admin-input" name="subtitle" value={form.subtitle} onChange={handleChange} />
            </label>

            <label className="admin-form-field admin-form-field--full">
              <span>Body</span>
              <textarea className="admin-input admin-textarea" name="body" value={form.body} onChange={handleChange} />
            </label>

            <label className="admin-form-field admin-form-field--full">
              <span>Tags</span>
              <input
                className="admin-input"
                name="tags"
                value={form.tags}
                onChange={handleChange}
                placeholder="Youth, Policy, National"
              />
            </label>

            <label className="admin-form-field admin-form-field--full">
              <span>Image URL</span>
              <input className="admin-input" name="image_url" value={form.image_url} onChange={handleChange} />
            </label>
          </div>

          <div className="admin-form-actions">
            <button className="admin-btn admin-btn--primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update Project" : "Create Project"}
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
              <th>Order</th>
              <th>Title</th>
              <th>Status</th>
              <th>Tags</th>
              <th>Partner</th>
              <th>Sort</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="admin-empty">Loading projects...</td>
              </tr>
            ) : projects.length === 0 ? (
              <tr>
                <td colSpan="7" className="admin-empty">No projects found.</td>
              </tr>
            ) : (
              projects.map((project, index) => (
                <tr key={project.id}>
                  <td>
                    <div className="admin-table-actions">
                      <button
                        className="admin-btn admin-btn--ghost"
                        type="button"
                        onClick={() => moveProject(index, -1)}
                        disabled={index === 0 || orderingId === project.id}
                      >
                        Up
                      </button>
                      <button
                        className="admin-btn admin-btn--ghost"
                        type="button"
                        onClick={() => moveProject(index, 1)}
                        disabled={index === projects.length - 1 || orderingId === project.id}
                      >
                        Down
                      </button>
                    </div>
                  </td>
                  <td>{project.title}</td>
                  <td>
                    <span className={`admin-badge ${getStatusBadge(project.status)}`}>
                      {formatStatus(project.status)}
                    </span>
                  </td>
                  <td>{tagsToString(project.tags) || "-"}</td>
                  <td>{project.partner || "-"}</td>
                  <td>{project.sort_order}</td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="admin-btn admin-btn--ghost" type="button" onClick={() => handleEdit(project)}>
                        Edit
                      </button>
                      <button
                        className="admin-btn admin-btn--danger"
                        type="button"
                        onClick={() => handleDelete(project)}
                        disabled={deletingId === project.id}
                      >
                        {deletingId === project.id ? "Deleting..." : "Delete"}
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
