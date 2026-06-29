-- Profiles table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  company_name text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'business')),
  proposals_used_this_month integer not null default 0,
  proposals_reset_at timestamptz not null default date_trunc('month', now()),
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Proposals table
create table if not exists public.proposals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  client_name text not null,
  client_company text,
  proposal_type text not null,
  status text not null default 'draft' check (status in ('draft', 'generated', 'sent', 'accepted', 'rejected')),
  input_data jsonb not null default '{}',
  generated_content jsonb,
  total_amount bigint,
  currency text not null default 'JPY' check (currency in ('JPY', 'USD')),
  language text not null default 'ja' check (language in ('ja', 'en')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.proposals enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can view own proposals"
  on public.proposals for select
  using (auth.uid() = user_id);

create policy "Users can insert own proposals"
  on public.proposals for insert
  with check (auth.uid() = user_id);

create policy "Users can update own proposals"
  on public.proposals for update
  using (auth.uid() = user_id);

create policy "Users can delete own proposals"
  on public.proposals for delete
  using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Reset monthly usage
create or replace function public.reset_monthly_usage()
returns void as $$
begin
  update public.profiles
  set proposals_used_this_month = 0,
      proposals_reset_at = date_trunc('month', now())
  where proposals_reset_at < date_trunc('month', now());
end;
$$ language plpgsql security definer;

-- Updated at trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger handle_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger handle_proposals_updated_at
  before update on public.proposals
  for each row execute procedure public.handle_updated_at();
