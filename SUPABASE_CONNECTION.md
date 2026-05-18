# Supabase Connection Notes

The app is now wired to use Supabase when frontend environment variables are present.

## Required Local File

Create a local `.env.local` file in the project root:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Get both values from:

Supabase Dashboard -> Project Settings -> API

Use the public `anon` key, not the service-role key.

## Vercel Environment Variables

Add the same variables in Vercel:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Then redeploy the site.

## Public Pages Now Connected

- `/projects` reads from `projects` and falls back to local project data.
- `/publications` reads from `publications` and falls back to migrated original-site archive data.
- `/about/team` reads from `team_members` and falls back to verified local governance/advisor data.
- `/contribute/full-time`, `/contribute/part-time`, and `/contribute/internships` read active `job_openings`.
- Career forms insert into `applications`.
- Donate form inserts pending records into `payments`.

## Existing Admin Pages

The admin area was already wired to:

- `projects`
- `publications`
- `job_openings`
- `applications`
- `payments`
- `newsletter_subscribers`
- `site_content`
- `team_members`

## RLS Requirements

The migration already includes public SELECT policies for public content tables and public INSERT policies for applications, payments, and newsletter subscribers.

If a public page shows fallback data even after env vars are set, check:

- the table has rows
- `is_active = true` for `team_members` and `job_openings`
- the RLS policies from `supabase/migrations/001_initial_schema.sql` were applied
- Vercel has been redeployed after setting env vars
