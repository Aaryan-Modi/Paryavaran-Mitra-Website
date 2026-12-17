import { useState, useEffect, useCallback, useRef } from "react";
import PageHero from "../components/PageHero/PageHero";
import SEO from "../components/SEO/SEO";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { supabase } from "../lib/supabase";
import "./Media.css";

const fallbackGalleryItems = [
  { src: "/gallery/01-gallery.jpg", label: "Field documentation" },
  { src: "/gallery/02-gallery.jpg", label: "Community engagement" },
  { src: "/gallery/03-gallery.jpg", label: "Programme archive" },
  { src: "/gallery/04-gallery.jpg", label: "Environmental awareness" },
  { src: "/gallery/05-gallery.jpg", label: "Public work" },
  { src: "/gallery/06-gallery.jpg", label: "Training and meetings" },
  { src: "/gallery/07-gallery.jpg", label: "Community programme" },
  { src: "/gallery/08-gallery.jpg", label: "Environmental event" },
  { src: "/gallery/09-gallery.jpg", label: "Campaign archive" },
  { src: "/gallery/10-gallery.jpg", label: "Field archive" },
  { src: "/gallery/11-gallery.jpg", label: "Awareness archive" },
  { src: "/gallery/12-gallery.jpg", label: "Meeting archive" },
];

/* ---- Card-stack viewer ---- */
function ImageViewer({ items, startIndex, onClose }) {
  // stackOrder[0] is the top-visible card index into items
  const [stackOrder, setStackOrder] = useState(() => {
    const order = [];
    for (let i = 0; i < items.length; i++) {
      order.push((startIndex + i) % items.length);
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

  // Move focus into the dialog on open and give it back to the trigger on close.
  const closeBtnRef = useRef(null);
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, []);

  // Keep Tab inside the dialog.
  const dialogRef = useRef(null);
  const trapFocus = (e) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = dialogRef.current.querySelectorAll("button");
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const visibleCount = Math.min(4, items.length);

  return (
    <div
      className="img-viewer"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      ref={dialogRef}
      onKeyDown={trapFocus}
    >
      <div className="img-viewer__backdrop" onClick={onClose} />

      <button
        ref={closeBtnRef}
        className="img-viewer__close"
        onClick={onClose}
        aria-label="Close viewer"
      >
        <X size={20} />
      </button>

      <div className="img-viewer__stage">
        {/* Render the top few cards as a visible stack */}
        {stackOrder.slice(0, visibleCount).reverse().map((itemIndex, displayPos) => {
          const isTop = displayPos === visibleCount - 1;
          const depth = visibleCount - 1 - displayPos; // 0 = top card
          const item = items[itemIndex];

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
                    {/* The top card is always stackOrder[0]; show the photo's own position. */}
                    {itemIndex + 1} / {items.length}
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
          {items.map((_, i) => (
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
  const [galleryItems, setGalleryItems] = useState([]);

  useEffect(() => {
    async function fetchGallery() {
      if (!supabase) {
        setGalleryItems(fallbackGalleryItems);
        return;
      }
      const { data, error } = await supabase
        .from("media_items")
        .select("src, label")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        setGalleryItems(data);
      } else {
        setGalleryItems(fallbackGalleryItems);
      }
    }
    fetchGallery();
  }, []);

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
        subtitle="Photographs from Paryavaran Mitra's field work, programmes and events across Gujarat."
        bgImage={galleryItems[0]?.src || "/gallery/01-gallery.jpg"}
      />

      <section className="media-gallery-section">
        <div className="media-container">
          {galleryItems.length > 0 ? (
            <div className="media-gallery">
              {galleryItems.map((item, index) => (
                <button
                  key={item.src + index}
                  className="media-gallery__item"
                  onClick={() => setViewerIndex(index)}
                  aria-label={`View ${item.label}`}
                >
                  <img src={item.src} alt={item.label} loading="lazy" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          ) : (
            <p>Loading gallery...</p>
          )}

          {/* <div className="media-video-card">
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
          </div> */}
        </div>
      </section>

      {viewerIndex !== null && galleryItems.length > 0 && (
        <ImageViewer
          items={galleryItems}
          startIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </main>
  );
}
