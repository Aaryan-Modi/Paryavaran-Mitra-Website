import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export function useOpenings(type) {
  const [openings, setOpenings] = useState([]);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    async function fetchOpenings() {
      if (!supabase) return;

      setError("");

      const { data, error: fetchError } = await supabase
        .from("job_openings")
        .select("id,type,title,department,description,requirements,salary,stipend,deadline,is_active,created_at")
        .eq("type", type)
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (!isCurrent) return;

      if (fetchError) {
        setError(fetchError.message);
        setOpenings([]);
      } else {
        setOpenings(data || []);
      }

      setLoading(false);
    }

    fetchOpenings();

    return () => {
      isCurrent = false;
    };
  }, [type]);

  return { openings, loading, error };
}

export function useAllOpenings() {
  const [openings, setOpenings] = useState([]);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    let isCurrent = true;
    if (!supabase) return;

    supabase
      .from("job_openings")
      .select("id,type,title,department,description,deadline,is_active")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!isCurrent) return;
        setOpenings(data || []);
        setLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  return { openings, loading };
}

const RESUME_MAX_BYTES = 5 * 1024 * 1024;
const RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

// Uploads to the private "resumes" bucket (see migration 008) and returns the
// storage path. Admins open it through a short-lived signed URL.
async function uploadResume(file) {
  if (!supabase || !file || file.size === 0) return { path: "" };

  if (file.size > RESUME_MAX_BYTES) {
    return { error: { code: "resume_too_large", message: "Resume is larger than 5 MB." } };
  }
  if (file.type && !RESUME_TYPES.includes(file.type)) {
    return { error: { code: "resume_bad_type", message: "Resume must be a PDF or Word file." } };
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from("resumes")
    .upload(path, file, { upsert: false, contentType: file.type || undefined });

  if (error) {
    console.error("Resume upload failed:", error);
    return { error: { code: "resume_upload_failed", message: "Resume could not be uploaded." } };
  }

  return { path };
}

export async function submitApplication(formElement) {
  if (!supabase) {
    return { error: { message: "Supabase is not configured." } };
  }

  const formData = new FormData(formElement);
  const selectedOpening = String(formData.get("opening_id") || "");
  const resumeFile = formData.get("resume");

  // Previously an upload failure was swallowed and the application still showed
  // "saved". Now the application is not submitted unless the resume is stored.
  let resumeUrl = "";
  if (resumeFile instanceof File && resumeFile.size > 0) {
    const upload = await uploadResume(resumeFile);
    if (upload.error) return { error: upload.error };
    resumeUrl = upload.path;
  }

  const coverParts = [];
  for (const [key, value] of formData.entries()) {
    if (["name", "email", "phone", "opening_id", "resume"].includes(key)) continue;
    if (value && typeof value === "string" && value.trim()) {
      coverParts.push(`${key}: ${value.trim()}`);
    }
  }

  return supabase.from("applications").insert({
    opening_id: selectedOpening || null,
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    resume_url: resumeUrl,
    cover_letter: coverParts.join("\n"),
    status: "pending",
  });
}
