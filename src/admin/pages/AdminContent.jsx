import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"

const FOOTER_FIELDS = [
  { key: "address",         label: "Office Address",             type: "textarea" },
  { key: "email_primary",   label: "Primary Email" },
  { key: "email_secondary", label: "Secondary Email" },
  { key: "phone_primary",   label: "Primary Phone" },
  { key: "phone_secondary", label: "Secondary Phone" },
  { key: "phone_tertiary",  label: "Tertiary Phone" },
  { key: "instagram_url",   label: "Instagram URL" },
  { key: "youtube_url",     label: "YouTube URL" },
  { key: "linkedin_url",    label: "LinkedIn URL" },
  { key: "human_quote",     label: "Footer Quote (English)",     type: "textarea" },
  { key: "gujarati_quote",  label: "Footer Quote (Gujarati)",    type: "textarea" },
  { key: "gujarati_attr",   label: "Gujarati Quote Attribution" },
  { key: "reg_number",      label: "Registration No." },
  { key: "pan",             label: "IT PAN" },
  { key: "g80_cert",        label: "80G Certificate No." },
  { key: "cert_12aa",       label: "12AA Certificate No." },
  { key: "guidestar_id",    label: "GuideStar ID" },
  { key: "copyright_year",  label: "Copyright Year (e.g. 2025)" },
  { key: "brand_tagline",   label: "Footer Brand Tagline" },
]

const ABOUT_FIELDS = [
  { key: "mission_text", label: "Mission Text", type: "textarea" },
  { key: "founding_year", label: "Founding Year" },
  { key: "founder_quote", label: "Founder Quote", type: "textarea" },
]

const initialContent = {
  footer: Object.fromEntries(FOOTER_FIELDS.map((field) => [field.key, ""])),
  about: Object.fromEntries(ABOUT_FIELDS.map((field) => [field.key, ""])),
}

const initialTeamForm = {
  name: "",
  role: "",
  bio: "",
  photo_url: "",
  sort_order: "",
  is_active: true,
}

function formatDate(value) {
  if (!value) return "-"
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

export default function AdminContent() {
  const [content, setContent] = useState(initialContent)
  const [teamMembers, setTeamMembers] = useState([])
  const [teamForm, setTeamForm] = useState(initialTeamForm)
  const [editingTeamId, setEditingTeamId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [savingContent, setSavingContent] = useState(false)
  const [savingTeam, setSavingTeam] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function fetchContentAndTeam() {
    if (!supabase) {
      setError("Supabase is not configured. Add environment variables to manage site content.")
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    const [contentResult, teamResult] = await Promise.all([
      supabase
        .from("site_content")
        .select("section,key,value")
        .in("section", ["footer", "about"]),
      supabase
        .from("team_members")
        .select("id,name,role,bio,photo_url,sort_order,is_active,created_at")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false }),
    ])

    if (contentResult.error) {
      setError(contentResult.error.message)
    } else {
      const nextContent = {
        footer: { ...initialContent.footer },
        about: { ...initialContent.about },
      }

      ;(contentResult.data || []).forEach((row) => {
        if (nextContent[row.section] && row.key in nextContent[row.section]) {
          nextContent[row.section][row.key] = row.value || ""
        }
      })

      setContent(nextContent)
    }

    if (teamResult.error) {
      setError(teamResult.error.message)
    } else {
      setTeamMembers(teamResult.data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let isCurrent = true

    Promise.resolve().then(() => {
      if (isCurrent) fetchContentAndTeam()
    })

    return () => {
      isCurrent = false
    }
  }, [])

  function handleContentChange(section, key, value) {
    setContent((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [key]: value,
      },
    }))
  }

  async function handleContentSubmit(event) {
    event.preventDefault()
    setError("")
    setSuccess("")

    if (!supabase) {
      setError("Supabase is not configured.")
      return
    }

    setSavingContent(true)

    const rows = [
      ...FOOTER_FIELDS.map((field) => ({
        section: "footer",
        key: field.key,
        value: content.footer[field.key] || "",
        updated_at: new Date().toISOString(),
      })),
      ...ABOUT_FIELDS.map((field) => ({
        section: "about",
        key: field.key,
        value: content.about[field.key] || "",
        updated_at: new Date().toISOString(),
      })),
    ]

    const { error: upsertError } = await supabase
      .from("site_content")
      .upsert(rows, { onConflict: "section,key" })

    if (upsertError) {
      setError(upsertError.message)
    } else {
      setSuccess("Site content saved.")
    }

    setSavingContent(false)
  }

  function handleTeamChange(event) {
    const { name, type, checked, value } = event.target
    setTeamForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  function resetTeamForm() {
    setEditingTeamId(null)
    setTeamForm(initialTeamForm)
  }

  function handleEditTeam(member) {
    setEditingTeamId(member.id)
    setTeamForm({
      name: member.name || "",
      role: member.role || "",
      bio: member.bio || "",
      photo_url: member.photo_url || "",
      sort_order: member.sort_order ?? "",
      is_active: Boolean(member.is_active),
    })
    setError("")
    setSuccess("")
  }

  async function handleTeamSubmit(event) {
    event.preventDefault()
    setError("")
    setSuccess("")

    if (!supabase) {
      setError("Supabase is not configured.")
      return
    }

    setSavingTeam(true)

    const payload = {
      name: teamForm.name.trim(),
      role: teamForm.role.trim(),
      bio: teamForm.bio.trim(),
      photo_url: teamForm.photo_url.trim(),
      sort_order: teamForm.sort_order ? Number(teamForm.sort_order) : 99,
      is_active: teamForm.is_active,
    }

    const response = editingTeamId
      ? await supabase.from("team_members").update(payload).eq("id", editingTeamId)
      : await supabase.from("team_members").insert(payload)

    if (response.error) {
      setError(response.error.message)
    } else {
      setSuccess(editingTeamId ? "Team member updated." : "Team member created.")
      resetTeamForm()
      await fetchContentAndTeam()
    }

    setSavingTeam(false)
  }

  async function handleDeleteTeam(member) {
    const shouldDelete = window.confirm(`Delete "${member.name}"? This cannot be undone.`)
    if (!shouldDelete || !supabase) return

    setDeletingId(member.id)
    setError("")
    setSuccess("")

    const { error: deleteError } = await supabase
      .from("team_members")
      .delete()
      .eq("id", member.id)

    if (deleteError) {
      setError(deleteError.message)
    } else {
      setTeamMembers((current) => current.filter((item) => item.id !== member.id))
      if (editingTeamId === member.id) resetTeamForm()
      setSuccess("Team member deleted.")
    }

    setDeletingId(null)
  }

  async function toggleTeamActive(member) {
    if (!supabase) {
      setError("Supabase is not configured.")
      return
    }

    const nextActive = !member.is_active
    setError("")
    setSuccess("")

    const { error: updateError } = await supabase
      .from("team_members")
      .update({ is_active: nextActive })
      .eq("id", member.id)

    if (updateError) {
      setError(updateError.message)
    } else {
      setTeamMembers((current) =>
        current.map((item) => item.id === member.id ? { ...item, is_active: nextActive } : item)
      )
      setSuccess("Team member status updated.")
    }
  }

  function renderContentField(section, field) {
    const value = content[section][field.key]

    return (
      <label className={`admin-form-field${field.type === "textarea" ? " admin-form-field--full" : ""}`} key={field.key}>
        <span>{field.label}</span>
        {field.type === "textarea" ? (
          <textarea
            className="admin-input admin-textarea"
            value={value}
            onChange={(event) => handleContentChange(section, field.key, event.target.value)}
          />
        ) : (
          <input
            className="admin-input"
            value={value}
            onChange={(event) => handleContentChange(section, field.key, event.target.value)}
          />
        )}
      </label>
    )
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Site Content</h1>
      <p className="admin-page-sub">Edit footer, about content, and team member profiles.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}
      {success && <div className="admin-alert admin-alert--success">{success}</div>}

      <form className="admin-form" onSubmit={handleContentSubmit}>
        <section className="admin-panel">
          <h2 className="admin-section-title">Footer Information</h2>
          <div className="admin-form-grid">
            {FOOTER_FIELDS.map((field) => renderContentField("footer", field))}
          </div>
        </section>

        <section className="admin-panel">
          <h2 className="admin-section-title">About Content</h2>
          <div className="admin-form-grid">
            {ABOUT_FIELDS.map((field) => renderContentField("about", field))}
          </div>
        </section>

        <div className="admin-form-actions">
          <button className="admin-btn admin-btn--primary" type="submit" disabled={savingContent || loading}>
            {savingContent ? "Saving..." : "Save Content"}
          </button>
        </div>
      </form>

      <section className="admin-panel">
        <h2 className="admin-section-title">{editingTeamId ? "Edit Team Member" : "Add Team Member"}</h2>
        <form className="admin-form" onSubmit={handleTeamSubmit}>
          <div className="admin-form-grid">
            <label className="admin-form-field">
              <span>Name</span>
              <input className="admin-input" name="name" value={teamForm.name} onChange={handleTeamChange} required />
            </label>

            <label className="admin-form-field">
              <span>Role</span>
              <input className="admin-input" name="role" value={teamForm.role} onChange={handleTeamChange} />
            </label>

            <label className="admin-form-field">
              <span>Photo URL</span>
              <input className="admin-input" name="photo_url" value={teamForm.photo_url} onChange={handleTeamChange} />
            </label>

            <label className="admin-form-field">
              <span>Sort Order</span>
              <input
                className="admin-input"
                type="number"
                name="sort_order"
                value={teamForm.sort_order}
                onChange={handleTeamChange}
              />
            </label>

            <label className="admin-form-field admin-form-field--full">
              <span>Bio</span>
              <textarea className="admin-input admin-textarea" name="bio" value={teamForm.bio} onChange={handleTeamChange} />
            </label>

            <label className="admin-form-checkbox">
              <input type="checkbox" name="is_active" checked={teamForm.is_active} onChange={handleTeamChange} />
              <span>Active team member</span>
            </label>
          </div>

          <div className="admin-form-actions">
            <button className="admin-btn admin-btn--primary" type="submit" disabled={savingTeam}>
              {savingTeam ? "Saving..." : editingTeamId ? "Update Team Member" : "Create Team Member"}
            </button>
            {editingTeamId && (
              <button className="admin-btn admin-btn--ghost" type="button" onClick={resetTeamForm} disabled={savingTeam}>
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
              <th>Name</th>
              <th>Role</th>
              <th>Sort</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="admin-empty">Loading team members...</td>
              </tr>
            ) : teamMembers.length === 0 ? (
              <tr>
                <td colSpan="6" className="admin-empty">No team members found.</td>
              </tr>
            ) : (
              teamMembers.map((member) => (
                <tr key={member.id}>
                  <td>{member.name}</td>
                  <td>{member.role || "-"}</td>
                  <td>{member.sort_order}</td>
                  <td>
                    <span className={`admin-badge ${member.is_active ? "admin-badge--green" : "admin-badge--gray"}`}>
                      {member.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>{formatDate(member.created_at)}</td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="admin-btn admin-btn--ghost" type="button" onClick={() => handleEditTeam(member)}>
                        Edit
                      </button>
                      <button className="admin-btn admin-btn--ghost" type="button" onClick={() => toggleTeamActive(member)}>
                        {member.is_active ? "Deactivate" : "Activate"}
                      </button>
                      <button
                        className="admin-btn admin-btn--danger"
                        type="button"
                        onClick={() => handleDeleteTeam(member)}
                        disabled={deletingId === member.id}
                      >
                        {deletingId === member.id ? "Deleting..." : "Delete"}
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
