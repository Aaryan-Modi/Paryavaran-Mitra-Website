import { useState, useMemo } from "react";
import "./Publications.css";

const MOCK_BOOKS = Array.from({ length: 12 }).map((_, i) => ({
  id: `book-${i}`,
  title: `Environmental Studies Part ${i + 1}`,
  blurb: `A comprehensive guide covering local ecosystems, water management, and sustainable practices tailored for secondary education.`,
  cover: `https://placehold.co/400x600/3A5A40/F0EBE1?text=Book+Cover+${i + 1}`,
  link: "#",
}));

// Generates last 10 years
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 10 }).map((_, i) => currentYear - i);
const MONTHS = [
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

const MOCK_MAGAZINES = YEARS.flatMap((y) =>
  Object.keys(MONTHS)
    .slice(0, 3)
    .map((mIdx) => ({
      id: `mag-${y}-${mIdx}`,
      title: `Paryavaran Patrika - ${MONTHS[mIdx]} ${y}`,
      cover: `https://placehold.co/300x400/588157/FAF9F6?text=Magazine+${MONTHS[mIdx]}+${y}`,
      year: y,
      month: MONTHS[mIdx],
    })),
);

export default function Publications() {
  const latestMagazine = MOCK_MAGAZINES[0]; // Just picking the first one as latest

  const [filterYear, setFilterYear] = useState(currentYear);
  const [filterMonth, setFilterMonth] = useState("");

  const filteredMagazines = useMemo(() => {
    return MOCK_MAGAZINES.filter(
      (m) =>
        m.year === filterYear &&
        (filterMonth === "" || m.month === filterMonth),
    );
  }, [filterYear, filterMonth]);

  return (
    <main className="pub-page">
      <section className="pub-hero">
        <div className="pub-hero__inner">
          <h1 className="pub-hero__title">Our Publications</h1>
          <p className="pub-hero__subtitle">
            Decades of research and field experience, documented for educators,
            students, and citizens.
          </p>
          <div className="pub-hero__intro">
            <p>
              Paryavaran Mitra's publishing wing has been active for over two
              decades, producing contextualized learning materials that bridge
              the gap between complex ecological concepts and classroom reality.
              Our books are currently used in over 300 schools.
            </p>
            <p>
              From field guides on local biodiversity to comprehensive syllabus
              companions, our materials are designed to be tactile, accessible,
              and deeply rooted in the Indian environmental context.
            </p>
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
              {MOCK_BOOKS.map((book) => (
                <div key={book.id} className="pub-card">
                  <img
                    src={book.cover}
                    alt={`Cover for ${book.title}`}
                    className="pub-card__img"
                    loading="lazy"
                  />
                  <div className="pub-card__content">
                    <h3 className="pub-card__title">{book.title}</h3>
                    <p className="pub-card__blurb">{book.blurb}</p>
                    <a href={book.link} className="pub-card__cta">
                      Purchase
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pub-magazines">
        <div className="pub-section-inner">
          <h2 className="pub-section-heading">Monthly Magazine Archive</h2>

          {/* Latest Magazine Highlight */}
          <div className="pub-mag-highlight">
            <div className="pub-mag-highlight__img-wrap">
              <img
                src={latestMagazine.cover}
                alt={latestMagazine.title}
                className="pub-mag-highlight__img"
              />
            </div>
            <div className="pub-mag-highlight__info">
              <span className="pub-mag-badge">Latest Issue</span>
              <h3 className="pub-mag-highlight__title">
                {latestMagazine.title}
              </h3>
              <p className="pub-mag-highlight__desc">
                In this month's issue, we dive into the shifting rainfall
                patterns affecting dryland agriculture in Maharashtra, and
                explore simple water-harvesting models schools can build over
                the summer.
              </p>
              <button className="pub-card__cta">Read Now</button>
            </div>
          </div>

          {/* Archive Filter */}
          <div className="pub-archive-filter">
            <div className="pub-filter-controls">
              <div className="pub-filter-group">
                <label htmlFor="year-slider">Select Year: {filterYear}</label>
                <input
                  type="range"
                  id="year-slider"
                  min={YEARS[YEARS.length - 1]}
                  max={currentYear}
                  value={filterYear}
                  onChange={(e) => setFilterYear(parseInt(e.target.value))}
                  className="pub-slider"
                />
              </div>

              <div className="pub-filter-group">
                <label htmlFor="month-select">Month</label>
                <select
                  id="month-select"
                  value={filterMonth}
                  onChange={(e) => setFilterMonth(e.target.value)}
                  className="pub-select"
                >
                  <option value="">All Months</option>
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pub-archive-results">
              {filteredMagazines.length > 0 ? (
                filteredMagazines.map((mag) => (
                  <div key={mag.id} className="pub-archive-item">
                    <img
                      src={mag.cover}
                      alt={mag.title}
                      className="pub-archive-item__img"
                      loading="lazy"
                    />
                    <div className="pub-archive-item__title">{mag.title}</div>
                  </div>
                ))
              ) : (
                <p className="pub-empty">
                  No magazines found for this selection.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
