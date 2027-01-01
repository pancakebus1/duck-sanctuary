// main.js: Button handling, tiers, research, extras and startup.
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;tick();
  const a=b.dataset.a,i=+b.dataset.i;
  if(a==='tab'){tab=tab===b.dataset.i?null:b.dataset.i;placing=null}
  else if(a==='place'){S.pick=null;close_();tab=null;const v='sd'.includes(b.dataset.i)?b.dataset.i:i;placing=placing===v?null:v;scrollTo(0,0);$('note').textContent=placing===null?'':'Tap a dashed spot. Side-by-side stations earn 25% more.'}
  else if(a==='tile'){if(placing===null){const s=S.pos.indexOf(i);if(s===12){tab='Play';draw();return}if(s===17){rocketAsk();return}s<0?(WATER.includes(i)&&!S.silos.includes(i)&&!S.deco.includes(i)?pondMenu():thing(i)):info(s);return}if(placing==='n'){putDecor(i)}else if(placing==='m'){const a=S.silos.includes(from)?S.silos:S.deco;a[a.indexOf(from)]=i;if(S.style[from]){S.style[i]=S.style[from];delete S.style[from]}if(S.fancy?.[from]){S.fancy[i]=1;delete S.fancy[from]}}else if(placing==='s')S.silos.push(i);else if(placing==='d'&&S.pick){if(S.stock[S.pick]){S.stock[S.pick]--;S.deco.push(i);S.style[i]=PREMIUM[S.pick][0]}S.pick=null}else if(placing==='d'){if(S.p>=300){S.p-=300;S.deco.push(i)}}else S.pos[placing]=i;placing=null;$('note').textContent='';setTimeout(waddle,50)}
  else if(a==='up'&&S.p>=cost(i)){S.p-=cost(i);S.lv[i]++}
  else if(a==='buy'&&S.p>=price(i)){S.p-=price(i);S.own[i]=true}
  else if(a==='focus'){S.focus=S.focus?0:Date.now()+15e5;setTimeout(waddle,50)}
  else if(a==='add'){const name=$('title').value.trim();if(!name)return;S.tasks.push({name,daily:$('daily').checked})}
  else if(a==='do'){const t=S.tasks[i],d=dayNo();if(d!==S.sd){const gap=d-S.sd;if(gap===2&&S.shield){S.shield--;S.streak++}else S.streak=gap===1?S.streak+1:1;if(S.streak%7===0)S.shield=Math.min(2+E('shield'),S.shield+1);S.sd=d}S.dew+=3;S.weed+=3;S.done++;S.qd={d:day(),n:S.qd&&S.qd.d===day()?S.qd.n+1:1};boost(15);if(t.daily)t.on=day();else S.tasks.splice(i,1)}
  else if(a==='del')S.tasks.splice(i,1);
  else if(a==='boost'&&S.dew>=10){S.dew-=10;boost(30)}
  else if(a==='hat'&&S.down>=5){S.down-=5;S.hat++}
  else if(a==='duck'&&S.p>=duckPrice()){S.p-=duckPrice();S.ducks++}
  else if(a==='pick')S.silos.pop();
  else if(a==='silo'&&S.shell>=2){S.shell-=2;S.siloOwned++}
  else if(a==='grow'&&canGrow()&&S.p>=growCost()){S.p-=growCost();S.cols<=S.rows&&S.cols<9?S.cols++:S.rows++;close_()}
  else if(a==='sound'){sound();close_()}
  else if(a==='wx'){const W=['Auto','Day','Dusk','Rain','Snow'];S.wx=W[(W.indexOf(S.wx||'Auto')+1)%5];sky()}
  else if(a==='frog'){S.frog=day();S.dew+=5;$('note').textContent='Postcard from a sleepy frog: “Your pond is the best nap spot.” +5 dew'}
  else if(a==='play'){const id=b.dataset.i;
    if(!admin&&Date.now()<(S.cds[id]||0))ask(GAMES[id][0]+' is resting',`Wait for the timer, or use 1 Star Shell 🐚 to play now. You have ${S.shell}.<br><br><span data-cd="${id}"></span><br><br>${btn('skip','Use 1 🐚',`data-i="${id}" class="go" data-need="shell:1"`)} ${btn('wait','Wait')}`);else play(id);top_();return}
  else if(a==='skip'&&S.shell>0){S.shell--;S.cds[b.dataset.i]=0;play(b.dataset.i);return}
  else if(a==='frog'){S.cards.push(S.cards.length%3);S.frog=day();S.dew+=5;$('note').textContent='A new postcard is in your Journal. +5 dew'}
  else if(a==='win'){const k=b.dataset.i;if(Date.now()-(S.wins[k]||0)<36e5){$('note').textContent='Already counted. Come back in an hour.';return}S.wins[k]=Date.now();S.dew++;tab=null;$('note').textContent=WINS[k]+'. Your ducks are cheering!';
    $('ducks').querySelectorAll('.duck').forEach(d=>d.animate([{transform:'none'},{transform:'translateY(-18px) rotate(12deg)'},{transform:'none'}],{duration:500,iterations:3}))}
  else if(a==='photo'){tab=null;draw();photo(0);return}
  else if(a==='filter'){photo(i);return}
  else if(a==='sleep'){close_();S.sleep=!S.sleep;tab=null;$('map').classList.toggle('sleep',S.sleep);clearTimeout(window.nap);
    if(S.sleep){if(!amb)sound();if(window.ag){ag.gain.setValueAtTime(.05,ac.currentTime);ag.gain.linearRampToValueAtTime(0,ac.currentTime+1800)}window.nap=setTimeout(()=>{if(amb)sound()},18e5)}else if(amb)sound()}
  else if(a==='send'){ask('Send a breadcrumb gift',`Text this code to a friend. It works today and tomorrow.<br><br><input type="text" readonly style="width:100%" value="DUCK-${S.id}-${Math.floor(dayNo())}"><br><br>${btn('wait','Close')}`);return}
  else if(a==='open'){ask('Open a gift',`<input type="text" id="gift" style="width:100%" aria-label="Gift code" placeholder="DUCK-..."><br><br>${btn('redeem','Open','class="go"')} ${btn('wait','Close')}`);return}
  else if(a==='redeem'){const m=$('gift').value.trim().match(/^DUCK-([a-z0-9]+)-(\d+)$/),d=Math.floor(dayNo());close_();
    if(!m||m[1]===S.id||d-m[2]>1||d<m[2]||S.got[m[1]]===d)$('note').textContent='That gift can’t be opened. It may be old, your own or already opened today.';
    else{S.got[m[1]]=d;S.dew+=2;S.p+=100*TIERS[S.tier].x;$('note').textContent='A friend sent breadcrumbs: +2 dew and some pebbles!'}}
  else if(a==='wait')close_();
  else if(a==='remove'){S.pos[i]=null;close_()}
  else if(a==='move'){close_();from=i;placing='m';$('note').textContent='Tap a dashed spot to move it.'}
  else if(a==='toss'){const k=S.silos.indexOf(i);if(k>=0)S.silos.splice(k,1);else{S.deco[S.deco.indexOf(i)]=null;const k=Object.keys(PREMIUM).find(k=>PREMIUM[k][0]===S.style[i]);if(k){S.stock[k]=(S.stock[k]||0)+1;delete S.style[i]}else S.p+=300}close_()}
  else if(a==='map'){ladder();return}
  else if(a==='ascend'){const n=TIERS[S.tier+1];if(n&&S.p>=n.c&&levels()>=n.lv){S.p-=n.c;snapLand();S.tier++;setWorld();PROD.forEach(n=>{S.lv[n]=1;S.pos[n]=null;S.own[n]=n===PROD[0]});S.ducks=3;close_();$('note').textContent=`Welcome to ${n.n}!`;track('tier')}}
  else if(a==='migrate'){ask('Migrate for the season?',`You get ${gain()} Golden Feathers (+10% each, forever).<br><br><b>You give up:</b> pebbles, station levels, every station except the cauldron, extra ducks, duck levels, duckweed, dewdrops and common research.<br><br><b>You keep:</b> your sanctuary, golden down, shells, eggs, looks, hats, decorations, silos and trophies.<br><br>${btn('fly','Migrate',`class="go"`)} ${btn('wait','Not yet')}`);return}
  else if(a==='fly'&&S.tier>=4&&gain()>=3){S.feathers+=gain();S.p=0;PROD.forEach(n=>{S.lv[n]=S.traits.start?25:1;S.pos[n]=null;S.own[n]=n===PROD[0]});S.ducks=3;if(!S.traits.auto)S.res={};S.dl=[];S.weed=0;S.dew=0;close_();track('migrate')}
  else if(a==='research'){research();return}
  else if(a==='res'){const k=b.dataset.i,x=COMMON[k];if(R(k)<5&&S.p>=x[1]*6**R(k)){S.p-=x[1]*6**R(k);S.res[k]=R(k)+1}draw();save();research();return}
  else if(a==='epic'){const k=b.dataset.i,[,cur,c,max]=EPIC[k];if(E(k)<max&&S[cur]>=c){S[cur]-=c;S.epic[k]=E(k)+1}draw();save();research();return}
  else if(a==='trip'&&S.tier>=5&&!S.trip){S.trip={h:i,end:Date.now()+i*36e5};close_()}
  else if(a==='trait'){const k=b.dataset.i,c=TRAITS[k][1];if(!S.traits[k]&&S.plumes>=c){S.plumes-=c;S.traits[k]=true}draw();save();research();return}
  else if(a==='solstice'){ask('Grand Solstice Ascension?',`Trade ${S.feathers} feathers for ${S.feathers/10|0} Starlight Plumes. You return to Willow Pond, and pebbles, levels and feathers reset.<br><br>${btn('rise','Ascend','class="go"')} ${btn('wait','Not yet')}`);return}
  else if(a==='rise'&&S.tier>=6&&S.feathers>=10){S.plumes+=S.feathers/10|0;S.feathers=0;S.tier=0;setWorld();S.p=0;PROD.forEach(n=>{S.lv[n]=S.traits.start?25:1;S.pos[n]=null;S.own[n]=n===PROD[0]});S.ducks=3;if(!S.traits.auto)S.res={};close_();track('solstice')}
  else if(a==='boat'){b.remove();const c=Math.max(500,ST.reduce((t,_,n)=>t+rate(n),0)*300);S.p+=c;$('note').textContent=`The trade boat paid ${fmt(c)} pebbles.`}
  else if(a==='kid'){b.remove();const r=Math.random(),coins=Math.round(Math.max(50,ST.reduce((t,_,n)=>t+rate(n),0)*60))*(S.tier>=8?2:1);let won;
    if(r<.6){S.p+=coins;won=fmt(coins)+' pebbles'}else if(r<.85){S.dew+=2;won='2 dewdrops'}else if(r<.96){S.down++;won='1 golden down'}else{S.shell++;won='1 Star Shell'}
    $('note').textContent='The rubber duck squeaked out '+won+'!'}
  else if(a==='backup'){ask('Save backup',`Copy this code to keep your pond. To restore, paste a code over it and tap Restore.<br><textarea id="code" rows="5" style="width:100%" aria-label="Save code"></textarea><br>${btn('restore','Restore')} ${btn('wait','Close')}`);$('code').value=JSON.stringify(S);$('code').select();return}
  else if(a==='restore'){try{const d=JSON.parse($('code').value);if(typeof d.p!=='number'||!Array.isArray(d.pos))throw 0;load(d);close_();$('note').textContent='Pond restored.'}catch(x){$('note').textContent='That code didn’t work. Paste the whole code and try again.';close_()}}
  else if(a==='sign'){ask('Make the pond bigger?',`${btn('grow','Expand for '+growCost()+' 🪨',`class="go" data-need="p:${growCost()}"`)} ${btn('wait','Not now')}`);top_();return}
  else if(a==='shell'&&S.p>=1000){S.p-=1000;S.shell++}
  blip();draw();save();if(['up','buy','duck','grow','do','tile'].includes(a))track(a);if(peek!==null)info(peek);
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='title')document.querySelector('[data-a=add]').click()});
$('sheet').addEventListener('click',e=>{if(e.target.id==='sheet'){tab=null;draw()}});
// STATS: paste your Google Apps Script web app address between the quotes
const STATS_URL=(window.DUCK_CONFIG||{}).stats||'';
S.id=S.id||Math.random().toString(36).slice(2,8);S.born=S.born||Date.now();
function track(ev,extra){if(!STATS_URL||admin)return;
  fetch(STATS_URL,{method:'POST',mode:'no-cors',body:JSON.stringify({player:S.id,ev,hours:+((Date.now()-S.born)/36e5).toFixed(2),pebbles:Math.floor(S.p),levels:PROD.reduce((a,n)=>a+S.lv[n],0),stations:PROD.map(n=>S.own[n]).filter(Boolean).length,ducks:S.ducks,rows:S.rows,quests:S.done,tier:S.tier+1,feathers:S.feathers,...extra})}).catch(()=>{})}
// name, multiplier, pebble cost, total station levels, perk, grass, water, corner decor
const TIERS=[['Willow Pond',1,0,0,'Where it all began.','','','🌳🌲🍄🌷'],
['Reed Creek Mill',5,5e4,40,'The mill makes double.','#c9d98a','#8fcfe8','🌾🌾🪵🌻'],
['Fjord Bathhouse',25,5e5,80,'A placed rest nest adds 20%.','#dbe8ec','#8ec3d6','🌲🏔️🪵♨️'],
['Lantern Canal Café',150,5e6,130,'Trade boats sail by. Tap to sell.','#d9c3a5','#7fb8c9','🏮🥐☕🏮'],
['Cloudcrest Refuge',1e3,6e7,190,'Seasonal Migration opens.','#f3cdd8','#b9d7f5','🌸⛰️🌸🎏'],
['Amber Grove',8e3,8e8,260,'The herb garden makes triple.','#f1d488','#9fd6b8','🍊🌴🍋🌿'],
['Starlight Tidepool',75e3,1e10,340,'Silos store twice as long.','#7d8fc0','#63d8d0','🐚✨🪸🌙'],
['Solstice Sky Terrace',1e6,2e11,430,'All stations make 50% more.','#cfc4f0','#d6ecff','☁️🎐🪷☀️'],['Rubber Ducky Bay',1e7,4e12,520,'Rubber ducks visit more often and pay double.','#ffe9a8','#8fdcf5','🛁🫧🧼🐤']].map(([n,x,c,lv,perk,g,w,d])=>({n,x,c,lv,perk,g,w,d}));
S.tier=S.tier||0;S.feathers=S.feathers||0;
const UNITS=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
const fmt=n=>{if(n<1e4)return Math.floor(n).toLocaleString('en');let e=Math.min(UNITS.length-1,Math.floor(Math.log10(n)/3)),v=n/1000**e;if(v>=999.95&&e<UNITS.length-1){e++;v/=1000}return +v.toFixed(v<100?1:0)+UNITS[e]};
const fmtRate=n=>n<1e4?n.toFixed(1):fmt(n);
const levels=()=>PROD.reduce((a,n)=>a+S.lv[n],0);
function skin(){const t=TIERS[S.tier],m=$('map');for(const[k,v]of[['--grass',t.g],['--water',t.w]])v?m.style.setProperty(k,v):m.style.removeProperty(k);
  const icons=[...new Intl.Segmenter().segment(t.d)].map(x=>x.segment);document.querySelectorAll('.deco').forEach((e,i)=>e.textContent=icons[i]);
  m.classList.toggle('gold',!!S.traits.gold);document.body.dataset.tier=S.tier;document.body.classList.toggle('hastip',!!S.tipOwned);document.body.classList.toggle('lite',S.fx==='lite');const w=$('world');w.style.setProperty('--ground',t.g||'#b5d995');
  $('ring').innerHTML=Array.from({length:14},(_,n)=>{const a=n/14*6.283+.2;return `<span style="left:${50+48*Math.cos(a)}%;top:${50+48*Math.sin(a)}%">${icons[n%icons.length]}</span>`}).join('');
  $('tierbtn').textContent=`🗺️ ${t.n} · ${fmt(t.x)}×`}
function ladder(){const t=TIERS[S.tier],n=S.tier===8?null:TIERS[S.tier+1],L=levels();
  ask(`${t.n}, tier ${S.tier+1} of ${TIERS.length}`,`${t.perk}<br><br><i>Moving resets every station. You keep the cauldron and three ducks, then buy stations and invite ducks again at higher prices.</i><br><br>`+(n?`<b>Next: ${n.n} (${fmt(n.x)}×)</b><br>${n.perk}<br>Station levels: ${L} of ${n.lv}<br>${btn('ascend','Move for '+fmt(n.c)+' 🪨',L>=n.lv?`class="go" data-need="p:${n.c}"`:'disabled')}`:(S.tier===8?'Next stop: the Moon. Buy the rocket in Build for 3 Starlight Plumes, then tap it.':S.tier>8?'You’re exploring the Moon.':'You’ve reached the top.'))+(S.tier>=4?`<br><br>Golden Feathers: ${S.feathers} (+${10*S.feathers}%)<br>${btn('migrate','Migrate',gain()>=3?'':'disabled')}`:'')+`<br><br>${btn('research','Research and more')} ${S.tier?btn('v-lands','Visit old lands'):''} ${btn('wait','Close')}`);top_()}
setInterval(()=>{if(S.tier<3||document.hidden||playing||document.querySelector('.boat')||Math.random()>.5)return;
  const k=document.createElement('button');k.className='kid boat';k.dataset.a='boat';k.setAttribute('aria-label','Trade boat');k.textContent='⛵';k.style.top='44%';k.onanimationend=()=>k.remove();$('map').append(k)},60000);
S.res=S.res||{};S.epic=S.epic||{};S.traits=S.traits||{};S.plumes=S.plumes||0;S.relics=S.relics||0;
const R=k=>S.res[k]||0,E=k=>S.epic[k]||0;
const gain=()=>Math.max(0,(levels()-(S.traits.start?192:0))/20|0);
const badge=i=>S.lv[i]>=1000?' 🥇':S.lv[i]>=500?' 🥈':S.lv[i]>=250?' 🥉':'';
// name, first cost
const COMMON={spoon:['Better Wooden Spoons, +15% value',2000],paddle:['Faster Paddling, +10%',5000],basket:['Bigger Market Basket, +30 min away',3000]};
// name, currency, cost, max
const EPIC={hearth:['Warm Hearth, stronger feathers','dew',20,5],riser:['Early Riser, better away rate','down',10,1],shield:['Extra Rainy Day Shield','dew',30,2]};
const TRAITS={start:['Stations reset to level 25',1],auto:['Keep common research on reset',2],gold:['Golden ducks',1],legacy:['Legacy Duck, +10% forever',3]};
function research(){const row=(t,btns)=>`<div class="card"><span>${t}</span>${btns}</div>`;
  ask('Research and more','<b>Common research</b>'+Object.entries(COMMON).map(([k,x])=>row(`${x[0]} (${R(k)}/5)`,R(k)<5?btn('res',fmt(x[1]*6**R(k))+' 🪨',`data-i="${k}" data-need="p:${x[1]*6**R(k)}"`):'Max')).join('')
  +'<p><b>Epic research</b> (kept forever)</p>'+Object.entries(EPIC).map(([k,x])=>row(`${x[0]} (${E(k)}/${x[3]})`,E(k)<x[3]?btn('epic',x[2]+(x[1]==='dew'?' 💧':' ✨'),`data-i="${k}" data-need="${x[1]}:${x[2]}"`):'Max')).join('')
  +`<p><b>Relic expeditions</b> (${S.relics} relics, +${5*S.relics}%)</p>`+(S.tier<5?'Opens at Amber Grove.':S.trip?`A duck is away for about ${Math.max(1,Math.ceil((S.trip.end-Date.now())/36e5))} more hours.`:[[4,1],[8,2],[24,5]].map(([h,n])=>btn('trip',`${h}h: ${n} relic${n>1?'s':''}`,`data-i="${h}"`)).join(' '))
  +`<p><b>Grand Solstice</b> (${S.plumes} plumes)</p>${btn('solstice','Ascend',S.tier>=6&&S.feathers>=10?'':'disabled')}<br>Needs Starlight Tidepool and 10 feathers.`+Object.entries(TRAITS).map(([k,x])=>row(x[0],S.traits[k]?'Owned':btn('trait',x[1]+' plume'+(x[1]>1?'s':''),`data-i="${k}" data-need="plumes:${x[1]}"`))).join('')
  +`<br>${btn('wait','Close')}`);top_()}
S.cards=S.cards||[];S.wins=S.wins||{};S.got=S.got||{};S.sleep=false;
const WINS={water:'Drank water',stretch:'Stretched',out:'Stepped outside'};
const GUESTS=[['🐸','Sleepy Frog','Your pond is the finest nap spot.'],['🐢','Tea Turtle','Steep slowly. I certainly do.'],['🐦','Heron Merchant','Traded a pebble for a story today.']];
async function photo(f){const m=$('map'),q=m.getBoundingClientRect(),c=document.createElement('canvas'),W=800,k=W/q.width;c.width=W;c.height=q.height*k;
  const x=c.getContext('2d'),css=getComputedStyle(m),H=S.rows;x.fillStyle=css.getPropertyValue('--grass');x.fillRect(0,0,W,c.height);
  x.fillStyle=css.getPropertyValue('--water');x.beginPath();x.ellipse(W*2.5/S.cols,c.height*2.5/H,W*1.35/S.cols,c.height*1.35/H,0,0,7);x.fill();
  const items=[...$('tiles').children,...$('ducks').children].filter(e=>e.style.display!=='none').sort((a,b)=>a.style.zIndex-b.style.zIndex);
  for(const e of items){const r=e.getBoundingClientRect(),v=e.querySelector('svg'),X=(r.left-q.left)*k,Y=(r.top-q.top)*k,w=r.width*k;
    if(!v){x.font=w*.5+'px serif';x.fillText(e.textContent,X+w*.2,Y+w*.65);continue}
    const n=v.cloneNode(true);n.querySelectorAll('[filter]').forEach(e=>e.removeAttribute('filter'));const box=v.viewBox.baseVal,h=w*box.height/box.width;n.setAttribute('width',w);n.setAttribute('height',h);
    const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(new XMLSerializer().serializeToString(n));try{await im.decode()}catch(z){continue}
    x.save();if(e.firstChild.style?.transform.includes('-1')){x.translate(2*X+w,0);x.scale(-1,1)}x.drawImage(im,X,Y,w,h);x.restore()}
  if(f){x.fillStyle=['','#ffb04744','#4a5ab044'][f];x.fillRect(0,0,W,c.height)}
  x.font='40px serif';x.fillText('🦆 Duck Sanctuary',20,c.height-24);
  ask('Your photo',`<img alt="Your pond" src="${c.toDataURL()}" style="max-width:100%;max-height:55vh"><br>Press and hold the picture to save it.<br>${['Plain','Warm','Dusk'].map((t,n)=>btn('filter',t,`data-i="${n}"`)).join(' ')} ${btn('wait','Close')}`)}
function nests(){return '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+Array.from({length:S.ducks},(_,d)=>{const k=els[d]?.dataset.s||'',home=k==='i';
  return `<div><div style="width:70%;margin:auto;aspect-ratio:1">${home?duck(sp(d),HATS[S.hat],d%2===0):''}</div><div style="height:16px;margin-top:-8px;background:#e3bd6d;border:2px solid var(--ink);border-radius:20% 20% 60% 60%"></div><small>${SP[sp(d)][0]}<br>${home?'on the nest':{w:'working',r:'resting',p:'playing',s:'swimming',f:'studying'}[k[0]]||'away'}</small></div>`}).join('')+'</div><br>'+btn('d-pick','Choose active ducks')}
// little extras: idle tricks, butterflies, drifting leaves, pond ripples and upgrade sparkles
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const TRICKS=[['none','translateY(-14px)','none'],['none','rotate(-16deg)','rotate(16deg)','none'],['none','scale(1.15,.8)','scale(.9,1.12)','none'],['none','rotate(360deg)'],['none','translateY(5px) rotate(20deg)','none','translateY(5px) rotate(20deg)','none']];
function drift(icon,cls,top){if(S.fx==='lite')return;const e=document.createElement('span');e.className=cls;e.textContent=icon;e.style.top=top+'%';e.onanimationend=()=>e.remove();$('map').append(e)}
if(!still){setInterval(()=>{if(document.hidden)return;const list=[...$('ducks').children].filter(e=>!e.classList.contains('walk')&&e.dataset.s!=='r'&&e.style.visibility!=='hidden');
    const d=list[Math.random()*list.length|0];if(d)d.animate(TRICKS[Math.random()*TRICKS.length|0].map(t=>({transform:t})),{duration:800})},1700);
  setInterval(()=>{if(document.hidden)return;const r=Math.random();if(r<.35)drift('🦋','flit',10+r*180);else if(r<.7)drift('🍃','flit leaf',r*80);else drift('◯','ring',35+Math.random()*20)},3500);
  document.addEventListener('click',e=>{const b=e.target.closest('[data-a=up]');if(!b)return;const p=S.pos[+b.dataset.i];if(p===null)return;
    const t=$('tiles').children[(p/9|0)*S.cols+p%9];t.animate([{transform:'scale(1)'},{transform:'scale(1.3,.8)'},{transform:'scale(.9,1.15)'},{transform:'scale(1)'}],{duration:500});drift('✨✨','ring',(p/9|0)*100/S.rows);$('map').lastChild.style.left=(p%9*20+4)*5/S.cols+'%'},true)}
const RUBBER=svg(`<path d="M10 58q4 36 46 34t36-30q-14 10-30 2 16-14 8-32-10-20-34-14-20 8-12 34-10 4-14 6z" fill="#ffdb26" ${O}/><path d="M68 32q26-2 24 8-8 12-24 4z" fill="#ff7a1a" ${O}/><circle cx="56" cy="30" r="5" fill="#222"/><circle cx="58" cy="28" r="1.8" fill="#fff"/><path d="M30 66q16 16 34 2" fill="none" ${O}/><ellipse cx="36" cy="28" rx="5" ry="9" fill="#fff8" transform="rotate(35 36 28)"/>`);
function burst(x,y,icons,n){if(still)return;for(let i=0;i<n;i++){const e=document.createElement('span');e.textContent=icons[i%icons.length];e.style.cssText=`position:fixed;left:${x}px;top:${y}px;z-index:2000;pointer-events:none;font-size:20px`;document.body.append(e);
  const a=Math.random()*6.28,d=40+Math.random()*90;e.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-40}px) rotate(${a}rad)`,opacity:1},{transform:`translate(${Math.cos(a)*d*1.2}px,${Math.sin(a)*d+60}px)`,opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>e.remove()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='kid'){burst(e.clientX,e.clientY,['💛','🫧','Squeak!','✨'],10);blip(1300);setTimeout(()=>blip(900),110)}
  else if(['ascend','grow','fly','rise'].includes(a))burst(innerWidth/2,innerHeight/3,['🎉','🪶','⭐','🌸'],32);
  else if(['duck','hat','buy','frog','boat'].includes(a))burst(e.clientX,e.clientY,['✨','💛','🪨'],9)},true);
if(!still)setInterval(()=>{if(document.hidden)return;const r=Math.random();if(r<.4){drift('🐟','fish',38+Math.random()*16)}else if(r<.6)drift('','cloud',5+Math.random()*60);else drift('🫧','bubble',45+Math.random()*15)},4200);
if(!still){setInterval(()=>{if(document.hidden)return;const r=Math.random();if(r<.3)drift('🐸','hopper',86);else if(r<.55)drift('🐌','snail',91);else if(r<.8)drift('🪶','feather',0);else drift('🐝','flit',20+Math.random()*60)},6000);}
let from=null;
function thing(t){const silo=S.silos.includes(t);if(!silo&&!S.deco.includes(t))return;if(!silo)return decoMenu(t);
  ask(silo?'Duck silo':'Pond decoration',(silo?'Stores 30 minutes of away earnings.':'A little something pretty. Removing it returns 300 🪨.')+`<br><br>${btn('move','Move',`data-i="${t}"`)} ${btn('toss','Remove',`data-i="${t}"`)} ${btn('wait','Close')}`)}
setInterval(()=>{if(document.hidden||playing||document.querySelector('.kid')||!PROD.some(n=>S.pos[n]!==null)||Math.random()>(S.tier>=8?.7:.35))return;
  const k=document.createElement('button');k.className='kid';k.dataset.a='kid';k.setAttribute('aria-label','Rubber duck');k.innerHTML=RUBBER;k.style.top=30+Math.random()*50+'%';k.onanimationend=e=>{if(e.target===k)k.remove()};$('map').append(k)},30000);
draw();tick();sky();track('open');save();
setInterval(pops,3000);setInterval(sky,6e5);setInterval(waddle,3200);setInterval(tick,500);setInterval(save,5000);addEventListener('pagehide',save);
