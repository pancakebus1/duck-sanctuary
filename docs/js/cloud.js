// cloud.js: Looks shop, accounts, cloud save, leaderboard and visits.
// CLOUD: looks shop, accounts, cloud save, real leaderboard and pond visits
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough"><feTurbulence baseFrequency=".045" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.5"/></filter></svg>');
ST.forEach(t=>t.art=t.art.replace('aria-hidden="true">','aria-hidden="true"><g class="art">').replace('</svg>','</g></svg>'));
S.looks=S.looks||[];S.bl=S.bl||'';S.bg=S.bg||'';
const LOOKS=[['bl','snow','Snow-capped buildings','down',8],['bl','candy','Candy buildings','down',12],['bl','ink','Ink sketch buildings','shell',3],['bl','gold','Gilded buildings','eggs',30],['bg','autumn','Autumn woods','down',10],['bg','night','Starry night','shell',4],['bg','paper','Sketchbook paper','shell',2],['bg','sunset','Candy sunset','eggs',25]];
const ICON={down:'✨',shell:'🐚',eggs:'🥚'};
const looks=()=>ask('Looks',['bl','bg'].map(t=>`<p><b>${{bl:'Buildings',bg:'Backgrounds',dk:'Ducks'}[t]}</b></p><div class="card">Classic${btn('c-look',S[t]?'Use':'In use',`data-i="${t}:"`)}</div>`+LOOKS.filter(l=>l[0]===t).map(([,k,n,c,v])=>`<div class="card"><span>${n}</span>${btn('c-look',S[t]===k?'In use':S.looks.includes(k)?'Use':v+' '+ICON[c],`data-i="${t}:${k}" ${S.looks.includes(k)||S[c]>=v?'':'disabled'}`)}</div>`).join('')).join('')+btn('wait','Close'));
const CFG=window.DUCK_CONFIG||{};let auth=null;try{auth=JSON.parse(localStorage.getItem('duck-auth'))}catch(e){}
if(String(CFG.key).startsWith('sb_secret')){CFG.url='';console.error('Secret key in config.js: remove it and delete it in Supabase.')}
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const keep=d=>{auth=d&&{token:d.access_token,refresh:d.refresh_token,id:d.user.id,name:d.user.user_metadata?.name||'Duck friend'};try{localStorage.setItem('duck-auth',JSON.stringify(auth))}catch(e){}};
async function api(path,body,prefer){const h={apikey:CFG.key,'Content-Type':'application/json'};if(auth)h.Authorization='Bearer '+auth.token;if(prefer)h.Prefer=prefer;
  const r=await fetch(CFG.url+path,{method:body?'POST':'GET',headers:h,body:body&&JSON.stringify(body)}),t=await r.text(),d=t?JSON.parse(t):null;if(!r.ok)throw Error(d?.msg||d?.message||d?.error_description||'Server error');return d}
async function renew(){if(!auth||!CFG.url)return;const old=auth;auth=null;try{keep(await api('/auth/v1/token?grant_type=refresh_token',{refresh_token:old.refresh}))}catch(e){auth=old}}
async function push(){if(!auth||!CFG.url||admin||!synced)return;const[cur]=await api('/rest/v1/saves?select=data&id=eq.'+auth.id);
  if(cur&&(cur.data.savedAt||0)>(S.savedAt||0)){load(cur.data);ensure();save();draw();return}S.savedAt=Date.now();const up='resolution=merge-duplicates';
  await api('/rest/v1/profiles',{id:auth.id,name:auth.name,levels:levels(),tier:Math.min(9,S.tier+1),layout:{rows:S.rows,cols:S.cols,pos:S.pos,best:S.best}},up);await api('/rest/v1/saves',{id:auth.id,data:S},up)}
const say=t=>{$('note').textContent=t;close_()};
let synced=false;
async function pull(fresh){if(!auth||!CFG.url||admin)return;const[r]=await api('/rest/v1/saves?select=data&id=eq.'+auth.id);
  if(r&&(fresh||(r.data.savedAt||0)>(S.savedAt||0))){load(r.data);ensure();save();draw()}synced=true;await push()}
function account(){if(!CFG.url)return ask('Account','Accounts switch on once the server is set up in config.js (see the guide). Until then, progress saves on this device.<br><br>'+btn('wait','Close'));
  ask(auth?`Signed in as ${esc(auth.name)}`:'Sign in',auth?`Your pond backs up every 2 minutes.<br><br>${btn('c-push','Save now')} ${btn('c-pull','Load cloud save')} ${btn('c-out','Sign out or switch')} ${btn('g-new','New guest pond')}`:`<input type="text" id="nm" placeholder="Duck name (new accounts)" maxlength="20" style="width:100%"><input type="text" id="em" placeholder="Email" style="width:100%"><input type="password" id="pw" placeholder="Password, 6+ characters" style="width:100%"><br><br>${btn('c-in','Sign in','class="go"')} ${btn('c-up','Create account')} ${btn('g-new','New guest pond')} ${btn('wait','Close')}`)}
async function cloudHub(){await push();const rows=await api('/rest/v1/profiles?select=id,name,levels,tier&order=tier.desc,levels.desc&limit=100');
  const mine=await api('/rest/v1/likes?pond=eq.'+auth.id+'&select=day'),fresh=mine.length-(S.likesPaid||0);if(fresh>0){S.dew+=fresh;S.likesPaid=mine.length;save()}
  ask('Leaderboard',(fresh>0?`Visitors liked your pond: +${fresh} 💧`:'')+rows.map((r,n)=>`<div class="card"><span>${n+1}. ${esc(r.name)}<br>tier ${+r.tier}, ${+r.levels} levels</span>${r.id===auth.id?'You':btn('c-visit','Visit',`data-i="${esc(r.id)}"`)}</div>`).join('')+(await contest())+champs(await api('/rest/v1/profiles?select=name,layout&limit=500'))+btn('wait','Close'))}
async function visit(id){const[r]=await api('/rest/v1/profiles?select=name,layout&id=eq.'+encodeURIComponent(id)),L=r.layout||{},rows=Math.min(9,+L.rows||5),cols=Math.min(9,+L.cols||5),at=(L.pos||[]).map(t=>L.cols?t:w9(t));
  ask(esc(r.name)+'’s pond',`<div style="display:grid;grid-template-columns:repeat(${cols},1fr);background:var(--grass);border-radius:14px">${Array.from({length:cols*rows},(_,n)=>{const t=(n/cols|0)*9+n%cols,i=at.indexOf(t);return `<div style="aspect-ratio:1;${WATER.includes(t)?'background:var(--water)':''}">${ST[i]?.art||''}</div>`}).join('')}</div>${duck(0,'')&&''}<br>${btn('c-like','💗 Like',`data-i="${esc(id)}"`)} ${btn('wait','Close')}`)}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a^="c-"]');if(!b)return;const a=b.dataset.a.slice(2),k=b.dataset.i;
  try{if(a==='shop')looks();else if(a==='acct')account();
  else if(a==='look'){const[t,n]=k.split(':'),l=LOOKS.find(x=>x[0]===t&&x[1]===n);if(n&&!S.looks.includes(n)){if(S[l[3]]<l[4])return;S[l[3]]-=l[4];S.looks.push(n)}S[t]=n;save();draw();t==='dk'?shopDucks():looks()}
  else if(a==='in'||a==='up'){const email=$('em').value.trim(),password=$('pw').value,name=$('nm').value.trim()||'Duck friend';
    const d=await api(a==='up'?'/auth/v1/signup':'/auth/v1/token?grant_type=password',a==='up'?{email,password,data:{name}}:{email,password});
    if(!d.access_token)return say('Check your email to confirm, then sign in.');synced=false;keep(d);if(a==='up'){synced=true;await push()}else await pull(true);account()}
  else if(a==='push'){await push();say('Saved to your account.')}
  else if(a==='pull'){const[r]=await api('/rest/v1/saves?select=data&id=eq.'+auth.id);if(!r)return say('No cloud save yet.');load(r.data);save();draw();say('Cloud save loaded.')}
  else if(a==='out'){await push();synced=false;keep(null);account()}
  else if(a==='visit')await visit(k);
  else if(a==='like'){await api('/rest/v1/likes',{pond:k,visitor:auth.id});b.textContent='Liked!'}
  }catch(x){a==='like'?b.textContent='Already liked today':say(x.message)}});
renew().then(()=>pull()).catch(()=>{});setInterval(renew,3e6);document.addEventListener('visibilitychange',()=>{if(document.hidden)push().catch(()=>{});else pull().catch(()=>{})});setInterval(()=>(synced?push():pull()).catch(()=>{}),12e4);
