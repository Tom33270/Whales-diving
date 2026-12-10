-- ============================================================
--  WHALE DIVING — Alerte e-mail à Paco
--  Nouvelle inscription élève, ou certificat médical déposé
--  → la base appelle la fonction « alerte-paco », qui envoie un e-mail
--  à whalediving.re@gmail.com.
-- ============================================================
create extension if not exists pg_net;

create or replace function public.alerte_paco() returns trigger
language plpgsql security definer set search_path = public as $$
declare quoi text;
begin
  if new.role <> 'eleve' then return new; end if;
  if tg_op = 'INSERT' then
    quoi := 'inscription';
  elsif new.caci_statut = 'envoye' and old.caci_statut is distinct from 'envoye' then
    quoi := 'certificat';
  else
    return new;
  end if;
  begin
  perform net.http_post(
    url := 'https://oylsrjngoajzppuziuol.supabase.co/functions/v1/alerte-paco',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-alerte', 'A_REMPLACER_PAR_LE_CODE_SECRET'),
    body := jsonb_build_object('quoi', quoi, 'prenom', new.prenom, 'nom', new.nom,
      'formation', coalesce(new.formation, new.formation_demandee),
      'email', new.email, 'tel', new.tel));
  exception when others then null; -- une alerte ratée ne bloque jamais l'inscription
  end;
  return new;
end $$;

revoke all on function public.alerte_paco() from public, anon, authenticated;

drop trigger if exists alerte_paco_inscription on public.profils;
create trigger alerte_paco_inscription after insert on public.profils
  for each row execute function public.alerte_paco();

drop trigger if exists alerte_paco_certificat on public.profils;
create trigger alerte_paco_certificat after update of caci_statut on public.profils
  for each row execute function public.alerte_paco();
