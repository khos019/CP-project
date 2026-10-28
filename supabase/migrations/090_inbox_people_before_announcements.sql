-- AlgoYo'l — the inbox lists people who wrote before one-way announcements.
--
-- 075 sends the welcome message from the owner to every new account. The 2121
-- student accounts made on 2026-10-28 each got one, so the owner's inbox held
-- 2121 fresh threads that were nothing but the owner's own announcement, and
-- the 50 newest — all of them announcements — pushed every real conversation
-- off the list.
--
-- A thread is "site_only" when every message in it is one the owner sent as
-- the site: no reply, no personal message. Those now sort after every other
-- thread, newest first within each group, before the limit is applied. The
-- client sorts the same way (app/ui/Messages.tsx, byInbox).
--
-- Run AFTER 080. Safe to re-run.

create or replace function public.my_message_threads(p_limit int default 50)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  result jsonb;
begin
  if me is null then
    raise exception 'Sign in first' using errcode = '42501';
  end if;

  select coalesce(jsonb_agg(t order by site_only, sort_at desc), '[]'::jsonb) into result
  from (
    select grouped.site_only, grouped.last_at as sort_at, jsonb_build_object(
      'user_id',      other.id,
      'username',     other.username,
      'display_name', other.display_name,
      'avatar_url',   other.avatar_url,
      'role',         other.role,
      'last_body',    last_message.body,
      'last_at',      last_message.created_at,
      'last_as_site', last_message.as_site,
      'last_mine',    (last_message.sender_id = me),
      'last_read',    (last_message.read_at is not null),
      'last_edited',  (last_message.edited_at is not null),
      'site_only',    grouped.site_only,
      'unread',       (select count(*) from public.messages m
                        where m.recipient_id = me and m.sender_id = other.id and m.read_at is null),
      'blocked',      exists (select 1 from public.message_blocks
                               where blocker_id = me and blocked_id = other.id)
    ) as t
    from (
      select case when sender_id = me then recipient_id else sender_id end as other_id,
             max(created_at) as last_at,
             bool_and(sender_id = me and as_site) as site_only
        from public.messages
       where sender_id = me or recipient_id = me
       group by 1
    ) grouped
    join public.profiles other on other.id = grouped.other_id
    join lateral (
      select body, created_at, as_site, sender_id, read_at, edited_at
        from public.messages m
       where (m.sender_id = me and m.recipient_id = grouped.other_id)
          or (m.recipient_id = me and m.sender_id = grouped.other_id)
       order by m.created_at desc
       limit 1
    ) last_message on true
    order by grouped.site_only, grouped.last_at desc
    limit greatest(1, least(coalesce(p_limit, 50), 200))
  ) threads;

  return result;
end
$$;
revoke all on function public.my_message_threads(int) from public;
grant execute on function public.my_message_threads(int) to authenticated;
