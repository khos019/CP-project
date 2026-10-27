-- AlgoYo'l — the teacher's workspace is for teachers and the owner only.
--
-- 085 let admins in too; an admin moderates the site, they do not run a
-- school's exams. Every teacher_* function checks through is_teacher(), so
-- narrowing it here is the whole change.
--
-- Run AFTER 085. Safe to re-run.

create or replace function public.is_teacher(p_user uuid default auth.uid())
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = p_user and role::text in ('teacher', 'owner'))
$$;
