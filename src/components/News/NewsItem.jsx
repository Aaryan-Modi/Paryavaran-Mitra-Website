import { formatNewsDate, isExternal } from "../../lib/useNews"
import "./NewsItem.css"

export default function NewsItem({ item, headingLevel = 3 }) {
  const external = isExternal(item.link)
  const Heading = headingLevel === 2 ? "h2" : "h3"
  return (
    <article className="news-item">
      <time className="news-item__date" dateTime={item.published_on}>
        {formatNewsDate(item.published_on)}
      </time>
      <div className="news-item__body">
        {item.image_url ? <img className="news-item__img" src={item.image_url} alt="" loading="lazy" /> : null}
        <Heading className="news-item__title">{item.title}</Heading>
        {item.summary ? <p className="news-item__summary">{item.summary}</p> : null}
        <div className="news-item__meta">
          {item.category === "press" ? <span className="news-item__tag">In the press</span> : null}
          {item.source ? <span className="news-item__source">{item.source}</span> : null}
          {item.link ? (
            <a
              className="news-item__link"
              href={item.link}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {item.link.includes("youtube.com") ? "Watch" : "Read more"}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
