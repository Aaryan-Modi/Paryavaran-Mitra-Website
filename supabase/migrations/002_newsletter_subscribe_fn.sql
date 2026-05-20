-- ============================================================
-- Migration 002 — newsletter_subscribe RPC function
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New Query)
-- ============================================================

-- SECURITY DEFINER: runs as the table owner (postgres), bypassing
-- the anon role's lack of direct INSERT privilege on newsletter_subscribers.
-- The anon/authenticated roles only need EXECUTE on this function.

CREATE OR REPLACE FUNCTION public.newsletter_subscribe(p_email text)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_email IS NULL OR trim(p_email) = '' THEN
    RETURN json_build_object('error', 'Email is required.');
  END IF;

  INSERT INTO newsletter_subscribers (email, verified)
  VALUES (lower(trim(p_email)), false)
  ON CONFLICT (email) DO NOTHING;

  RETURN json_build_object('success', true);

EXCEPTION WHEN others THEN
  RETURN json_build_object('error', SQLERRM);
END;
$$;

GRANT EXECUTE ON FUNCTION public.newsletter_subscribe(text) TO anon;
GRANT EXECUTE ON FUNCTION public.newsletter_subscribe(text) TO authenticated;
