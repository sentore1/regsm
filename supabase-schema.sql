-- Run this in your Supabase SQL editor

-- ─────────────────────────────────────────────
-- PROFILES
-- ─────────────────────────────────────────────
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  affiliation text,
  role text default 'author' check (role in ('author', 'editor', 'reviewer', 'admin')),
  created_at timestamptz default now()
);

-- ─────────────────────────────────────────────
-- JOURNALS
-- ─────────────────────────────────────────────
create table if not exists journals (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  name text not null,
  short_name text not null,
  issn text,
  eissn text,
  description text,
  cover_color text default '#1e3a5f',
  accent_color text default '#c9a84c',
  frequency text,
  impact_factor text,
  current_volume integer default 1,
  current_issue integer default 1,
  current_year integer default extract(year from now())::integer,
  editor text,
  editor_affiliation text,
  scope text,
  publication_types text[],
  active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ─────────────────────────────────────────────
-- EDITORIAL BOARD MEMBERS
-- ─────────────────────────────────────────────
create table if not exists editorial_board (
  id uuid default gen_random_uuid() primary key,
  journal_id uuid references journals(id) on delete cascade,
  name text not null,
  role text,
  affiliation text,
  sort_order integer default 0
);

-- ─────────────────────────────────────────────
-- SUBMISSIONS  (must come BEFORE articles)
-- ─────────────────────────────────────────────
create table if not exists submissions (
  id uuid default gen_random_uuid() primary key,
  journal_slug text not null,
  journal_id uuid references journals(id) on delete set null,
  author_id uuid references profiles(id) on delete cascade,
  title text not null,
  abstract text,
  keywords text,
  authors_list text,
  file_url text,
  file_name text,
  status text default 'submitted' check (status in ('submitted','under_review','revisions_required','accepted','published','rejected')),
  cover_letter text,
  editor_notes text,
  review_comment text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ─────────────────────────────────────────────
-- ARTICLES  (references submissions, so comes after)
-- ─────────────────────────────────────────────
create table if not exists articles (
  id uuid default gen_random_uuid() primary key,
  journal_id uuid references journals(id) on delete cascade,
  title text not null,
  authors text[],
  abstract text,
  keywords text[],
  doi text,
  pages text,
  volume integer,
  issue integer,
  year integer,
  status text default 'draft' check (status in ('draft','published','retracted')),
  pdf_url text,
  submission_id uuid references submissions(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ─────────────────────────────────────────────
-- REVIEWS
-- ─────────────────────────────────────────────
create table if not exists reviews (
  id uuid default gen_random_uuid() primary key,
  submission_id uuid references submissions(id) on delete cascade,
  reviewer_id uuid references profiles(id),
  recommendation text check (recommendation in ('accept','minor_revisions','major_revisions','reject')),
  comments text,
  submitted_at timestamptz
);

-- ─────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────────
alter table profiles        enable row level security;
alter table journals        enable row level security;
alter table editorial_board enable row level security;
alter table articles        enable row level security;
alter table submissions     enable row level security;
alter table reviews         enable row level security;

-- Helper: check if current user is admin or editor
create or replace function is_admin_or_editor()
returns boolean language sql security definer as $$
  select exists (
    select 1 from profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

-- PROFILES policies
create policy "Users can view own profile"   on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);
create policy "Admins can view all profiles" on profiles for select using (is_admin_or_editor());

-- JOURNALS policies
create policy "Anyone can read active journals" on journals for select using (active = true);
create policy "Admins can read all journals"    on journals for select using (is_admin_or_editor());
create policy "Admins can insert journals"      on journals for insert with check (is_admin_or_editor());
create policy "Admins can update journals"      on journals for update using (is_admin_or_editor());
create policy "Admins can delete journals"      on journals for delete using (is_admin_or_editor());

-- EDITORIAL BOARD policies
create policy "Anyone can read editorial board"   on editorial_board for select using (true);
create policy "Admins can manage editorial board" on editorial_board for all using (is_admin_or_editor());

-- ARTICLES policies
create policy "Anyone can read published articles" on articles for select using (status = 'published');
create policy "Admins can read all articles"       on articles for select using (is_admin_or_editor());
create policy "Admins can insert articles"         on articles for insert with check (is_admin_or_editor());
create policy "Admins can update articles"         on articles for update using (is_admin_or_editor());
create policy "Admins can delete articles"         on articles for delete using (is_admin_or_editor());

-- SUBMISSIONS policies
create policy "Authors see own submissions"   on submissions for select using (auth.uid() = author_id);
create policy "Authors insert submissions"    on submissions for insert with check (auth.uid() = author_id);
create policy "Authors update own submissions" on submissions for update using (auth.uid() = author_id);
create policy "Admins see all submissions"    on submissions for select using (is_admin_or_editor());
create policy "Admins update all submissions" on submissions for update using (is_admin_or_editor());

-- REVIEWS policies
create policy "Reviewers see assigned reviews" on reviews for select using (auth.uid() = reviewer_id);
create policy "Reviewers insert reviews"       on reviews for insert with check (auth.uid() = reviewer_id);
create policy "Admins see all reviews"         on reviews for select using (is_admin_or_editor());

-- ─────────────────────────────────────────────
-- GRANT table access to anon + authenticated roles
-- (RLS policies filter rows, but grants allow the roles to even attempt reads)
-- ─────────────────────────────────────────────
grant select on journals        to anon, authenticated;
grant select on editorial_board to anon, authenticated;
grant select, insert, update, delete on articles to anon, authenticated;

grant select, insert, update on submissions to authenticated;
grant select, insert, update on reviews     to authenticated;
grant select, update         on profiles    to authenticated;
grant insert                 on profiles    to authenticated;

-- Admins/editors get full access via RLS — no extra grants needed
-- (service_role bypasses RLS entirely for admin ops done server-side)
-- ─────────────────────────────────────────────
insert into journals (slug, name, short_name, issn, eissn, description, cover_color, accent_color, frequency, impact_factor, current_volume, current_issue, current_year, editor, editor_affiliation, scope, publication_types)
values
(
  'afrotropical-environment-and-wildlife',
  'Afrotropical Environment and Wildlife',
  'AEW',
  '2026-5980',
  '2026-5999',
  'A peer-reviewed open-access journal publishing original research on the ecology, conservation, and management of Afrotropical environments and wildlife.',
  '#1a4a1e',
  '#5ca85e',
  'Biannual',
  '1.85',
  1, 1, 2024,
  'Prof. Emmanuel Nkosi, PhD',
  'University of Pretoria',
  'Publishes original articles on wildlife ecology, biodiversity, habitat conservation, environmental policy, and natural resource management across the Afrotropical region.',
  ARRAY['Original Articles']
),
(
  'issues-and-perspectives-on-african-science',
  'Issues and Perspectives on African Science',
  'IPAS',
  '2026-6014',
  '2026-6022',
  'An open-access journal publishing insights, perspectives, essays, opinions, and policy briefs on the advancement of science in Africa.',
  '#3d1c00',
  '#d47c2f',
  'Continuous',
  '1.42',
  1, 1, 2024,
  'Prof. Ngozi Adeyemi, PhD',
  'African Academy of Sciences',
  'Publishes short-form scholarly contributions on science policy, research capacity, innovation ecosystems, and the broader social and institutional dimensions of science in Africa.',
  ARRAY['Insights', 'Perspectives', 'Essays', 'Opinions', 'Policy Briefs']
),
(
  'theriologica-africana',
  'Theriologica Africana: African Mammal Science',
  'TA',
  '2026-6049',
  '2026-6057',
  'A peer-reviewed journal dedicated to original and review articles in the ecological, physiological, anatomical, reproductive, veterinary, and health sciences of African and domestic mammals.',
  '#2c1a00',
  '#b8860b',
  'Biannual',
  '2.03',
  1, 1, 2024,
  'Prof. John Mwenda, BVSc, PhD',
  'University of Nairobi, Faculty of Veterinary Medicine',
  'Publishes original research and review articles in mammal ecological, physiological, anatomical, reproductive, veterinary, and health sciences. The scientific context extends to domestic mammals alongside African wildlife.',
  ARRAY['Original Articles', 'Review Articles']
)
on conflict (slug) do nothing;

-- ─────────────────────────────────────────────
-- SEED: Sample published articles
-- (uses journal slugs via subquery so IDs don't need to be hardcoded)
-- ─────────────────────────────────────────────
insert into articles (journal_id, title, authors, abstract, keywords, doi, pages, volume, issue, year, status)
select j.id,
  v.title, v.authors::text[], v.abstract, v.keywords::text[],
  v.doi, v.pages, v.volume, v.issue, v.year, 'published'
from journals j
join (values
  -- AEW articles
  ('afrotropical-environment-and-wildlife',
   'Population Dynamics of African Savanna Elephants in Semi-Arid Ecosystems: A Long-Term Study',
   '{Sipho Dlamini,Fatima Ouédraogo}',
   'We present a 15-year longitudinal study of African savanna elephant (Loxodonta africana) population trends across three semi-arid protected areas in southern Africa. Using aerial surveys and individual identification data from 2008–2023, we document a 12% decline in core populations attributed to water scarcity and human–wildlife conflict at range boundaries.',
   '{Loxodonta africana,population ecology,semi-arid,human–wildlife conflict,Afrotropical}',
   '10.xxxxx/aew.2024.1.1.001','1–19',1,1,2024),

  ('afrotropical-environment-and-wildlife',
   'Deforestation Drivers in the Congo Basin: Remote Sensing Evidence 2000–2023',
   '{Celestine Muamba,Yves Kabila,Rosa Hernandez}',
   'Using Landsat and Sentinel-2 imagery, we map forest cover change across 1.2 million km² of the Congo Basin. Agricultural encroachment accounts for 61% of deforestation, with artisanal mining contributing a further 18%. Community forest governance programs show measurable reductions in loss rates in treatment areas.',
   '{Congo Basin,deforestation,remote sensing,land use change,conservation}',
   '10.xxxxx/aew.2024.1.1.002','20–41',1,1,2024),

  -- IPAS articles
  ('issues-and-perspectives-on-african-science',
   'Decolonising Research Methodology: A Perspective from Sub-Saharan African Institutions',
   '{Zinhle Mokoena}',
   'This perspective argues that the persistent dominance of externally imposed research frameworks constrains knowledge production in Sub-Saharan Africa. Drawing on examples from education, health, and agriculture research, the author proposes an indigenisation roadmap centred on community epistemology, locally validated metrics, and reciprocal North–South partnerships.',
   '{decolonisation,research methodology,epistemology,Africa,science policy}',
   '10.xxxxx/ipas.2024.1.1.001','1–9',1,1,2024),

  ('issues-and-perspectives-on-african-science',
   'Open Access Publishing and the African Research Visibility Gap: A Policy Brief',
   '{Kwame Asante,Beatriz Santos}',
   'African researchers produce approximately 2.6% of global scientific output but represent only 0.9% of open-access publications indexed in major databases. This policy brief diagnoses the structural causes and recommends a continental APC waiver framework coordinated through the African Union.',
   '{open access,research visibility,APC,policy,African science}',
   '10.xxxxx/ipas.2024.1.1.002','10–16',1,1,2024),

  -- Theriologica Africana articles
  ('theriologica-africana',
   'Reproductive Seasonality and Hormonal Profiles of the African Wild Dog (Lycaon pictus) in Captive and Free-Ranging Populations',
   '{Nompumelelo Zulu,Patrick Osei,Claire Dumont}',
   'We compare reproductive endocrinology of African wild dogs (Lycaon pictus) across five captive facilities and two free-ranging packs in southern Africa using non-invasive fecal steroid analysis. Captive females exhibit significantly attenuated progesterone peaks and extended anestrus periods relative to wild counterparts.',
   '{Lycaon pictus,reproductive endocrinology,fecal steroids,captive breeding,carnivore conservation}',
   '10.xxxxx/ta.2024.1.1.001','1–22',1,1,2024),

  ('theriologica-africana',
   'Gastrointestinal Parasites of Free-Ranging African Buffalo (Syncerus caffer) in the Kruger National Park',
   '{Lerato Dlamini,Arnaud Legrand}',
   'Coprological and necropsy examination of 312 African buffalo reveals a helminth prevalence of 94.6%, dominated by Cooperia, Haemonchus, and Trichostrongylus species. Parasite burden peaks during the dry season and is positively associated with host age and body condition score.',
   '{Syncerus caffer,gastrointestinal parasites,helminths,Kruger,wildlife health}',
   '10.xxxxx/ta.2024.1.1.002','23–42',1,1,2024)

) as v(slug, title, authors, abstract, keywords, doi, pages, volume, issue, year)
on j.slug = v.slug
where not exists (
  select 1 from articles a where a.doi = v.doi
);

-- ─────────────────────────────────────────────
-- AUTO-CREATE PROFILE ON SIGNUP
-- ─────────────────────────────────────────────
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ─────────────────────────────────────────────
-- AUTO-UPDATE updated_at
-- ─────────────────────────────────────────────
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace trigger journals_updated_at    before update on journals    for each row execute procedure update_updated_at();
create or replace trigger articles_updated_at    before update on articles    for each row execute procedure update_updated_at();
create or replace trigger submissions_updated_at before update on submissions for each row execute procedure update_updated_at();
