-- AlgoYo'l — exams keep the compiler's message, and can watch for students
-- leaving the exam window.
--
-- 1. teacher_exam_submissions.details — the compile error or runtime message
--    the judge returned, so a teacher opening a student's code sees why it
--    failed, line numbers and all, as a duel shows it.
--
-- 2. teacher_exams.lock_screen — for a real BSB / ChSB the page asks the
--    student to stay in full screen and counts every time they leave it (tab
--    switch, another window, leaving full screen). A web page cannot stop a
--    student from switching away; it can notice, warn, and tell the teacher.
--    Off for a practice round.
--
-- Until this runs the app still works: submissions are recorded without the
-- message and the option is simply not saved.
--
-- Run AFTER 086. Safe to re-run.

alter table public.teacher_exam_submissions add column if not exists details text;
alter table public.teacher_exams add column if not exists lock_screen boolean not null default false;
alter table public.teacher_exam_participants add column if not exists leaves int not null default 0;
alter table public.teacher_exam_participants add column if not exists last_leave_at timestamptz;

-- ---------------------------------------------------------------------------
-- The verdict, with its message. p_details defaults to null so a caller that
-- does not send it still finds this function.
-- ---------------------------------------------------------------------------
drop function if exists public.teacher_record_submission(uuid, text, text, text, int, int, jsonb, int, int, int, int, text);
create or replace function public.teacher_record_submission(
  p_user uuid, p_key text, p_language text, p_verdict text, p_score int, p_max_score int, p_subtasks jsonb,
  p_passed int, p_total int, p_runtime_ms int, p_memory_kb int, p_source text, p_details text default null
)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_parts text[] := string_to_array(p_key, ':'); v_exam uuid; v_pos int; v_problem uuid; v_id uuid;
begin
  if v_parts[1] <> 'tx' then return jsonb_build_object('ok', true); end if;
  v_exam := v_parts[2]::uuid; v_pos := v_parts[3]::int;
  select problem_id into v_problem from teacher_exam_assignments where exam_id = v_exam and user_id = p_user and pos = v_pos;
  if v_problem is null then raise exception 'not_registered'; end if;
  insert into teacher_exam_submissions (exam_id, user_id, pos, problem_id, language, verdict, score, max_score,
                                        subtasks, passed, total, runtime_ms, memory_kb, source_code, details)
  values (v_exam, p_user, v_pos, v_problem, p_language, p_verdict, coalesce(p_score, 0), coalesce(p_max_score, 0),
          coalesce(p_subtasks, '[]'::jsonb), p_passed, p_total, p_runtime_ms, p_memory_kb, p_source,
          left(p_details, 8000))
  returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id, 'best', teacher_cell_score(v_exam, p_user, v_pos));
end $$;
revoke all on function public.teacher_record_submission(uuid, text, text, text, int, int, jsonb, int, int, int, int, text, text)
  from public, anon, authenticated;
grant execute on function public.teacher_record_submission(uuid, text, text, text, int, int, jsonb, int, int, int, int, text, text)
  to service_role;

-- A submission's code and message: its author, or the teacher who runs the exam.
create or replace function public.exam_submission_code(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_s teacher_exam_submissions; v_me uuid := auth.uid();
begin
  select * into v_s from teacher_exam_submissions where id = p_id;
  if not found or v_me is null then return null; end if;
  if v_s.user_id <> v_me and not exists (select 1 from teacher_exams where id = v_s.exam_id and owner_id = v_me) then
    return null;
  end if;
  return jsonb_build_object('source', v_s.source_code, 'language', v_s.language, 'verdict', v_s.verdict,
                            'details', v_s.details);
end $$;

-- ---------------------------------------------------------------------------
-- The lock_screen option, saved and read back.
-- ---------------------------------------------------------------------------
create or replace function public.teacher_exam_set_lock(p_id uuid, p_lock boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  update teacher_exams set lock_screen = coalesce(p_lock, false), updated_at = now() where id = p_id and owner_id = v_me;
  if not found then raise exception 'not_found'; end if;
  return jsonb_build_object('ok', true);
end $$;

/* What the student's page needs to know about the rules, and the teacher's
   count of how often each student left. */
create or replace function public.exam_rules(p_code text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('lock_screen', e.lock_screen,
                            'leaves', (select x.leaves from teacher_exam_participants x
                                        where x.exam_id = e.id and x.user_id = auth.uid()))
    from teacher_exams e where e.code = upper(btrim(p_code))
$$;

create or replace function public.teacher_exam_focus(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require(); v_e teacher_exams;
begin
  select * into v_e from teacher_exams where id = p_id and owner_id = v_me;
  if not found then return null; end if;
  return jsonb_build_object('lock_screen', v_e.lock_screen, 'leaves', coalesce((
    select jsonb_object_agg(x.user_id, jsonb_build_object('n', x.leaves, 'last', x.last_leave_at))
      from teacher_exam_participants x where x.exam_id = v_e.id and x.leaves > 0), '{}'::jsonb));
end $$;

/* The student left the exam window. Counted only while the exam runs. */
create or replace function public.exam_leave(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_e teacher_exams; v_n int;
begin
  if auth.uid() is null then return null; end if;
  select * into v_e from teacher_exams where code = upper(btrim(p_code));
  if not found or not v_e.lock_screen or now() < v_e.starts_at
     or now() >= v_e.starts_at + make_interval(mins => v_e.duration_minutes) then
    return jsonb_build_object('ok', false);
  end if;
  update teacher_exam_participants set leaves = leaves + 1, last_leave_at = now()
   where exam_id = v_e.id and user_id = auth.uid()
  returning leaves into v_n;
  return jsonb_build_object('ok', v_n is not null, 'leaves', v_n);
end $$;

-- The submissions list, now with each one's message.
create or replace function public.teacher_exam_submissions(p_id uuid, p_user uuid default null)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  if not exists (select 1 from teacher_exams where id = p_id and owner_id = v_me) then return null; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', s.id, 'user_id', s.user_id, 'username', pr.username,
             'name', coalesce(nullif(btrim(x.full_name), ''), nullif(pr.display_name, ''), pr.username),
             'pos', s.pos, 'title', p.title, 'language', s.language, 'verdict', s.verdict,
             'score', s.score, 'max_score', s.max_score, 'subtasks', s.subtasks, 'details', s.details,
             'runtime_ms', s.runtime_ms, 'memory_kb', s.memory_kb, 'created_at', s.created_at
           ) order by s.created_at desc)
      from teacher_exam_submissions s
      join profiles pr on pr.id = s.user_id
      join teacher_problems p on p.id = s.problem_id
      left join teacher_exam_participants x on x.exam_id = s.exam_id and x.user_id = s.user_id
     where s.exam_id = p_id and (p_user is null or s.user_id = p_user)
     limit 500), '[]'::jsonb);
end $$;

revoke all on function public.teacher_exam_set_lock(uuid, boolean) from public, anon;
grant execute on function public.teacher_exam_set_lock(uuid, boolean) to authenticated;
revoke all on function public.teacher_exam_focus(uuid) from public, anon;
grant execute on function public.teacher_exam_focus(uuid) to authenticated;
revoke all on function public.exam_leave(text) from public, anon;
grant execute on function public.exam_leave(text) to authenticated;
revoke all on function public.exam_rules(text) from public;
grant execute on function public.exam_rules(text) to anon, authenticated;
