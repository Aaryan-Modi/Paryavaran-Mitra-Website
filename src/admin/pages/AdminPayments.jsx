import { useEffect, useMemo, useState } from "react"
import { supabase } from "../../lib/supabase"

const initialFilters = {
  startDate: "",
  endDate: "",
  tier: "all",
}

function formatDate(value) {
  if (!value) return "-"
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0))
}

function formatLabel(value) {
  return value || "-"
}

function getStatusBadge(status) {
  if (status === "success" || status === "confirmed") return "admin-badge--green"
  if (status === "failed") return "admin-badge--red"
  return "admin-badge--amber"
}

function escapeCsv(value) {
  const text = String(value ?? "")
  return `"${text.replace(/"/g, '""')}"`
}

export default function AdminPayments() {
  const [payments, setPayments] = useState([])
  const [filters, setFilters] = useState(initialFilters)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function fetchPayments() {
    if (!supabase) {
      setError("Supabase is not configured. Add environment variables to view donations.")
      setPayments([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    const { data, error: fetchError } = await supabase
      .from("payments")
      .select("id,donor_name,donor_email,donor_phone,amount,tier,razorpay_payment_id,payment_status,created_at")
      .order("created_at", { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
      setPayments([])
    } else {
      setPayments(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let isCurrent = true

    Promise.resolve().then(() => {
      if (isCurrent) fetchPayments()
    })

    return () => {
      isCurrent = false
    }
  }, [])

  const tierOptions = useMemo(() => {
    const tiers = new Set()
    payments.forEach((payment) => {
      if (payment.tier) tiers.add(payment.tier)
    })
    return Array.from(tiers)
  }, [payments])

  const filteredPayments = useMemo(() => {
    const startTime = filters.startDate ? new Date(`${filters.startDate}T00:00:00`).getTime() : null
    const endTime = filters.endDate ? new Date(`${filters.endDate}T23:59:59`).getTime() : null

    return payments.filter((payment) => {
      const createdTime = payment.created_at ? new Date(payment.created_at).getTime() : null
      const matchesStart = !startTime || (createdTime && createdTime >= startTime)
      const matchesEnd = !endTime || (createdTime && createdTime <= endTime)
      const matchesTier = filters.tier === "all" || payment.tier === filters.tier
      return matchesStart && matchesEnd && matchesTier
    })
  }, [payments, filters])

  // alias for display: treat payment_status as status for badge logic
  function resolvedStatus(payment) {
    return payment.payment_status || payment.status || ""
  }

  function handleFilterChange(event) {
    const { name, value } = event.target
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function exportCsv() {
    const headers = ["Donor Name", "Email", "Phone", "Amount", "Tier", "Status", "Razorpay Payment ID", "Date"]
    const rows = filteredPayments.map((payment) => [
      payment.donor_name,
      payment.donor_email,
      payment.donor_phone,
      payment.amount,
      payment.tier,
      resolvedStatus(payment),
      payment.razorpay_payment_id,
      payment.created_at,
    ])
    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsv).join(","))
      .join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "paryavaran-mitra-payments.csv"
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">Donations</h1>
      <p className="admin-page-sub">View donation records and export filtered payment data.</p>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}

      <section className="admin-panel">
        <div className="admin-filter-grid admin-filter-grid--actions">
          <label className="admin-form-field">
            <span>Start date</span>
            <input
              className="admin-input"
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
            />
          </label>

          <label className="admin-form-field">
            <span>End date</span>
            <input
              className="admin-input"
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
            />
          </label>

          <label className="admin-form-field">
            <span>Tier</span>
            <select className="admin-input" name="tier" value={filters.tier} onChange={handleFilterChange}>
              <option value="all">All tiers</option>
              {tierOptions.map((tier) => (
                <option key={tier} value={tier}>{tier}</option>
              ))}
            </select>
          </label>

          <div className="admin-filter-actions">
            <button className="admin-btn admin-btn--primary" type="button" onClick={exportCsv}>
              Export CSV
            </button>
          </div>
        </div>
      </section>

      <section className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Donor Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Amount</th>
              <th>Tier</th>
              <th>Status</th>
              <th>Razorpay Payment ID</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="admin-empty">Loading donations...</td>
              </tr>
            ) : filteredPayments.length === 0 ? (
              <tr>
                <td colSpan="8" className="admin-empty">No donation records found.</td>
              </tr>
            ) : (
              filteredPayments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.donor_name || "-"}</td>
                  <td>{payment.donor_email || "-"}</td>
                  <td>{payment.donor_phone || "-"}</td>
                  <td>{formatCurrency(payment.amount)}</td>
                  <td>{formatLabel(payment.tier)}</td>
                  <td>
                    <span className={`admin-badge ${getStatusBadge(resolvedStatus(payment))}`}>
                      {formatLabel(resolvedStatus(payment))}
                    </span>
                  </td>
                  <td>{payment.razorpay_payment_id || "-"}</td>
                  <td>{formatDate(payment.created_at)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}
