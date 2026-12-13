-- ============================================================
--  WHALE DIVING — Valider un élève depuis l'e-mail d'alerte
--  (demande de Paco, 13/12/2026 : ne plus devoir se reconnecter
--  à l'espace moniteur pour accepter une inscription)
--
--  Chaque alerte « nouvelle inscription » contient un lien
--  whale-diving.re/valider/?j=<jeton>. Le jeton :
--   - est tiré au hasard (244 bits), un par inscription ;
--   - ne sert qu'UNE fois (valider OU refuser) ;
--   - expire au bout de 30 jours ;
--   - ne permet QUE d'accepter ou de refuser CET élève.
--  La page ne change rien toute seule : il faut appuyer sur
--  « Valider » (Gmail ouvre parfois les liens pour les vérifier).
--
--  À coller UNE FOIS dans Supabase : SQL Editor > New query > Run.
--  Ne touche pas au code secret de l'alerte déjà en place.
-- ============================================================

create table if not exists public.jetons_validation (
  jeton text primary key,
  eleve uuid not null references public.profils on delete cascade,
  expire_le timestamptz not null default now() + interval '30 days',
  utilise_le timestamptz
);
alter table public.jetons_validation enable row level security;
-- aucune règle : personne ne lit cette table directement, seulement les fonctions ci-dessous
revoke all on public.jetons_validation from anon, authenticated;

-- Crée le jeton d'un élève (appelée par l'alerte, jamais par le site)
create or replace function public.creer_jeton_validation(p_eleve uuid) returns text
language plpgsql security definer set search_path = public as $$
declare j text := replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '');
begin
  insert into public.jetons_validation (jeton, eleve) values (j, p_eleve);
  return j;
end $$;
revoke all on function public.creer_jeton_validation(uuid) from public, anon, authenticated;

-- Ce que la page affiche (prénom, nom, formation demandée…) si le jeton est bon
create or replace function public.voir_jeton_validation(p_jeton text)
returns table (prenom text, nom text, naissance date, tel text, formation_demandee text,
               niveau_actuel text, mineur boolean, autorisation_parentale boolean,
               statut text, jeton_ok boolean)
language sql security definer set search_path = public stable as $$
  select p.prenom, p.nom, p.naissance, p.tel, p.formation_demandee, p.niveau_actuel,
         p.mineur, p.autorisation_parentale, p.statut,
         (j.utilise_le is null and j.expire_le > now()) as jeton_ok
  from public.jetons_validation j join public.profils p on p.id = j.eleve
  where j.jeton = p_jeton and length(p_jeton) = 64
$$;
revoke all on function public.voir_jeton_validation(text) from public;
grant execute on function public.voir_jeton_validation(text) to anon, authenticated;

-- Accepter (avec la formation choisie) ou refuser l'élève. Même effet que les
-- boutons « Accepter » / « Refuser » de l'espace moniteur.
create or replace function public.valider_par_jeton(p_jeton text, p_formation text, p_accepter boolean)
returns text
language plpgsql security definer set search_path = public as $$
declare e uuid; prix numeric;
begin
  select j.eleve into e from public.jetons_validation j
  where j.jeton = p_jeton and length(p_jeton) = 64
    and j.utilise_le is null and j.expire_le > now()
  for update;
  if e is null then return 'jeton_invalide'; end if;
  if not exists (select 1 from public.profils where id = e and statut = 'attente') then
    update public.jetons_validation set utilise_le = now() where jeton = p_jeton;
    return 'deja_traite';
  end if;
  if p_accepter then
    prix := case p_formation when 'Niveau 1' then 450 when 'PE12' then 270
                             when 'PE40' then 320 when 'PA20' then 480 end;
    if prix is null then return 'formation_inconnue'; end if;
    update public.profils set statut = 'actif', formation = p_formation, formation_debut = current_date,
      pay_mode = 'forfait', pay_total = prix where id = e;
  else
    update public.profils set statut = 'refuse' where id = e;
  end if;
  update public.jetons_validation set utilise_le = now() where jeton = p_jeton;
  return case when p_accepter then 'accepte' else 'refuse' end;
end $$;
revoke all on function public.valider_par_jeton(text, text, boolean) from public;
grant execute on function public.valider_par_jeton(text, text, boolean) to anon, authenticated;

-- L'alerte (déjà installée, avec son code secret) envoie désormais aussi le jeton.
-- On modifie la fonction en place, sans réécrire le code secret.
do $$
declare d text;
begin
  d := pg_get_functiondef('public.alerte_paco()'::regprocedure);
  if position('creer_jeton_validation' in d) = 0 then
    d := replace(d, '''tel'', new.tel)',
      '''tel'', new.tel, ''jeton'', case when tg_op = ''INSERT'' then public.creer_jeton_validation(new.id) end)');
    if position('creer_jeton_validation' in d) = 0 then
      raise exception 'alerte_paco : ligne ''tel'' introuvable, rien modifié';
    end if;
    execute d;
  end if;
end $$;
