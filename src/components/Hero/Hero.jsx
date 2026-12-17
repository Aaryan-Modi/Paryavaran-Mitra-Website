import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "./Hero.css";

const fallbackImages = [
  { src: "/gallery/01-gallery.jpg", alt: "Paryavaran Mitra media archive field documentation" },
  { src: "/gallery/02-gallery.jpg", alt: "Paryavaran Mitra community engagement" },
  { src: "/gallery/03-gallery.jpg", alt: "Paryavaran Mitra programme archive" },
  { src: "/gallery/04-gallery.jpg", alt: "Paryavaran Mitra environmental awareness activity" },
];

export default function Hero() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    async function fetchImages() {
      if (!supabase) {
        setImages(fallbackImages);
        return;
      }
      const { data, error } = await supabase
        .from("media_items")
        .select("src, label")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        setImages(data.map(item => ({ src: item.src, alt: item.label })));
      } else {
        setImages(fallbackImages);
      }
    }
    fetchImages();
  }, []);

  return (
    <section className="hero" id="home">
      {/* Horizontal marquee filmstrip */}
      <div className="hero__filmstrip-wrap" aria-hidden="true">
        <div className="hero__filmstrip">
          {[...images, ...images].map((img, i) => (
            <div className="hero__film-frame" key={i}>
              {/* Decorative strip (aria-hidden). Only the first frames load up front. */}
              <img
                src={img.src}
                alt=""
                loading={i < 4 ? "eager" : "lazy"}
                decoding="async"
              />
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
            <span className="hero__title-accent">understanding</span> takes root.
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

        <div className="hero__logo-float" aria-hidden="true">
          <img src="/logo.png" alt="" className="hero__float-img" />
        </div>
      </div>
    </section>
  );
}
