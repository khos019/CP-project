-- AlgoYo'l — a fourth role: the school teacher.
--
-- Kept in a file of its own because Postgres does not let a new enum value be
-- used in the transaction that added it, and the SQL editor runs a whole file
-- as one. Run this first, then 085.
--
-- A teacher is a learner who can also open /teacher: their own problem bank
-- (topics as folders, ICPC and IOI problems) and private exams for their
-- class. The owner grants it on /users.
--
-- Run AFTER 083. Safe to re-run.

alter type public.user_role add value if not exists 'teacher';
