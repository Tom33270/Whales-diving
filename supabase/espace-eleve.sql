-- ============================================================
--  WHALE DIVING — Espace élève / espace moniteur
--  À coller UNE FOIS dans Supabase : SQL Editor > New query > Run.
--  Crée les tables, les règles de sécurité (chaque élève ne voit que
--  ses données, Paco voit tout) et le dossier privé des certificats.
-- ============================================================

-- Adresse du moniteur : le compte créé avec cette adresse devient « moniteur ».
-- (à changer ici seulement si Paco change de boîte mail)
create or replace function public.email_moniteur() returns text
language sql immutable as $$ select 'whalediving.re@gmail.com'::text $$;

-- ---------- Profils (un par élève, un pour Paco) ----------
create table if not exists public.profils (
  id uuid primary key references auth.users on delete cascade,
  email text not null,
  role text not null default 'eleve' check (role in ('eleve', 'moniteur')),
  statut text not null default 'attente' check (statut in ('attente', 'actif', 'refuse', 'archive')),
  prenom text,
  nom text,
  naissance date,
  tel text,
  adresse text,
  niveau_actuel text,
  formation_demandee text,
  formation text,
  formation_debut date,
  urgence text,
  mineur boolean not null default false,
  autorisation_parentale boolean not null default false,
  consent_rgpd boolean not null default false,
  consent_date timestamptz,
  pay_mode text not null default 'forfait' check (pay_mode in ('forfait', 'seance')),
  pay_total numeric not null default 0,
  photos_lien text,
  photos_mdp text,
  caci_statut text not null default 'aucun' check (caci_statut in ('aucun', 'envoye', 'valide', 'refuse')),
  caci_fichier text,
  caci_date date,
  caci_note text,
  cree_le timestamptz not null default now()
);

-- ---------- Carnet de plongée ----------
create table if not exists public.plongees (
  id uuid primary key default gen_random_uuid(),
  eleve uuid not null references public.profils on delete cascade,
  formation text not null,
  date date not null,
  site text,
  prof numeric,
  duree integer,
  temp numeric,
  exercices integer[] not null default '{}',
  remarque text,
  signee boolean not null default false,
  signee_le timestamptz,
  cree_le timestamptz not null default now()
);

-- ---------- Fiche de progression ----------
create table if not exists public.progression (
  eleve uuid not null references public.profils on delete cascade,
  formation text not null,
  idx integer not null,
  coche_eleve boolean not null default false,
  valide boolean not null default false,
  primary key (eleve, formation, idx)
);

-- ---------- Quiz ----------
create table if not exists public.quiz (
  id uuid primary key default gen_random_uuid(),
  eleve uuid not null references public.profils on delete cascade,
  formation text not null,
  reponses jsonb not null,
  score integer not null,
  total integer not null,
  corrige boolean not null default false,
  commentaire text,
  cree_le timestamptz not null default now()
);

-- ---------- Paiements (saisis par Paco) ----------
create table if not exists public.paiements (
  id uuid primary key default gen_random_uuid(),
  eleve uuid not null references public.profils on delete cascade,
  date date not null default current_date,
  montant numeric not null check (montant > 0),
  moyen text not null,
  note text,
  cree_le timestamptz not null default now()
);

-- ---------- Réglages (une seule ligne) ----------
create table if not exists public.reglages (
  id integer primary key default 1 check (id = 1),
  blocage integer not null default 2 check (blocage between 1 and 3)
);
insert into public.reglages (id) values (1) on conflict do nothing;

-- ============================================================
--  Fonctions
-- ============================================================
create or replace function public.est_moniteur() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profils where id = auth.uid() and role = 'moniteur');
$$;

-- Nouveau compte : crée le profil à partir du formulaire d'inscription
create or replace function public.nouveau_compte() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  est_paco boolean := lower(new.email) = email_moniteur();
begin
  insert into profils (id, email, role, statut, prenom, nom, naissance, tel, adresse,
    niveau_actuel, formation_demandee, urgence, mineur, autorisation_parentale,
    consent_rgpd, consent_date)
  values (new.id, lower(new.email),
    case when est_paco then 'moniteur' else 'eleve' end,
    case when est_paco then 'actif' else 'attente' end,
    left(m->>'prenom', 80), left(m->>'nom', 80),
    case when (m->>'naissance') ~ '^\d{4}-\d{2}-\d{2}$' then (m->>'naissance')::date end,
    left(m->>'tel', 40), left(m->>'adresse', 200), left(m->>'niveau', 80),
    left(m->>'formation', 40), left(m->>'urgence', 160),
    coalesce((m->>'mineur')::boolean, false), coalesce((m->>'parent')::boolean, false),
    coalesce((m->>'rgpd')::boolean, false),
    case when coalesce((m->>'rgpd')::boolean, false) then now() end)
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.nouveau_compte();

-- Carnet ouvert ? Le certificat déposé suffit (Paco, 28/12/2026), sans attendre sa
-- validation. Sans certificat déposé, le carnet se bloque à partir de la
-- plongée n° « blocage » (réglable par Paco, de 1 à 3).
create or replace function public.carnet_ouvert(e uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select
    p.caci_statut = 'envoye'
    or (p.caci_statut = 'valide' and p.caci_date is not null
      and p.caci_date + interval '1 year' > coalesce(p.formation_debut, current_date))
    or (select count(*) from plongees x where x.eleve = e and x.formation = p.formation)
       < (select blocage from reglages where id = 1) - 1
  from profils p where p.id = e and p.statut = 'actif';
$$;

-- L'élève dépose son certificat (le fichier est déjà dans le dossier privé)
create or replace function public.deposer_caci(chemin text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or chemin not like auth.uid()::text || '/%' then
    raise exception 'chemin refusé';
  end if;
  update profils set caci_statut = 'envoye', caci_fichier = chemin, caci_note = null
  where id = auth.uid();
end $$;

-- ============================================================
--  Droits d'accès par l'API : seuls les comptes connectés, jamais les visiteurs
-- ============================================================
grant usage on schema public to authenticated;
revoke all on public.profils, public.plongees, public.progression, public.quiz,
  public.paiements, public.reglages from anon;
grant select, insert, update, delete on public.profils, public.plongees, public.progression,
  public.quiz, public.paiements, public.reglages to authenticated;
revoke execute on function public.est_moniteur(), public.carnet_ouvert(uuid),
  public.deposer_caci(text) from public, anon;
grant execute on function public.est_moniteur(), public.carnet_ouvert(uuid),
  public.deposer_caci(text) to authenticated;

-- ============================================================
--  Règles de sécurité (RLS)
-- ============================================================
alter table public.profils enable row level security;
alter table public.plongees enable row level security;
alter table public.progression enable row level security;
alter table public.quiz enable row level security;
alter table public.paiements enable row level security;
alter table public.reglages enable row level security;

drop policy if exists profils_lire on public.profils;
create policy profils_lire on public.profils for select
  using (id = auth.uid() or est_moniteur());
drop policy if exists profils_paco on public.profils;
create policy profils_paco on public.profils for update
  using (est_moniteur()) with check (est_moniteur());
drop policy if exists profils_suppr on public.profils;
create policy profils_suppr on public.profils for delete using (est_moniteur());

drop policy if exists plongees_lire on public.plongees;
create policy plongees_lire on public.plongees for select
  using (eleve = auth.uid() or est_moniteur());
drop policy if exists plongees_ajout on public.plongees;
create policy plongees_ajout on public.plongees for insert
  with check (est_moniteur() or (eleve = auth.uid() and signee = false
    and formation = (select formation from profils where id = auth.uid())
    and carnet_ouvert(auth.uid())));
drop policy if exists plongees_modif on public.plongees;
create policy plongees_modif on public.plongees for update
  using (est_moniteur() or (eleve = auth.uid() and signee = false))
  with check (est_moniteur() or (eleve = auth.uid() and signee = false));
drop policy if exists plongees_suppr on public.plongees;
create policy plongees_suppr on public.plongees for delete
  using (est_moniteur() or (eleve = auth.uid() and signee = false));

drop policy if exists progression_lire on public.progression;
create policy progression_lire on public.progression for select
  using (eleve = auth.uid() or est_moniteur());
drop policy if exists progression_ajout on public.progression;
create policy progression_ajout on public.progression for insert
  with check (est_moniteur() or (eleve = auth.uid() and valide = false));
drop policy if exists progression_modif on public.progression;
create policy progression_modif on public.progression for update
  using (est_moniteur() or (eleve = auth.uid() and valide = false))
  with check (est_moniteur() or (eleve = auth.uid() and valide = false));

drop policy if exists quiz_lire on public.quiz;
create policy quiz_lire on public.quiz for select
  using (eleve = auth.uid() or est_moniteur());
drop policy if exists quiz_ajout on public.quiz;
create policy quiz_ajout on public.quiz for insert
  with check (eleve = auth.uid() and corrige = false and commentaire is null);
drop policy if exists quiz_paco on public.quiz;
create policy quiz_paco on public.quiz for update
  using (est_moniteur()) with check (est_moniteur());
drop policy if exists quiz_suppr on public.quiz;
create policy quiz_suppr on public.quiz for delete using (est_moniteur());

drop policy if exists paiements_lire on public.paiements;
create policy paiements_lire on public.paiements for select
  using (eleve = auth.uid() or est_moniteur());
drop policy if exists paiements_paco on public.paiements;
create policy paiements_paco on public.paiements for all
  using (est_moniteur()) with check (est_moniteur());

drop policy if exists reglages_lire on public.reglages;
create policy reglages_lire on public.reglages for select using (auth.uid() is not null);
drop policy if exists reglages_paco on public.reglages;
create policy reglages_paco on public.reglages for update
  using (est_moniteur()) with check (est_moniteur());

-- ============================================================
--  Dossier privé des certificats médicaux (données de santé)
--  10 Mo maximum, PDF ou photo. Seuls l'élève (dépôt) et Paco (lecture,
--  suppression) y ont accès. Paco range le certificat dans la BeeStation
--  puis l'efface du site.
-- ============================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('certificats', 'certificats', false, 10485760,
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'])
on conflict (id) do nothing;

drop policy if exists caci_depot on storage.objects;
create policy caci_depot on storage.objects for insert to authenticated
  with check (bucket_id = 'certificats' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists caci_lire on storage.objects;
create policy caci_lire on storage.objects for select to authenticated
  using (bucket_id = 'certificats' and (est_moniteur() or (storage.foldername(name))[1] = auth.uid()::text));
drop policy if exists caci_effacer on storage.objects;
create policy caci_effacer on storage.objects for delete to authenticated
  using (bucket_id = 'certificats' and est_moniteur());
