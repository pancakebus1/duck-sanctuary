-- Not switched on. Wallets and purchases are written only by the server.
create table wallets(player uuid primary key references auth.users on delete cascade, eggs int not null default 0 check(eggs>=0));
create table purchases(id text primary key, player uuid references auth.users on delete set null, eggs int not null, source text not null, at timestamptz default now());
alter table wallets enable row level security; alter table purchases enable row level security;
create policy see_wallet on wallets for select using(auth.uid()=player);
grant select on wallets to authenticated;
-- safe to call twice: a repeated payment id credits nothing
create function credit(pid text,who uuid,n int,src text) returns void language plpgsql security definer set search_path=public as $$
begin insert into purchases(id,player,eggs,source) values(pid,who,n,src) on conflict do nothing;
if found then insert into wallets values(who,n) on conflict(player) do update set eggs=wallets.eggs+n; end if; end $$;
revoke all on function credit(text,uuid,int,text) from public, anon, authenticated;
grant execute on function credit(text,uuid,int,text) to service_role;
