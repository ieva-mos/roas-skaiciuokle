-- 2 etapas. Paleisti Supabase → SQL Editor.

-- Vartotojo profilis su planu (atnaujina Stripe webhook)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  stripe_customer_id text unique,
  created_at timestamptz not null default now()
);

-- Išsaugoti skaičiuoklės scenarijai (Pro)
create table if not exists public.scenarios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  input jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists scenarios_user_idx on public.scenarios (user_id, created_at desc);

-- Row Level Security: kiekvienas mato tik savo duomenis
alter table public.profiles enable row level security;
alter table public.scenarios enable row level security;

create policy "profiles: savo skaitymas" on public.profiles
  for select using (auth.uid() = id);

create policy "scenarios: savo skaitymas" on public.scenarios
  for select using (auth.uid() = user_id);
create policy "scenarios: savo kūrimas" on public.scenarios
  for insert with check (auth.uid() = user_id);
create policy "scenarios: savo trynimas" on public.scenarios
  for delete using (auth.uid() = user_id);

-- Profilis sukuriamas automatiškai užsiregistravus
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
