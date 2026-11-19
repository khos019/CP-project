-- 094: the streak is counted from what the server can see, not only from what
-- a browser remembered to report.
--
-- Learners were losing streaks on days they had done everything. The checklist
-- in the shop is drawn from this browser's localStorage, while the streak is
-- read from daily_activity, and three things fed the first without the second:
--
--   * a duel was reported only by the arena screen that watched it end. Leave
--     the arena, reload, or let the match time out on another page and the
--     duel never reached daily_activity — the duel_matches row says it was
--     played, the streak said it was not;
--   * a finished topic was reported once, fire-and-forget. If that one request
--     failed (an access token a laptop slept through, a flaky connection) the
--     topic was gone, although unit_progress holds the finished unit;
--   * heartbeats sent with an expired token were dropped the same way, so the
--     minutes on the server fell short of the minutes on screen.
--
-- So a day is now judged on the evidence already in the database:
--
--   duels   = greatest(reported duels, finished duels in duel_matches that day)
--   topics  = greatest(reported topics, units that crossed into done that day)
--   seconds = reported seconds + the length of that day's finished duels that
--             were never reported (record_duel_activity credits the rest)
--
-- Units that cross into done are logged from now on by a trigger; units done
-- before this migration are backfilled from unit_progress.updated_at, the best
-- date the database has for them.
--
-- sync_activity() lets a browser lift the last seven days up to what it holds
-- locally. It can only raise a day, never lower it, only for a day the server
-- already has some evidence of, and within the same per-day ceilings the
-- heartbeat already allows — it grants nothing a client could not already get
-- from record_activity() on the day itself.
--
-- Because the streak is recomputed from history, a run that the old counting
-- broke heals by itself once this runs. claim_streak_coins() then pays the
-- healed run without paying any calendar day twice (see below).
--
-- Run AFTER 001-093. Safe to re-run.

-- ---------------------------------------------------------------------------
-- 1. The day each unit was finished.
-- ---------------------------------------------------------------------------
create table if not exists public.unit_done_days (
  user_id   uuid not null references public.profiles on delete cascade,
  unit_slug text not null,
  day       date not null,
  primary key (user_id, unit_slug)
);
create index if not exists idx_unit_done_days on public.unit_done_days(user_id, day);
-- Only the definer functions below read or write it.
alter table public.unit_done_days enable row level security;

create or replace function public.log_unit_done()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.solved and new.quiz_score >= 70
     and (tg_op = 'INSERT' or not (old.solved and old.quiz_score >= 70)) then
    insert into unit_done_days(user_id, unit_slug, day)
    values (new.user_id, new.unit_slug, (now() at time zone 'utc')::date)
    on conflict (user_id, unit_slug) do nothing;
  end if;
  return new;
end $$;

drop trigger if exists trg_log_unit_done on public.unit_progress;
create trigger trg_log_unit_done after insert or update on public.unit_progress
  for each row execute function public.log_unit_done();

insert into public.unit_done_days(user_id, unit_slug, day)
select user_id, unit_slug, (updated_at at time zone 'utc')::date
  from public.unit_progress
 where solved and quiz_score >= 70
on conflict (user_id, unit_slug) do nothing;

-- ---------------------------------------------------------------------------
-- 2. One day, as the server sees it.
-- ---------------------------------------------------------------------------
create or replace function public.activity_on(p_user uuid, p_day date)
returns table(active_seconds int, duels int, topics int)
language sql stable security definer set search_path = public as $$
  with a as (
    select coalesce(max(d.active_seconds), 0) s, coalesce(max(d.duels), 0) du, coalesce(max(d.topics), 0) t
      from daily_activity d where d.user_id = p_user and d.day = p_day
  ), m as (
    select count(*)::int n,
           coalesce(sum(case when c.match_id is null
             then greatest(0, extract(epoch from (dm.finished_at - dm.started_at))::int) else 0 end), 0)::int unpaid
      from duel_match_players p
      join duel_matches dm on dm.id = p.match_id
      left join duel_activity_credit c on c.match_id = p.match_id and c.user_id = p_user
     where p.user_id = p_user and dm.status = 'finished'
       and (dm.finished_at at time zone 'utc')::date = p_day
  ), u as (
    select count(*)::int n from unit_done_days where user_id = p_user and day = p_day
  )
  select least(a.s + m.unpaid, 86400), greatest(a.du, m.n), greatest(a.t, u.n)
    from a, m, u
$$;

create or replace function public.day_qualifies(p_user uuid, p_day date)
returns boolean language plpgsql stable security definer set search_path = public as $$
declare v_sec int; v_duels int; v_topics int; r record;
begin
  select active_seconds_required, duels_required, topics_required into v_sec, v_duels, v_topics
    from coin_rules order by streak_days limit 1;
  select * into r from activity_on(p_user, p_day);
  return r.active_seconds >= coalesce(v_sec, 2400)
     and r.duels >= coalesce(v_duels, 1)
     and r.topics >= coalesce(v_topics, 1);
end $$;

-- ---------------------------------------------------------------------------
-- 3. Streak length and start, on that evidence. Today counts once it
--    qualifies; until then the run is allowed to end yesterday.
-- ---------------------------------------------------------------------------
create or replace function public.streak_run(p_user uuid, out len int, out start_day date)
language plpgsql stable security definer set search_path = public as $$
declare v_today date := (now() at time zone 'utc')::date; v_cursor date;
begin
  len := 0; start_day := null;
  if day_qualifies(p_user, v_today) then v_cursor := v_today;
  elsif day_qualifies(p_user, v_today - 1) then v_cursor := v_today - 1;
  else return;
  end if;
  while len < 3650 and day_qualifies(p_user, v_cursor) loop
    len := len + 1;
    start_day := v_cursor;
    v_cursor := v_cursor - 1;
  end loop;
end $$;

create or replace function public.qualifying_streak(p_user uuid default auth.uid())
returns int language sql stable security definer set search_path = public as $$
  select (streak_run(p_user)).len
$$;

create or replace function public.streak_start(p_user uuid default auth.uid())
returns date language sql stable security definer set search_path = public as $$
  select (streak_run(p_user)).start_day
$$;

-- ---------------------------------------------------------------------------
-- 4. Today's checklist, from the server, so the shop shows what will count.
-- ---------------------------------------------------------------------------
create or replace function public.my_activity_today()
returns json language plpgsql stable security definer set search_path = public as $$
declare v_today date := (now() at time zone 'utc')::date; r record; s record;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  select * into r from activity_on(auth.uid(), v_today);
  select * into s from streak_run(auth.uid());
  return json_build_object('day', v_today, 'active_seconds', r.active_seconds,
    'duels', r.duels, 'topics', r.topics, 'streak', s.len);
end $$;

-- ---------------------------------------------------------------------------
-- 5. A browser lifts recent days to what it recorded locally.
--    p_days: [{"day":"2026-11-18","seconds":2700,"duels":1,"topics":1}, ...]
-- ---------------------------------------------------------------------------
create or replace function public.sync_activity(p_days jsonb)
returns int language plpgsql security definer set search_path = public as $$
declare v_me uuid := auth.uid(); v_today date := (now() at time zone 'utc')::date;
        e jsonb; v_day date; v_sec int; v_duels int; v_topics int; v_n int := 0;
begin
  if v_me is null then raise exception 'not_authenticated'; end if;
  if jsonb_typeof(p_days) <> 'array' then return 0; end if;
  for e in select * from jsonb_array_elements(p_days) limit 8 loop
    begin
      v_day := (e->>'day')::date;
    exception when others then continue;
    end;
    continue when v_day is null or v_day > v_today or v_day < v_today - 7;
    -- Past days only where the account was demonstrably here that day.
    continue when v_day < v_today and not (
      exists (select 1 from daily_activity where user_id = v_me and day = v_day)
      or exists (select 1 from unit_done_days where user_id = v_me and day = v_day)
      or exists (select 1 from duel_match_players p join duel_matches m on m.id = p.match_id
                  where p.user_id = v_me and (m.finished_at at time zone 'utc')::date = v_day));
    v_sec    := least(greatest(coalesce((e->>'seconds')::int, 0), 0), 86400);
    v_duels  := least(greatest(coalesce((e->>'duels')::int, 0), 0), 10);
    v_topics := least(greatest(coalesce((e->>'topics')::int, 0), 0), 10);
    insert into daily_activity(user_id, day, active_seconds, duels, topics)
    values (v_me, v_day, v_sec, v_duels, v_topics)
    on conflict (user_id, day) do update set
      active_seconds = greatest(daily_activity.active_seconds, excluded.active_seconds),
      duels          = greatest(daily_activity.duels, excluded.duels),
      topics         = greatest(daily_activity.topics, excluded.topics),
      updated_at     = now();
    v_n := v_n + 1;
  end loop;
  return v_n;
end $$;

-- ---------------------------------------------------------------------------
-- 6. Paying a run. Milestones are keyed by the run's first day, so a run that
--    heals gets a new start date — and its rungs new keys. Two guards keep that
--    from paying twice:
--      * a rung whose calendar date already carries a streak payout is skipped;
--      * whatever the skipped rungs owed beyond what was paid on their dates is
--        settled as one 'streak_fix' event, so a healed run ends up with
--        exactly what an unbroken run would have earned — no more, no less.
--    The milestone date of 'streak:<start>:<n>' is start + n - 1; a fix event
--    'streakfix:<start>:<today>' is dated today.
-- ---------------------------------------------------------------------------
create or replace function public.streak_payout_date(p_key text)
returns date language sql immutable as $$
  select case
    when p_key like 'streak:%'    then split_part(p_key, ':', 2)::date + split_part(p_key, ':', 3)::int - 1
    when p_key like 'streakfix:%' then split_part(p_key, ':', 3)::date
  end
$$;

create or replace function public.claim_streak_coins()
returns int language plpgsql security definer set search_path = public as $$
declare v_me uuid := auth.uid(); v_today date := (now() at time zone 'utc')::date;
        v_run record; v_cycle int; v_row record; v_awarded int := 0; v_due int := 0; v_paid int;
begin
  if v_me is null then raise exception 'not_authenticated'; end if;
  select * into v_run from streak_run(v_me);
  if v_run.start_day is null then return 0; end if;
  select max(streak_days) into v_cycle from coin_rules;
  if v_cycle is null then return 0; end if;

  for v_row in
    select k * v_cycle + r.streak_days as day, r.coins
      from coin_rules r cross join generate_series(0, v_run.len / v_cycle) k
     where k * v_cycle + r.streak_days <= v_run.len
     order by 1
  loop
    v_due := v_due + v_row.coins;
    continue when exists (
      select 1 from coin_events
       where user_id = v_me and (dedupe_key like 'streak:%' or dedupe_key like 'streakfix:%')
         and streak_payout_date(dedupe_key) = v_run.start_day + v_row.day - 1);
    insert into coin_events(user_id, delta, reason, dedupe_key)
    values (v_me, v_row.coins, 'streak_' || (((v_row.day - 1) % v_cycle) + 1),
            'streak:' || v_run.start_day::text || ':' || v_row.day)
    on conflict (user_id, dedupe_key) do nothing;
    if found then v_awarded := v_awarded + v_row.coins; end if;
  end loop;

  select coalesce(sum(delta), 0) into v_paid from coin_events
   where user_id = v_me and (dedupe_key like 'streak:%' or dedupe_key like 'streakfix:%')
     and streak_payout_date(dedupe_key) between v_run.start_day and v_today;
  if v_due > v_paid then
    insert into coin_events(user_id, delta, reason, dedupe_key)
    values (v_me, v_due - v_paid, 'streak_fix', 'streakfix:' || v_run.start_day::text || ':' || v_today::text)
    on conflict (user_id, dedupe_key) do update set delta = coin_events.delta + excluded.delta;
    v_awarded := v_awarded + (v_due - v_paid);
  end if;
  return v_awarded;
end $$;

-- Functions are executable by PUBLIC on creation; the helpers take any user id,
-- so only the definer functions above may call them.
revoke all on function public.log_unit_done()            from public, anon, authenticated;
revoke all on function public.activity_on(uuid, date)    from public, anon, authenticated;
revoke all on function public.day_qualifies(uuid, date)  from public, anon, authenticated;
revoke all on function public.streak_run(uuid)           from public, anon, authenticated;
revoke all on function public.my_activity_today()        from public, anon;
revoke all on function public.sync_activity(jsonb)       from public, anon;
revoke all on function public.claim_streak_coins()       from public, anon;
grant execute on function public.my_activity_today()     to authenticated;
grant execute on function public.sync_activity(jsonb)    to authenticated;
grant execute on function public.claim_streak_coins()    to authenticated;
grant execute on function public.qualifying_streak(uuid) to authenticated;
grant execute on function public.streak_start(uuid)      to authenticated;
