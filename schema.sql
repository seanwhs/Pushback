create table if not exists runs (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  name text not null,
  target text not null,
  results jsonb not null default '{}',
  verdicts jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists runs_user on runs (user_id, created_at desc);
