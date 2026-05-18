import { useEffect, useState, useMemo } from "react";
import PageHero from "../components/PageHero/PageHero";
import { supabase } from "../lib/supabase";
import "./Publications.css";

const publicationCovers = {
  millets: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/book-237x300-1.png",
  coastal: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/1-228x300.png",
  law: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/2-219x300.png",
  terminology: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/book-237x300.png",
  panchayat: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/p3-1-206x300.png",
  compilation: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/p4-219x300.png",
  hearing: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/p5-250x300.png",
  justice: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/p6-230x300.png",
  gaia: "https://paryavaranmitra.org.in/wp-content/uploads/2025/03/gaia-213x300.jpg",
};

const PUBLICATIONS = [
  {
    id: "pub-1",
    title: "Fantastic Grains: The Future of Food and Agriculture",
    blurb: "A booklet on millets, food systems, and low-input agriculture.",
    cover: publicationCovers.millets,
    link: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/Millets-Gujarati-booklet.pdf",
    cta: "Read PDF",
    price: "Free PDF",
  },
  {
    id: "pub-2",
    title: "Dariya Kinara na Udyogo ne Lagta Kayda",
    author: "Mahesh Pandya & Kinnari Shah",
    blurb: "Coastal Regulation Zone and Special Economic Zone issues with case studies.",
    cover: publicationCovers.coastal,
    price: "Gujarati: Rs. 50/-",
  },
  {
    id: "pub-3",
    title: "Paryavaraniy Kayda ni Saral Samjooti",
    author: "Paryavaran Mitra team",
    blurb: "Environmental law explained in a simple question-answer format.",
    cover: publicationCovers.law,
    price: "Gujarati: Rs. 50/-",
  },
  {
    id: "pub-4",
    title: "Pa Paryavaran no Pa Part II",
    author: "Prof. J. N. Joshi",
    blurb: "Simple explanations of environment and pollution terminology.",
    cover: publicationCovers.terminology,
    price: "Old edition: Rs. 30/-; revised edition: Rs. 50/-",
  },
  {
    id: "pub-5",
    title: "Panchayat ni Paryavaran Pothi",
    author: "Vipin Makwana",
    blurb: "Environmental law, case studies, and village-level conservation guidance for panchayats.",
    cover: publicationCovers.panchayat,
    price: "Gujarati: Rs. 50/-",
  },
  {
    id: "pub-6",
    title: "Paryavaran Mitra na Sankalit Ansho (1998-2005)",
    blurb: "Compilation of articles from Paryavaran Mitra issues from 1998 to 2005.",
    cover: publicationCovers.compilation,
    price: "Gujarati: Rs. 200/-",
  },
  {
    id: "pub-7",
    title: "Environmental Public Hearing",
    author: "Mahesh Pandya",
    blurb: "A guide to Environmental Public Hearing in English and Gujarati.",
    cover: publicationCovers.hearing,
    price: "English: Rs. 75/-; Gujarati: Rs. 30/-",
  },
  {
    id: "pub-8",
    title: "Access to Environmental Justice in India Through the Courts",
    blurb: "Toolkit in English, Hindi, and Gujarati for communities, NGOs, para-legals, and citizens.",
    cover: publicationCovers.justice,
    link: "https://paryavaranmitra.org.in/wp-content/uploads/2020/02/English-Toolkit.pdf",
    cta: "English Toolkit",
    price: "Free PDF",
    secondaryLinks: [
      { label: "Gujarati Toolkit", href: "https://paryavaranmitra.org.in/wp-content/uploads/2020/02/Gujarati-Toolkit.pdf" },
      { label: "Hindi Toolkit", href: "https://paryavaranmitra.org.in/wp-content/uploads/2020/02/Hindi-Toolkit.pdf" },
    ],
  },
  {
    id: "pub-9",
    title: "Bharat ane Global Warming",
    blurb: "Gujarati booklet on global warming for students, teachers, youth, and activists.",
    cover: publicationCovers.gaia,
    price: "Price not listed",
  },
  {
    id: "pub-10",
    title: "Inclusive Recovery with Informal Recyclers",
    blurb: "Gujarati publication on social, environmental, and economic benefits of working with informal recyclers.",
    cover: publicationCovers.compilation,
    price: "Free PDF",
  },
  {
    id: "pub-11",
    title: "Plastic Waste Management Rules: Responsibilities of Local Bodies and Producers",
    blurb: "Gujarati guidance on plastic waste management rules and public responsibilities.",
    cover: publicationCovers.law,
    price: "Free PDF",
  },
];

const MAGAZINE_ISSUES = [
  { id: "mag-2024-11", title: "Paryavaran Mitra Nov-Dec 2024", year: 2024, month: "November-December", href: "https://paryavaranmitra.org.in/wp-content/uploads/2025/06/Nov-Dec-2024.pdf" },
  { id: "mag-2024-09", title: "Paryavaran Mitra Sept-Oct 2024", year: 2024, month: "September-October", href: "https://paryavaranmitra.org.in/wp-content/uploads/2025/06/Sept-Oct-2024.pdf" },
  { id: "mag-2024-05", title: "Paryavaran Mitra May-June 2024", year: 2024, month: "May-June", href: "https://paryavaranmitra.org.in/wp-content/uploads/2025/06/May-June-2024-2.pdf" },
  { id: "mag-2024-03", title: "Paryavaran Mitra Mar-Apr 2024", year: 2024, month: "March-April", href: "https://paryavaranmitra.org.in/wp-content/uploads/2025/06/March-April-2024-3.pdf" },
  { id: "mag-2024-01", title: "Paryavaran Mitra Jan-Feb 2024", year: 2024, month: "January-February", href: "https://paryavaranmitra.org.in/wp-content/uploads/2025/06/Jan-Feb-2024-3.pdf" },
  { id: "mag-2022-11", title: "Paryavaran Mitra Nov-Dec 2022", year: 2022, month: "November-December", href: "https://paryavaranmitra.org.in/wp-content/uploads/2023/02/Nov-Dec-2022-1.pdf" },
  { id: "mag-2022-09", title: "Paryavaran Mitra Sept-Oct 2022", year: 2022, month: "September-October", href: "https://paryavaranmitra.org.in/wp-content/uploads/2023/02/Sept-Oct-2022.pdf" },
  { id: "mag-2022-07", title: "Paryavaran Mitra July-August 2022", year: 2022, month: "July-August", href: "https://paryavaranmitra.org.in/wp-content/uploads/2022/11/PM-July-August-2022.pdf" },
  { id: "mag-2022-05", title: "Paryavaran Mitra May-June 2022", year: 2022, month: "May-June", href: "https://paryavaranmitra.org.in/wp-content/uploads/2022/11/PM-May-June-2022.pdf" },
  { id: "mag-2022-03", title: "Paryavaran Mitra Mar-Apr 2022", year: 2022, month: "March-April", href: "https://paryavaranmitra.org.in/wp-content/uploads/2022/05/March-April-2022.pdf" },
  { id: "mag-2022-01", title: "Paryavaran Mitra Jan-Feb 2022", year: 2022, month: "January-February", href: "https://paryavaranmitra.org.in/wp-content/uploads/2022/05/Jan-Feb-2022.pdf" },
  { id: "mag-2021-11", title: "Paryavaran Mitra Nov-Dec 2021", year: 2021, month: "November-December", href: "https://paryavaranmitra.org.in/wp-content/uploads/2022/03/PM-Nov-Dec-2021.pdf" },
  { id: "mag-2021-09", title: "Paryavaran Mitra Sept-Oct 2021", year: 2021, month: "September-October", href: "https://paryavaranmitra.org.in/wp-content/uploads/2022/03/PM-Sept-Oct-2021.pdf" },
  { id: "mag-2021-07", title: "Paryavaran Mitra July-August 2021", year: 2021, month: "July-August", href: "https://paryavaranmitra.org.in/wp-content/uploads/2021/09/PM-magazine-July-August-2021.pdf" },
  { id: "mag-2021-05", title: "Paryavaran Mitra May-June 2021", year: 2021, month: "May-June", href: "https://paryavaranmitra.org.in/wp-content/uploads/2021/07/PM-May-June-2021.pdf" },
  { id: "mag-2021-03", title: "Paryavaran Mitra Mar-Apr 2021", year: 2021, month: "March-April", href: "https://paryavaranmitra.org.in/wp-content/uploads/2021/04/PM-March-April-2021.pdf" },
  { id: "mag-2021-01", title: "Paryavaran Mitra Jan-Feb 2021", year: 2021, month: "January-February", href: "https://paryavaranmitra.org.in/wp-content/uploads/2021/04/PM-Jan-Feb-2021.pdf" },
  { id: "mag-2020-11", title: "Paryavaran Mitra Magazine Nov-Dec 2020", year: 2020, month: "November-December", href: "https://paryavaranmitra.org.in/wp-content/uploads/2021/01/ParyavaranMitra-November-December-2020.pdf" },
  { id: "mag-2020-09", title: "Paryavaran Mitra Sept-Oct 2020", year: 2020, month: "September-October", href: "https://paryavaranmitra.org.in/wp-content/uploads/2021/01/ParyavaranMitra-Sept-Oct2020.pdf" },
  { id: "mag-2020-07", title: "Paryavaran Mitra July-August 2020", year: 2020, month: "July-August", href: "https://paryavaranmitra.org.in/wp-content/uploads/2020/09/PM-July-August-2020-1.pdf" },
  { id: "mag-2020-06", title: "Paryavaran Mitra June 2020", year: 2020, month: "June", href: "https://paryavaranmitra.org.in/wp-content/uploads/2020/09/PM-magazine-June-2020.pdf" },
  { id: "mag-2020-05", title: "Paryavaran Mitra May 2020", year: 2020, month: "May", href: "https://paryavaranmitra.org.in/wp-content/uploads/2020/09/ParyavaranMitra-May-2020.pdf" },
  { id: "mag-2020-03", title: "Paryavaran Mitra Mar-Apr 2020", year: 2020, month: "March-April", href: "https://paryavaranmitra.org.in/wp-content/uploads/2020/05/PM-March-April-2020.pdf" },
  { id: "mag-2020-01", title: "Paryavaran Mitra Jan-Feb 2020", year: 2020, month: "January-February", href: "https://paryavaranmitra.org.in/wp-content/uploads/2020/05/PM-January-February-2020.pdf" },
  { id: "mag-2019-11", title: "Paryavaran Mitra Nov-Dec 2019", year: 2019, month: "November-December", href: "https://paryavaranmitra.org.in/wp-content/uploads/2020/02/PM-November-December-2019.pdf" },
  { id: "mag-2019-09", title: "Paryavaran Mitra Sept-Oct 2019", year: 2019, month: "September-October", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/11/ParyavaranMitra-SeptemberOctober2019.pdf" },
  { id: "mag-2019-07", title: "Paryavaran Mitra July-August 2019", year: 2019, month: "July-August", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/11/Paryavaran-Mitra-JULY_AUGUST-2019.pdf" },
  { id: "mag-2019-05", title: "Paryavaran Mitra May-June 2019", year: 2019, month: "May-June", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-May-June-2019.pdf" },
  { id: "mag-2019-03", title: "Paryavaran Mitra Mar-Apr 2019", year: 2019, month: "March-April", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-March-April-2019.pdf" },
  { id: "mag-2019-01", title: "Paryavaran Mitra Jan-Feb 2019", year: 2019, month: "January-February", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-Jan-Feb-2019.pdf" },
  { id: "mag-2018-11", title: "Paryavaran Mitra Nov-Dec 2018", year: 2018, month: "November-December", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-Nov-Dec-2018.pdf" },
  { id: "mag-2018-09", title: "Paryavaran Mitra Sept-Oct 2018", year: 2018, month: "September-October", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-Sept-Oct-2018.pdf" },
  { id: "mag-2018-07", title: "Paryavaran Mitra July-August 2018", year: 2018, month: "July-August", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-Jul-Aug-2018.pdf" },
  { id: "mag-2018-05", title: "Paryavaran Mitra May-June 2018", year: 2018, month: "May-June", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-May-Jun-2018.pdf" },
  { id: "mag-2018-03", title: "Paryavaran Mitra Mar-Apr 2018", year: 2018, month: "March-April", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-Mar-Apr-2018.pdf" },
  { id: "mag-2018-01", title: "Paryavaran Mitra Jan-Feb 2018", year: 2018, month: "January-February", href: "https://paryavaranmitra.org.in/wp-content/uploads/2019/09/ParyavaranMitra-Jan-Feb-2018.pdf" },
].map((issue) => ({
  ...issue,
  cover: publicationCovers.hearing,
}));

const YEARS = [...new Set(MAGAZINE_ISSUES.map((issue) => issue.year))];
const MONTHS = [...new Set(MAGAZINE_ISSUES.map((issue) => issue.month))];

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

const galleryItems = [
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/01.jpg", label: "Field documentation" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/02.jpg", label: "Community engagement" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/03-610x380-1.jpg", label: "Programme archive" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/04-610x380-1.jpg", label: "Environmental awareness" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/05.jpg", label: "Public work" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/06.jpg", label: "Training and meetings" },
];

export default function Publications() {
  const [publications, setPublications] = useState(PUBLICATIONS);
  const [magazines, setMagazines] = useState(MAGAZINE_ISSUES);
  const [dbNotice, setDbNotice] = useState("");

  const years = useMemo(
    () => [...new Set(magazines.map((issue) => issue.year).filter(Boolean))],
    [magazines],
  );
  const months = useMemo(
    () => [...new Set(magazines.map((issue) => issue.month).filter(Boolean))],
    [magazines],
  );
  const latestMagazine = magazines[0];
  const [filterYear, setFilterYear] = useState(YEARS[0]);
  const [filterMonth, setFilterMonth] = useState("");

  useEffect(() => {
    let isCurrent = true

    async function fetchPublications() {
      if (!supabase) return

      const { data, error } = await supabase
        .from("publications")
        .select("id,type,title,year,month,cover_url,pdf_url,description,created_at")
        .order("year", { ascending: false, nullsFirst: false })
        .order("month", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false })

      if (!isCurrent) return

      if (error) {
        setDbNotice("Showing local publication archive because the database query failed.")
        return
      }

      if (!data?.length) return

      const dbBooks = data
        .filter((item) => item.type === "book" || item.type === "archive")
        .map((item, index) => ({
          id: item.id,
          title: item.title,
          blurb: item.description || "Paryavaran Mitra publication.",
          cover: item.cover_url || PUBLICATIONS[index % PUBLICATIONS.length]?.cover || publicationCovers.hearing,
          link: item.pdf_url || "",
          cta: item.pdf_url ? "Read PDF" : "Details",
          price: item.pdf_url ? "Free PDF" : "Price not listed",
        }))

      const dbMagazines = data
        .filter((item) => item.type === "magazine" || item.type === "newsletter")
        .map((item) => ({
          id: item.id,
          title: item.title,
          year: item.year,
          month: monthName(item.month),
          href: item.pdf_url,
          cover: item.cover_url || publicationCovers.hearing,
        }))
        .filter((item) => item.href)

      if (dbBooks.length) setPublications(dbBooks)
      if (dbMagazines.length) {
        setMagazines(dbMagazines)
        setFilterYear(dbMagazines[0].year)
      }
      setDbNotice("")
    }

    fetchPublications()

    return () => {
      isCurrent = false
    }
  }, [])

  const filteredMagazines = useMemo(() => {
    return magazines.filter(
      (m) =>
        m.year === filterYear &&
        (filterMonth === "" || m.month === filterMonth),
    );
  }, [magazines, filterYear, filterMonth]);

  return (
    <main className="pub-page">
      <PageHero
        eyebrow="Knowledge & Advocacy"
        title="Our Publications"
        subtitle="Books, toolkits, and the bi-monthly Paryavaran Mitra magazine for environmental education, law, policy, and public awareness."
        bgImage="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1920"
      />

      <section className="pub-magazines">
        <div className="pub-section-inner">
          <h2 className="pub-section-heading">Bi-monthly Magazine Archive</h2>
          {dbNotice && <p className="pub-empty">{dbNotice}</p>}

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
                Paryavaran Mitra is a bi-monthly publication covering policy
                changes in environmental legislation, current environmental
                issues, grassroots perspectives, and public-interest updates.
              </p>
              <p className="pub-mag-highlight__desc" style={{ marginTop: "0.5rem", fontStyle: "italic", fontWeight: "bold" }}>
                The magazine has completed 227 issues and reaches around 1400
                readers across government agencies, NGOs, academic institutions,
                libraries, experts, and citizens.
              </p>
              <a className="pub-card__cta" href={latestMagazine.href} target="_blank" rel="noreferrer">
                Read latest issue
              </a>
            </div>
          </div>

          <div className="pub-archive-filter">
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

            <div className="pub-archive-results">
              {filteredMagazines.length > 0 ? (
                filteredMagazines.map((mag) => (
                  <a
                    key={mag.id}
                    className="pub-archive-item"
                    href={mag.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={mag.cover}
                      alt={mag.title}
                      className="pub-archive-item__img"
                      loading="lazy"
                    />
                    <div className="pub-archive-item__title">{mag.title}</div>
                  </a>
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

      <section className="pub-books">
        <div className="pub-section-inner">
          <h2 className="pub-section-heading">Books & Field Guides</h2>

          <div
            className="pub-books__scroll-area"
            tabIndex="0"
            aria-label="Books scroll area"
          >
            <div className="pub-books__grid">
              {publications.map((book) => (
                <div key={book.id} className="pub-card">
                  <img
                    src={book.cover}
                    alt={`Cover for ${book.title}`}
                    className="pub-card__img"
                    loading="lazy"
                  />
                  <div className="pub-card__content">
                    <h3 className="pub-card__title">{book.title}</h3>
                    <p className="pub-card__blurb">
                      {book.author ? `By ${book.author}. ${book.blurb}` : book.blurb}
                    </p>
                    {book.link ? (
                      <a href={book.link} className="pub-card__cta" target="_blank" rel="noreferrer">
                        {book.cta || "Details"}
                      </a>
                    ) : (
                      <span className="pub-card__meta">Archive reference</span>
                    )}
                    <span className="pub-card__meta">{book.price || "Price not listed"}</span>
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
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pub-media">
        <div className="pub-section-inner">
          <h2 className="pub-section-heading">Gallery & Media Assets</h2>
          <div className="pub-gallery">
            {galleryItems.map((item) => (
              <a className="pub-gallery__item" href={item.src} target="_blank" rel="noreferrer" key={item.src}>
                <img src={item.src} alt={item.label} loading="lazy" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <a
            className="pub-media__video"
            href="https://paryavaranmitra.org.in/wp-content/uploads/2025/03/2024-11-25.mp4"
            target="_blank"
            rel="noreferrer"
          >
            Open archived media video
          </a>
        </div>
      </section>
    </main>
  );
}
