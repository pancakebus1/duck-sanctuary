select p.name, p.id, p.tier, p.levels, s.data->>'done' as quests, s.data->>'ducks' as ducks, u.email, u.created_at as signed_up, u.last_sign_in_at
from auth.users u left join profiles p on p.id=u.id left join saves s on s.id=u.id
order by p.tier desc nulls last, p.levels desc nulls last;
