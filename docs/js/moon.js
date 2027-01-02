// moon.js: The Moon world, rocket and visits to earlier lands.
// MOON: a second world, the rocket, and visits to earlier lands
const EARTH=[0,1,2,3,7,8,9,10],MOONP=[13,14,15,16];
const moonArt=b=>svg(`<ellipse cx="50" cy="90" rx="45" ry="9" fill="#0003"/>${b.replaceAll('$'+'{O}',O)}`);
[['Moon cheese fondue',30,0,'Tastes like moonlight.','<path d="M16 48h68q0 40-34 40T16 48z" fill="#8d8fc4" ${O}/><ellipse cx="50" cy="48" rx="36" ry="11" fill="#ffe27a" ${O}/><circle cx="40" cy="47" r="4" fill="#e8b93a"/><circle cx="62" cy="50" r="3" fill="#e8b93a"/>'],
['Stardust bakery',60,3000,'Buns that glitter.','<path d="M14 88V54a36 32 0 0172 0v34z" fill="#c9b6ff" ${O}/><path d="M36 88V68q14-14 28 0v20z" fill="#3b2f66" ${O}/><path d="M50 6l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z" fill="#ffe27a" ${O}/>'],
['Comet tea cart',130,20000,'Brewed at very high speed.','<path d="M20 44h56v32H20z" fill="#7fd8d0" ${O}/><circle cx="32" cy="80" r="10" fill="#555" ${O}/><circle cx="66" cy="80" r="10" fill="#555" ${O}/><path d="M48 44q4-30 40-34-18 14-22 34z" fill="#ff9f5a" ${O}/>'],
['Crater noodle bar',270,90000,'Low gravity slurping.','<ellipse cx="50" cy="70" rx="44" ry="22" fill="#b9b9c9" ${O}/><path d="M26 58h48q-4 24-24 24T26 58z" fill="#ff7f73" ${O}/><path d="M34 58q6-22 12 0t12 0 10 0M62 18l14 36" fill="none" ${O}/>']].forEach(([n,r,c,note,a],i)=>ST[13+i]={n,r,c,note,art:moonArt(a)});
ST[17]={n:'Rocket ship',r:0,c:0,art:moonArt(`<path d="M50 6q26 24 18 62H32Q24 30 50 6z" fill="#fff" ${O}/><path d="M32 54L14 84l20-10zM68 54l18 30-20-10z" fill="#ff6f61" ${O}/><circle cx="50" cy="38" r="10" fill="#8fd6ee" ${O}/><path class="flow" d="M40 72l10 20 10-20z" fill="#ffb02e" ${O}/>`)};
const hidden=i=>i===17?!S.rocket||S.tier>8:S.tier>8?EARTH.includes(i):MOONP.includes(i);
function setWorld(){if(!TIERS[9])addMoonTiers();const moon=S.tier>=9;PROD.splice(0,99,...(moon?MOONP:EARTH));(moon?EARTH:MOONP).forEach(i=>S.pos[i]=null);if(moon)S.pos[17]=null;if(!PROD.some(i=>S.own[i]))S.own[PROD[0]]=true}
const MOON=[['Moon Landing','#c9c9d6','#8fb8ff','🚀🌑🛰️⭐'],['Crater Lake','#b4b0c8','#7fe0d0','🌑🪨👽✨'],['Stardust Market','#d3c4ee','#b79cff','🌠🎪🪐✨'],['Comet Springs','#b8d8e8','#9ff0ff','☄️♨️🧊⭐'],['Ringed Kingdom','#ecd9a8','#ffb3d9','🪐👑🌌💫']];
// TIERS is defined later in the page, so the moon tiers are added on first draw
const addMoonTiers=()=>MOON.forEach(([n,g,w,d],i)=>{TIERS[9+i]={n,x:1e8*10**i,c:i?2e14*12**(i-1):0,lv:i?40+i*30:0,perk:'A world with four moon stations.',g,w,d};
  THEMES[9+i]=['#0b1030',['#39306b','#1f4d6b','#5a2f6e','#17566b','#6b3a52'][i],'#5d5a7a','#8a87a0','#f4f1ff','cloud','star'];
  STAGE[9+i]=`<b>${n}.</b> New moon stations wait in <b>Build</b>. The first one is free.`;
  document.head.insertAdjacentHTML('beforeend',`<style>body[data-tier="${9+i}"]{--sky:#1f2350;color:#fff}body[data-tier="${9+i}"] :is(button,.card,#panel,#modal .box,#tut){color:var(--ink)}</style>`)});
STORY.push('The rocket lands softly. On a moon rock sits a page in Grandma Mallard’s writing: “You found me.”','In the crater lake, small lights remember her songs.','Moon ducks run a market. They still trade soup for stories.','A comet carries her last ingredient: a warm welcome.','She planted a pond among the rings, and left the gate open for you.');
const moonFirst=SP.length;
SP.push(['Astro duck','#eef1ff','#dfe6ff','#ffb02e','<circle cx="55" cy="39" r="34" fill="none" stroke="#8fd6ee" stroke-width="4"/>'],['Comet duck','#ff9f5a','#ffc08a','#ffe27a',''],['Nebula duck','#8f6fd6','#b79cff','#ff9fd0',''],['Martian duck','#8fd67a','#b4ee9f','#444','<path d="M44 14l-6-14m28 14l6-14" stroke="#5b4034" stroke-width="4"/>']);
Object.assign(DECOR,{'🛸':['Saucer','down',6,1],'🌠':['Shooting star','shell',3,1],'🪐':['Little planet','shell',4,1],'👽':['Friendly visitor','dew',60,1],'🛰️':['Satellite','down',10,1]});
S.lands=S.lands||{};
const snapLand=()=>{S.lands[S.tier]=JSON.parse(JSON.stringify({rows:S.rows,cols:S.cols,pos:S.pos,deco:S.deco,style:S.style,silos:S.silos}))};
function landOf(t){if(S.lands[t])return S.lands[t];const L={rows:5,cols:5,pos:Array(18).fill(null),deco:[],style:{},silos:[]};const free=[0,1,2,3,4,9,13,18,22,27,31,36];
  (t>8?MOONP:EARTH.slice(0,4)).forEach((i,k)=>L.pos[i]=free[k]);L.pos[6]=free[10];return S.lands[t]=L}
let held_=null,atLand=0;
function visitLand(){const t=atLand,L=landOf(t),T=TIERS[t];
  const at=c=>{const i=L.pos.indexOf(c);if(i>=0)return ST[i].art;if(L.silos.includes(c))return SILO;const k=L.deco.indexOf(c);return k>=0?`<span style="font-size:24px">${L.style[c]||['🌷','🏮','🌾','🌼'][k%4]}</span>`:''};
  ask(`Visiting ${T.n}`,`Tap a building or decoration, then an empty square. Nothing earns here.<div style="display:grid;grid-template-columns:repeat(${L.cols},1fr);background:${T.g||'#b5d995'};border-radius:16px;margin:8px 0">${Array.from({length:L.cols*L.rows},(_,n)=>{const c=(n/L.cols|0)*9+n%L.cols,wet=[11,19,20,21,29].includes(c);
    return `<button data-a="v-cell" data-i="${c}" style="all:unset;aspect-ratio:1;display:grid;place-items:center;overflow:hidden;${wet?'background:'+(T.w||'#8fc3bd')+';':''}${held_===c?'outline:3px solid #ff6f61;':''}">${at(c)}</button>`}).join('')}</div>${btn('v-lands','Other lands')} ${btn('wait','Back home')}`)}
const rocketAsk=()=>ask('🚀 Fly to the Moon?',`You’ll start a new world with three moon ducks and four new stations. Pebbles restart. Your Earth lands stay to visit.<br><br>${btn('v-go','Blast off','class="go"')} ${btn('wait','Not yet')}`);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="v-"]');if(!b)return;const a=b.dataset.a.slice(2),k=+b.dataset.i;peek=null;
  if(a==='buy'&&!S.rocket&&S.tier===8&&S.plumes>=3){S.plumes-=3;S.rocket=1;S.pos[17]=[8,3,2,1,0,...Array.from({length:81},(_,n)=>n)].find(c=>c%9<S.cols&&(c/9|0)<S.rows&&!WATER.includes(c)&&!S.pos.includes(c)&&!S.deco.includes(c)&&!S.silos.includes(c))??null;$('note').textContent='Rocket ready. Tap it on your pond.';tab=null}
  else if(a==='go'&&S.tier===8&&S.rocket){snapLand();S.tier=9;setWorld();PROD.forEach(n=>{S.lv[n]=1;S.pos[n]=null;S.own[n]=n===PROD[0]});S.p=0;S.ducks=3;S.spx=[...new Set([...S.spx,...[0,1,2,3].map(i=>moonFirst+i)])];for(let i=0;i<4;i++)S.roster[i]=moonFirst+i;close_();burst(innerWidth/2,innerHeight/2,['🚀','⭐','🌑','✨'],40);save()}
  else if(a==='lands'){held_=null;ask('Your old lands',Array.from({length:S.tier},(_,t)=>btn('v-see',TIERS[t].n,`data-i="${t}"`)).join(' ')+'<br><br>'+btn('wait','Close'))}
  else if(a==='see'){atLand=k;held_=null;visitLand()}
  else if(a==='cell'){const L=landOf(atLand),full=L.pos.includes(k)||L.silos.includes(k)||L.deco.includes(k);
    if(full)held_=k;else if(held_!==null){const p=L.pos.indexOf(held_);if(p>=0)L.pos[p]=k;else if(L.silos.includes(held_))L.silos[L.silos.indexOf(held_)]=k;else{L.deco[L.deco.indexOf(held_)]=k;if(L.style[held_]){L.style[k]=L.style[held_];delete L.style[held_]}}held_=null;save()}visitLand()}});
