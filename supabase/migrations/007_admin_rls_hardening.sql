-- ============================================================
-- Paryavaran Mitra — Admin RLS Audit & Hardening
-- Run this in Supabase SQL Editor to verify and harden
-- that ALL admin mutations are enforced at the DB level,
-- independent of the client-side AdminGuard.
--
-- Context: The client-side AdminGuard (AdminGuard.jsx) is
-- bypassable. Real protection MUST come from these RLS
-- policies. This migration confirms they are in place and
-- adds any missing ones.
-- ============================================================

-- ── Verification queries ─────────────────────────────────────
-- Run these SELECT queries first to confirm RLS is enabled and
-- policies exist. They should all return rows.

-- 1. Confirm RLS is enabled on all sensitive tables
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN (
    'payments', 'applications', 'newsletter_subscribers',
    'job_openings', 'publications', 'projects', 'team_members',
    'site_content'
  )
ORDER BY tablename;

-- 2. List all existing RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- ── Harden payments table ─────────────────────────────────────
-- The anon role must ONLY be able to INSERT (create a pending
-- payment record). It must NOT be able to SELECT, UPDATE, or
-- DELETE payment records — that's admin-only.

-- Drop any overly permissive existing policies on payments
DROP POLICY IF EXISTS "payments_write_public" ON payments;
DROP POLICY IF EXISTS "payments_admin_read" ON payments;
DROP POLICY IF EXISTS "payments_admin_all" ON payments;

-- Recreate correctly scoped policies
CREATE POLICY "payments_insert_anon"
  ON payments
  FOR INSERT
  WITH CHECK (true);  -- Anyone can submit a payment record (payment is verified server-side)

CREATE POLICY "payments_admin_select"
  ON payments
  FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "payments_admin_update"
  ON payments
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "payments_admin_delete"
  ON payments
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- ── Harden applications table ─────────────────────────────────
-- Anon can INSERT an application. Admin can do everything.

DROP POLICY IF EXISTS "applications_insert" ON applications;
DROP POLICY IF EXISTS "applications_admin" ON applications;

CREATE POLICY "applications_insert_anon"
  ON applications
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "applications_admin_select"
  ON applications
  FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "applications_admin_update"
  ON applications
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "applications_admin_delete"
  ON applications
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- ── Harden newsletter_subscribers ────────────────────────────
-- Anon can INSERT (subscribe). The subscribe-newsletter Edge
-- Function uses a SECURITY DEFINER RPC to handle verify/update.
-- Direct anon UPDATE on the table should be restricted.

DROP POLICY IF EXISTS "newsletter_insert" ON newsletter_subscribers;
DROP POLICY IF EXISTS "newsletter_upsert" ON newsletter_subscribers;
DROP POLICY IF EXISTS "newsletter_admin" ON newsletter_subscribers;

CREATE POLICY "newsletter_insert_anon"
  ON newsletter_subscribers
  FOR INSERT
  WITH CHECK (true);

-- No direct anon UPDATE — updates go through SECURITY DEFINER RPC
CREATE POLICY "newsletter_admin_select"
  ON newsletter_subscribers
  FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "newsletter_admin_update"
  ON newsletter_subscribers
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "newsletter_admin_delete"
  ON newsletter_subscribers
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- ── Confirm final state ───────────────────────────────────────
-- Re-run this after applying to confirm all policies are in place
SELECT tablename, policyname, cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, cmd;
