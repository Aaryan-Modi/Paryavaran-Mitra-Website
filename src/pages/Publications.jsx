import { useEffect, useState, useMemo } from "react";
import PageHero from "../components/PageHero/PageHero";
import { supabase } from "../lib/supabase";
import SEO from "../components/SEO/SEO";
import NewsItem from "../components/News/NewsItem";
import useNews from "../lib/useNews";
import "./Publications.css";
import "./News.css";

// Show nothing rather than "No description available." when staff leave it blank.
const NO_DESCRIPTION_TEXT = "";

function monthName(value) {
  if (!value) return "";
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return months[value - 1] || String(value);
}

function getGoogleDriveFileId(url) {
  if (!url) return "";

  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (fileMatch?.[1]) return fileMatch[1];

  try {
    const parsedUrl = new URL(url);
    if (!parsedUrl.hostname.includes("drive.google.com")) return "";
    return parsedUrl.searchParams.get("id") || "";
  } catch {
    return "";
  }
}

function isGoogleDriveUrl(url) {
  return Boolean(getGoogleDriveFileId(url));
}

function getDriveImageUrls(url) {
  const fileId = getGoogleDriveFileId(url);
  if (!fileId) return [];

  return [
    `https://lh3.googleusercontent.com/d/${fileId}=w1000`,
    `https://lh3.googleusercontent.com/d/${fileId}`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=s1000`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000-h1400`,
    `https://lh3.googleusercontent.com/d/${fileId}=s1000`,
    `https://lh3.googleusercontent.com/d/${fileId}=w1000-h1400`,
    `https://drive.google.com/uc?export=view&id=${fileId}`,
    `https://drive.google.com/uc?export=download&id=${fileId}`,
    `https://drive.usercontent.google.com/download?id=${fileId}&export=view`,
  ];
}

function getPdfCoverCandidates(item) {
  return getDriveImageUrls(item.pdf_url).map((url) => ({ type: "image", url }));
}

function PublicationCover({ candidates = [], alt, className, placeholderClassName = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageState, setImageState] = useState("loading"); // "loading" | "loaded" | "error"
  const candidate = candidates[activeIndex];

  if (!candidate?.url || imageState === "error") {
    return (
      <div className={`pub-cover-placeholder ${placeholderClassName} ${className}`}>
        Cover preview unavailable
      </div>
    );
  }

  return (
    <div className={`pub-cover-container ${className}`} style={{ position: "relative", overflow: "hidden" }}>
      {imageState === "loading" && (
        <div 
          className="pub-cover-skeleton" 
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "linear-gradient(90deg, var(--green-pale) 25%, var(--green-soft) 50%, var(--green-pale) 75%)",
            backgroundSize: "200% 100%",
            animation: "pubShimmer 1.5s infinite linear",
            borderRadius: "inherit",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--green-deep)",
            fontWeight: "500",
            fontSize: "0.85rem",
            zIndex: 2,
          }}
        >
          Loading...
        </div>
      )}
      <img
        key={candidate.url}
        src={candidate.url}
        alt={alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
        loading="lazy"
        onLoad={() => setImageState("loaded")}
        onError={() => {
          if (activeIndex < candidates.length - 1) {
            setActiveIndex((current) => current + 1);
          } else {
            setImageState("error");
          }
        }}
        ref={(el) => {
          if (el && el.complete && el.naturalWidth > 0 && imageState === "loading") {
            setImageState("loaded");
          }
        }}
      />
    </div>
  );
}



export default function Publications() {
  const [publications, setPublications] = useState([]);
  const [magazines, setMagazines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dbNotice, setDbNotice] = useState("");
  const pressItems = useNews({ category: "press" });

  const years = useMemo(
    () => [...new Set(magazines.map((issue) => issue.year).filter(Boolean))],
    [magazines],
  );
  const months = useMemo(
    () => [...new Set(magazines.map((issue) => issue.month).filter(Boolean))],
    [magazines],
  );
  const latestMagazine = magazines[0] || null;
  const [filterYear, setFilterYear] = useState("");
  const [filterMonth, setFilterMonth] = useState("");

  useEffect(() => {
    let isCurrent = true

    async function fetchPublications() {
      if (!supabase) {
        setLoading(false)
        return
      }

      setLoading(true)

      const { data, error } = await supabase
        .from("publications")
        .select("id,type,title,year,month,cover_url,pdf_url,description,created_at")
        .order("year", { ascending: false, nullsFirst: false })
        .order("month", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false })

      if (!isCurrent) return

      if (error) {
        setDbNotice("Unable to load the publication archive from the database.")
        setLoading(false)
        return
      }

      const drivePublications = (data || []).filter((item) => isGoogleDriveUrl(item.pdf_url))

      const dbBooks = drivePublications
        .filter((item) => item.type === "book")
        .map((item) => ({
          id: item.id,
          title: item.title,
          blurb: item.description || NO_DESCRIPTION_TEXT,
          coverCandidates: getPdfCoverCandidates(item),
          link: item.pdf_url || "",
          cta: item.pdf_url ? "Read PDF" : "Details",
        }))

      const dbMagazines = drivePublications
        .filter((item) => item.type === "magazine")
        .map((item) => ({
          id: item.id,
          title: item.title,
          year: item.year,
          month: monthName(item.month),
          description: item.description || NO_DESCRIPTION_TEXT,
          href: item.pdf_url,
          coverCandidates: getPdfCoverCandidates(item),
        }))
        .filter((item) => item.href)

      setPublications(dbBooks)
      setMagazines(dbMagazines)
      setFilterYear(dbMagazines[0]?.year || "")
      setFilterMonth("")
      setDbNotice("")
      setLoading(false)
    }

    fetchPublications()

    return () => {
      isCurrent = false
    }
  }, [])

  const filteredMagazines = useMemo(() => {
    return magazines.filter(
      (m) =>
        (!filterYear || m.year === filterYear) &&
        (filterMonth === "" || m.month === filterMonth),
    );
  }, [magazines, filterYear, filterMonth]);

  return (
    <main className="pub-page">
      <SEO
        title="Publications"
        description="Environmental research, policy briefs, and awareness materials published by Paryavaran Mitra since 1997."
        path="/publications"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Publications", url: "/publications" }]}
      />
      <PageHero
        eyebrow="Knowledge & Advocacy"
        title="Our Publications"
        subtitle="Books, toolkits, and Paryavaran Mitra magazines for environmental education, law, policy, and public awareness."
        bgImage="/gallery/09-gallery.jpg"
      />

      <section className="pub-magazines">
        <div className="pub-section-inner">
          <h2 className="pub-section-heading">Magazines</h2>
          {dbNotice && <p className="pub-empty">{dbNotice}</p>}

          {loading ? (
            <div className="pub-mag-highlight pub-skeleton-pulse">
              <div className="pub-mag-highlight__img-wrap">
                <div className="pub-mag-highlight-skeleton__img" />
              </div>
              <div className="pub-mag-highlight-skeleton__info">
                <div className="pub-skeleton-text" style={{ width: "80px", height: "20px", borderRadius: "20px" }} />
                <div className="pub-skeleton-text pub-skeleton-title" style={{ height: "2.2rem" }} />
                <div className="pub-skeleton-text" style={{ width: "95%" }} />
                <div className="pub-skeleton-text" style={{ width: "80%" }} />
                <div className="pub-skeleton-text pub-skeleton-btn" style={{ width: "150px", height: "2.5rem", marginTop: "1rem" }} />
              </div>
            </div>
          ) : latestMagazine ? (
            <div className="pub-mag-highlight">
              <div className="pub-mag-highlight__img-wrap">
                <PublicationCover
                  key={latestMagazine.id}
                  candidates={latestMagazine.coverCandidates}
                  alt={latestMagazine.title}
                  className="pub-mag-highlight__img"
                  placeholderClassName="pub-cover-placeholder--large"
                />
              </div>
              <div className="pub-mag-highlight__info">
                <span className="pub-mag-badge">Latest Issue</span>
                <h3 className="pub-mag-highlight__title">
                  {latestMagazine.title}
                </h3>
                {latestMagazine.description ? (
                  <p className="pub-mag-highlight__desc">
                    {latestMagazine.description}
                  </p>
                ) : null}
                <a className="pub-card__cta" href={latestMagazine.href} target="_blank" rel="noreferrer">
                  Read latest issue
                </a>
              </div>
            </div>
          ) : (
            <p className="pub-empty">No magazine issues have been added yet.</p>
          )}

          <h3 className="pub-archive-heading">Magazine Archive</h3>

          <div className="pub-archive-filter">
            {magazines.length > 0 && (
              <div className="pub-filter-controls">
              <div className="pub-filter-group">
                <label htmlFor="year-select">Select Year</label>
                <select
                  id="year-select"
                  value={filterYear}
                  onChange={(e) => setFilterYear(parseInt(e.target.value))}
                  className="pub-select"
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pub-filter-group">
                <label htmlFor="month-select">Issue</label>
                <select
                  id="month-select"
                  value={filterMonth}
                  onChange={(e) => setFilterMonth(e.target.value)}
                  className="pub-select"
                >
                  <option value="">All Issues</option>
                  {months.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              </div>
            )}

            <div className="pub-archive-results">
              {loading ? (
                Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="pub-archive-item pub-skeleton-pulse">
                    <div className="pub-archive-item__img pub-skeleton-bg" />
                    <div className="pub-skeleton-text" style={{ width: "80%", height: "0.85rem", margin: "0.5rem auto 0" }} />
                  </div>
                ))
              ) : filteredMagazines.length > 0 ? (
                filteredMagazines.map((mag) => (
                  <a
                    key={mag.id}
                    className="pub-archive-item"
                    href={mag.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <PublicationCover
                      key={mag.id}
                      candidates={mag.coverCandidates}
                      alt={mag.title}
                      className="pub-archive-item__img"
                      placeholderClassName="pub-archive-item__img"
                    />
                    <div className="pub-archive-item__title">{mag.title}</div>
                  </a>
                ))
              ) : (
                <p className="pub-empty">
                  {magazines.length > 0 ? "No magazines found for this selection." : "No magazine issues have been added yet."}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pub-books">
        <div className="pub-section-inner">
          <h2 className="pub-section-heading">Books & Field Guides</h2>

          <div
            className="pub-books__scroll-area"
            tabIndex="0"
            aria-label="Books scroll area"
          >
            <div className="pub-books__grid">
              {loading ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="pub-card pub-skeleton-pulse">
                    <div className="pub-card__img pub-skeleton-bg" />
                    <div className="pub-card__content">
                      <div className="pub-skeleton-text pub-skeleton-title" />
                      <div className="pub-skeleton-text pub-skeleton-btn" />
                    </div>
                  </div>
                ))
              ) : publications.length > 0 ? (
                publications.map((book) => (
                <div key={book.id} className="pub-card">
                  <PublicationCover
                    key={book.id}
                    candidates={book.coverCandidates}
                    alt={`Cover for ${book.title}`}
                    className="pub-card__img"
                    placeholderClassName="pub-card__img"
                  />
                  <div className="pub-card__content">
                    <h3 className="pub-card__title">{book.title}</h3>
                    {book.link ? (
                      <a href={book.link} className="pub-card__cta" target="_blank" rel="noreferrer">
                        {book.cta || "Details"}
                      </a>
                    ) : (
                      <span className="pub-card__meta">Archive reference</span>
                    )}
                    {book.secondaryLinks?.length ? (
                      <div className="pub-card__links">
                        {book.secondaryLinks.map((link) => (
                          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
                ))
              ) : (
                <p className="pub-empty">No books or field guides have been added yet.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pub-press news-section">
        <div className="pub-section-inner news-section__inner">
          <h2 className="pub-section-heading">In the press</h2>
          <p className="pub-press__intro">
            Our Director, Mahesh Pandya, writes a weekly column, “Paryavaran Mitra”, in the Gujarati daily
            Navgujarat Samay.
          </p>
          {pressItems.length ? (
            <div className="news-list">
              {pressItems.map((item) => (
                <NewsItem key={item.id || item.slug} item={item} />
              ))}
            </div>
          ) : (
            <p className="pub-empty">No press items have been added yet.</p>
          )}
        </div>
      </section>
    </main>
  );
}
