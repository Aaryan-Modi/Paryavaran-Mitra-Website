-- ============================================================
-- Paryavaran Mitra — Create Media Items Table
-- Run this in Supabase SQL Editor or via supabase db push
-- ============================================================

create table if not exists media_items (
  id          uuid primary key default uuid_generate_v4(),
  src         text not null,
  filename    text not null default '',
  label       text not null default '',
  sort_order  int not null default 99,
  created_at  timestamptz not null default now()
);

alter table media_items enable row level security;

-- Public can read
create policy "media_items_read" on media_items for select using (true);

-- Only authenticated admins can write
create policy "media_items_write" on media_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Seed Data — Existing gallery images
insert into media_items (src, label, sort_order) values
('/gallery/01-gallery.jpg', 'Field documentation', 1),
('/gallery/02-gallery.jpg', 'Community engagement', 2),
('/gallery/03-gallery.jpg', 'Programme archive', 3),
('/gallery/04-gallery.jpg', 'Environmental awareness', 4),
('/gallery/05-gallery.jpg', 'Public work', 5),
('/gallery/06-gallery.jpg', 'Training and meetings', 6),
('/gallery/07-gallery.jpg', 'Community programme', 7),
('/gallery/08-gallery.jpg', 'Environmental event', 8),
('/gallery/09-gallery.jpg', 'Campaign archive', 9),
('/gallery/10-gallery.jpg', 'Field archive', 10),
('/gallery/11-gallery.jpg', 'Awareness archive', 11),
('/gallery/12-gallery.jpg', 'Meeting archive', 12)
on conflict do nothing;

-- Ensure roles have permissions (fixes 'permission denied' errors)
grant select, insert, update, delete on table media_items to anon, authenticated, service_role;
