-- Run once. First replace CHANGE-ME with a long password of your own (20+ characters).
create table report_key(hash bytea primary key);
alter table report_key enable row level security; -- no policies, so players can't read it
insert into report_key values (sha256(convert_to('CHANGE-ME','UTF8')));
create function num(j jsonb) returns numeric language sql immutable as $$ select case when jsonb_typeof(j)='number' then j::text::numeric end $$;
create function admin_report(token text) returns table(name text,email text,tier int,levels int,quests numeric,ducks numeric,pebbles numeric,signed_up timestamptz,last_saved timestamptz)
language sql security definer set search_path=public as $$
  select p.name,u.email::text,p.tier,p.levels,num(s.data->'done'),num(s.data->'ducks'),round(num(s.data->'p')),u.created_at,to_timestamp(num(s.data->'savedAt')/1000)
  from auth.users u left join profiles p on p.id=u.id left join saves s on s.id=u.id
  where exists(select 1 from report_key where hash=sha256(convert_to(token,'UTF8')))
  order by p.tier desc nulls last,p.levels desc nulls last $$;
revoke all on function admin_report(text) from public;
grant execute on function admin_report(text) to anon;
