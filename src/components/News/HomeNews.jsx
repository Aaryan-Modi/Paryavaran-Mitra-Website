import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import NewsItem from "./NewsItem"
import useNews from "../../lib/useNews"
import "./HomeNews.css"

// Ahmedabad Climate Action Week ends 24 Jan 2027 (IST); the notice hides itself after that.
const ACAW_ENDS = new Date("2027-01-25T00:00:00+05:30").getTime()
const SHOW_ACAW = Date.now() < ACAW_ENDS

export function AwardStrip() {
  return (
    <section className="award-strip" aria-label="Recognition and upcoming events">
      <div className="award-strip__inner">
        <p className="award-strip__line">
          <strong>Climate Change Award 2026-27:</strong> our Green Catalyst - Youth Leadership Programme was
          honoured by the Climate Change Department, Government of Gujarat, on 16 September 2026.{" "}
          <Link to="/news" className="award-strip__link">Read more</Link>
        </p>
        {SHOW_ACAW ? (
          <p className="award-strip__line award-strip__line--upcoming">
            <strong>Upcoming:</strong> meet us at Ahmedabad Climate Action Week, 22–24 January 2027, where we are
            Thematic Partner for Climate Wisdom.
          </p>
        ) : null}
      </div>
    </section>
  )
}

export default function HomeNews() {
  const items = useNews({ limit: 3 })
  if (!items.length) return null

  return (
    <section className="home-news" id="latest-news">
      <div className="home-news__inner">
        <div className="home-news__head">
          <span className="eyebrow-serif home-news__eyebrow">Latest</span>
          <h2 className="home-news__heading">News</h2>
        </div>
        <div className="home-news__list">
          {items.map((item) => (
            <NewsItem key={item.id || item.slug} item={item} />
          ))}
        </div>
        <Link to="/news" className="home-news__cta">
          All news
          <ArrowRight size={16} strokeWidth={1.7} />
        </Link>
      </div>
    </section>
  )
}
