# Implementation Plan — Paryavaran Mitra Website

**Date**: 2026-05-22  
**Author**: Claude Code  
**Status**: Planning Phase

---

## 1. Razorpay Integration Fix (CRITICAL)

### Issue
The deployed version shows "Something went wrong while processing payment" because:
- Frontend calls `http://localhost:5000/create-order` (local Express server)
- On Vercel deployment, there's no backend server running
- Network request fails, error is caught in generic try-catch

### Root Cause
Current architecture requires a local Express server (`server/server.js`) running on port 5000, which doesn't exist in production.

### Solution Approach
Migrate payment logic from Express server to **Supabase Edge Functions** (serverless).

**Why Supabase Edge Functions?**
- Already using Supabase for database + auth
- No separate server deployment needed
- Runs on Vercel's infrastructure (cold-start friendly)
- Environment variables are managed in Supabase dashboard
- Integrates seamlessly with existing Supabase client

### Implementation Steps

#### Phase 1: Create Edge Function
1. Create new Edge Function: `supabase/functions/create-razorpay-order/`
   - Receives POST: `{ amount, donor_name, donor_email, donor_phone, tier, message }`
   - Initializes Razorpay client (using `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET`)
   - Creates Razorpay order
   - Inserts payment record in `payments` table with `payment_status: "pending"`
   - Returns `{ id, amount, currency }`
   - Error handling: return descriptive error messages

2. Create new Edge Function: `supabase/functions/verify-razorpay-payment/`
   - Receives POST: `{ razorpay_order_id, razorpay_payment_id, razorpay_signature }`
   - Verifies HMAC signature using `RAZORPAY_KEY_SECRET`
   - Finds payment record in `payments` table
   - Updates `payment_status` to "success" + stores `razorpay_payment_id`
   - Generates PDF receipt (local, in-function)
   - Sends confirmation email via Resend
   - Returns `{ success: true, message: "..." }`

#### Phase 2: Update Frontend (src/pages/Donate.jsx)
1. Replace hardcoded `http://localhost:5000/create-order` with Supabase Edge Function URL
   - Use pattern: `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-razorpay-order`
   - Add Authorization header: `Bearer ${session?.access_token || ''}` (anon key fallback)

2. Replace hardcoded `http://localhost:5000/verify-payment` with Supabase Edge Function URL
   - Use pattern: `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/verify-razorpay-payment`

3. Improve error handling:
   - Log actual error responses (not just generic "Something went wrong")
   - Show user-friendly, specific error messages

#### Phase 3: Environment Setup
1. Deploy Edge Functions:
   ```bash
   supabase functions deploy create-razorpay-order
   supabase functions deploy verify-razorpay-payment
   ```

2. Set Supabase secrets:
   ```bash
   supabase secrets set RAZORPAY_KEY_ID=rzp_test_...
   supabase secrets set RAZORPAY_KEY_SECRET=vkmw9Pk4XVRadoV1tYanLVfw
   supabase secrets set RESEND_API_KEY=re_57LxtRGQ_Jy9bQko8JhSRxVQGPvS8fZkq
   ```

3. Update `.env.local`:
   - No changes needed (Edge Function URL auto-generates from `VITE_SUPABASE_URL`)

#### Phase 4: Decommission Express Server
- The `server/` folder can remain (for local development testing)
- Development workflow: Run local server + frontend together
- Production workflow: Uses Edge Functions only (no local server needed)
- Update documentation in CLAUDE.md

### Database Schema Impact
**NO CHANGES REQUIRED** — Edge Functions use existing `payments` table schema:
- `donor_name`, `donor_email`, `donor_phone`, `amount`, `tier`, `message`
- `razorpay_order_id`, `razorpay_payment_id`, `payment_status`, `created_at`

---

## 2. Newsletter PDF Mailing (Planning)

### Goal
Allow admin to send newsletters/magazines to all subscribers with a single action.

### Current State
- Newsletter subscribers stored in `newsletter_subscribers` table (email, verified)
- Magazines manually managed (PDFs in Google Drive)
- No automated mailing system

### Proposed Solution: Resend + Custom Email Service

**Tech Stack:**
- **Resend.com** — Email service (already in use for OTP)
- **Supabase Edge Function** — Handles batch sending logic
- **Admin Panel** — Trigger endpoint + progress tracking
- **Newsletter content** — Admin uploads PDF or markdown → function renders + sends

**Implementation Approach:**

#### Step 1: Prepare Newsletter Content
Admin options:
- Option A: Upload PDF to Supabase Storage (`newsletters` bucket)
- Option B: Upload image assets (cover, page images) → function renders HTML email with images
- Option C: Use markdown template → function converts to HTML

Recommendation: **Option B (Image-based newsletters)**
- Keeps file sizes smaller
- Better email client compatibility
- Admin creates newsletter in Google Drive, exports pages as images, uploads to Supabase Storage
- Function builds responsive HTML email with images

#### Step 2: Create Edge Function: `send-newsletter`
```
POST /functions/v1/send-newsletter
Body: { newsletter_id, title, content_type, content_url }
```

Behavior:
1. Fetch all verified subscribers from `newsletter_subscribers` table
2. For each subscriber (batch in groups of 50 to avoid rate limits):
   - Call Resend API `emails.send()` with personalization
   - Log each send attempt in `newsletter_sends` tracking table
3. Return: `{ sent_count, failed_count, failed_emails: [...] }`
4. Send completion email to admin with summary

#### Step 3: Create Tracking Table (One-time migration)
```sql
CREATE TABLE newsletter_sends (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  newsletter_id UUID REFERENCES newsletters(id),
  subscriber_email TEXT,
  sent_at TIMESTAMP DEFAULT now(),
  status TEXT ('pending'|'success'|'failed'),
  error_message TEXT
);
```

#### Step 4: Admin Panel Integration
New page: `AdminNewsletters.jsx`
- List previously sent newsletters (read from tracking table)
- "Compose New Newsletter" form:
  - Title
  - Upload images/PDF
  - Preview
  - Send to all subscribers (button)
  - Show real-time progress (via polling or WebSocket)

#### Step 5: Rate Limiting & Batch Logic
- Resend has rate limits (~10-15 emails/second)
- Function should batch subscribers in groups of 100, send with delays
- Estimated time for 1000 subscribers: ~2-3 minutes

### Database Schema Impact
- **NEW TABLE**: `newsletter_sends` (tracking)
- **NEW TABLE**: `newsletters` (store sent newsletters for history)
- **EXISTING**: No changes to `newsletter_subscribers`

---

## 3. Magazine/Publications Management (Planning)

### Goal
Admin can manage PDFs without downloading from Google Drive manually. Direct PDF links in admin panel → viewable in browser on public site.

### Current State
- PDFs stored in Google Drive (Paryavaran Mitra org account)
- Manual download → upload to website
- Publications page shows hardcoded or DB-stored PDFs

### Proposed Solution: Multi-Backend Support

**Two-tier approach:**

#### Tier 1: Direct Google Drive Links (Immediate, No Dev Effort)
**Simplest approach — admin just pastes Google Drive share link**

Prerequisites:
- Folder is "Shared with all" in Google Drive settings
- Admin gets public link: `https://drive.google.com/open?id=FILE_ID`

Implementation:
1. Convert Google Drive share link to embed URL:
   - Share link: `https://drive.google.com/file/d/FILE_ID/view`
   - Embed: `https://drive.google.com/file/d/FILE_ID/preview`
   - Use in `<iframe>` or `<embed>` tag

2. Admin panel: `AdminPublications.jsx`
   - Form field: "Google Drive Link"
   - Auto-extract `FILE_ID` from URL
   - Store in `publications` table: `{ title, google_drive_id, created_at, ... }`
   - Frontend renders: `<iframe src="https://drive.google.com/file/d/{google_drive_id}/preview" />`

**Pros:**
- Zero backend code
- Admin doesn't need to upload files
- Google Drive handles storage, versioning
- PDFs always up-to-date (edit in Drive → see on website immediately)

**Cons:**
- Requires Google Drive account + "Shared with all" folder
- Embedded viewer depends on Google's availability
- No download analytics

---

#### Tier 2: Supabase Storage (Future, Full Control)

**For complete independence from Google Drive**

Prerequisites:
- Create `publications` bucket in Supabase Storage (public)
- PDFs uploaded via admin panel

Implementation:
1. Create Edge Function: `upload-publication`
   - Receives: multipart form (PDF file)
   - Validates: file type, size (max 50MB)
   - Uploads to `storage.publications/` bucket
   - Returns: public URL (`{SUPABASE_URL}/storage/v1/object/public/publications/{filename}`)
   - Stores metadata in `publications` table

2. Admin Panel: `AdminPublications.jsx`
   - "Upload PDF" button
   - Drag-drop file upload
   - Shows upload progress
   - Once uploaded, displays preview + public link
   - List all publications with edit/delete buttons

3. Database Schema:
   ```sql
   CREATE TABLE publications (
     id UUID PRIMARY KEY,
     title TEXT,
     source_type TEXT ('google_drive' | 'supabase'), -- track source
     google_drive_id TEXT, -- nullable
     supabase_path TEXT, -- nullable
     file_size INT,
     created_at TIMESTAMP,
     updated_at TIMESTAMP
   );
   ```

4. Public Site: `Publications.jsx`
   - Fetch from `publications` table
   - Render based on `source_type`:
     - Google Drive: embedded iframe
     - Supabase: PDF viewer library (e.g., `pdfjs-dist`)

**Pros:**
- Complete control over PDFs
- Download analytics possible
- Faster delivery (CDN via Supabase)
- No dependency on Google

**Cons:**
- Requires file uploads
- Storage costs (Supabase: $5/month + $0.15/GB overage)
- Need to build upload UI + PDF viewer

---

### Recommended Approach for Paryavaran Mitra

**Start with Tier 1 (Google Drive links)** because:
- Zero development effort
- Admin already has PDFs in Google Drive
- Fast to implement (30 min)
- Solves immediate pain (no manual downloads)
- Can upgrade to Tier 2 later if needed

**Implementation for Tier 1:**
1. Add two columns to `publications` table:
   - `source_type` TEXT (default 'google_drive')
   - `google_drive_id` TEXT

2. Update `AdminPublications.jsx`:
   - Input field: "Paste Google Drive Link"
   - Extract FILE_ID with regex
   - Store in DB

3. Update `Publications.jsx` (public page):
   - Render `<iframe src={`https://drive.google.com/file/d/${google_drive_id}/preview`} />`

4. Document in CLAUDE.md:
   - Folder must be "Shared with all"
   - How to get public link
   - How to paste in admin panel

---

## Summary Table

| Feature | Status | Tech Stack | Effort | Impact |
|---------|--------|-----------|--------|--------|
| **Razorpay Fix** | CRITICAL | Supabase Edge Functions | Medium (4 hrs) | Fixes payments on production |
| **Newsletter Mailing** | PLAN | Resend + Edge Function | Medium (6 hrs) | Automates bulk sends |
| **Magazines (Tier 1)** | PLAN | Google Drive embed | Low (1 hr) | Removes manual downloads |
| **Magazines (Tier 2)** | FUTURE | Supabase Storage + PDF.js | High (8 hrs) | Full independence |

---

## Deployment Checklist

### Razorpay Fix
- [ ] Create Edge Functions (create-order, verify-payment)
- [ ] Update Donate.jsx with new endpoint URLs
- [ ] Deploy Edge Functions to Supabase
- [ ] Set RAZORPAY secrets in Supabase dashboard
- [ ] Test on deployed version (Vercel)
- [ ] Update CLAUDE.md with new architecture

### Newsletter Mailing (when ready)
- [ ] Create `newsletter_sends` tracking table
- [ ] Create Edge Function `send-newsletter`
- [ ] Build AdminNewsletters.jsx
- [ ] Test with small subscriber batch
- [ ] Monitor Resend rate limits

### Magazine Management (Tier 1)
- [ ] Add `source_type`, `google_drive_id` columns to publications table
- [ ] Update AdminPublications.jsx UI
- [ ] Update Publications.jsx viewer
- [ ] Document in CLAUDE.md

---

## Database Schema Changes Summary

### Razorpay Fix
**NO CHANGES** — uses existing `payments` table

### Newsletter Mailing
**NEW TABLES:**
- `newsletter_sends` — tracking table for sent newsletters
- `newsletters` — optional, store newsletter history

### Magazine Management (Tier 1)
**MODIFICATIONS:**
- `publications` table: add `source_type`, `google_drive_id` columns
- Keep existing columns for Supabase-hosted PDFs

### Magazine Management (Tier 2)
**MODIFICATIONS:**
- `publications` table: add `supabase_path`, `file_size` columns
- Create Supabase Storage bucket: `publications`

---

**Next Steps:**
1. Approve this plan
2. Proceed with Razorpay fix (CRITICAL)
3. Schedule newsletter + magazine features when infrastructure is stable
> Status update 2026-06-28: this is a historical planning document. The Razorpay localhost migration has been completed with Supabase Edge Functions, lazy checkout loading, and HMAC payment verification. See `IMPLEMENTATION_NOTES.md`, `DEPLOYMENT.md`, and `CHANGELOG.md` for the current implementation.
