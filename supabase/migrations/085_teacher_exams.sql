-- AlgoYo'l — the teacher's workspace and private exams (BSB / ChSB).
--
-- A school holds its informatics assessments here: BSB (bo'lim summativ
-- baholash) and ChSB (chorak summativ baholash). The teacher keeps a bank of
-- problems sorted into topic folders, then runs an exam that hands every
-- student N random problems from each chosen topic — so neighbours rarely sit
-- the same problem — behind a private link only the class receives.
--
-- 1. teacher_topics / teacher_problems / teacher_subtasks / teacher_tests —
--    the bank. A problem is ICPC (all tests or nothing) or IOI (subtasks,
--    each worth its own points, earned when every test in it passes). An ICPC
--    problem is stored as one subtask, so scoring has one shape for both.
--    Deleting only sets deleted_at: a problem somebody already sat keeps its
--    results.
--
-- 2. teacher_exams / _slots / _participants / _assignments / _submissions —
--    the exam. A slot is "<count> problems from <topic>". Problems are drawn
--    the first time a student opens the running exam, least-used first and
--    at random among equals, so a class of 30 over 5 problems gets six of
--    each rather than whatever a coin decided. Scores follow IOI: for each
--    subtask the best result over all of a student's submissions counts.
--
-- 3. Exam problems are judged by /api/judge under 'tx:<exam id>:<position>'
--    (a student's own draw) and a teacher checks a reference solution under
--    'tp:<problem id>'. teacher_judge_spec() decides who may submit and hands
--    the tests to the service role only; nothing here is readable over REST.
--
-- Run AFTER 084 (which adds the 'teacher' role). Safe to re-run.

create or replace function public.is_teacher(p_user uuid default auth.uid())
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = p_user and role::text in ('teacher', 'admin', 'owner'))
$$;
revoke all on function public.is_teacher(uuid) from public;
grant execute on function public.is_teacher(uuid) to authenticated;

-- ---------------------------------------------------------------------------
-- 1. The bank.
-- ---------------------------------------------------------------------------
create table if not exists public.teacher_topics (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 80),
  description text not null default '',
  color int not null default 0 check (color between 0 and 7),
  position int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index if not exists idx_teacher_topics_owner on public.teacher_topics(owner_id) where deleted_at is null;

create table if not exists public.teacher_problems (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.teacher_topics on delete cascade,
  owner_id uuid not null references public.profiles on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  kind text not null default 'icpc' check (kind in ('icpc', 'ioi')),
  statement text not null default '',
  input_spec text not null default '',
  output_spec text not null default '',
  notes text not null default '',
  time_limit_ms int not null default 1000 check (time_limit_ms between 250 and 10000),
  memory_mb int not null default 256 check (memory_mb between 16 and 1024),
  samples jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index if not exists idx_teacher_problems_topic on public.teacher_problems(topic_id) where deleted_at is null;

create table if not exists public.teacher_subtasks (
  problem_id uuid not null references public.teacher_problems on delete cascade,
  n int not null check (n between 1 and 50),
  title text not null default '',
  points int not null check (points between 0 and 1000),
  primary key (problem_id, n)
);

create table if not exists public.teacher_tests (
  problem_id uuid not null,
  subtask int not null,
  n int not null check (n >= 1),
  stdin text not null,
  expected text not null,
  primary key (problem_id, n),
  foreign key (problem_id, subtask) references public.teacher_subtasks (problem_id, n) on delete cascade
);

alter table public.teacher_topics enable row level security;
alter table public.teacher_problems enable row level security;
alter table public.teacher_subtasks enable row level security;
alter table public.teacher_tests enable row level security;
-- No policies: everything goes through the functions below.

-- ---------------------------------------------------------------------------
-- 2. Exams.
-- ---------------------------------------------------------------------------
create table if not exists public.teacher_exams (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles on delete cascade,
  code text not null unique check (code ~ '^[A-Z0-9]{6,10}$'),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  description text not null default '',
  starts_at timestamptz not null,
  -- 5..600 when saved; "end now" may cut it shorter, down to 0.
  duration_minutes int not null check (duration_minutes between 0 and 600),
  late_join boolean not null default true,     -- may a student join after the start
  show_scores boolean not null default true,   -- does a student see their points while sitting it
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_teacher_exams_owner on public.teacher_exams(owner_id, starts_at desc);

create table if not exists public.teacher_exam_slots (
  exam_id uuid not null references public.teacher_exams on delete cascade,
  n int not null check (n between 1 and 30),
  topic_id uuid not null references public.teacher_topics on delete cascade,
  count int not null check (count between 1 and 10),
  primary key (exam_id, n)
);

create table if not exists public.teacher_exam_participants (
  exam_id uuid not null references public.teacher_exams on delete cascade,
  user_id uuid not null references public.profiles on delete cascade,
  full_name text not null default '',
  joined_at timestamptz not null default now(),
  primary key (exam_id, user_id)
);

create table if not exists public.teacher_exam_assignments (
  exam_id uuid not null,
  user_id uuid not null,
  pos int not null check (pos >= 1),
  slot_n int not null,
  problem_id uuid not null references public.teacher_problems on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (exam_id, user_id, pos),
  foreign key (exam_id, user_id) references public.teacher_exam_participants (exam_id, user_id) on delete cascade
);
create index if not exists idx_teacher_assign_problem on public.teacher_exam_assignments(exam_id, problem_id);

create table if not exists public.teacher_exam_submissions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null,
  user_id uuid not null,
  pos int not null,
  problem_id uuid not null references public.teacher_problems on delete cascade,
  language text not null,
  verdict text not null,
  score int not null default 0,
  max_score int not null default 0,
  subtasks jsonb not null default '[]'::jsonb,   -- [{n, points, ok, verdict, passed, total}]
  passed int, total int, runtime_ms int, memory_kb int,
  source_code text not null,
  created_at timestamptz not null default now(),
  foreign key (exam_id, user_id, pos) references public.teacher_exam_assignments (exam_id, user_id, pos) on delete cascade
);
create index if not exists idx_teacher_subs on public.teacher_exam_submissions(exam_id, user_id, pos, created_at desc);

alter table public.teacher_exams enable row level security;
alter table public.teacher_exam_slots enable row level security;
alter table public.teacher_exam_participants enable row level security;
alter table public.teacher_exam_assignments enable row level security;
alter table public.teacher_exam_submissions enable row level security;

-- ---------------------------------------------------------------------------
-- 3. Helpers.
-- ---------------------------------------------------------------------------
create or replace function public.teacher_problem_points(p_problem uuid)
returns int language sql stable security definer set search_path = public as $$
  select coalesce(sum(points), 0)::int from teacher_subtasks where problem_id = p_problem
$$;

/* IOI scoring: every subtask's best result over all of the attempts. */
create or replace function public.teacher_cell_score(p_exam uuid, p_user uuid, p_pos int)
returns int language sql stable security definer set search_path = public as $$
  select coalesce(sum(best), 0)::int from (
    select (st ->> 'n')::int as n,
           max(case when (st ->> 'ok')::boolean then (st ->> 'points')::int else 0 end) as best
      from teacher_exam_submissions s, jsonb_array_elements(s.subtasks) st
     where s.exam_id = p_exam and s.user_id = p_user and s.pos = p_pos
     group by 1
  ) x
$$;

create or replace function public.teacher_new_code()
returns text language plpgsql volatile set search_path = public as $$
declare v text; alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  loop
    v := '';
    for i in 1..6 loop
      v := v || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from teacher_exams where code = v);
  end loop;
  return v;
end $$;

create or replace function public.teacher_require()
returns uuid language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not is_teacher(auth.uid()) then
    raise exception 'not_teacher' using errcode = '42501';
  end if;
  return auth.uid();
end $$;

-- ---------------------------------------------------------------------------
-- 4. The bank, for its owner.
-- ---------------------------------------------------------------------------
create or replace function public.teacher_bank()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  return jsonb_build_object('topics', coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', t.id, 'title', t.title, 'description', t.description, 'color', t.color,
             'position', t.position, 'updated_at', t.updated_at,
             'problems', coalesce((
               select jsonb_agg(jsonb_build_object(
                        'id', p.id, 'title', p.title, 'kind', p.kind, 'updated_at', p.updated_at,
                        'time_limit_ms', p.time_limit_ms, 'memory_mb', p.memory_mb,
                        'points', teacher_problem_points(p.id),
                        'subtasks', (select count(*) from teacher_subtasks s where s.problem_id = p.id),
                        'tests', (select count(*) from teacher_tests x where x.problem_id = p.id),
                        'used', (select count(*) from teacher_exam_assignments a where a.problem_id = p.id)
                      ) order by p.created_at)
                 from teacher_problems p where p.topic_id = t.id and p.deleted_at is null), '[]'::jsonb)
           ) order by t.position, t.created_at)
      from teacher_topics t where t.owner_id = v_me and t.deleted_at is null), '[]'::jsonb));
end $$;

create or replace function public.teacher_topic_save(p_id uuid, p_title text, p_description text, p_color int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require(); v_id uuid;
begin
  if coalesce(btrim(p_title), '') = '' then raise exception 'bad_title'; end if;
  if p_id is null then
    insert into teacher_topics (owner_id, title, description, color, position)
    values (v_me, btrim(p_title), coalesce(p_description, ''), coalesce(p_color, 0) % 8,
            coalesce((select max(position) + 1 from teacher_topics where owner_id = v_me), 0))
    returning id into v_id;
  else
    update teacher_topics set title = btrim(p_title), description = coalesce(p_description, ''),
           color = coalesce(p_color, color) % 8, updated_at = now()
     where id = p_id and owner_id = v_me and deleted_at is null
    returning id into v_id;
    if v_id is null then raise exception 'not_found'; end if;
  end if;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

create or replace function public.teacher_topic_delete(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  update teacher_topics set deleted_at = now() where id = p_id and owner_id = v_me and deleted_at is null;
  if not found then raise exception 'not_found'; end if;
  update teacher_problems set deleted_at = now() where topic_id = p_id and deleted_at is null;
  -- An exam that has not started yet no longer draws from it.
  delete from teacher_exam_slots s using teacher_exams e
   where s.exam_id = e.id and s.topic_id = p_id and e.starts_at > now();
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.teacher_topic_order(p_ids uuid[])
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  update teacher_topics t set position = x.i - 1
    from unnest(p_ids) with ordinality as x(id, i)
   where t.id = x.id and t.owner_id = v_me;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.teacher_problem_get(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require(); v_p teacher_problems;
begin
  select * into v_p from teacher_problems where id = p_id and owner_id = v_me and deleted_at is null;
  if not found then return null; end if;
  return jsonb_build_object(
    'id', v_p.id, 'topic_id', v_p.topic_id, 'title', v_p.title, 'kind', v_p.kind,
    'statement', v_p.statement, 'input_spec', v_p.input_spec, 'output_spec', v_p.output_spec,
    'notes', v_p.notes, 'time_limit_ms', v_p.time_limit_ms, 'memory_mb', v_p.memory_mb,
    'samples', v_p.samples, 'updated_at', v_p.updated_at,
    'used', (select count(*) from teacher_exam_assignments a where a.problem_id = v_p.id),
    'subtasks', coalesce((
      select jsonb_agg(jsonb_build_object(
               'n', s.n, 'title', s.title, 'points', s.points,
               'tests', coalesce((select jsonb_agg(jsonb_build_object('stdin', t.stdin, 'expected', t.expected) order by t.n)
                                    from teacher_tests t where t.problem_id = v_p.id and t.subtask = s.n), '[]'::jsonb)
             ) order by s.n)
        from teacher_subtasks s where s.problem_id = v_p.id), '[]'::jsonb));
end $$;

/* Saves a whole problem: statement, limits, samples, and its subtasks with
   their tests (replaced every time — school problems are small). */
create or replace function public.teacher_problem_save(p_id uuid, p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_me uuid := teacher_require(); v_id uuid; v_topic uuid := (p ->> 'topic_id')::uuid;
  v_kind text := coalesce(p ->> 'kind', 'icpc'); v_st jsonb; v_t jsonb; v_sn int := 0; v_tn int := 0;
begin
  if octet_length(p::text) > 16 * 1024 * 1024 then raise exception 'too_large'; end if;
  if coalesce(btrim(p ->> 'title'), '') = '' then raise exception 'bad_title'; end if;
  if v_kind not in ('icpc', 'ioi') then raise exception 'bad_kind'; end if;
  if not exists (select 1 from teacher_topics where id = v_topic and owner_id = v_me and deleted_at is null) then
    raise exception 'bad_topic';
  end if;
  if jsonb_array_length(coalesce(p -> 'subtasks', '[]'::jsonb)) = 0 then raise exception 'no_subtasks'; end if;
  if v_kind = 'icpc' and jsonb_array_length(p -> 'subtasks') <> 1 then raise exception 'icpc_one_group'; end if;

  if p_id is null then
    insert into teacher_problems (topic_id, owner_id, title, kind) values (v_topic, v_me, btrim(p ->> 'title'), v_kind)
    returning id into v_id;
  else
    select id into v_id from teacher_problems where id = p_id and owner_id = v_me and deleted_at is null;
    if v_id is null then raise exception 'not_found'; end if;
  end if;

  update teacher_problems set
    topic_id = v_topic, title = btrim(p ->> 'title'), kind = v_kind,
    statement = coalesce(p ->> 'statement', ''), input_spec = coalesce(p ->> 'input_spec', ''),
    output_spec = coalesce(p ->> 'output_spec', ''), notes = coalesce(p ->> 'notes', ''),
    time_limit_ms = coalesce((p ->> 'time_limit_ms')::int, 1000),
    memory_mb = coalesce((p ->> 'memory_mb')::int, 256),
    samples = coalesce(p -> 'samples', '[]'::jsonb), updated_at = now()
  where id = v_id;

  delete from teacher_subtasks where problem_id = v_id;   -- the tests go with them
  for v_st in select * from jsonb_array_elements(p -> 'subtasks') loop
    v_sn := v_sn + 1;
    insert into teacher_subtasks (problem_id, n, title, points)
    values (v_id, v_sn, coalesce(v_st ->> 'title', ''), greatest(0, least(1000, coalesce((v_st ->> 'points')::int, 0))));
    for v_t in select * from jsonb_array_elements(coalesce(v_st -> 'tests', '[]'::jsonb)) loop
      v_tn := v_tn + 1;
      insert into teacher_tests (problem_id, subtask, n, stdin, expected)
      values (v_id, v_sn, v_tn, coalesce(v_t ->> 'stdin', ''), coalesce(v_t ->> 'expected', ''));
    end loop;
  end loop;
  if teacher_problem_points(v_id) <= 0 then raise exception 'no_points'; end if;

  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

create or replace function public.teacher_problem_delete(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  update teacher_problems set deleted_at = now() where id = p_id and owner_id = v_me and deleted_at is null;
  if not found then raise exception 'not_found'; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.teacher_problem_copy(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require(); v_new uuid;
begin
  if not exists (select 1 from teacher_problems where id = p_id and owner_id = v_me and deleted_at is null) then
    raise exception 'not_found';
  end if;
  insert into teacher_problems (topic_id, owner_id, title, kind, statement, input_spec, output_spec, notes,
                                time_limit_ms, memory_mb, samples)
  select topic_id, owner_id, left(title || ' (nusxa)', 120), kind, statement, input_spec, output_spec, notes,
         time_limit_ms, memory_mb, samples
    from teacher_problems where id = p_id
  returning id into v_new;
  insert into teacher_subtasks (problem_id, n, title, points)
  select v_new, n, title, points from teacher_subtasks where problem_id = p_id;
  insert into teacher_tests (problem_id, subtask, n, stdin, expected)
  select v_new, subtask, n, stdin, expected from teacher_tests where problem_id = p_id;
  return jsonb_build_object('ok', true, 'id', v_new);
end $$;

-- ---------------------------------------------------------------------------
-- 5. Exams, for the teacher.
-- ---------------------------------------------------------------------------
create or replace function public.teacher_exams()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', e.id, 'code', e.code, 'title', e.title, 'starts_at', e.starts_at,
             'duration_minutes', e.duration_minutes,
             'participants', (select count(*) from teacher_exam_participants x where x.exam_id = e.id),
             'problems', (select coalesce(sum(count), 0) from teacher_exam_slots s where s.exam_id = e.id),
             'topics', (select coalesce(jsonb_agg(t.title order by s.n), '[]'::jsonb)
                          from teacher_exam_slots s join teacher_topics t on t.id = s.topic_id where s.exam_id = e.id)
           ) order by e.starts_at desc)
      from teacher_exams e where e.owner_id = v_me), '[]'::jsonb);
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
    'late_join', v_e.late_join, 'show_scores', v_e.show_scores,
    'participants', (select count(*) from teacher_exam_participants x where x.exam_id = v_e.id),
    'slots', coalesce((select jsonb_agg(jsonb_build_object('topic_id', s.topic_id, 'count', s.count) order by s.n)
                         from teacher_exam_slots s where s.exam_id = v_e.id), '[]'::jsonb));
end $$;

create or replace function public.teacher_exam_save(p_id uuid, p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require(); v_id uuid; v_code text; v_s jsonb; v_n int := 0;
begin
  if coalesce(btrim(p ->> 'title'), '') = '' then raise exception 'bad_title'; end if;
  if (p ->> 'starts_at') is null then raise exception 'bad_start'; end if;
  if coalesce((p ->> 'duration_minutes')::int, 0) not between 5 and 600 then raise exception 'bad_duration'; end if;
  if jsonb_array_length(coalesce(p -> 'slots', '[]'::jsonb)) = 0 then raise exception 'no_slots'; end if;

  if p_id is null then
    v_code := teacher_new_code();
    insert into teacher_exams (owner_id, code, title, description, starts_at, duration_minutes, late_join, show_scores)
    values (v_me, v_code, btrim(p ->> 'title'), coalesce(p ->> 'description', ''), (p ->> 'starts_at')::timestamptz,
            (p ->> 'duration_minutes')::int, coalesce((p ->> 'late_join')::boolean, true),
            coalesce((p ->> 'show_scores')::boolean, true))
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
    if not exists (select 1 from teacher_topics where id = (v_s ->> 'topic_id')::uuid and owner_id = v_me and deleted_at is null) then
      raise exception 'bad_topic';
    end if;
    v_n := v_n + 1;
    insert into teacher_exam_slots (exam_id, n, topic_id, count)
    values (v_id, v_n, (v_s ->> 'topic_id')::uuid, greatest(1, least(10, coalesce((v_s ->> 'count')::int, 1))));
  end loop;
  return jsonb_build_object('ok', true, 'id', v_id, 'code', v_code);
end $$;

create or replace function public.teacher_exam_delete(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  delete from teacher_exams where id = p_id and owner_id = v_me;
  if not found then raise exception 'not_found'; end if;
  return jsonb_build_object('ok', true);
end $$;

/* Ends a running exam now, or gives it more time. */
create or replace function public.teacher_exam_set_end(p_id uuid, p_end timestamptz)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require(); v_e teacher_exams; v_minutes int;
begin
  select * into v_e from teacher_exams where id = p_id and owner_id = v_me;
  if not found then raise exception 'not_found'; end if;
  -- Ending it now rounds down, so it is over at once; extending rounds up.
  v_minutes := greatest(0, case when p_end <= now()
                                then floor(extract(epoch from (p_end - v_e.starts_at)) / 60)
                                else ceil(extract(epoch from (p_end - v_e.starts_at)) / 60) end::int);
  if v_minutes > 600 then raise exception 'bad_duration'; end if;
  update teacher_exams set duration_minutes = v_minutes, updated_at = now() where id = p_id;
  return jsonb_build_object('ok', true, 'duration_minutes', v_minutes);
end $$;

create or replace function public.teacher_exam_remove(p_id uuid, p_user uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_me uuid := teacher_require();
begin
  if not exists (select 1 from teacher_exams where id = p_id and owner_id = v_me) then raise exception 'not_found'; end if;
  delete from teacher_exam_participants where exam_id = p_id and user_id = p_user;
  return jsonb_build_object('ok', true);
end $$;

/* The results table: one row per student, one cell per drawn position. */
create or replace function public.teacher_exam_results(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_me uuid := teacher_require(); v_e teacher_exams;
begin
  select * into v_e from teacher_exams where id = p_id and owner_id = v_me;
  if not found then return null; end if;
  return jsonb_build_object(
    'exam', jsonb_build_object('id', v_e.id, 'code', v_e.code, 'title', v_e.title, 'description', v_e.description,
                               'starts_at', v_e.starts_at, 'duration_minutes', v_e.duration_minutes,
                               'late_join', v_e.late_join, 'show_scores', v_e.show_scores),
    'columns', coalesce((
      select jsonb_agg(jsonb_build_object('pos', c.pos, 'topic', c.title, 'color', c.color) order by c.pos)
        from (select row_number() over (order by s.n, k) as pos, t.title, t.color
                from teacher_exam_slots s join teacher_topics t on t.id = s.topic_id,
                     generate_series(1, s.count) k
               where s.exam_id = v_e.id) c), '[]'::jsonb),
    'rows', coalesce((
      select jsonb_agg(r.payload order by (r.payload ->> 'total')::int desc, r.payload ->> 'name')
        from (
          select jsonb_build_object(
                   'user_id', x.user_id, 'username', pr.username, 'display_name', pr.display_name,
                   'avatar_url', pr.avatar_url,
                   'name', coalesce(nullif(btrim(x.full_name), ''), nullif(pr.display_name, ''), pr.username),
                   'joined_at', x.joined_at,
                   'total', coalesce((select sum(teacher_cell_score(v_e.id, x.user_id, a.pos))
                                        from teacher_exam_assignments a where a.exam_id = v_e.id and a.user_id = x.user_id), 0),
                   'max', coalesce((select sum(teacher_problem_points(a.problem_id))
                                      from teacher_exam_assignments a where a.exam_id = v_e.id and a.user_id = x.user_id), 0),
                   'last_at', (select max(s.created_at) from teacher_exam_submissions s
                                where s.exam_id = v_e.id and s.user_id = x.user_id),
                   'cells', coalesce((
                     select jsonb_agg(jsonb_build_object(
                              'pos', a.pos, 'problem_id', a.problem_id, 'title', p.title, 'kind', p.kind,
                              'score', teacher_cell_score(v_e.id, x.user_id, a.pos),
                              'max', teacher_problem_points(a.problem_id),
                              'attempts', (select count(*) from teacher_exam_submissions s
                                            where s.exam_id = v_e.id and s.user_id = x.user_id and s.pos = a.pos)
                            ) order by a.pos)
                       from teacher_exam_assignments a join teacher_problems p on p.id = a.problem_id
                      where a.exam_id = v_e.id and a.user_id = x.user_id), '[]'::jsonb)
                 ) as payload
            from teacher_exam_participants x join profiles pr on pr.id = x.user_id
           where x.exam_id = v_e.id
        ) r), '[]'::jsonb),
    -- How often each problem was drawn, so the teacher sees the spread.
    'spread', coalesce((
      select jsonb_agg(jsonb_build_object('problem_id', p.id, 'title', p.title, 'topic', t.title, 'drawn', d.n,
                                          'avg', d.avg_score, 'max', teacher_problem_points(p.id)) order by t.position, p.title)
        from (select a.problem_id, count(*) as n,
                     round(avg(teacher_cell_score(v_e.id, a.user_id, a.pos)), 1) as avg_score
                from teacher_exam_assignments a where a.exam_id = v_e.id group by a.problem_id) d
        join teacher_problems p on p.id = d.problem_id
        join teacher_topics t on t.id = p.topic_id), '[]'::jsonb));
end $$;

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
             'score', s.score, 'max_score', s.max_score, 'subtasks', s.subtasks,
             'runtime_ms', s.runtime_ms, 'memory_kb', s.memory_kb, 'created_at', s.created_at
           ) order by s.created_at desc)
      from teacher_exam_submissions s
      join profiles pr on pr.id = s.user_id
      join teacher_problems p on p.id = s.problem_id
      left join teacher_exam_participants x on x.exam_id = s.exam_id and x.user_id = s.user_id
     where s.exam_id = p_id and (p_user is null or s.user_id = p_user)
     limit 500), '[]'::jsonb);
end $$;

-- ---------------------------------------------------------------------------
-- 6. Exams, for the student.
-- ---------------------------------------------------------------------------
create or replace function public.exam_lookup(p_code text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_e teacher_exams; v_me uuid := auth.uid(); v_x teacher_exam_participants;
begin
  select * into v_e from teacher_exams where code = upper(btrim(p_code));
  if not found then return null; end if;
  if v_me is not null then
    select * into v_x from teacher_exam_participants where exam_id = v_e.id and user_id = v_me;
  end if;
  return jsonb_build_object(
    'code', v_e.code, 'title', v_e.title, 'description', v_e.description,
    'starts_at', v_e.starts_at, 'duration_minutes', v_e.duration_minutes,
    'late_join', v_e.late_join, 'show_scores', v_e.show_scores, 'now', now(),
    'teacher', (select jsonb_build_object('username', pr.username, 'display_name', pr.display_name, 'avatar_url', pr.avatar_url)
                  from profiles pr where pr.id = v_e.owner_id),
    'problems', (select coalesce(sum(count), 0) from teacher_exam_slots s where s.exam_id = v_e.id),
    'topics', (select coalesce(jsonb_agg(t.title order by s.n), '[]'::jsonb)
                 from teacher_exam_slots s join teacher_topics t on t.id = s.topic_id where s.exam_id = v_e.id),
    'participants', (select count(*) from teacher_exam_participants x where x.exam_id = v_e.id),
    'is_teacher', v_me is not null and v_e.owner_id = v_me,
    'joined', v_x.user_id is not null,
    'full_name', v_x.full_name);
end $$;

create or replace function public.exam_join(p_code text, p_full_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_e teacher_exams; v_me uuid := auth.uid();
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
  if now() >= v_e.starts_at + make_interval(mins => v_e.duration_minutes) then raise exception 'finished'; end if;
  if now() >= v_e.starts_at and not v_e.late_join then raise exception 'closed'; end if;
  insert into teacher_exam_participants (exam_id, user_id, full_name) values (v_e.id, v_me, left(btrim(p_full_name), 80));
  return jsonb_build_object('ok', true);
end $$;

/* Draws a student's problems: per slot, `count` distinct problems from the
   topic, the least drawn in this exam first and at random among equals.
   Problems with no tests are never drawn. */
create or replace function public.teacher_exam_assign(p_exam uuid, p_user uuid)
returns void language plpgsql security definer set search_path = public as $$
declare v_s teacher_exam_slots; v_pos int := 0; v_pick uuid;
begin
  perform pg_advisory_xact_lock(hashtext('exam:' || p_exam::text || ':' || p_user::text));
  if exists (select 1 from teacher_exam_assignments where exam_id = p_exam and user_id = p_user) then return; end if;
  for v_s in select * from teacher_exam_slots where exam_id = p_exam order by n loop
    for k in 1..v_s.count loop
      select p.id into v_pick
        from teacher_problems p
       where p.topic_id = v_s.topic_id and p.deleted_at is null
         and exists (select 1 from teacher_tests t where t.problem_id = p.id)
         and not exists (select 1 from teacher_exam_assignments a
                          where a.exam_id = p_exam and a.user_id = p_user and a.problem_id = p.id)
       order by (select count(*) from teacher_exam_assignments a where a.exam_id = p_exam and a.problem_id = p.id), random()
       limit 1;
      exit when v_pick is null;
      v_pos := v_pos + 1;
      insert into teacher_exam_assignments (exam_id, user_id, pos, slot_n, problem_id)
      values (p_exam, p_user, v_pos, v_s.n, v_pick);
      v_pick := null;
    end loop;
  end loop;
end $$;

/* The student's exam: before the start, only the clock; from the start, their
   own problems (drawn on first open), their submissions and — if the teacher
   allows — their points. */
create or replace function public.exam_my(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_e teacher_exams; v_me uuid := auth.uid(); v_end timestamptz;
begin
  if v_me is null then raise exception 'not_authenticated' using errcode = '42501'; end if;
  select * into v_e from teacher_exams where code = upper(btrim(p_code));
  if not found then return null; end if;
  if not exists (select 1 from teacher_exam_participants where exam_id = v_e.id and user_id = v_me) then
    return jsonb_build_object('ok', false, 'reason', 'not_joined');
  end if;
  v_end := v_e.starts_at + make_interval(mins => v_e.duration_minutes);
  if now() < v_e.starts_at then
    return jsonb_build_object('ok', false, 'reason', 'not_started', 'starts_at', v_e.starts_at, 'now', now());
  end if;
  if now() < v_end then perform teacher_exam_assign(v_e.id, v_me); end if;

  return jsonb_build_object(
    'ok', true, 'exam_id', v_e.id, 'starts_at', v_e.starts_at, 'ends_at', v_end, 'now', now(),
    'finished', now() >= v_end, 'show_scores', v_e.show_scores,
    'problems', coalesce((
      select jsonb_agg(jsonb_build_object(
               'pos', a.pos, 'key', 'tx:' || v_e.id::text || ':' || a.pos,
               'topic', t.title, 'color', t.color,
               'title', p.title, 'kind', p.kind, 'statement', p.statement, 'input_spec', p.input_spec,
               'output_spec', p.output_spec, 'notes', p.notes, 'time_limit_ms', p.time_limit_ms,
               'memory_mb', p.memory_mb, 'samples', p.samples,
               'max', teacher_problem_points(p.id),
               'subtasks', (select coalesce(jsonb_agg(jsonb_build_object('n', s.n, 'title', s.title, 'points', s.points,
                                                    'tests', (select count(*) from teacher_tests x where x.problem_id = p.id and x.subtask = s.n))
                                                    order by s.n), '[]'::jsonb)
                              from teacher_subtasks s where s.problem_id = p.id),
               'score', case when v_e.show_scores or now() >= v_end then teacher_cell_score(v_e.id, v_me, a.pos) end,
               'attempts', (select count(*) from teacher_exam_submissions s
                             where s.exam_id = v_e.id and s.user_id = v_me and s.pos = a.pos)
             ) order by a.pos)
        from teacher_exam_assignments a
        join teacher_problems p on p.id = a.problem_id
        join teacher_topics t on t.id = p.topic_id
       where a.exam_id = v_e.id and a.user_id = v_me), '[]'::jsonb),
    'submissions', coalesce((
      select jsonb_agg(jsonb_build_object(
               'id', s.id, 'pos', s.pos, 'language', s.language, 'verdict', s.verdict,
               'score', case when v_e.show_scores or now() >= v_end then s.score end,
               'max_score', s.max_score,
               'subtasks', case when v_e.show_scores or now() >= v_end then s.subtasks else '[]'::jsonb end,
               'runtime_ms', s.runtime_ms, 'memory_kb', s.memory_kb, 'created_at', s.created_at
             ) order by s.created_at desc)
        from teacher_exam_submissions s where s.exam_id = v_e.id and s.user_id = v_me), '[]'::jsonb));
end $$;

/* A submission's code: its author, or the teacher who runs the exam. */
create or replace function public.exam_submission_code(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_s teacher_exam_submissions; v_me uuid := auth.uid();
begin
  select * into v_s from teacher_exam_submissions where id = p_id;
  if not found or v_me is null then return null; end if;
  if v_s.user_id <> v_me and not exists (select 1 from teacher_exams where id = v_s.exam_id and owner_id = v_me) then
    return null;
  end if;
  return jsonb_build_object('source', v_s.source_code, 'language', v_s.language);
end $$;

-- ---------------------------------------------------------------------------
-- 7. For /api/judge (service role only).
-- ---------------------------------------------------------------------------
create or replace function public.teacher_judge_spec(p_key text, p_user uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  v_problem uuid; v_exam uuid; v_pos int; v_e teacher_exams; v_p teacher_problems; v_parts text[];
begin
  if p_key like 'tp:%' then
    begin v_problem := substr(p_key, 4)::uuid; exception when others then return null; end;
    select * into v_p from teacher_problems where id = v_problem and deleted_at is null;
    if not found then return null; end if;
    if v_p.owner_id <> p_user and not is_owner(p_user) then return jsonb_build_object('ok', false, 'reason', 'forbidden'); end if;
  elsif p_key like 'tx:%' then
    v_parts := string_to_array(p_key, ':');
    if array_length(v_parts, 1) <> 3 then return null; end if;
    begin v_exam := v_parts[2]::uuid; v_pos := v_parts[3]::int; exception when others then return null; end;
    select * into v_e from teacher_exams where id = v_exam;
    if not found then return null; end if;
    if now() < v_e.starts_at then return jsonb_build_object('ok', false, 'reason', 'not_started'); end if;
    if now() >= v_e.starts_at + make_interval(mins => v_e.duration_minutes) then
      return jsonb_build_object('ok', false, 'reason', 'finished');
    end if;
    select p.* into v_p from teacher_exam_assignments a join teacher_problems p on p.id = a.problem_id
     where a.exam_id = v_exam and a.user_id = p_user and a.pos = v_pos;
    if not found then return jsonb_build_object('ok', false, 'reason', 'not_registered'); end if;
  else
    return null;
  end if;

  return jsonb_build_object(
    'ok', true, 'kind', v_p.kind, 'problem_id', v_p.id, 'exam_id', v_exam, 'pos', v_pos,
    'time_limit_ms', v_p.time_limit_ms, 'memory_mb', v_p.memory_mb,
    'subtasks', (select coalesce(jsonb_agg(jsonb_build_object('n', s.n, 'points', s.points) order by s.n), '[]'::jsonb)
                   from teacher_subtasks s where s.problem_id = v_p.id),
    'tests', (select coalesce(jsonb_agg(jsonb_build_object('stdin', t.stdin, 'expected_output', t.expected, 'group', t.subtask)
                                        order by t.subtask, t.n), '[]'::jsonb)
                from teacher_tests t where t.problem_id = v_p.id));
end $$;

create or replace function public.teacher_record_submission(
  p_user uuid, p_key text, p_language text, p_verdict text, p_score int, p_max_score int, p_subtasks jsonb,
  p_passed int, p_total int, p_runtime_ms int, p_memory_kb int, p_source text
)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_parts text[] := string_to_array(p_key, ':'); v_exam uuid; v_pos int; v_problem uuid; v_id uuid;
begin
  if v_parts[1] <> 'tx' then return jsonb_build_object('ok', true); end if;
  v_exam := v_parts[2]::uuid; v_pos := v_parts[3]::int;
  select problem_id into v_problem from teacher_exam_assignments where exam_id = v_exam and user_id = p_user and pos = v_pos;
  if v_problem is null then raise exception 'not_registered'; end if;
  insert into teacher_exam_submissions (exam_id, user_id, pos, problem_id, language, verdict, score, max_score,
                                        subtasks, passed, total, runtime_ms, memory_kb, source_code)
  values (v_exam, p_user, v_pos, v_problem, p_language, p_verdict, coalesce(p_score, 0), coalesce(p_max_score, 0),
          coalesce(p_subtasks, '[]'::jsonb), p_passed, p_total, p_runtime_ms, p_memory_kb, p_source)
  returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id, 'best', teacher_cell_score(v_exam, p_user, v_pos));
end $$;

-- ---------------------------------------------------------------------------
-- Grants.
-- ---------------------------------------------------------------------------
do $$
declare f text;
begin
  foreach f in array array[
    'teacher_bank()', 'teacher_topic_save(uuid, text, text, int)', 'teacher_topic_delete(uuid)',
    'teacher_topic_order(uuid[])', 'teacher_problem_get(uuid)', 'teacher_problem_save(uuid, jsonb)',
    'teacher_problem_delete(uuid)', 'teacher_problem_copy(uuid)', 'teacher_exams()', 'teacher_exam_get(uuid)',
    'teacher_exam_save(uuid, jsonb)', 'teacher_exam_delete(uuid)', 'teacher_exam_set_end(uuid, timestamptz)',
    'teacher_exam_remove(uuid, uuid)', 'teacher_exam_results(uuid)', 'teacher_exam_submissions(uuid, uuid)',
    'exam_join(text, text)', 'exam_my(text)', 'exam_submission_code(uuid)'
  ] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;

revoke all on function public.exam_lookup(text) from public;
grant execute on function public.exam_lookup(text) to anon, authenticated;

-- Internal: never called over REST.
revoke all on function public.teacher_require() from public, anon, authenticated;
revoke all on function public.teacher_new_code() from public, anon, authenticated;
revoke all on function public.teacher_exam_assign(uuid, uuid) from public, anon, authenticated;
revoke all on function public.teacher_cell_score(uuid, uuid, int) from public, anon, authenticated;
revoke all on function public.teacher_problem_points(uuid) from public, anon, authenticated;

-- Service role only: the tests leave the database through this alone.
revoke all on function public.teacher_judge_spec(text, uuid) from public, anon, authenticated;
revoke all on function public.teacher_record_submission(uuid, text, text, text, int, int, jsonb, int, int, int, int, text)
  from public, anon, authenticated;
grant execute on function public.teacher_judge_spec(text, uuid) to service_role;
grant execute on function public.teacher_record_submission(uuid, text, text, text, int, int, jsonb, int, int, int, int, text)
  to service_role;
