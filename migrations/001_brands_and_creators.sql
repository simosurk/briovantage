create table brands (
  id text primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text not null,
  budget text not null,
  goals text not null,
  source text not null,
  status text not null default 'new' check (
    status in ('new', 'to_contact', 'contacted', 'replied', 'qualified', 'won', 'lost')
  ),
  notes text not null default '',
  last_contacted_at timestamptz
);

create index brands_created_at_idx on brands (created_at desc);

create table creators (
  id text primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  platform text not null,
  audience_size text not null,
  topics text not null,
  profile_url text not null default '',
  source text not null,
  status text not null default 'new' check (
    status in ('new', 'to_contact', 'contacted', 'replied', 'approved', 'rejected')
  ),
  notes text not null default '',
  last_contacted_at timestamptz
);

create index creators_created_at_idx on creators (created_at desc);
