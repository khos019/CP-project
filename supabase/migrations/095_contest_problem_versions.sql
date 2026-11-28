-- AlgoYo'l — a contest problem may be labelled E1 / E2.
--
-- The easy and hard versions of one problem share a letter, the way
-- Codeforces writes them: A, B, C, D, E1, E2. Until now a label was exactly
-- one capital letter, in the table's check and in owner_contest_save().
--
-- 1. contest_problems.idx accepts a letter and an optional digit 1-9.
-- 2. owner_contest_save() is 077's, word for word, except for that check.
--
-- Labels sort as text, so E1 < E2 < F everywhere that orders by idx. A
-- problem's judge key stays 'cx:<contest id>:<idx>'.
--
-- Until this is applied, saving a round with an E1 is refused with bad_idx
-- and everything else works as before. Run AFTER 077. Safe to re-run.

alter table public.contest_problems drop constraint if exists contest_problems_idx_check;
alter table public.contest_problems add constraint contest_problems_idx_check check (idx ~ '^[A-Z][1-9]?$');

create or replace function public.owner_contest_save(p_original text, p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_id uuid; v_c contests; v_slug text := lower(btrim(p ->> 'slug'));
  v_pr jsonb; v_idx text; v_key text; v_t jsonb; v_n int; v_keep text[] := '{}'; v_title text;
begin
  -- The owner and admins create rounds (an admin's waits for the owner's
  -- approval); editing one is its owner's and co-authors'.
  if p_original is null and not is_staff(auth.uid()) then raise exception 'Only the owner can edit contests' using errcode = '42501'; end if;
  if v_slug is null or v_slug !~ '^[a-z0-9-]{3,64}$' or v_slug in ('new', 'edit') then
    raise exception 'bad_slug';
  end if;
  if coalesce(btrim(p ->> 'title_uz'), '') = '' then raise exception 'bad_title'; end if;

  if p_original is not null then
    select * into v_c from contests where slug = p_original;
    if not found then raise exception 'not_found'; end if;
    if not contest_can_manage(v_c.id) then raise exception 'Only the owner can edit contests' using errcode = '42501'; end if;
    if v_c.kind <> 'custom' then raise exception 'not_custom'; end if;
    v_id := v_c.id;
  end if;

  -- The stored tests this save keeps by reference, copied aside before any
  -- problem's tests are replaced: a problem may move to another letter, or
  -- take a test that used to belong to another one.
  drop table if exists pg_temp.cx_kept_tests;
  create temp table cx_kept_tests on commit drop as
    select t.idx, t.n, t.stdin, t.expected
      from contest_problem_tests t
     where t.contest_id = v_id
       and exists (select 1
                     from jsonb_array_elements(coalesce(p -> 'problems', '[]'::jsonb)) pr,
                          jsonb_array_elements(case when jsonb_typeof(pr -> 'tests') = 'array'
                                                    then pr -> 'tests' else '[]'::jsonb end) x
                    where x -> 'stored' ->> 'idx' = t.idx and (x -> 'stored' ->> 'n')::int = t.n);
  if exists (select 1 from contests where slug = v_slug and (v_id is null or id <> v_id)) then
    raise exception 'slug_taken';
  end if;

  if v_id is null then
    insert into contests (slug, number, title_uz, title_en, description, starts_at, duration_minutes,
                          penalty_minutes, archived, hidden, kind, created_by)
    values (v_slug, coalesce((select max(number) from contests), 0) + 1,
            btrim(p ->> 'title_uz'), coalesce(nullif(btrim(p ->> 'title_en'), ''), btrim(p ->> 'title_uz')),
            coalesce(p ->> 'description', ''), (p ->> 'starts_at')::timestamptz,
            (p ->> 'duration_minutes')::int, coalesce((p ->> 'penalty_minutes')::int, 20),
            false, coalesce((p ->> 'hidden')::boolean, true), 'custom', auth.uid())
    returning id into v_id;
    if not is_owner() then
      update contests set status = 'draft' where id = v_id;
      insert into contest_staff (contest_id, user_id, role, status, invited_by, accepted_at)
      values (v_id, auth.uid(), 'author', 'accepted', auth.uid(), now())
      on conflict (contest_id, user_id) do update set role = 'author', status = 'accepted';
    end if;
  else
    update contests set
      slug = v_slug,
      title_uz = btrim(p ->> 'title_uz'),
      title_en = coalesce(nullif(btrim(p ->> 'title_en'), ''), btrim(p ->> 'title_uz')),
      description = coalesce(p ->> 'description', ''),
      starts_at = (p ->> 'starts_at')::timestamptz,
      duration_minutes = (p ->> 'duration_minutes')::int,
      penalty_minutes = coalesce((p ->> 'penalty_minutes')::int, 20),
      hidden = coalesce((p ->> 'hidden')::boolean, hidden),
      updated_at = now()
    where id = v_id;
  end if;

  for v_pr in select * from jsonb_array_elements(coalesce(p -> 'problems', '[]'::jsonb)) loop
    v_idx := upper(btrim(v_pr ->> 'idx'));
    if v_idx !~ '^[A-Z][1-9]?$' then raise exception 'bad_idx'; end if;
    -- A problem may be saved before it has a name; it gets its letter's.
    v_title := coalesce(nullif(btrim(v_pr ->> 'title_uz'), ''), 'Masala ' || v_idx);
    v_keep := v_keep || v_idx;
    -- The round's id, not its slug: a renamed round keeps its keys, so its
    -- submissions and has_solved() still find them.
    v_key := 'cx:' || v_id::text || ':' || v_idx;

    insert into contest_problems (contest_id, idx, problem_key, bank_id, title_uz, title_en, rating)
    values (v_id, v_idx, v_key, v_key, v_title,
            coalesce(nullif(btrim(v_pr ->> 'title_en'), ''), v_title),
            coalesce((v_pr ->> 'rating')::int, 800))
    on conflict (contest_id, idx) do update set
      problem_key = excluded.problem_key, bank_id = excluded.bank_id,
      title_uz = excluded.title_uz, title_en = excluded.title_en, rating = excluded.rating;

    insert into contest_problem_specs (contest_id, idx, statement, input_spec, output_spec, notes,
                                       time_limit_ms, memory_mb, samples, en)
    values (v_id, v_idx, coalesce(v_pr ->> 'statement', ''), coalesce(v_pr ->> 'input_spec', ''),
            coalesce(v_pr ->> 'output_spec', ''), coalesce(v_pr ->> 'notes', ''),
            coalesce((v_pr ->> 'time_limit_ms')::int, 1000), coalesce((v_pr ->> 'memory_mb')::int, 256),
            coalesce(v_pr -> 'samples', '[]'::jsonb), case when jsonb_typeof(v_pr -> 'en') = 'object' then v_pr -> 'en' else '{}'::jsonb end)
    on conflict (contest_id, idx) do update set
      statement = excluded.statement, input_spec = excluded.input_spec, output_spec = excluded.output_spec,
      notes = excluded.notes, time_limit_ms = excluded.time_limit_ms, memory_mb = excluded.memory_mb,
      samples = excluded.samples,
      en = case when jsonb_typeof(v_pr -> 'en') = 'object' then excluded.en else contest_problem_specs.en end;

    -- Tests are replaced only when the payload carries them, so a save that
    -- only fixed a typo in the statement does not resend megabytes of input.
    if v_pr ? 'tests' and jsonb_typeof(v_pr -> 'tests') = 'array' then
      delete from contest_problem_tests where contest_id = v_id and idx = v_idx;
      v_n := 0;
      for v_t in select * from jsonb_array_elements(v_pr -> 'tests') loop
        v_n := v_n + 1;
        if jsonb_typeof(v_t -> 'stored') = 'object' then
          insert into contest_problem_tests (contest_id, idx, n, stdin, expected)
          select v_id, v_idx, v_n, k.stdin, k.expected
            from pg_temp.cx_kept_tests k
           where k.idx = v_t -> 'stored' ->> 'idx' and k.n = (v_t -> 'stored' ->> 'n')::int;
          if not found then raise exception 'stored_test_missing'; end if;
        else
          insert into contest_problem_tests (contest_id, idx, n, stdin, expected)
          values (v_id, v_idx, v_n, coalesce(v_t ->> 'stdin', ''), coalesce(v_t ->> 'expected', ''));
        end if;
      end loop;
    end if;
  end loop;

  if exists (select 1 from contest_entries e where e.contest_id = v_id and not (e.idx = any (v_keep))) then
    raise exception 'problem_has_submissions';
  end if;
  delete from contest_problems where contest_id = v_id and not (idx = any (v_keep));

  return jsonb_build_object('ok', true, 'slug', v_slug);
end $$;

revoke all on function public.owner_contest_save(text, jsonb) from public;
grant execute on function public.owner_contest_save(text, jsonb) to authenticated;
