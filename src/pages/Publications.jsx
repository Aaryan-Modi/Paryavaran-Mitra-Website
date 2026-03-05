import { useState, useMemo } from "react";
import "./Publications.css";

const NEW_PUBLICATIONS = [
  { id: "pub-1", title: "Fantastic Grains: The Future of Food and Agriculture" },
  { id: "pub-2", title: "Dariya Kinara na Udyogo ne Lagta Kayda", author: "Mahesh Pandya & Kinnari Shah" },
  { id: "pub-3", title: "Paryavaraniy Kayda ni Saral Samjooti", author: "Paryavaran Mitra team" },
  { id: "pub-4", title: "Pa Paryavaran no Pa Part II", author: "Prof. J. N. Joshi" },
  { id: "pub-5", title: "Panchayat ni Paryavaran Pothi", author: "Vipin Makwana" },
  { id: "pub-6", title: "Paryavaran Mitra na Sankalit Ansho (1998 – 2005)" },
  { id: "pub-7", title: "Environmental Public Hearing", author: "Mahesh Pandya" },
  { id: "pub-8", title: "Bharat ane Global Warming (Booklet)" },
  { id: "pub-9", title: "Access to environmental justice in India (Toolkit)" },
  { id: "pub-10", title: "સર્વસમાવેશક પુનઃપ્રાપ્તિની દિશામાં: અનૌપચારિક રિસાયકલર્સ સાથે ભાગીદારી કરવાના સામાજિક, પર્યાવરણીય અને આર્થિક લાભો" },
  { id: "pub-11", title: "પ્લાસ્ટિક વેસ્ટ મેનેજમેન્ટ નિયમો અન્વયે સ્થાનિક સંસ્થાઓ તેમજ પ્લાસ્ટિક પ્રોડ્યુસર્સની જવાબદારીઓ" },
];

const MOCK_BOOKS = NEW_PUBLICATIONS.map((pub, i) => ({
  id: pub.id,
  title: pub.title,
  blurb: pub.author ? `By ${pub.author}` : "Paryavaran Mitra Publication",
  cover: `https://placehold.co/400x600/3A5A40/F0EBE1?text=Book+${i + 1}`,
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
              Since its inception, Paryavaran Mitra has been actively engaged in
              environmental awareness and action. We publish books sharing our experiences and insights on environmental protection and industrial pollution.
            </p>
            <p>
              Our newsletter, "Paryavaran Mitra," has completed over 227 issues, covering policy developments and key environmental concerns, continuing to receive encouraging feedback from readers globally.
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
                “Paryavaran Mitra” is a bi-monthly publication dedicated to critical
                environmental issues, policy updates, and grassroots perspectives. Each issue
                reflects our ongoing commitment to informed dialogue and sustainable action.
              </p>
              <p className="pub-mag-highlight__desc" style={{ marginTop: '0.5rem', fontStyle: 'italic', fontWeight: 'bold' }}>
                Support this initiative with a contribution of ₹250 per copy to help us expand our outreach!
              </p>
              <button className="pub-card__cta">Contribute & Subscribe</button>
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
