create table news(id bigint generated always as identity primary key, title text not null, body text not null, featured uuid references profiles on delete set null, created_at timestamptz default now());
alter table news enable row level security;
create policy read_news on news for select using(true);
grant select on news to anon, authenticated;
