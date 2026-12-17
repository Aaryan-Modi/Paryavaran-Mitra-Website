import PageHero from "../components/PageHero/PageHero"
import SEO from "../components/SEO/SEO"
import NewsItem from "../components/News/NewsItem"
import useNews from "../lib/useNews"
import "./News.css"

export default function News() {
  const items = useNews()

  return (
    <main className="news-page">
      <SEO
        title="News"
        description="Latest news from Paryavaran Mitra: awards, youth programmes, events, partnerships and press coverage."
        path="/news"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "News", url: "/news" }]}
      />
      <PageHero
        eyebrow="Updates"
        title="News"
        subtitle="Awards, events, partnerships and press, newest first."
        bgImage="/gallery/07-gallery.jpg"
        align="center"
      />

      <section className="news-section">
        <div className="news-section__inner">
          {items.length ? (
            <div className="news-list">
              {items.map((item) => (
                <NewsItem key={item.id || item.slug} item={item} headingLevel={2} />
              ))}
            </div>
          ) : (
            <p className="news-empty">No news yet.</p>
          )}
        </div>
      </section>
    </main>
  )
}
