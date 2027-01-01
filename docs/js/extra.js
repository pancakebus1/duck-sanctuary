// extra.js: New games, duck friends, festivals, contest, icons.
// EXTRA: three new games, game twists, duck friends, festivals, contest and drawn icons
Object.assign(GAMES,{fish:['Duck Fishing','Tap the water to drop your line.',80,15],market:['Market Stall','Serve each customer’s order.',150,15],hide:['Hide and Seek','Remember where the duckling hid.',100,15]});
Object.assign(HOW,{fish:['Tap to drop your line at that spot.','Catch fish for 1, the golden fish for 3.','The old boot costs 2.'],market:['A customer shows an order.','Tap the foods in the same order.','A wrong food costs 1.'],hide:['Watch which reed the duckling peeks from.','Wait for it to hide, then tap that reed.','It gets quicker as you score.']});
Object.assign(TARGET,{fish:12,market:6,hide:8});
const btnAt=(add,css,t,fn)=>{const b=add('button',css,t);b.onpointerdown=e=>{e.stopPropagation();fn(b)};return b};
const FOOD=['🥕','🌽','🍄','🌿'];
const MORE={
fish({g,add,every,point}){const swim=Array.from({length:6},(_,i)=>{const t=i===5?'👢':i===4?'🐠':'🐟';return{x:i*19,y:30+i*11,v:(i%2?-1:1)*(.5+i*.12),worth:i===5?-2:i===4?3:1,e:add('div','position:absolute;font-size:38px;pointer-events:none',t)}});let hook=null;
  g.onpointerdown=e=>{if(hook)return;const q=g.getBoundingClientRect();hook={x:(e.clientX-q.left)/(q.width||1)*100||50,y:4,e:add('div','position:absolute;font-size:28px;pointer-events:none','🪝')}};
  every(()=>{swim.forEach(f=>{f.x=(f.x+f.v+110)%110;f.e.style.left=f.x-5+'%';f.e.style.top=f.y+'%'});if(!hook)return;hook.y+=2.4;hook.e.style.left=hook.x-3+'%';hook.e.style.top=hook.y+'%';
    const f=swim.find(f=>Math.hypot(f.x-hook.x,f.y-hook.y)<7);if(f){point(f.worth);boom(hook.e,['💧','✨'],8);f.x=-5}if(f||hook.y>95){hook.e.remove();hook=null}},40)},
market({add,point}){let want=[];const sign=add('div','position:absolute;top:8%;left:0;right:0;text-align:center;font-size:44px'),order=()=>{want=Array.from({length:2+(Math.random()*2|0)},()=>FOOD[Math.random()*4|0]);sign.textContent='🦆 '+want.join(' ')};
  FOOD.forEach((f,i)=>btnAt(add,`position:absolute;bottom:${i<2?28:6}%;left:${i%2*46+8}%;width:38%;height:90px`,f,()=>{if(f!==want[0])return point(-1);want.shift();sign.textContent='🦆 '+want.join(' ');if(!want.length){point(1);order()}}));order()},
hide({add,point}){let at=0,open=false,score=0;const reeds=Array.from({length:12},(_,i)=>btnAt(add,`position:absolute;left:${i%3*33+3}%;top:${(i/3|0)*24+3}%;width:28%;height:20%`,'🌾',b=>{if(!open)return;open=false;const ok=i===at;if(ok){score++;b.textContent='🐥';boom(b,['💛','✨'],8)}point(ok?1:-1);setTimeout(next,500)}));
  const next=()=>{if(!playing)return;reeds.forEach(r=>r.textContent='🌾');at=Math.random()*12|0;reeds[at].textContent='🐥';setTimeout(()=>{reeds[at].textContent='🌾';open=true},Math.max(250,800-score*50))};setTimeout(next,100)},
stir({add,point}){let want=0;const ask_=add('div','position:absolute;bottom:80px;left:0;right:0;text-align:center;font-size:22px;color:#fff;pointer-events:none'),roll=()=>{want=Math.random()*4|0;ask_.textContent='Then add '+FOOD[want]};
  FOOD.forEach((f,i)=>btnAt(add,`position:absolute;bottom:6px;left:${i*25+2}%;width:21%`,f,()=>{point(i===want?1:-1);roll()}));roll()},
drop({add,every}){const pot=add('div','position:absolute;top:32px;left:0;right:0;text-align:center;color:#8ff;pointer-events:none');every(()=>pot.textContent=`Jackpot pot ${S.pot||20}: land in a 50× cup`,300)},
ferry({g,add,every,point}){const put=()=>{rider.x=8+Math.random()*80;rider.e.style.left=rider.x+'%'},rider={e:add('div','position:absolute;top:52%;font-size:30px;pointer-events:none','🐥'),x:0};put();
  every(()=>{const b=[...g.children].find(e=>e.textContent==='⛵');if(b&&Math.hypot(parseFloat(b.style.left)-rider.x,parseFloat(b.style.top)-55)<10){point(2);put()}},100)},
beat({add,every,point}){let n=0;every(()=>{const v=snd(),f=TUNE[n++%TUNE.length];if(f&&v.m)try{note(f,.25,.12*v.mv,'square')}catch(e){}},240);
  every(()=>{let from=0;const b=add('button',`position:absolute;top:40%;left:${(Math.random()*3|0)*33+4}%;width:25%;height:90px;z-index:3;background:#ffe27a`,'HOLD 🎵');b.onpointerdown=()=>from=Date.now();b.onpointerup=()=>{point(Date.now()-from>700?3:-1);b.remove()};setTimeout(()=>b.remove(),2600)},6000)},
match(o){peek_(o)},cloud(o){peek_(o)}};
function peek_({g,add}){const b=add('button','position:absolute;right:6px;bottom:6px;z-index:3','👀');b.onclick=()=>{const c=[...g.querySelectorAll('.cell')].filter(x=>x.textContent==='?');c.forEach(x=>x.textContent=x.dataset.v);setTimeout(()=>c.forEach(x=>x.textContent='?'),900);b.remove()}}
const MOODS=['Cheerful','Sleepy','Curious','Bossy','Gentle','Greedy','Brave','Shy'];
const friendCard=()=>'<p><b>Duck friends</b></p>'+Array.from({length:S.ducks},(_,d)=>{const id=sp(d),h=(S.hearts||{})[id]||0;return `<div class="card"><span><b>${SP[id][0]}</b>, ${MOODS[id%8]}<br>${'❤️'.repeat(h%5)||'·'} friendship ${h/5|0}</span>${btn('f-pet',(S.petted||{})[id]===day()?'Petted':'Pet',`data-i="${id}" ${(S.petted||{})[id]===day()?'disabled':''}`)}</div>`}).join('');
const FESTS=[['Winter Lights','⛄'],['Spring Bloom','🎏'],['Summer Splash','⛱️'],['Autumn Harvest','🎃']];
const season=()=>{const d=new Date();return[((d.getMonth()+1)%12)/3|0,d.getFullYear()+(d.getMonth()===11?1:0)]};
const festCard=()=>{const[i,y]=season(),got=(S.fests||[]).includes(i+'-'+y);return `<div class="card"><span><b>${FESTS[i][0]} festival</b><br>A limited ${FESTS[i][1]} decoration</span>${btn('f-fest',got?'Collected':'Collect',got?'disabled':'')}</div>`};
async function contest(){try{const r=await api('/rest/v1/rpc/weekly_top',{});return '<p><b>This week’s pond contest</b> (likes are votes)</p>'+(r.map((x,n)=>`<div class="card"><span>${n+1}. ${esc(x.name)}: ${+x.likes} 💗</span>${btn('c-visit','Visit',`data-i="${esc(x.id)}"`)}</div>`).join('')||'<p>No votes yet.</p>')}catch(e){return ''}}
const ic_=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="#ffe7a8" stroke="#5b4034" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" style="display:block;margin:auto">${d}</svg>`;
const ICONS={Kitchen:ic_('<path d="M13 3l8 8-4 3-7-7z"/><path d="M12 10l-9 9 2 2 9-9"/>'),Quests:ic_('<path d="M5 3h14v18H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>'),Shop:ic_('<path d="M4 9h16l-1 12H5z"/><path d="M9 11V6a3 3 0 016 0v5" fill="none"/>'),Journal:ic_('<path d="M12 6Q7 2 3 5v14q4-3 9 1 5-4 9-1V5q-4-3-9 1v14"/>'),Trophy:ic_('<path d="M7 3h10v7a5 5 0 01-10 0zM7 5H3q0 6 5 6m9-6h4q0 6-5 6M12 15v4M8 21h8"/>')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="f-"]');if(!b)return;const a=b.dataset.a.slice(2),k=b.dataset.i;
  if(a==='pet'){S.hearts=S.hearts||{};S.petted=S.petted||{};if(S.petted[k]===day())return;S.petted[k]=day();const h=S.hearts[k]=(S.hearts[k]||0)+1;boom(b,['❤️','✨'],8);if(h%5===0){S.shell++;$('note').textContent='A closer friendship! 1 🐚'}}
  else if(a==='fest'){const[i,y]=season();S.fests=S.fests||[];if(S.fests.includes(i+'-'+y))return;S.fests.push(i+'-'+y);const icon=FESTS[i][1];S.inv[icon]=(S.inv[icon]||0)+1;$('note').textContent=icon+' added to your decorations.'}});
