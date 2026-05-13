-- ============================================================
-- Paryavaran Mitra — Initial Database Schema
-- Run this in Supabase SQL Editor or via supabase db push
-- ============================================================

-- Enable UUID extension (already on by default in Supabase)
create extension if not exists "uuid-ossp";

-- ── site_content ─────────────────────────────────────────────
-- Key-value store for admin-editable site text
create table if not exists site_content (
  id          uuid primary key default uuid_generate_v4(),
  section     text not null,       -- e.g. "footer", "about", "team"
  key         text not null,       -- e.g. "address", "phone", "mission"
  value       text not null default '',
  updated_at  timestamptz not null default now(),
  unique (section, key)
);

alter table site_content enable row level security;
-- Public can read
create policy "site_content_read" on site_content for select using (true);
-- Only authenticated admins can write
create policy "site_content_write" on site_content for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ── projects ────────────────────────────────────────────────
create table if not exists projects (
  id          uuid primary key default uuid_generate_v4(),
  slug        text unique not null,
  title       text not null,
  subtitle    text not null default '',
  body        text not null default '',
  status      text not null default 'active' check (status in ('active', 'completed')),
  tags        text[] not null default '{}',
  partner     text not null default '',
  image_url   text not null default '',
  featured    boolean not null default false,
  sort_order  int not null default 99,
  created_at  timestamptz not null default now()
);

alter table projects enable row level security;
create policy "projects_read" on projects for select using (true);
create policy "projects_write" on projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ── team_members ────────────────────────────────────────────
create table if not exists team_members (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  role        text not null default '',
  bio         text not null default '',
  photo_url   text not null default '',
  sort_order  int not null default 99,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

alter table team_members enable row level security;
create policy "team_read" on team_members for select using (true);
create policy "team_write" on team_members for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ── publications ─────────────────────────────────────────────
create table if not exists publications (
  id          uuid primary key default uuid_generate_v4(),
  type        text not null check (type in ('newsletter', 'magazine', 'book', 'archive')),
  title       text not null,
  year        int,
  month       int check (month between 1 and 12),
  cover_url   text not null default '',
  pdf_url     text not null default '',
  description text not null default '',
  created_at  timestamptz not null default now()
);

alter table publications enable row level security;
create policy "publications_read" on publications for select using (true);
create policy "publications_write" on publications for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ── payments ─────────────────────────────────────────────────
create table if not exists payments (
  id           uuid primary key default uuid_generate_v4(),
  donor_name   text not null default '',
  donor_email  text not null default '',
  amount       numeric(10,2) not null,
  tier         text not null default '',
  message      text not null default '',
  payment_ref  text not null default '',
  status       text not null default 'pending' check (status in ('pending', 'confirmed', 'failed')),
  created_at   timestamptz not null default now()
);

alter table payments enable row level security;
-- No public read — only admin
create policy "payments_write_public" on payments for insert using (true) with check (true);
create policy "payments_admin_read" on payments for select
  using (auth.role() = 'authenticated');

-- ── job_openings ─────────────────────────────────────────────
create table if not exists job_openings (
  id           uuid primary key default uuid_generate_v4(),
  type         text not null check (type in ('full-time', 'part-time', 'internship')),
  title        text not null,
  department   text not null default '',
  description  text not null default '',
  requirements text not null default '',
  salary       text not null default '',
  stipend      text not null default '',
  deadline     date,
  is_active    boolean not null default true,
  created_at   timestamptz not null default now()
);

alter table job_openings enable row level security;
create policy "openings_read" on job_openings for select using (true);
create policy "openings_write" on job_openings for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ── applications ─────────────────────────────────────────────
create table if not exists applications (
  id           uuid primary key default uuid_generate_v4(),
  opening_id   uuid references job_openings(id) on delete set null,
  name         text not null,
  email        text not null,
  phone        text not null default '',
  resume_url   text not null default '',
  cover_letter text not null default '',
  status       text not null default 'pending' check (status in ('pending', 'shortlisted', 'rejected')),
  created_at   timestamptz not null default now()
);

alter table applications enable row level security;
create policy "applications_insert" on applications for insert using (true) with check (true);
create policy "applications_admin" on applications for all
  using (auth.role() = 'authenticated');

-- ── newsletter_subscribers ───────────────────────────────────
create table if not exists newsletter_subscribers (
  id                uuid primary key default uuid_generate_v4(),
  email             text unique not null,
  verified          boolean not null default false,
  verification_code text,
  code_expires_at   timestamptz,
  subscribed_at     timestamptz
);

alter table newsletter_subscribers enable row level security;
create policy "newsletter_insert" on newsletter_subscribers for insert using (true) with check (true);
create policy "newsletter_upsert" on newsletter_subscribers for update using (true);
create policy "newsletter_admin" on newsletter_subscribers for select
  using (auth.role() = 'authenticated');

-- ============================================================
-- Seed Data — 6 projects from existing frontend
-- ============================================================

insert into projects (slug, title, subtitle, body, status, tags, partner, image_url, featured, sort_order) values
(
  'local-to-global',
  'From LOCAL to GLOBAL',
  'Strengthening Youth-Led Action for a Clean Environment',
  'Supported by the Federal Ministry for Economic Cooperation and Development (BMZ), Germany, this project empowers young environmental leaders. Currently active in 13 states across India, it focuses on Knowledge, Action, and Policy Influence to support youth as agents of change at local, national, and regional levels.',
  'active',
  array['Youth', 'Policy', 'National'],
  'BMZ Germany',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
  true,
  1
),
(
  'green-catalyst',
  'Green Catalyst Programme',
  'Our flagship youth-led initiative',
  'We train enthusiastic college students from diverse disciplines to become informed changemakers. Green Catalysts independently design public discussions, community outreach, and environmental observances. In 2017–18, 35 trained students organized 43 environmental awareness programmes in adopted schools and villages.',
  'active',
  array['Youth', 'Education', 'Flagship'],
  'Paryavaran Mitra',
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
  false,
  2
),
(
  'carbon-markets',
  'International Carbon Markets in India',
  'Reforming offset mechanisms for genuine climate benefit',
  'In partnership with Carbon Market Watch, we examine the implications of international carbon markets for India. We advocate for strong safeguards, transparent rules, effective grievance mechanisms, and active civil society monitoring to ensure carbon markets genuinely contribute to sustainable development.',
  'active',
  array['Climate', 'Policy', 'Research'],
  'Carbon Market Watch',
  'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=800&q=80',
  false,
  3
),
(
  'uk-india',
  'UK–India Collaborative Research',
  'Land Acquisition, Rehabilitation and Resettlement',
  'Funded by the British Academy (2020) and led by Northumbria University, UK, this 18-month collaborative study critically examines the implementation and impact of Rehabilitation and Resettlement provisions on vulnerable poor communities under the LARR Act.',
  'completed',
  array['Research', 'Land Rights', 'International'],
  'British Academy / Northumbria University',
  'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80',
  false,
  4
),
(
  'samvaad',
  'SAMVAAD Webinar Series',
  'Expert dialogues on ecology during COVID-19',
  'Launched in May 2020 by Green Catalyst members in response to pandemic restrictions, SAMVAAD was an online series featuring expert interactive sessions on pressing ecological issues. We successfully completed 25 webinars in collaboration with The Raah Foundation and Gujarat Vidyapith.',
  'completed',
  array['Education', 'COVID-19', 'Webinar'],
  'Raah Foundation / Gujarat Vidyapith',
  'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=800&q=80',
  false,
  5
),
(
  'covid-rollback',
  'Industry Rollback & COVID-19',
  'Environmental policy compliance in Gujarat',
  'As the Gujarat Government resumed industrial operations amid lockdown, we conducted extensive research documenting policy changes affecting labour rights, industrial safety, and environmental protection. Our report provided policy recommendations promoting SDGs 3, 6, 8, 11, 13, 14 and 15.',
  'completed',
  array['Policy', 'Industry', 'Gujarat'],
  'Paryavaran Mitra',
  'https://images.unsplash.com/photo-1565127452782-7e68a58b0062?auto=format&fit=crop&w=800&q=80',
  false,
  6
)
on conflict (slug) do nothing;

-- Seed default site content
insert into site_content (section, key, value) values
  ('footer', 'address', '502, Raj Avenue, Bhaikakanagar, Thaltej, Ahmedabad – 380059, Gujarat, India'),
  ('footer', 'email', 'connect@paryavaranmitra.org'),
  ('footer', 'phone', '+91 79 2685 1321'),
  ('footer', 'regd_no', 'E/20934/Ahmedabad'),
  ('footer', 'fcra', '083780245'),
  ('footer', '80g', 'AACTP2344LF20214'),
  ('about', 'founded', '1997'),
  ('about', 'mission', 'To promote ecological justice, environmental literacy, and policy reform through grassroots action, research, and youth empowerment across India.')
on conflict (section, key) do nothing;
