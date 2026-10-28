-- AlgoYo'l — the streak ladder starts over every 10 days.
--
-- 013 paid the milestones 3/5/7/8/10 once per run. A run that went on past
-- day 10 earned nothing more: a learner on a 21-day streak had 15 coins from
-- the first ten days and none from days 11-20. The ladder now repeats — days
-- 13/15/17/18/20 pay again, then 23/25/..., each once per run.
--
-- The cycle is the last rung (10 today). The dedupe key carries the absolute
-- day, so the first round keeps 013's keys ('streak:<start>:3' ... ':10') and
-- nothing already paid is paid twice. A run that is already past day 10 gets
-- the rounds it has finished on its next claim.
--
-- The client mirrors this in app/ui/coins.ts (ladderDay, nextMilestone,
-- claimLocal). Run AFTER 013. Safe to re-run.

create or replace function public.claim_streak_coins()
returns int language plpgsql security definer set search_path = public as $$
declare v_streak int; v_start date; v_cycle int; v_row record; v_awarded int := 0;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  v_streak := qualifying_streak(auth.uid());
  v_start := streak_start(auth.uid());
  if v_start is null then return 0; end if;
  select max(streak_days) into v_cycle from coin_rules;
  if v_cycle is null then return 0; end if;
  for v_row in
    select k * v_cycle + r.streak_days as day, r.streak_days, r.coins
      from coin_rules r cross join generate_series(0, v_streak / v_cycle) k
     where k * v_cycle + r.streak_days <= v_streak
     order by 1
  loop
    insert into coin_events(user_id, delta, reason, dedupe_key)
    values (auth.uid(), v_row.coins, 'streak_' || v_row.streak_days,
            'streak:' || v_start::text || ':' || v_row.day)
    on conflict (user_id, dedupe_key) do nothing;
    if found then v_awarded := v_awarded + v_row.coins; end if;
  end loop;
  return v_awarded;
end $$;

revoke all on function public.claim_streak_coins() from anon;
grant execute on function public.claim_streak_coins() to authenticated;
