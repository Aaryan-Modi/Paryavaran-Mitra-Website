-- ============================================================
-- Migration 008 — fixes from the December 2026 site audit
-- Run in the Supabase SQL Editor. Every statement is safe to re-run.
-- ============================================================

-- ── 1. Resume uploads ───────────────────────────────────────
-- The application forms upload CVs to a "resumes" bucket that was never
-- created, so every upload failed (and the form still said "saved").
-- Private bucket: applicants can upload, only logged-in staff can read.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'resumes',
  'resumes',
  false,
  5242880, -- 5 MB, matches the form
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "resumes_insert_anon" on storage.objects;
create policy "resumes_insert_anon"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'resumes');

drop policy if exists "resumes_admin_select" on storage.objects;
create policy "resumes_admin_select"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'resumes');

drop policy if exists "resumes_admin_delete" on storage.objects;
create policy "resumes_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'resumes');

-- ── 2. Payments: columns the edge functions write ──────────
-- The live table has columns that no migration creates (donor_phone,
-- razorpay_order_id, razorpay_payment_id, payment_status). Added here with
-- IF NOT EXISTS so a fresh database matches production.
alter table payments add column if not exists donor_phone         text not null default '';
alter table payments add column if not exists razorpay_order_id   text;
alter table payments add column if not exists razorpay_payment_id text;
alter table payments add column if not exists payment_status      text not null default 'pending';

-- Tax-receipt details as their own fields (the address used to be saved in
-- the generic "message" column). Readable only by logged-in staff (see 007).
alter table payments add column if not exists wants_receipt   boolean not null default false;
alter table payments add column if not exists donor_address   text not null default '';
alter table payments add column if not exists donor_id_type   text not null default '';
alter table payments add column if not exists donor_id_number text not null default '';

create index if not exists payments_razorpay_order_id_idx on payments (razorpay_order_id);

-- Payment rows are only written by the Edge Functions (service role, which
-- bypasses RLS). The public INSERT policy from 001/007 let anyone add fake
-- payment records with the public key, so it is removed.
drop policy if exists "payments_insert_anon" on payments;
drop policy if exists "payments_write_public" on payments;

-- ── 3. Content fixes ────────────────────────────────────────
-- Broken stock image (Unsplash photo removed) on the Projects page.
update projects
  set image_url = ''
  where image_url like '%photo-1565127452782-7e68a58b0062%';

-- LinkedIn link had a logged-in-session parameter.
update site_content
  set value = 'https://www.linkedin.com/company/paryavaran-mitra/'
  where section = 'footer'
    and key = 'linkedin_url'
    and value like '%viewAsMember%';

-- NOT changed here, needs the NGO / CA to decide first:
--   * footer '80g' = 'AACTP2344LF20214' (from 001) vs footer 'g80_cert' =
--     '80G(5)389/PM/2016-17/587' and 'pan' = 'AACTP8594L'. The two PANs differ.
--   * legacy footer keys from 001 ('email', 'phone', 'regd_no', 'fcra', '80g')
--     are not read by the site; delete them once the correct values are confirmed.
