import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export function useOpenings(type) {
  const [openings, setOpenings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    async function fetchOpenings() {
      if (!supabase) return;

      setLoading(true);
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
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    if (!supabase) return;

    setLoading(true);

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

async function uploadResume(file) {
  if (!supabase || !file || file.size === 0) return "";

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from("resumes")
    .upload(path, file, { upsert: false });

  if (error) return "";

  const { data } = supabase.storage.from("resumes").getPublicUrl(path);
  return data?.publicUrl || "";
}

export async function submitApplication(formElement, type) {
  if (!supabase) {
    return { error: { message: "Supabase is not configured." } };
  }

  const formData = new FormData(formElement);
  const selectedOpening = String(formData.get("opening_id") || "");
  const resumeFile = formData.get("resume");

  const resumeUrl = resumeFile instanceof File ? await uploadResume(resumeFile) : "";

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
