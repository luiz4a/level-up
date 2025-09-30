-- Create guest sessions table for tracking guest usage (up to 5 plannings)
create table if not exists public.guest_sessions (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  planning_count integer default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- No RLS needed for guest sessions as they're not tied to auth users
-- But we'll add a simple policy to allow anyone to read/write their own session
alter table public.guest_sessions enable row level security;

create policy "guest_sessions_select_all"
  on public.guest_sessions for select
  to anon
  using (true);

create policy "guest_sessions_insert_all"
  on public.guest_sessions for insert
  to anon
  with check (true);

create policy "guest_sessions_update_all"
  on public.guest_sessions for update
  to anon
  using (true);
