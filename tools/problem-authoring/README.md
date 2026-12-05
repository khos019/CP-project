# Adding problems to the bank

A problem lives in four places, and they have to agree:

| file | holds |
| --- | --- |
| `app/ui/problem-bank.ts` | the index the client bundles: id, titles, rating, tag, topic, points, judge key, limits |
| `app/api/problem/details.ts` | the prose the learner reads, served per problem (server-only) |
| `app/api/judge/tests.ts` | the hidden tests, and the per-problem CPU budget (server-only) |
| `app/api/_lib/solutions.ts` | the duel bot's reference solution and its near misses (server-only) |
| `supabase/migrations/*.sql` | the row that lets a duel select the problem |

The first two are two halves of one problem: the index is bundled for every
problem so the list can render, and the prose is fetched only when somebody
opens that problem. A problem written into one and not the other lists without
a statement, so the generator writes both and `verify.mjs` checks the ids match.

Writing those by hand means stating the same facts five times and hoping they
match. They have not always matched: a sample output typed from memory, an
answer key computed by a different mental model than the statement describes, a
pool row whose difficulty label disagrees with its own rating — each of those
has shipped before.

So nothing here is typed twice. A batch file states each problem **once**, with
one reference solution and a list of inputs, and the generator derives the rest.

## Running it

```bash
cd tools/problem-authoring
node run.mjs mybatch.mjs           # verify only, writes nothing
node run.mjs mybatch.mjs --emit    # verify, then append to all four files
node verify.mjs                    # check the four files still agree
```

`--emit` also drops a `mybatch.pool.sql` next to the batch: paste those rows
into a new migration. `--only=key1,key2` restricts a run to named problems,
which is what you want after fixing one entry.

`node unemit.mjs <judge-key>...` removes the **last** entry for a key from the
three appended files — the escape hatch when a batch is emitted and then found
to collide with a key the bank already had.

`example-batch.mjs` is a real batch (the twelve problems of C201–C212) kept as
a reference for the shape of an entry.

## What the generator checks

1. The reference solution compiles (`g++ -O2 -std=c++20`).
2. It is **run** on every sample input to produce the sample outputs, and on
   every hidden input to produce the answer key. Neither is ever typed by hand.
3. If the batch supplies `expect`, the sample outputs must match it. `expect` is
   the answer the author had in mind while writing the sample note — when the
   two disagree, one of them is wrong and the reader would have been the one to
   find out.
4. Every near miss compiles **and fails on at least one hidden test**. A "wrong"
   solution that quietly passes is the worse bug of the pair: the difficulty
   model would think it had made the bot stumble, and the bot would be stronger
   than its rating claims. This check fails a lot in practice, and each failure
   is a hidden test that was not testing anything.
5. Difficulty and points are derived from the rating, never set by hand, using
   the same boundaries as `difficultyOf` in `app/ui/rating.ts`.
5b. `constraintListUz` exists and matches `constraintList` entry for entry.
   Constraints are bilingual like every other prose field; leaving them English
   only would put one English section in the middle of an Uzbek page.
6. `run.mjs` refuses to start if a judge key or problem id is already in the
   bank, because the append would otherwise succeed and leave two problems
   answering to one key.

## Traps worth knowing

- **`]` immediately followed by `}`** in a near miss breaks
  `tests/bot-solutions.test.mjs`, whose regex ends the near-miss array there.
  `st.push_back({v,a[i]})` is enough to do it. Write `make_pair(v,a[i])`
  instead. `verify.mjs` catches this by counting the `cpp(` sources two ways.
- **The judge compares exact output**, so every problem must have exactly one
  correct answer. "Print any valid solution" does not work here.
- **C++ is stored inside a template literal** in `solutions.ts`, so backslashes
  and backticks are escaped on the way out. In a batch file write ordinary C++:
  `"\\n"` in the batch is the C++ escape `\n`.
- Every entry must use the `cpp(\`...\`)` form. 99 older ones stored their near
  miss as a plain string, which the bot test's regex silently skipped — it
  passed while checking about half the bank. They have been converted, and
  `verify.mjs` now fails on any entry the test cannot read.

## Rewriting a problem that has already shipped

`run.mjs` only appends. To change the **words** of a problem already in the
bank, use `restate.mjs`, which edits `details.ts` in place by id and then runs
`verify.mjs`:

```bash
node restate.mjs --strip-legend        # drop legendUz/legendEn from every entry
node restate.mjs patches/batch-01.mjs  # rewrite statements for the ids it names
```

A patch module default-exports an array of
`{ id, statementUz, statementEn }` — the input/output fields may be included
too. Nothing else about the problem is touched: the samples, answer key and
reference solution do not depend on the wording, so the judge is not re-run.

### There is no legend any more

Every problem used to open with an italic paragraph — the legend — that framed
the topic: why answers are taken modulo a prime, what a border of a string is
for. It was read first and needed last, and somebody who opened the problem to
solve it had to get past it to reach the question. It is gone from all 302
problems and from the generator's output.

What that costs is a statement that has to stand alone, so the generator
refuses a batch whose `statementUz`/`statementEn` is under 240 characters. A
statement names what the input describes, what is being asked, and every
definition the question leans on — the *task*, in full. What it still does not
do is hint at the method: "compute the remainder as you go so nothing overflows"
is a solution, and it belongs in the sample notes at most.

## Independent answer oracles for problems 885–984

`author-885.py` is the reproducible source for these 100 original bilingual
problems (seed `20261204`). It computes expected answers independently in
Python, using exhaustive checks on small cases and closed-form totals for
selected full-bound cases. Every task has two explained samples and a C++
reference solution plus a tested near miss. Its default output is the ten
`batch-885.mjs` … `batch-975.mjs` authoring modules, not the application bank.
To review a regeneration without overwriting the checked-in modules:

```bash
python3 author-885.py --output-dir /tmp/algoyol-problem-review
```

Each batch carries `oracleOutputs` alongside `testInputs`. Run the extra answer
check from this directory:

```bash
node oraclecheck.mjs batch-885.mjs
# Multiple batch filenames may be supplied in one call.
```

This compiles and runs the references and near misses through the normal
validator, then compares every hidden-test output with its independent oracle.
It does not modify the bank. Oracle outputs are authoring data only; the normal
emitter keeps statements in `details.ts` and tests/solutions on the server.
Migration `097_problem_bank_984.sql` adds only these 100 duel-pool rows and keeps
the existing exclusion of geometry from duels.

### Problems 985–1084

`author-985.py` defines the next 100 tasks using seed `20261205`. It generates
`batch-985.mjs` … `batch-1075.mjs` and independent Python answer oracles, with
200 explained bilingual samples and selected full-bound, closed-form checks.
Regenerate into a review directory without modifying the application bank:

```bash
python3 author-985.py --output-dir /tmp/algoyol-problem-review-1084
node oraclecheck.mjs batch-985.mjs batch-995.mjs
```

The same oracle checker accepts any of the ten batch filenames. Database
migration `098_problem_bank_1084.sql` adds only this hundred to the duel pool;
it must follow `097_problem_bank_984.sql`. Neither migration is automatically
applied by the site deployment; an authorized production database owner must
apply them. Geometry remains excluded from duel selection by trigger 092.
