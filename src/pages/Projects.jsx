import { useEffect, useState } from "react"
import PageHero from "../components/PageHero/PageHero"
import { projectsData } from "../data/projects"
import { supabase } from "../lib/supabase"
import "./Projects.css"

const STATUS_LABELS = {
  active: "Active",
  completed: "Completed",
}

export default function Projects() {
  const [filter, setFilter] = useState("all")
  const [projects, setProjects] = useState(projectsData)
  const [dbNotice, setDbNotice] = useState("")

  useEffect(() => {
    let isCurrent = true

    async function fetchProjects() {
      if (!supabase) return

      const { data, error } = await supabase
        .from("projects")
        .select("id,slug,title,subtitle,body,status,tags,partner,image_url,featured,sort_order,created_at")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false })

      if (!isCurrent) return

      if (error) {
        setDbNotice("Showing local project records because the database query failed.")
        return
      }

      if (data?.length) {
        setProjects(
          data.map((project) => ({
            ...project,
            id: project.slug || project.id,
            tags: Array.isArray(project.tags) ? project.tags : [],
          })),
        )
        setDbNotice("")
      }
    }

    fetchProjects()

    return () => {
      isCurrent = false
    }
  }, [])

  const featured = projects.find((p) => p.featured) || projects[0]
  const rest = projects.filter((p) => p.id !== featured?.id)

  const visible = filter === "all"
    ? rest
    : rest.filter((p) => p.status === filter)

  const showFeatured = filter === "all" || featured?.status === filter

  return (
    <main className="projects-page">
      <PageHero
        eyebrow="Our Work"
        title="Projects & Initiatives"
        subtitle="From Ahmedabad to 13 states — grassroots action, collaborative research, and policy advocacy for an ecologically just India."
        bgImage="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1920&q=80"
        align="center"
      />

      <section className="proj-section">
        <div className="proj-container">

          {/* Filter bar */}
          <div className="proj-filters">
            {["all", "active", "completed"].map((f) => (
              <button
                key={f}
                className={`proj-filter-btn${filter === f ? " proj-filter-btn--active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f === "all" ? "All Projects" : STATUS_LABELS[f]}
              </button>
            ))}
          </div>

          {dbNotice && <p className="proj-empty">{dbNotice}</p>}

          {/* Featured project */}
          {showFeatured && featured && (
            <div className="proj-featured">
              <div className="proj-featured__img-wrap">
                <img
                  src={featured.image_url}
                  alt={featured.title}
                  className="proj-featured__img"
                />
                <span className={`proj-status-pill proj-status-pill--${featured.status}`}>
                  {STATUS_LABELS[featured.status]}
                </span>
              </div>
              <div className="proj-featured__content">
                <div className="proj-featured__tags">
                  {featured.tags.map((t) => (
                    <span key={t} className="proj-tag">{t}</span>
                  ))}
                </div>
                <h2 className="proj-featured__title">{featured.title}</h2>
                <p className="proj-featured__subtitle">{featured.subtitle}</p>
                <p className="proj-featured__body">{featured.body}</p>
                {featured.partner && (
                  <div className="proj-featured__partner">
                    <span className="proj-partner-label">In partnership with</span>
                    <span className="proj-partner-name">{featured.partner}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Grid */}
          {visible.length > 0 && (
            <div className="proj-grid">
              {visible.map((project) => (
                <article key={project.id} className="proj-card">
                  <div className="proj-card__img-wrap">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="proj-card__img"
                      loading="lazy"
                    />
                    <span className={`proj-status-pill proj-status-pill--${project.status}`}>
                      {STATUS_LABELS[project.status]}
                    </span>
                  </div>
                  <div className="proj-card__content">
                    <div className="proj-card__tags">
                      {project.tags.map((t) => (
                        <span key={t} className="proj-tag">{t}</span>
                      ))}
                    </div>
                    <h3 className="proj-card__title">{project.title}</h3>
                    <p className="proj-card__subtitle">{project.subtitle}</p>
                    <p className="proj-card__body">{project.body}</p>
                    {project.partner && (
                      <div className="proj-card__partner">
                        <span className="proj-partner-label">Partner:</span>
                        <span className="proj-partner-name">{project.partner}</span>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {visible.length === 0 && !showFeatured && (
            <p className="proj-empty">No {filter} projects at this time.</p>
          )}
        </div>
      </section>
    </main>
  )
}
