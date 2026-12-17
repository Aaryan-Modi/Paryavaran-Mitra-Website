import { useEffect, useState } from "react"
import { supabase } from "./supabase"
import { newsData } from "../data/news"

const byNewest = (a, b) => (a.published_on < b.published_on ? 1 : a.published_on > b.published_on ? -1 : 0)

function localNews(category, limit) {
  const rows = newsData.filter((item) => !category || item.category === category).sort(byNewest)
  return limit ? rows.slice(0, limit) : rows
}

/**
 * Published news items, newest first.
 * Reads the `news` table (RLS lets the public see only status = 'published').
 * Falls back to src/data/news.js only when Supabase is not configured or the
 * query fails (e.g. migration 009 not run yet). An empty result is respected,
 * so unpublishing or deleting items in /admin/news really hides them.
 */
export default function useNews({ category, limit } = {}) {
  const [items, setItems] = useState(() => (supabase ? [] : localNews(category, limit)))

  useEffect(() => {
    let isCurrent = true

    async function fetchNews() {
      if (!supabase) return

      let query = supabase
        .from("news")
        .select("id,slug,title,summary,published_on,category,source,image_url,link")
        .eq("status", "published")
        .order("published_on", { ascending: false })

      if (category) query = query.eq("category", category)
      if (limit) query = query.limit(limit)

      const { data, error } = await query
      if (!isCurrent) return
      setItems(error ? localNews(category, limit) : data || [])
    }

    fetchNews()

    return () => {
      isCurrent = false
    }
  }, [category, limit])

  return items
}

export function formatNewsDate(value) {
  if (!value) return ""
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(`${value}T00:00:00`),
  )
}

export function isExternal(link) {
  return /^https?:\/\//.test(link || "")
}
