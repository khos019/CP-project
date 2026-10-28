-- AlgoYo'l — exams with hand-picked problems, and make-up sittings.
--
-- 1. teacher_exam_slots.problem_id — a slot is either "<count> random problems
--    from <topic>" (as before) or one problem the teacher picked by hand,
--    which every student gets. A random slot never repeats a problem the same
--    student already drew, so a topic can have both.
--
-- 2. teacher_exams.parent_id — a make-up sitting for students who missed the
--    exam. It copies the exam's settings, takes its own date and code, refuses
--    anybody who already sat the exam (or another of its make-ups), and draws
--    the problems nobody in the family has seen yet first. The teacher's
--    results for the exam fold the make-ups in.
--
-- Run AFTER 087. Safe to re-run.

alter table public.teacher_exam_slots add column if not exists problem_id uuid references public.teacher_problems on delete cascade;
alter table public.teacher_exams add column if not exists parent_id uuid references public.teacher_exams on delete cascade;
create index if not exists idx_teacher_exams_parent on public.teacher_exams(parent_id) where parent_id is not null;

/* The exam a make-up belongs to, or the exam itself. */
create or replace function public.teacher_exam_root(p_exam uuid)
returns uuid language sql stable security definer set search_path = public as $$
  select coalesce(parent_id, id) from teacher_exams where id = p_exam
$$;
revoke all on function public.teacher_exam_root(uuid) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Saving and reading an exam, with both kinds of slot and the parent.
-- ---------------------------------------------------------------------------
create or replace function public.teacher_exam_save(p_id uuid, p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_me uuid := teacher_require(); v_id uuid; v_code text; v_s jsonb; v_n int := 0;
  v_parent uuid := nullif(p ->> 'parent_id', '')::uuid; v_problem uuid; v_topic uuid;
begin
  if coalesce(btrim(p ->> 'title'), '') = '' then raise exception 'bad_title'; end if;
  if (p ->> 'starts_at') is null then raise exception 'bad_start'; end if;
  if coalesce((p ->> 'duration_minutes')::int, 0) not between 5 and 600 then raise exception 'bad_duration'; end if;
  if jsonb_array_length(coalesce(p -> 'slots', '[]'::jsonb)) = 0 then raise exception 'no_slots'; end if;
  if v_parent is not null then
    -- A make-up hangs off the original exam, never off another make-up.
    select teacher_exam_root(v_parent) into v_parent;
    if not exists (select 1 from teacher_exams where id = v_parent and owner_id = v_me) then raise exception 'not_found'; end if;
  end if;

  if p_id is null then
    v_code := teacher_new_code();
    insert into teacher_exams (owner_id, code, title, description, starts_at, duration_minutes, late_join, show_scores, parent_id)
    values (v_me, v_code, btrim(p ->> 'title'), coalesce(p ->> 'description', ''), (p ->> 'starts_at')::timestamptz,
            (p ->> 'duration_minutes')::int, coalesce((p ->> 'late_join')::boolean, true),
            coalesce((p ->> 'show_scores')::boolean, true), v_parent)
    returning id into v_id;
  else
    update teacher_exams set
      title = btrim(p ->> 'title'), description = coalesce(p ->> 'description', ''),
      starts_at = (p ->> 'starts_at')::timestamptz, duration_minutes = (p ->> 'duration_minutes')::int,
      late_join = coalesce((p ->> 'late_join')::boolean, late_join),
      show_scores = coalesce((p ->> 'show_scores')::boolean, show_scores), updated_at = now()
    where id = p_id and owner_id = v_me
    returning id, code into v_id, v_code;
    if v_id is null then raise exception 'not_found'; end if;
  end if;

  delete from teacher_exam_slots where exam_id = v_id;
  for v_s in select * from jsonb_array_elements(p -> 'slots') loop
    v_problem := nullif(v_s ->> 'problem_id', '')::uuid;
    v_topic := (v_s ->> 'topic_id')::uuid;
    if v_problem is not null then
      select topic_id into v_topic from teacher_problems where id = v_problem and owner_id = v_me and deleted_at is null;
      if v_topic is null then raise exception 'bad_problem'; end if;
    elsif not exists (select 1 from teacher_topics where id = v_topic and owner_id = v_me and deleted_at is null) then
      raise exception 'bad_topic';
    end if;
    v_n := v_n + 1;
    insert into teacher_exam_slots (exam_id, n, topic_id, count, problem_id)
    values (v_id, v_n, v_topic,
            case when v_problem is null then greatest(1, least(10, coalesce((v_s ->> 'count')::int, 1))) else 1 end,
            v_problem);
  end loop;
  return jsonb_build_object('ok', true, 'id', v_id, 'code', v_code);
end $$;

create or replace function public.teacher_exam_get(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require(); v_e teacher_exams;
begin
  select * into v_e from teacher_exams where id = p_id and owner_id = v_me;
  if not found then return null; end if;
  return jsonb_build_object(
    'id', v_e.id, 'code', v_e.code, 'title', v_e.title, 'description', v_e.description,
    'starts_at', v_e.starts_at, 'duration_minutes', v_e.duration_minutes,
    'late_join', v_e.late_join, 'show_scores', v_e.show_scores, 'lock_screen', v_e.lock_screen,
    'parent_id', v_e.parent_id,
    'participants', (select count(*) from teacher_exam_participants x where x.exam_id = v_e.id),
    'slots', coalesce((select jsonb_agg(jsonb_build_object('topic_id', s.topic_id, 'count', s.count, 'problem_id', s.problem_id) order by s.n)
                         from teacher_exam_slots s where s.exam_id = v_e.id), '[]'::jsonb));
end $$;

create or replace function public.teacher_exams()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', e.id, 'code', e.code, 'title', e.title, 'starts_at', e.starts_at,
             'duration_minutes', e.duration_minutes, 'parent_id', e.parent_id,
             'parent_title', (select p.title from teacher_exams p where p.id = e.parent_id),
             'participants', (select count(*) from teacher_exam_participants x where x.exam_id = e.id),
             'problems', (select coalesce(sum(count), 0) from teacher_exam_slots s where s.exam_id = e.id),
             'topics', (select coalesce(jsonb_agg(distinct t.title), '[]'::jsonb)
                          from teacher_exam_slots s join teacher_topics t on t.id = s.topic_id where s.exam_id = e.id)
           ) order by e.starts_at desc)
      from teacher_exams e where e.owner_id = v_me), '[]'::jsonb);
end $$;

/* An exam's make-ups, oldest first. */
create or replace function public.teacher_exam_makeups(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  return coalesce((
    select jsonb_agg(jsonb_build_object('id', e.id, 'code', e.code, 'title', e.title, 'starts_at', e.starts_at,
                                        'duration_minutes', e.duration_minutes,
                                        'participants', (select count(*) from teacher_exam_participants x where x.exam_id = e.id))
                     order by e.starts_at)
      from teacher_exams e where e.parent_id = p_id and e.owner_id = v_me), '[]'::jsonb);
end $$;

-- ---------------------------------------------------------------------------
-- Joining: a make-up is for those who have not sat the exam yet.
-- ---------------------------------------------------------------------------
create or replace function public.exam_join(p_code text, p_full_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_e teacher_exams; v_me uuid := auth.uid(); v_root uuid;
begin
  if v_me is null then raise exception 'not_authenticated' using errcode = '42501'; end if;
  select * into v_e from teacher_exams where code = upper(btrim(p_code));
  if not found then raise exception 'not_found'; end if;
  if char_length(btrim(coalesce(p_full_name, ''))) < 3 then raise exception 'bad_name'; end if;
  if exists (select 1 from teacher_exam_participants where exam_id = v_e.id and user_id = v_me) then
    update teacher_exam_participants set full_name = left(btrim(p_full_name), 80)
     where exam_id = v_e.id and user_id = v_me;
    return jsonb_build_object('ok', true);
  end if;
  v_root := coalesce(v_e.parent_id, v_e.id);
  if exists (select 1 from teacher_exam_participants x join teacher_exams e on e.id = x.exam_id
              where x.user_id = v_me and e.id <> v_e.id and (e.id = v_root or e.parent_id = v_root)) then
    raise exception 'already_sat';
  end if;
  if now() >= v_e.starts_at + make_interval(mins => v_e.duration_minutes) then raise exception 'finished'; end if;
  if now() >= v_e.starts_at and not v_e.late_join then raise exception 'closed'; end if;
  insert into teacher_exam_participants (exam_id, user_id, full_name) values (v_e.id, v_me, left(btrim(p_full_name), 80));
  return jsonb_build_object('ok', true);
end $$;

-- ---------------------------------------------------------------------------
-- Drawing: a picked problem as it is; a random slot prefers what nobody in
-- the exam's family (the exam and its make-ups) has drawn, then the least
-- drawn in this sitting, then chance.
-- ---------------------------------------------------------------------------
create or replace function public.teacher_exam_assign(p_exam uuid, p_user uuid)
returns void language plpgsql security definer set search_path = public as $$
declare v_s teacher_exam_slots; v_pos int := 0; v_pick uuid; v_root uuid := teacher_exam_root(p_exam);
begin
  perform pg_advisory_xact_lock(hashtext('exam:' || p_exam::text || ':' || p_user::text));
  if exists (select 1 from teacher_exam_assignments where exam_id = p_exam and user_id = p_user) then return; end if;
  for v_s in select * from teacher_exam_slots where exam_id = p_exam order by n loop
    if v_s.problem_id is not null then
      if exists (select 1 from teacher_exam_assignments where exam_id = p_exam and user_id = p_user and problem_id = v_s.problem_id) then
        continue;
      end if;
      v_pos := v_pos + 1;
      insert into teacher_exam_assignments (exam_id, user_id, pos, slot_n, problem_id)
      values (p_exam, p_user, v_pos, v_s.n, v_s.problem_id);
      continue;
    end if;
    for k in 1..v_s.count loop
      select p.id into v_pick
        from teacher_problems p
       where p.topic_id = v_s.topic_id and p.deleted_at is null
         and exists (select 1 from teacher_tests t where t.problem_id = p.id)
         and not exists (select 1 from teacher_exam_assignments a
                          where a.exam_id = p_exam and a.user_id = p_user and a.problem_id = p.id)
         -- picked by hand later in this exam: everybody gets it there
         and not exists (select 1 from teacher_exam_slots f where f.exam_id = p_exam and f.problem_id = p.id)
       order by
         (select count(*) from teacher_exam_assignments a join teacher_exams e on e.id = a.exam_id
           where e.id <> p_exam and (e.id = v_root or e.parent_id = v_root) and a.problem_id = p.id) > 0,
         (select count(*) from teacher_exam_assignments a where a.exam_id = p_exam and a.problem_id = p.id),
         random()
       limit 1;
      exit when v_pick is null;
      v_pos := v_pos + 1;
      insert into teacher_exam_assignments (exam_id, user_id, pos, slot_n, problem_id)
      values (p_exam, p_user, v_pos, v_s.n, v_pick);
      v_pick := null;
    end loop;
  end loop;
end $$;

revoke all on function public.teacher_exam_makeups(uuid) from public, anon;
grant execute on function public.teacher_exam_makeups(uuid) to authenticated;
revoke all on function public.teacher_exam_assign(uuid, uuid) from public, anon, authenticated;
