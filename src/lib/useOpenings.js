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

export async function submitApplication(formElement, type) {
  if (!supabase) {
    return { error: { message: "Supabase is not configured." } };
  }

  const formData = new FormData(formElement);
  const selectedOpening = String(formData.get("opening_id") || "");
  const coverParts = [];

  for (const [key, value] of formData.entries()) {
    if (["name", "email", "phone", "opening_id"].includes(key)) continue;
    if (value) coverParts.push(`${key}: ${value}`);
  }

  return supabase.from("applications").insert({
    opening_id: selectedOpening || null,
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    cover_letter: coverParts.join("\n"),
    status: "pending",
  });
}
