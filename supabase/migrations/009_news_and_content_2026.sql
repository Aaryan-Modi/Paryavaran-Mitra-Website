-- ============================================================
-- Paryavaran Mitra — 009: News table + 2026 content
-- Branch content/2026, written 17 Dec 2026. Run once in the
-- Supabase SQL Editor (or `supabase db push`). Safe to re-run:
-- every statement is idempotent.
--
-- 1. `news` table for dated updates (/news, Home, and the
--    "In the press" list on /publications), with RLS:
--    the public can read published rows only; signed-in
--    admins can read and write everything. Admin = any
--    authenticated user, the same rule as migrations 001-008.
-- 2. Seed: the 2026 items, mirrored in src/data/news.js
--    (the site shows that file until this table has rows).
--    Source: @paryavaran__mitra Instagram, SLIMS MoU page and
--    Gen Green YouTube episodes, read 17 Dec 2026. Where the
--    source gave only a month, the date is the Instagram post's.
-- 3. Four 2026 projects, and the Green Catalyst card's stale
--    "2017–18" sentence replaced with the 2026 award.
-- Not included on purpose (NGO has not confirmed): 2026 counts,
-- Toxics Link as named partner, status of LOCAL to GLOBAL and
-- Carbon Markets, ACAW session details.
-- ============================================================

-- ── 1. news table ─────────────────────────────────────────
create table if not exists news (
  id            uuid primary key default uuid_generate_v4(),
  slug          text unique,
  title         text not null,
  summary       text not null default '',
  published_on  date not null,
  category      text not null default 'news' check (category in ('news', 'press')),
  source        text not null default '',
  image_url     text not null default '',
  link          text not null default '',
  status        text not null default 'draft' check (status in ('draft', 'published')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists news_status_date_idx on news (status, published_on desc);

alter table news enable row level security;

drop policy if exists "news_public_read"  on news;
drop policy if exists "news_admin_read"   on news;
drop policy if exists "news_admin_insert" on news;
drop policy if exists "news_admin_update" on news;
drop policy if exists "news_admin_delete" on news;

-- Anyone (anon included) sees published rows only.
create policy "news_public_read" on news for select
  using (status = 'published');

-- Signed-in admins also see drafts, and can write.
create policy "news_admin_read" on news for select
  using (auth.role() = 'authenticated');
create policy "news_admin_insert" on news for insert
  with check (auth.role() = 'authenticated');
create policy "news_admin_update" on news for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
create policy "news_admin_delete" on news for delete
  using (auth.role() = 'authenticated');

grant select on table news to anon;
grant select, insert, update, delete on table news to authenticated;

-- ── 2. Seed 2026 news (published) ─────────────────────────
insert into news (slug, title, summary, published_on, category, source, image_url, link, status) values
  ('2026-12-acaw-thematic-partner', 'Thematic Partner for “Climate Wisdom” at Ahmedabad Climate Action Week 2027', 'Paryavaran Mitra is Thematic Partner for Climate Wisdom at Ahmedabad Climate Action Week, 22–24 January 2027.', '2026-12-07', 'news', '', '', 'https://www.instagram.com/p/DgrZi_nKKOf/', 'published'),
  ('2026-12-gen-green-youth-for-sabarmati', 'Gen Green: “Youth for Sabarmati”', 'The winning team from MCS NGC at Climate Catalyst Summit 3.0 spoke about the Sabarmati river on Gen Green, our radio series with Radio LJ.', '2026-12-11', 'news', 'Radio LJ', '', 'https://www.youtube.com/watch?v=iwWzr7MBuIA', 'published'),
  ('2026-11-air-quality-navgujarat-samay', 'Director’s article on air quality in Navgujarat Samay, and a TV debate', 'Director Mahesh Pandya wrote on air quality in his Navgujarat Samay column and joined a local TV debate on the subject.', '2026-11-13', 'press', 'Navgujarat Samay', '', 'https://www.instagram.com/p/Dfti4IzCe_8/', 'published'),
  ('2026-11-prakruti-sathe-jodan', '“Prakruti Sathe Jodan”: thanking 20+ institutions with GPCB', 'With the Gujarat Pollution Control Board, we thanked more than 20 schools and colleges for the 2026 Eco-Friendly Ganesha drive, at A.G. Teachers College, Ahmedabad.', '2026-11-02', 'news', '', '', 'https://www.instagram.com/p/DfRqWt3CTZJ/', 'published'),
  ('2026-10-gen-green-bavla', 'Gen Green: Govt. Arts and Science College, Bavla', 'The Bavla college team, winners of the “Waste Management & Smart City Cleanliness” theme at Climate Catalyst Summit 3.0, on Gen Green.', '2026-10-31', 'news', 'Radio LJ', '', 'https://www.youtube.com/watch?v=dPXG9eGxFvM', 'published'),
  ('2026-10-paper-shoes-80-marathons', 'Supporting the “80 marathons in 80 days” anti-plastic run', 'We supported Paper Shoes’ 80 marathons in 80 days run against plastic, from Ahmedabad.', '2026-10-16', 'news', '', '', 'https://www.instagram.com/p/DejN12oCWE8/', 'published'),
  ('2026-10-wildlife-week-ip-mission', 'Wildlife Protection Week at I. P. Mission School', 'Sessions for students of Std 5–8 during Wildlife Protection Week.', '2026-10-14', 'news', '', '', 'https://www.instagram.com/p/DeeBxgziZLx/', 'published'),
  ('2026-09-everyday-chemicals-ljias', 'Session on everyday chemical exposure, LJ Institute of Applied Sciences', 'A session on everyday chemical exposure for the Department of Biotechnology.', '2026-09-30', 'news', '', '', 'https://www.instagram.com/p/DegpAIAieLC/', 'published'),
  ('2026-09-climate-change-award', 'Green Catalyst wins the Climate Change Award 2026-27', 'Our Green Catalyst - Youth Leadership Programme received the Climate Change Award 2026-27 from the Climate Change Department, Government of Gujarat, at Swarnim Sankul-1, Gandhinagar.', '2026-09-16', 'news', '', '', 'https://www.instagram.com/p/DdYzt6UCSOb/', 'published'),
  ('2026-09-clean-air-day-panel', 'Panel on “Clean Air, Climate Action & Shared Prosperity”', 'A panel discussion for the International Day of Clean Air for Blue Skies.', '2026-09-07', 'news', '', '', 'https://www.instagram.com/p/DdL5cbhibsU/', 'published'),
  ('2026-08-mari-vaat', 'Director Mahesh Pandya in conversation on “Mari Vaat”', 'The Director’s life and work featured in the “Mari Vaat” conversation.', '2026-08-20', 'news', '', '', 'https://www.instagram.com/p/DcSvSiECex3/', 'published'),
  ('2026-08-slims-mou', 'MoU with SomLalit Institute of Management Studies (SLIMS)', 'A partnership for ESG, CSR and SDG learning, a “Green Innovators Challenge” hackathon and student internships.', '2026-08-05', 'news', '', '', 'https://mba.somlalit.org/mou-with-paryavaran-mitra/', 'published'),
  ('2026-06-youth-roundtable', 'Youth Roundtable 2026 on World Environment Day', 'Students of law, policy, science and literature discussed environmental questions together on World Environment Day.', '2026-06-05', 'news', '', '', 'https://www.instagram.com/p/DdvgKZoiW1w/', 'published'),
  ('2026-05-gen-green-launch', 'Gen Green: a weekly radio series with Radio LJ', 'Green Catalysts, teachers and our team now talk about the environment in plain language every week on Radio LJ and YouTube.', '2026-05-28', 'news', 'Radio LJ', '', 'https://www.instagram.com/p/DY4C4fTiTgB/', 'published'),
  ('2026-05-rotary-pollution-economy', '“Effects of Pollution on Economy”, Rotary Club of Kankaria', 'A talk by Director Mahesh Pandya.', '2026-05-11', 'news', '', '', 'https://www.instagram.com/p/DYeAht5CVPE/', 'published'),
  ('2026-04-art-for-earth', '“Art for Earth” on Earth Day', 'An Earth Day programme with KalaMandir (Gujarat Vidyapith) and the Gujarat Pollution Control Board.', '2026-04-21', 'news', '', '', 'https://www.instagram.com/p/DXeEsR-jLbx/', 'published'),
  ('2026-03-green-leaders-agian', 'Green Leaders training with the AGian Eco Club', 'Training for the eco club of A.G. Teachers College, Ahmedabad.', '2026-03-14', 'news', '', '', 'https://www.instagram.com/p/DV2sLmEjhyG/', 'published'),
  ('2026-02-zero-waste-ahmedabad', '“Zero Waste Ahmedabad” explainer series', 'An explainer series on a zero-waste Ahmedabad, including the Solid Waste Management Rules 2026.', '2026-02-18', 'news', '', '', 'https://www.instagram.com/p/DU5ZR_3iayo/', 'published')
on conflict (slug) do nothing;

-- Two more Navgujarat Samay column posts found on Instagram whose
-- topics were not recorded: kept as hidden drafts for staff to
-- fill in (title, article date) and publish from /admin/news.
insert into news (slug, title, summary, published_on, category, source, link, status) values
  ('draft-navgujarat-samay-2026-02', 'Navgujarat Samay column (topic to fill in)', '', '2026-02-14', 'press', 'Navgujarat Samay', 'https://www.instagram.com/p/DUuwA_AiQiH/', 'draft'),
  ('draft-navgujarat-samay-2026-08', 'Navgujarat Samay column (topic to fill in)', '', '2026-08-01', 'press', 'Navgujarat Samay', 'https://www.instagram.com/p/DbfV8L3DkFW/', 'draft')
on conflict (slug) do nothing;

-- ── 3. 2026 projects (mirrored in src/data/projects.js) ───
insert into projects (slug, title, subtitle, body, status, tags, partner, image_url, featured, sort_order) values
(
  'climate-catalyst-summit-3',
  'Climate Catalyst Summit 3.0',
  'College teams propose local climate solutions',
  'College teams from the Ahmedabad zone proposed local solutions on themes such as waste management, smart-city cleanliness and the Sabarmati river. Winning teams went on to speak on Radio LJ’s Gen Green.',
  'completed',
  array['Youth', 'Climate', 'Gujarat'],
  'Green Catalyst, Radio LJ',
  '',
  false,
  7
),
(
  'gen-green-radio',
  'Gen Green radio series',
  'Weekly environment conversations with Radio LJ',
  'A weekly radio and YouTube series in which Green Catalysts, teachers and our team discuss environmental issues with the public.',
  'active',
  array['Youth', 'Media'],
  'Radio LJ',
  '',
  false,
  8
),
(
  'eco-friendly-ganesha-2026',
  'Eco-Friendly Ganesha and Prakruti Sathe Jodan',
  'Festival awareness with student-teachers and schools',
  'B.Ed. student-teachers ran awareness sessions in schools and helped students make clay Ganesha idols. On 2 November 2026, more than 20 institutions were thanked at A.G. Teachers College, Ahmedabad.',
  'completed',
  array['Education', 'Festivals'],
  'Gujarat Pollution Control Board, A.G. Teachers College',
  '',
  false,
  9
),
(
  'everyday-chemicals',
  'Everyday Chemicals awareness',
  'Chemicals in plastics and household products',
  'Talks and a weekly explainer series on chemicals in plastics and household products, and who carries the heaviest exposure.',
  'active',
  array['Health', 'Chemicals'],
  'Paryavaran Mitra',
  '',
  false,
  10
)
on conflict (slug) do nothing;

-- Green Catalyst card: replace the 2017–18 sentence (001 seed uses an
-- en dash; the pattern accepts either dash). No-op if already edited.
update projects
set body = regexp_replace(
  body,
  'In 2017.18, 35 trained students organized 43 environmental awareness programmes in adopted schools and villages\.',
  'In 2026 the programme received the Climate Change Award 2026-27 from the Climate Change Department, Government of Gujarat.'
)
where slug = 'green-catalyst';
