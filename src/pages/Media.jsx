import { useState, useEffect, useCallback } from "react";
import PageHero from "../components/PageHero/PageHero";
import SEO from "../components/SEO/SEO";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "./Media.css";

const galleryItems = [
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/01.jpg", label: "Field documentation" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/02.jpg", label: "Community engagement" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/03-610x380-1.jpg", label: "Programme archive" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/04-610x380-1.jpg", label: "Environmental awareness" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/05.jpg", label: "Public work" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/06.jpg", label: "Training and meetings" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/07-610x380-1.jpg", label: "Community programme" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/08-610x380-1.jpg", label: "Environmental event" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/09-610x380-1.jpg", label: "Campaign archive" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/10-610x380-1.jpg", label: "Field archive" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/11-610x380-1.jpg", label: "Awareness archive" },
  { src: "https://paryavaranmitra.org.in/wp-content/uploads/2024/07/12-610x380-1.jpg", label: "Meeting archive" },
];

/* ---- Card-stack viewer ---- */
function ImageViewer({ startIndex, onClose }) {
  // stackOrder[0] is the top-visible card index into galleryItems
  const [stackOrder, setStackOrder] = useState(() => {
    const order = [];
    for (let i = 0; i < galleryItems.length; i++) {
      order.push((startIndex + i) % galleryItems.length);
    }
    return order;
  });

  const [animating, setAnimating] = useState(false);
  const [exitDir, setExitDir] = useState(null); // "next" | "prev"

  const goNext = useCallback(() => {
    if (animating) return;
    setExitDir("next");
    setAnimating(true);
    setTimeout(() => {
      setStackOrder((prev) => {
        const [top, ...rest] = prev;
        return [...rest, top];
      });
      setAnimating(false);
      setExitDir(null);
    }, 380);
  }, [animating]);

  const goPrev = useCallback(() => {
    if (animating) return;
    setExitDir("prev");
    setAnimating(true);
    setTimeout(() => {
      setStackOrder((prev) => {
        const last = prev[prev.length - 1];
        return [last, ...prev.slice(0, prev.length - 1)];
      });
      setAnimating(false);
      setExitDir(null);
    }, 380);
  }, [animating]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const visibleCount = Math.min(4, galleryItems.length);

  return (
    <div className="img-viewer" role="dialog" aria-modal="true" aria-label="Image viewer">
      <div className="img-viewer__backdrop" onClick={onClose} />

      <button className="img-viewer__close" onClick={onClose} aria-label="Close viewer">
        <X size={20} />
      </button>

      <div className="img-viewer__stage">
        {/* Render the top few cards as a visible stack */}
        {stackOrder.slice(0, visibleCount).reverse().map((itemIndex, displayPos) => {
          const isTop = displayPos === visibleCount - 1;
          const depth = visibleCount - 1 - displayPos; // 0 = top card
          const item = galleryItems[itemIndex];

          return (
            <div
              key={itemIndex}
              className={`img-viewer__card ${isTop && animating && exitDir === "next" ? "img-viewer__card--exit-next" : ""} ${isTop && animating && exitDir === "prev" ? "img-viewer__card--exit-prev" : ""}`}
              style={{
                "--depth": depth,
                zIndex: displayPos,
              }}
            >
              <img src={item.src} alt={item.label} />
              {isTop && (
                <div className="img-viewer__card-label">
                  <span>{item.label}</span>
                  <span className="img-viewer__card-counter">
                    {stackOrder.indexOf(itemIndex) + 1} / {galleryItems.length}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="img-viewer__controls">
        <button className="img-viewer__btn" onClick={goPrev} aria-label="Previous image">
          <ChevronLeft size={22} />
        </button>
        <div className="img-viewer__dots">
          {galleryItems.map((_, i) => (
            <span
              key={i}
              className={`img-viewer__dot ${stackOrder[0] === i ? "img-viewer__dot--active" : ""}`}
            />
          ))}
        </div>
        <button className="img-viewer__btn" onClick={goNext} aria-label="Next image">
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

export default function Media() {
  const [viewerIndex, setViewerIndex] = useState(null);

  return (
    <main className="media-page">
      <SEO
        title="Media & Gallery"
        description="Photographs and media from Paryavaran Mitra's field archive — public hearings, education programmes, and community events across Gujarat since 1997."
        path="/media"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Media", url: "/media" }]}
      />
      <PageHero
        eyebrow="Archive"
        title="Media & Gallery"
        subtitle="Photographs and media assets migrated from Paryavaran Mitra's original public archive."
        bgImage="https://paryavaranmitra.org.in/wp-content/uploads/2024/07/01.jpg"
      />

      <section className="media-gallery-section">
        <div className="media-container">
          <div className="media-gallery">
            {galleryItems.map((item, index) => (
              <button
                key={item.src}
                className="media-gallery__item"
                onClick={() => setViewerIndex(index)}
                aria-label={`View ${item.label}`}
              >
                <img src={item.src} alt={item.label} loading="lazy" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="media-video-card">
            <div>
              <span>Archived video</span>
              <h2>Media Video</h2>
              <p>
                Original uploaded media file from the NGO website archive.
              </p>
            </div>
            <a
              href="https://paryavaranmitra.org.in/wp-content/uploads/2025/03/2024-11-25.mp4"
              target="_blank"
              rel="noreferrer"
            >
              Open video
            </a>
          </div>
        </div>
      </section>

      {viewerIndex !== null && (
        <ImageViewer
          startIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </main>
  );
}
