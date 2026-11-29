-- AlgoYo'l — contest_list() stops recomputing every board on every call.
--
-- contest_list() runs on every page of the site (the header's "Jonli" dot)
-- and on the contests page. For each round's winner it used to run the whole
-- contest_standings(), so one call computed every board there is (~1 s of
-- database time with 17 rounds), the live round's included. The load test of
-- 2026-11-29 showed it failing for ordinary visitors once a round was busy.
--
-- 1. contest_winner_cache keeps a finished round's winner for 10 minutes.
-- 2. contest_list() is 069's, except that `winner` is null until a round has
--    finished (the page only shows it then) and comes from that cache.
--    Because it now writes the cache, it is VOLATILE plpgsql (clients call it
--    with POST, so PostgREST runs it read-write).
--
-- Safe to re-run. Nothing in the client changes.

create table if not exists public.contest_winner_cache (
  contest_id uuid primary key references public.contests on delete cascade,
  winner jsonb,
  computed_at timestamptz not null default now()
);
alter table public.contest_winner_cache enable row level security;
-- No policy: read and written only inside contest_list().

create or replace function public.contest_list_winner(p_c public.contests)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_w jsonb; v_at timestamptz;
begin
  if now() < p_c.starts_at + make_interval(mins => p_c.duration_minutes) then return null; end if;
  select winner, computed_at into v_w, v_at from contest_winner_cache where contest_id = p_c.id;
  if v_at is not null and v_at > now() - interval '10 minutes' then return v_w; end if;
  select jsonb_build_object('username', w ->> 'username', 'display_name', w ->> 'display_name') into v_w
    from jsonb_array_elements(contest_standings(p_c.slug) -> 'rows') w
   limit 1;
  insert into contest_winner_cache (contest_id, winner, computed_at) values (p_c.id, v_w, now())
  on conflict (contest_id) do update set winner = excluded.winner, computed_at = excluded.computed_at;
  return v_w;
end $$;
revoke all on function public.contest_list_winner(public.contests) from public, anon, authenticated;

create or replace function public.contest_list()
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare result jsonb;
begin
  select coalesce(jsonb_agg(x.payload order by x.starts_at desc), '[]'::jsonb) into result
  from (
    select c.starts_at,
           jsonb_build_object(
             'slug',             c.slug,
             'number',           c.number,
             'title_uz',         c.title_uz,
             'title_en',         c.title_en,
             'starts_at',        c.starts_at,
             'duration_minutes', c.duration_minutes,
             'archived',         c.archived,
             'hidden',           c.hidden,
             'kind',             c.kind,
             'status',           c.status,
             'my_role',          contest_role(c.id),
             'invited',          (select s.role from contest_staff s where s.contest_id = c.id
                                    and s.user_id = auth.uid() and s.status = 'pending'),
             'registered',       (select count(*) from contest_registrations r where r.contest_id = c.id),
             'me_registered',    exists (select 1 from contest_registrations r
                                          where r.contest_id = c.id and r.user_id = auth.uid()),
             'participants',     (select count(distinct e.user_id) from contest_entries e
                                   where e.contest_id = c.id),
             'problems',         (select coalesce(jsonb_agg(jsonb_build_object(
                                            'idx', p.idx, 'rating', p.rating) order by p.idx), '[]'::jsonb)
                                    from contest_problems p where p.contest_id = c.id),
             'winner',           contest_list_winner(c)
           ) as payload
    from contests c
   where not c.hidden or contest_can_preview(c.id)
  ) x;
  return result;
end $$;

revoke all on function public.contest_list() from public;
grant execute on function public.contest_list() to anon, authenticated;
