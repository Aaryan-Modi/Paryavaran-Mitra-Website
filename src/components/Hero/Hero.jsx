import { Link } from "react-router-dom";
import "./Hero.css";

const images = [
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/01.jpg", alt: "Paryavaran Mitra media archive field documentation" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/02.jpg", alt: "Paryavaran Mitra community engagement" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/03-610x380-1.jpg", alt: "Paryavaran Mitra programme archive" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/04-610x380-1.jpg", alt: "Paryavaran Mitra environmental awareness activity" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/05.jpg", alt: "Paryavaran Mitra public programme" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/06.jpg", alt: "Paryavaran Mitra training and meeting" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/07-610x380-1.jpg", alt: "Paryavaran Mitra community programme" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/08-610x380-1.jpg", alt: "Paryavaran Mitra environmental event" },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Horizontal marquee filmstrip */}
      <div className="hero__filmstrip-wrap" aria-hidden="true">
        <div className="hero__filmstrip">
          {[...images, ...images].map((img, i) => (
            <div className="hero__film-frame" key={i}>
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="hero__content">
        <div className="hero__text-area">
          <span className="hero__eyebrow">Since 1997 · Gujarat</span>
          <h1 className="hero__title">
            Change grows where<br />
            understanding takes root.
          </h1>
          <p className="hero__tagline">
            Paryavaran Mitra is an environmental education organisation working
            alongside communities, schools, and policymakers to build an
            ecologically just future.
          </p>
          <div className="hero__ctas">
            <Link to="/about/thrust-areas" className="hero__btn hero__btn--primary">
              Explore Our Work
            </Link>
            <Link to="/donate" className="hero__btn hero__btn--secondary">
              Support Our Mission
            </Link>
          </div>
        </div>

        <div className="hero__aside">
          <div className="hero__stat-card">
            <span className="hero__stat-num">939<sup>+</sup></span>
            <span className="hero__stat-label">Public Hearings Monitored</span>
          </div>
          <div className="hero__stat-card">
            <span className="hero__stat-num">27</span>
            <span className="hero__stat-label">Years of Practice</span>
          </div>
          <div className="hero__stat-card hero__stat-card--accent">
            <span className="hero__stat-num">50k<sup>+</sup></span>
            <span className="hero__stat-label">Students Reached</span>
          </div>
        </div>
      </div>
    </section>
  );
}
