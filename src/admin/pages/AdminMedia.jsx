import { useState, useEffect } from "react";
import { UploadCloud, Trash2, Image as ImageIcon } from "lucide-react";
import { supabase } from "../../lib/supabase";
import "./AdminMedia.css";

const MAX_WIDTH = 1400;
const WEBP_QUALITY = 0.8;

// Client-side image compression to WebP
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > MAX_WIDTH) {
          height = Math.round((height * MAX_WIDTH) / width);
          width = MAX_WIDTH;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Canvas to Blob failed"));
              return;
            }
            // Replace extension with .webp
            const newName = file.name.replace(/\.[^/.]+$/, "") + ".webp";
            const newFile = new File([blob], newName, {
              type: "image/webp",
              lastModified: Date.now(),
            });
            resolve(newFile);
          },
          "image/webp",
          WEBP_QUALITY
        );
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

export default function AdminMedia() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadingFiles, setUploadingFiles] = useState([]); // { name, status }

  useEffect(() => {
    fetchMedia();
  }, []);

  async function fetchMedia() {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("media_items")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (!error && data) {
      setItems(data);
    }
    setLoading(false);
  }

  async function handleFileSelect(e) {
    if (!supabase) return;
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    // Add to uploading list
    const newUploads = files.map((f) => ({ name: f.name, status: "Compressing..." }));
    setUploadingFiles((prev) => [...prev, ...newUploads]);

    for (let i = 0; i < files.length; i++) {
      const originalFile = files[i];
      try {
        // 1. Compress
        setUploadingFiles((prev) =>
          prev.map((uf) =>
            uf.name === originalFile.name ? { ...uf, status: "Uploading..." } : uf
          )
        );
        const webpFile = await compressImage(originalFile);

        // 2. Upload to Storage
        const filePath = `${Date.now()}-${webpFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from("media")
          .upload(filePath, webpFile, {
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) throw uploadError;

        // 3. Get Public URL
        const { data: publicUrlData } = supabase.storage
          .from("media")
          .getPublicUrl(filePath);

        // 4. Save to Database
        const { error: dbError } = await supabase.from("media_items").insert({
          src: publicUrlData.publicUrl,
          filename: webpFile.name,
          label: "Uploaded Image",
          sort_order: 99,
        });

        if (dbError) throw dbError;

        setUploadingFiles((prev) =>
          prev.map((uf) =>
            uf.name === originalFile.name ? { ...uf, status: "Done" } : uf
          )
        );
      } catch (error) {
        console.error("Upload error:", error);
        setUploadingFiles((prev) =>
          prev.map((uf) =>
            uf.name === originalFile.name ? { ...uf, status: "Error" } : uf
          )
        );
      }
    }

    // Refresh list and clear done uploads
    await fetchMedia();
    setTimeout(() => {
      setUploadingFiles((prev) => prev.filter((uf) => uf.status !== "Done"));
    }, 3000);
  }

  async function handleDelete(id, src) {
    if (!supabase || !window.confirm("Are you sure you want to delete this image?")) return;

    // 1. Delete from DB
    await supabase.from("media_items").delete().eq("id", id);

    // 2. Delete from Storage (if it's a Supabase storage URL)
    if (src.includes("/storage/v1/object/public/media/")) {
      const filePath = src.split("/storage/v1/object/public/media/")[1];
      if (filePath) {
        await supabase.storage.from("media").remove([filePath]);
      }
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="admin-media-manager">
      <div className="admin-media-header">
        <div>
          <h1>Media Manager</h1>
          <p>Upload images. They are automatically compressed to save space.</p>
        </div>
      </div>

      <div className="media-upload-zone">
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          title="Click to upload images"
        />
        <div className="media-upload-content">
          <UploadCloud size={48} strokeWidth={1} />
          <p>Click or drag images to upload</p>
          <span>JPEG, PNG, HEIC. Auto-converted to WebP.</span>
        </div>
      </div>

      {uploadingFiles.length > 0 && (
        <div className="media-uploading">
          {uploadingFiles.map((file, i) => (
            <div key={i} className="media-uploading__item">
              <span>{file.name}</span>
              {file.status === "Done" ? (
                <span style={{ color: "var(--green-deep)" }}>Done</span>
              ) : file.status === "Error" ? (
                <span style={{ color: "red" }}>Error</span>
              ) : (
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <span>{file.status}</span>
                  <div className="media-uploading__spinner"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {loading ? (
        <p>Loading media...</p>
      ) : items.length === 0 ? (
        <div className="admin-media-empty">
          <ImageIcon size={48} strokeWidth={1} style={{ marginBottom: "1rem" }} />
          <p>No media found. Upload some images above.</p>
        </div>
      ) : (
        <div className="admin-media-grid">
          {items.map((item) => (
            <div key={item.id} className="admin-media-card">
              <div className="admin-media-card__img-wrap">
                <img src={item.src} alt={item.label} loading="lazy" />
                <div className="admin-media-card__actions">
                  <button
                    className="admin-media-btn-delete"
                    onClick={() => handleDelete(item.id, item.src)}
                    title="Delete image"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="admin-media-card__info">
                <span className="admin-media-card__label" title={item.label}>
                  {item.label}
                </span>
                {item.filename && (
                  <span className="admin-media-card__filename" title={item.filename}>
                    {item.filename}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
