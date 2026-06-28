# Implementation Plan Summary

## 1️⃣ Razorpay Payment Fix (CRITICAL)

### Problem
Deployed version shows "Something went wrong while processing payment" because frontend calls `http://localhost:5000` (local Express server that doesn't exist on Vercel).

### Solution
**Migrate to Supabase Edge Functions** (serverless, no backend deployment needed)

**Tech Stack:**
- Supabase Edge Functions (TypeScript)
- Razorpay API (same as current)
- Resend for email receipts (already in use)

**What changes:**
- Create 2 Edge Functions:
  - `create-razorpay-order` — create Razorpay order + save to DB
  - `verify-razorpay-payment` — verify signature + update DB + send receipt
- Update Donate.jsx to call Edge Functions instead of localhost:5000
- Environment variables moved to Supabase dashboard (no local server)

**Database:** NO CHANGES — uses existing `payments` table

**Effort:** ~4 hours | **Result:** Payments work on production (Vercel)

---

## 2️⃣ Newsletter PDF Mailing (Planning)

### Goal
Admin sends newsletters/magazines to all subscribers with one button click.

### Solution
**Resend + Supabase Edge Function**

**Tech Stack:**
- Resend.com (email service — already configured)
- Supabase Edge Function `send-newsletter`
- Batch sending with rate limiting (~2-3 min for 1000 subscribers)

**Admin Workflow:**
1. Upload newsletter images/PDF to Supabase Storage
2. Click "Send to All Subscribers"
3. Edge Function batches + sends to all verified subscribers
4. Tracks status in `newsletter_sends` table

**Database Changes:**
- NEW: `newsletter_sends` table (tracking)
- NEW: `newsletters` table (history)

**Effort:** ~6 hours | **Result:** Bulk newsletter sending automated

---

## 3️⃣ Magazine/Publications Management (Planning)

### Goal
Admin can link PDFs without manual downloads. Support Google Drive + future Supabase uploads.

### Solution (Two-Tier)

#### Tier 1: Google Drive Links (Immediate)
**RECOMMENDED** — Start here, zero dev effort

- Admin pastes Google Drive share link in admin panel
- Frontend renders: `<iframe src="https://drive.google.com/file/d/{FILE_ID}/preview" />`
- PDFs always up-to-date (edits in Drive → live on website)

**Database Changes:**
- Add columns to `publications`: `source_type`, `google_drive_id`

**Effort:** ~1 hour | **Result:** No more manual downloads

#### Tier 2: Supabase Storage (Future)
**For complete independence from Google**

- Admin uploads PDF via admin panel
- Edge Function validates + stores in Supabase Storage
- Frontend renders with PDF.js viewer
- Full analytics possible

**Database Changes:**
- Add columns to `publications`: `supabase_path`, `file_size`
- Create `publications` bucket in Supabase Storage

**Effort:** ~8 hours | **Result:** Self-hosted PDFs + analytics

---

## Summary Table

| Feature | Priority | Tech Stack | Effort | Impact |
|---------|----------|-----------|--------|--------|
| **Razorpay Fix** | 🔴 CRITICAL | Supabase Edge Fn + Razorpay API | 4 hrs | Payments work on Vercel |
| **Newsletter Mailing** | 🟡 Medium | Resend + Edge Function | 6 hrs | Automate bulk sends |
| **Magazines (Tier 1)** | 🟡 Medium | Google Drive embed (no code) | 1 hr | Easy publishing |
| **Magazines (Tier 2)** | 🟢 Low | Supabase Storage + PDF.js | 8 hrs | Full control |

---

## Key Points

✅ **Razorpay fix uses existing Supabase infrastructure** — no new services  
✅ **Newsletter uses Resend** (already integrated for OTP)  
✅ **Magazine Tier 1** requires zero new code — just embed URLs  
✅ **All solutions preserve existing database columns** (except Razorpay: no changes)  
✅ **No changes to payment table columns** as requested  

---

**Full detailed plan:** See `IMPLEMENTATION_PLAN.md`
> Status update 2026-06-28: this is a historical planning summary. The Razorpay localhost migration has been completed with Supabase Edge Functions, lazy checkout loading, and HMAC payment verification. See `IMPLEMENTATION_NOTES.md`, `DEPLOYMENT.md`, and `CHANGELOG.md` for current production notes.
