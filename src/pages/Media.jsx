import PageHero from "../components/PageHero/PageHero";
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

export default function Media() {
  return (
    <main className="media-page">
      <PageHero
        eyebrow="Archive"
        title="Media & Gallery"
        subtitle="Photographs and media assets migrated from Paryavaran Mitra's original public archive."
        bgImage="https://paryavaranmitra.org.in/wp-content/uploads/2024/07/01.jpg"
      />

      <section className="media-gallery-section">
        <div className="media-container">
          <div className="media-gallery">
            {galleryItems.map((item) => (
              <a className="media-gallery__item" href={item.src} target="_blank" rel="noreferrer" key={item.src}>
                <img src={item.src} alt={item.label} loading="lazy" />
                <span>{item.label}</span>
              </a>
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
    </main>
  );
}
