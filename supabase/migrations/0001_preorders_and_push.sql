create table public.preorders (
  order_id text primary key,
  capture_id text not null unique,
  payer_email text not null,
  amount_usd numeric(8, 2) not null,
  status text not null check (status in ('completed', 'pending', 'refunded')),
  created_at timestamptz not null default now()
);

create index preorders_status_idx on public.preorders (status);

create table public.push_subscriptions (
  endpoint text primary key,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);

-- Only the server (service role) touches these tables. With row level security on
-- and no policies, the public keys can read and write nothing.
alter table public.preorders enable row level security;
alter table public.push_subscriptions enable row level security;
