-- Additive migration. Apply to staging and review before production.
-- Legacy content_subjects/content_chapters/question_bank/admin_users are untouched.
begin;
create table public.tb_profiles(
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default '' check(char_length(display_name)<=80),
 created_at timestamptz not null default now()
);
create table public.tb_admins(
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table public.tb_profiles enable row level security;
alter table public.tb_admins enable row level security;
revoke all on public.tb_profiles,public.tb_admins from public,anon,authenticated;
grant select,insert,update on public.tb_profiles to authenticated;
create policy tb_profile_read on public.tb_profiles for select to authenticated using((select auth.uid())=user_id);
create policy tb_profile_insert on public.tb_profiles for insert to authenticated with check((select auth.uid())=user_id);
create policy tb_profile_update on public.tb_profiles for update to authenticated using((select auth.uid())=user_id) with check((select auth.uid())=user_id);
-- No direct grants or policies on admin allowlist. Only trusted database operators can assign roles.
create function public.tb_is_admin() returns boolean
language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.tb_admins where user_id=(select auth.uid())) $$;
revoke all on function public.tb_is_admin() from public,anon,authenticated;
grant execute on function public.tb_is_admin() to authenticated;
create table public.tb_exams(id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, active boolean not null default false);
create table public.tb_subjects(id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, active boolean not null default false);
create table public.tb_chapters(id uuid primary key default gen_random_uuid(), subject_id uuid not null references public.tb_subjects(id), name text not null, slug text not null, active boolean not null default false, unique(subject_id,slug));
create table public.tb_questions(
 id uuid primary key default gen_random_uuid(), chapter_id uuid not null references public.tb_chapters(id),
 stem text not null check(length(btrim(stem))>0),
 option_a text not null check(length(btrim(option_a))>0),
 option_b text not null check(length(btrim(option_b))>0),
 option_c text not null check(length(btrim(option_c))>0),
 option_d text not null check(length(btrim(option_d))>0),
 source_reference text, legacy_id text unique,
 status text not null default 'draft' check(status in ('draft','verified','published','archived')),
 created_at timestamptz not null default now()
);
create table public.tb_answer_keys(
 question_id uuid primary key references public.tb_questions(id) on delete cascade,
 correct_option text not null check(correct_option in ('A','B','C','D')),
 explanation text
);
create index tb_chapter_subject_idx on public.tb_chapters(subject_id);
create index tb_questions_chapter_status_idx on public.tb_questions(chapter_id,status);
create table public.tb_bookmarks(
 user_id uuid not null references auth.users(id) on delete cascade,
 question_id uuid not null references public.tb_questions(id) on delete cascade,
 created_at timestamptz not null default now(),primary key(user_id,question_id)
);
-- Attempt records are read-only for students. Later trusted scoring routines will write.
create table public.tb_attempts(
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 mode text not null check(mode in ('exam','practice')),
 status text not null default 'in_progress' check(status in ('in_progress','submitted','abandoned')),
 started_at timestamptz not null default now(), deadline_at timestamptz, submitted_at timestamptz,
 score numeric, max_marks numeric check(max_marks>=0)
);
create index tb_attempts_user_idx on public.tb_attempts(user_id,started_at desc);
create table public.tb_responses(
 attempt_id uuid not null references public.tb_attempts(id) on delete cascade,
 question_id uuid not null references public.tb_questions(id),
 selected_option text check(selected_option in ('A','B','C','D')),
 marked_for_review boolean not null default false,
 primary key(attempt_id,question_id)
);
-- Restrictive default: do not expose answer keys or allow direct attempt writes.
do $$
declare t text;
begin
 foreach t in array array['tb_exams','tb_subjects','tb_chapters','tb_questions','tb_answer_keys','tb_bookmarks','tb_attempts','tb_responses'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on public.%I from public,anon,authenticated',t);
 end loop;
 foreach t in array array['tb_exams','tb_subjects','tb_chapters','tb_questions','tb_answer_keys'] loop
 execute format('grant select,insert,update,delete on public.%I to authenticated',t);
 execute format('create policy tb_admin_manage on public.%I for all to authenticated using ((select public.tb_is_admin())) with check ((select public.tb_is_admin()))',t);
 end loop;
end $$;
create policy tb_exam_read on public.tb_exams for select to authenticated using(active);
create policy tb_subject_read on public.tb_subjects for select to authenticated using(active);
create policy tb_chapter_read on public.tb_chapters for select to authenticated using(active and exists(select 1 from public.tb_subjects s where s.id=subject_id and s.active));
create policy tb_question_read on public.tb_questions for select to authenticated using(status='published' and exists(select 1 from public.tb_chapters c where c.id=chapter_id and c.active));
grant select,insert,delete on public.tb_bookmarks to authenticated;
create policy tb_bookmark_read on public.tb_bookmarks for select to authenticated using(user_id=(select auth.uid()));
create policy tb_bookmark_add on public.tb_bookmarks for insert to authenticated with check(user_id=(select auth.uid()) and exists(select 1 from public.tb_questions q where q.id=question_id and q.status='published'));
create policy tb_bookmark_remove on public.tb_bookmarks for delete to authenticated using(user_id=(select auth.uid()));
grant select on public.tb_attempts,public.tb_responses to authenticated;
create policy tb_attempt_read on public.tb_attempts for select to authenticated using(user_id=(select auth.uid()));
create policy tb_response_read on public.tb_responses for select to authenticated using(exists(select 1 from public.tb_attempts a where a.id=attempt_id and a.user_id=(select auth.uid())));
commit;
