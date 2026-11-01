-- AlgoYo'l — geometry problems no longer come up in duels.
--
-- Every duel picker — duel_pick_problems() (016) for searches and bot duels,
-- and the friend-duel accept in 054 — draws only from rows of
-- duel_problem_pool that are `enabled`. The 31 geometry rows are switched off
-- here; they stay in the bank and on /problem/<id> as before.
--
-- The problem-bank migrations (032 ... 091) add pool rows with the default
-- enabled = true and their upsert never touches `enabled`, so a new geometry
-- problem would slip back in. The trigger below keeps any row whose topic is
-- geometry disabled, whoever writes it.
--
-- Duels already under way keep the problems they were dealt. Run AFTER 091.
-- Safe to re-run.

create or replace function public.duel_pool_no_geometry()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.topic = 'geometry' then new.enabled := false; end if;
  return new;
end $$;

drop trigger if exists trg_duel_pool_no_geometry on public.duel_problem_pool;
create trigger trg_duel_pool_no_geometry
  before insert or update on public.duel_problem_pool
  for each row execute function public.duel_pool_no_geometry();

update public.duel_problem_pool set enabled = false where topic = 'geometry' and enabled;
