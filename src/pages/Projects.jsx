import { useEffect, useState } from "react"
import PageHero from "../components/PageHero/PageHero"
import { projectsData } from "../data/projects"
import { supabase } from "../lib/supabase"
import SEO from "../components/SEO/SEO"
import "./Projects.css"

const STATUS_LABELS = {
  active: "Active",
  completed: "Completed",
}

export default function Projects() {
  const [filter, setFilter] = useState("all")
  const [projects, setProjects] = useState(projectsData)
  const [dbNotice, setDbNotice] = useState("")
  const [selectedProject, setSelectedProject] = useState(null)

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
            details: projectsData.find((item) => item.id === (project.slug || project.id))?.details,
            coordinators: projectsData.find((item) => item.id === (project.slug || project.id))?.coordinators || [],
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

  useEffect(() => {
    if (!selectedProject) return

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedProject])

  const featured = projects.find((p) => p.featured) || projects[0]
  const rest = projects.filter((p) => p.id !== featured?.id)

  const visible = filter === "all"
    ? rest
    : rest.filter((p) => p.status === filter)

  const showFeatured = filter === "all" || featured?.status === filter

  return (
    <main className="projects-page">
      <SEO
        title="Projects"
        description="Field projects by Paryavaran Mitra on water, forests, industrial pollution, and community rights in Gujarat."
        path="/projects"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Projects", url: "/projects" }]}
      />
      <PageHero
        eyebrow="Our Work"
        title="Projects & Initiatives"
        subtitle="From Ahmedabad to 13 states — grassroots action, collaborative research, and policy advocacy for an ecologically just India."
        bgImage="https://paryavaranmitra.org.in/wp-content/uploads/2024/07/06.jpg"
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
            <button
              type="button"
              className={`proj-featured proj-featured--clickable${featured.image_url ? "" : " proj-featured--text-only"}`}
              onClick={() => setSelectedProject(featured)}
              aria-label={`Open details for ${featured.title}`}
            >
              {featured.image_url ? (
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
              ) : null}
              <div className="proj-featured__content">
                {!featured.image_url ? (
                  <span className={`proj-status-pill proj-status-pill--inline proj-status-pill--${featured.status}`}>
                    {STATUS_LABELS[featured.status]}
                  </span>
                ) : null}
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
            </button>
          )}

          {/* Grid */}
          {visible.length > 0 && (
            <div className="proj-grid" data-reveal-children>
              {visible.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className={`proj-card proj-card--clickable${project.image_url ? "" : " proj-card--text-only"}`}
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open details for ${project.title}`}
                >
                  {project.image_url ? (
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
                  ) : null}
                  <div className="proj-card__content">
                    {!project.image_url ? (
                      <span className={`proj-status-pill proj-status-pill--inline proj-status-pill--${project.status}`}>
                        {STATUS_LABELS[project.status]}
                      </span>
                    ) : null}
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
                </button>
              ))}
            </div>
          )}

          {visible.length === 0 && !showFeatured && (
            <p className="proj-empty">No {filter} projects at this time.</p>
          )}
        </div>
      </section>

      {selectedProject ? (
        <div className="project-detail" role="dialog" aria-modal="true" aria-labelledby="project-detail-title" onClick={() => setSelectedProject(null)}>
          <div className="project-detail__panel" onClick={(event) => event.stopPropagation()}>
            <button className="project-detail__close" onClick={() => setSelectedProject(null)} aria-label="Close project details">
              &times;
            </button>
            <div className="project-detail__header">
              <div className="proj-featured__tags">
                {(selectedProject.tags || []).map((tag) => (
                  <span key={tag} className="proj-tag">{tag}</span>
                ))}
              </div>
              <h2 id="project-detail-title">{selectedProject.title}</h2>
              <p>{selectedProject.subtitle}</p>
            </div>

            <div className="project-detail__body">
              <section>
                <h3>Expanded Description</h3>
                <p>{selectedProject.details?.expanded || selectedProject.body}</p>
              </section>

              <section>
                <h3>Objectives and Impact</h3>
                <div className="project-detail__columns">
                  <div>
                    <h4>Objectives</h4>
                    <ul>
                      {(selectedProject.details?.objectives || []).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4>Impact</h4>
                    <ul>
                      {(selectedProject.details?.impact || []).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h3>Activities and Initiatives</h3>
                <ul>
                  {(selectedProject.details?.activities || []).map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>

              <section>
                <h3>NGO Involvement and Coverage</h3>
                <p>{selectedProject.details?.ngoInvolvement}</p>
                <p>{selectedProject.details?.coverage}</p>
              </section>

              {selectedProject.coordinators?.length ? (
                <section>
                  <h3>Project People</h3>
                  <div className="project-people">
                    {selectedProject.coordinators.map((person) => (
                      <article className="project-person" key={`${selectedProject.id}-${person.name}`}>
                        {person.photoUrl ? (
                          <img src={person.photoUrl} alt={person.name} loading="lazy" />
                        ) : null}
                        <div>
                          <h4>{person.name}</h4>
                          <span>{person.role}</span>
                          <p>{person.bio}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </main>
  )
}
