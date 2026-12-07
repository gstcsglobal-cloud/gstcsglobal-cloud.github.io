-- ============================================================================
-- setup-35 — CS 현장 언어 부스터(/lingo/): 사람별 학습 기록 · AI 호출 기록 (v213 · 사용자 요청)
--
-- 앱은 대시보드 로그인(allowed_users)을 그대로 쓴다. 학습 기록은 «내 것»만 읽고 쓴다(RLS).
-- AI 호출(엣지펑션 lingo-ai)은 서버 키로 lingo_ai_log 에 한 줄씩 남긴다 — 하루 상한(사람당)을 세는 근거다.
--
-- ⚠ 지우는 문장이 없다(MCP 로 들어간다). 학습 기록은 한 사람당 한 행(jsonb) — 표를 잘게 나누지 않는다:
--   카드 수백 장의 상자·복습일을 한 번에 읽고 쓰는 것이 화면의 일이고, 다른 화면이 이 기록을 집계하지 않는다.
-- ============================================================================

create table if not exists public.lingo_state(
  email       text primary key,
  data        jsonb not null default '{}'::jsonb check (octet_length(data::text) <= 262144),
  updated_at  timestamptz not null default now()
);
alter table public.lingo_state enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='lingo_state' and policyname='own read') then
    create policy "own read" on public.lingo_state for select to authenticated
      using (lower(email) = lower(auth.jwt()->>'email')
             and exists (select 1 from public.allowed_users a where lower(a.email) = lower(auth.jwt()->>'email')));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='lingo_state' and policyname='own insert') then
    create policy "own insert" on public.lingo_state for insert to authenticated
      with check (lower(email) = lower(auth.jwt()->>'email')
             and exists (select 1 from public.allowed_users a where lower(a.email) = lower(auth.jwt()->>'email')));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='lingo_state' and policyname='own update') then
    create policy "own update" on public.lingo_state for update to authenticated
      using (lower(email) = lower(auth.jwt()->>'email'))
      with check (lower(email) = lower(auth.jwt()->>'email')
             and exists (select 1 from public.allowed_users a where lower(a.email) = lower(auth.jwt()->>'email')));
  end if;
end $$;
revoke all on public.lingo_state from anon, authenticated;
grant select, insert, update on public.lingo_state to authenticated;

/* AI 호출 기록 — 엣지펑션(서버 키)만 쓴다. 정책이 없으므로 화면에서는 못 읽고 못 쓴다. 내용(문장)은 남기지 않는다. */
create table if not exists public.lingo_ai_log(
  id     bigint generated always as identity primary key,
  email  text not null,
  op     text not null,
  lang   text,
  ok     boolean not null default true,
  at     timestamptz not null default now()
);
create index if not exists lingo_ai_log_email_at on public.lingo_ai_log(lower(email), at desc);
alter table public.lingo_ai_log enable row level security;
revoke all on public.lingo_ai_log from anon, authenticated;

-- ── v216 — 하루 상한을 «횟수»에서 «비용»으로(사용자 확정 · 전체 하루 $5) ─────────────
-- 호출마다 lingo-ai 가 응답의 토큰 수로 값을 계산해 cost(달러)에 남기고, 부르기 전에 오늘 합을 본다.
-- 합은 함수로 센다 — PostgREST 행 상한에 걸려 «덜 센» 합으로 상한이 새지 않게. 서버 키(service_role)만 부른다.
alter table public.lingo_ai_log add column if not exists cost numeric not null default 0;
create index if not exists lingo_ai_log_at on public.lingo_ai_log(at desc);

create or replace function public.lingo_ai_spent(p_since timestamptz)
returns numeric language sql stable security definer set search_path = public as $$
  select coalesce(sum(cost), 0) from public.lingo_ai_log where at >= p_since
$$;
revoke all on function public.lingo_ai_spent(timestamptz) from public, anon, authenticated;
grant execute on function public.lingo_ai_spent(timestamptz) to service_role;
