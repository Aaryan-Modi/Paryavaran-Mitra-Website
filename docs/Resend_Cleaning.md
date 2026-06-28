# Resend Cleanup & Verification

**Date:** 2026-06-28
**Status:** Resend is deprecated and completely removed from the active codebase.

## Findings from Codebase Audit

We conducted a full search of the repository for `Resend` and `Brevo` to verify which email provider is actively used. 

1. **Frontend & Admin Panel:** Neither the frontend nor the admin panel directly calls any Resend APIs.
2. **Backend (Supabase Edge Functions):**
   - The edge functions that previously used Resend (`send-otp`, `verify-otp`) **do not exist** in the `supabase/functions/` directory. They were removed in a prior update.
   - The `verify-razorpay-payment` edge function only updates the database (`payment_status: "paid"`) and does not send email receipts via Resend.
   - The `subscribe-newsletter` edge function is fully integrated with **Brevo**. It uses `fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", ...)` with a `BREVO_API_KEY`.
3. **Documentation:** Multiple planning files (`EXECUTION_GUIDE.md`, `IMPLEMENTATION_PLAN.md`, `PLAN_SUMMARY.md`, `CLAUDE.md`, `AGENTS.md`) contained outdated references to Resend being used for OTPs and newsletter receipts. `CLAUDE.md` specifically noted: *"Edge functions (send-otp, verify-otp) and Resend are no longer used..."*

## Conclusion
You are completely correct. **Resend is no longer used anywhere in the application.** The application relies solely on Brevo for email communications (specifically the newsletter double opt-in).

## Actions Taken

Since Resend is deprecated, the following cleanup actions were performed:

1. **`docs/PM_Audit.md`:** 
   - Updated the "Rotate Keys" section. Since Resend is no longer used, the leaked `RESEND_API_KEY` simply needs to be **deleted** from the Resend dashboard to secure the leak. Instructions to update Vercel and Supabase with a new Resend key were removed.
   - Removed the entire "Bug #18 — SPF/DKIM/DMARC Email Deliverability" section, as setting up DNS records for Resend is no longer necessary.
2. **Documentation Files:** Cleaned up outdated references to Resend in various planning documents to prevent future confusion.

No core frontend, backend, or database files were touched during this cleanup, as the Resend code had already been previously removed.
