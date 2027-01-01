// online.js: Codes, test mode, premium store and online previews.
// ONLINE: codes, admin testing, premium store and previews of public ponds, leaderboard and races
S.eggs=S.eggs||0;S.used=S.used||[];S.stock=S.stock||{};S.style=S.style||{};S.pets=S.pets||[];S.best=S.best||{};
const AKEY='duck-admin';let admin=null;try{admin=JSON.parse(localStorage.getItem(AKEY))}catch(e){}
function adminEnd(){if(!admin)return;const old=JSON.parse(admin.snap);Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,old,{last:Date.now()});admin=null;
  try{localStorage.removeItem(AKEY)}catch(e){}save();close_();draw();$('note').textContent='Test mode ended. Your pond is back as it was.'}
function adminCheck(){if(admin&&Date.now()>=admin.end)adminEnd()}
const hash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const ADMIN_HASH='496ef5dbc59174f79dd78a5274f978575dfa7ea6e61d65a61a6ce41f74db48ce';
const PROMOS={WELCOMEPOND:{p:1000},QUACKPACK:{dew:10,shell:2}};
const WALLET={p:'Pebbles',dew:'Dewdrops',down:'Golden down',shell:'Star Shells',eggs:'Golden Eggs',feathers:'Feathers',plumes:'Plumes'};
const PREMIUM={fountain:['⛲','Fountain',40],carousel:['🎠','Carousel',80],rainbow:['🌈','Rainbow arch',60],galaxy:['Galaxy duck','hue-rotate(220deg) saturate(2)',120],ruby:['Ruby duck','hue-rotate(-50deg) saturate(3)',150]};
const row=(t,b='')=>`<div class="card"><span>${t}</span><span>${b}</span></div>`;
// Swap these three for server calls when the backend exists (see server/schema.sql)
const Online={
  ponds:async()=>[{id:'fern',name:'Fern’s Pond',items:'🍲🌷🦆🦆⛲'},{id:'bo',name:'Bo’s Bay',items:'🌿🏮🦆🍲🦆'}],
  board:async()=>[['Fern',120],['Bo',75],['Juniper',40],['You',levels()]].sort((a,b)=>b[1]-a[1]),
  like:async id=>{const k=id+day();if(S.used.includes(k))return false;S.used.push(k);S.dew++;return true}};
function premiumPets(){const box=$('ducks');box.querySelectorAll('.pet').forEach(e=>{if(!S.pets.includes(e.dataset.k))e.remove()});
  if(box.children.length)S.pets.forEach(k=>{if(box.querySelector(`[data-k="${k}"]`))return;const e=document.createElement('div');e.className='duck baby legacy pet';e.dataset.k=k;e.style.left='40%';e.style.top='50%';e.innerHTML=`<span>${duck(1,'')}</span><small>${PREMIUM[k][0]}</small>`;e.firstChild.firstChild.style.filter=PREMIUM[k][1];box.append(e)})}
const shop=()=>ask(`Premium store: ${S.eggs} 🥚`,'Golden Eggs will be sold for real money. Purchases aren’t switched on yet, so nothing here can charge you.'+Object.entries(PREMIUM).map(([k,v])=>{const pet=k==='galaxy'||k==='ruby',own=pet&&S.pets.includes(k);
  return row(`${pet?'🦆 '+v[0]:v[0]+' '+v[1]}${S.stock[k]?` (${S.stock[k]} to place)`:''}`,(own?'Owned':btn('x-buy',v[2]+' 🥚',`data-i="${k}" ${S.eggs<v[2]?'disabled':''}`))+(S.stock[k]?' '+btn('x-put','Place',`data-i="${k}"`):''))}).join('')+row('💡 Best-upgrade helper',S.tipOwned?'Owned':btn('x-tip','50 🥚',S.eggs<50?'disabled':''))+btn('wait','Close'));
const hub=async()=>{if(auth&&CFG.url)return cloudHub().catch(x=>{$('note').textContent=x.message;close_()});const[ponds,board]=[await Online.ponds(),await Online.board()];
  ask('Neighborhood preview','Sample ponds and players until the server is set up.'+ponds.map(q=>row(`<b>${q.name}</b><br>${[...q.items].map(i=>btn('x-poke',i)).join('')}`,btn('x-like','💗 Like',`data-i="${q.id}"`))).join('')
  +'<p><b>Leaderboard</b> (total station levels)</p>'+board.map((r,n)=>row(`${n+1}. ${r[0]}`,r[1])).join('')+champs([{name:'You',layout:{best:S.best}},{name:'Fern (sample)',layout:{best:{ripple:22,match:7,drop:60}}}])+`<p><b>Practice duck race</b></p>${['Mallard','Pekin','Mandarin'].map((n,i)=>btn('x-race','Back '+n,`data-i="${i}"`)).join(' ')}<br><br>${btn('wait','Close')}`)};
function race(pick){if(S.raced===day())return void($('note').textContent='One practice race a day. Come back tomorrow.',close_());S.raced=day();
  ask('Duck race','<div id="track"></div><p id="win">And they’re off!</p>'+btn('wait','Close'));
  const times=[0,1,2].map(()=>2.5+Math.random()*2),w=times.indexOf(Math.min(...times));
  $('track').innerHTML=times.map((t,i)=>`<div style="background:var(--water);margin:4px;border-radius:12px"><div class="racer" style="width:18%">${duck(i,'')}</div></div>`).join('');
  [...document.querySelectorAll('.racer')].forEach((e,i)=>e.animate([{marginLeft:'0'},{marginLeft:'82%'}],{duration:times[i]*1000,fill:'forwards',easing:'ease-in-out'}));
  setTimeout(()=>{const won=w===pick;if(won){S.p+=500*TIERS[S.tier].x;save()}if($('win'))$('win').textContent=`${SP[w][0]} wins! ${won?'You earned pebbles.':'Better luck tomorrow.'}`},5000)}
const panel_=()=>ask('Developer mode',`Everything is unlocked. Your real pond comes back in ${Math.ceil((admin.end-Date.now())/6e4)} min.<br><br><b>Jump to a sanctuary</b><br>${TIERS.map((t,i)=>btn('x-tier',i+1+'. '+t.n,`data-i="${i}"`)).join(' ')}<br><br>${btn('x-end','End now')} ${btn('wait','Close')}`);
function unlockAll(){Object.assign(S,{p:1e30,dew:99999,down:99999,shell:99999,eggs:99999,feathers:500,plumes:99,weed:99999,ducks:12,rows:9,cols:9,cds:{},own:S.own.map(()=>true),looks:LOOKS.map(l=>l[1]),styles:Object.keys(STYLE),hats:HATS.map((_,i)=>i),spx:DUCKSHOP.map((_,i)=>first+i),pets:['galaxy','ruby'],stock:{fountain:5,carousel:5,rainbow:5},siloOwned:20,tipOwned:true});save();draw()}
const result=(ok,t)=>ask(ok?'✅ Code worked':'❌ Code didn’t work',t+'<br><br>'+btn('wait','OK'));
async function redeem(raw){const c=raw.trim().toUpperCase();if(!c)return result(false,'Type a code first.');
  let h='';try{h=await hash(c)}catch(e){}
  if(h===ADMIN_HASH){if(!admin){admin={snap:JSON.stringify(S),end:Date.now()+9e5};try{localStorage.setItem(AKEY,JSON.stringify(admin))}catch(e){admin=null;return result(false,'Developer mode needs browser storage.')}unlockAll()}return panel_()}
  const g=PROMOS[c];if(!g)return result(false,'Check the spelling and try again.');if(S.used.includes(c))return result(false,'You already used that code.');
  S.used.push(c);for(const k in g)S[k]+=g[k];save();draw();result(true,'You got '+Object.entries(g).map(([k,v])=>v+' '+WALLET[k]).join(' and ')+'.')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="x-"]');if(!b)return;const a=b.dataset.a.slice(2),k=b.dataset.i;
  if(a==='code')ask('Redeem a code',`<input type="text" id="promo" aria-label="Code" style="width:100%"><br><br>${btn('x-go','Redeem','class="go"')} ${btn('wait','Close')}`);
  else if(a==='go')redeem($('promo').value);
  else if(a==='shop')shop();else if(a==='hub')hub();else if(a==='race')race(+k);
  else if(a==='like')Online.like(k).then(ok=>{b.textContent=ok?'💗 +1 dew':'Liked today';save()});
  else if(a==='poke'){b.animate([{transform:'none'},{transform:'translateY(-12px) rotate(20deg)'},{transform:'none'}],500);blip(900)}
  else if(a==='buy'){const c=PREMIUM[k][2];if(S.eggs>=c){S.eggs-=c;if(k==='galaxy'||k==='ruby')S.pets.push(k);else S.stock[k]=(S.stock[k]||0)+1;save();shop()}}
  else if(a==='tip'&&!S.tipOwned&&S.eggs>=50){S.eggs-=50;S.tipOwned=true;save();draw();shop()}
  else if(a==='put'){S.pick=k;close_();tab=null;placing='d';$('note').textContent='Tap a dashed spot.'}
  else if(a==='set'&&admin){for(const w in WALLET)S[w]=Math.max(0,+$('w-'+w).value||0);save();panel_()}
  else if(a==='tier'&&admin){S.tier=+k;save();draw();panel_()}
  else if(a==='end')adminEnd()});
