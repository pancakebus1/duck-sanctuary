create function weekly_top() returns table(id uuid,name text,likes bigint) language sql security definer set search_path=public as $$
select p.id,p.name,count(*) from likes l join profiles p on p.id=l.pond where l.day>=date_trunc('week',current_date) group by p.id,p.name order by 3 desc limit 5 $$;
grant execute on function weekly_top() to anon, authenticated;
