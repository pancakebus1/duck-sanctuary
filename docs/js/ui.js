// ui.js: Drawing the screen, menus and the main clock (tick).
function top_(){
  const topHtml=[`🪨 ${fmt(S.p)}`,`💧 ${S.dew}`,`✨ ${S.down}`,`🐚 ${S.shell}`,`🔥 ${S.streak}`].map(t=>`<span class="card" style="margin:0">${t}</span>`).join('');put('top',topHtml);
  document.querySelectorAll('[data-need]').forEach(b=>{const[k,n]=b.dataset.need.split(':');b.disabled=S[k]<+n});
  document.querySelectorAll('[data-st]').forEach(e=>e.textContent=working().includes(+e.dataset.st)?'Duck working':'Paused, waiting for a duck');
  document.querySelectorAll('[data-cd]').forEach(e=>{const id=e.dataset.cd,w=Math.ceil(((S.cds[id]||0)-Date.now())/1000);e.textContent=w>0?`Ready in ${w/60|0}:${String(w%60).padStart(2,'0')}`:`30s game, ${GAMES[id][3]} min rest`});
  if($('ft')){const s=Math.max(0,Math.ceil((S.focus-Date.now())/1000));$('ft').textContent=S.focus?`${s/60|0}:${String(s%60).padStart(2,'0')} left`:'25 minutes, ducks study with you'}
}
const card=(t,b)=>`<div class="card"><span>${t}</span><span>${b}</span></div>`;
const btn=(a,t,extra='')=>`<button data-a="${a}" ${extra}>${t}</button>`;
const put=(id,h)=>{const e=$(id);if(e._h!==h)e.innerHTML=e._h=h};
function draw(){applyPond();
  act();
  $('guest').innerHTML=S.qd&&S.qd.d===day()&&S.qd.n>=3&&S.frog!==day()?`<button data-a="frog" aria-label="A visitor">${GUESTS[S.cards.length%3][0]}</button>`:'';
  put('tiles',Array.from({length:S.cols*S.rows},(_,n)=>{const t=(n/S.cols|0)*9+n%S.cols;const s=S.pos.indexOf(t),silo=S.silos.includes(t),dc=S.deco.indexOf(t),open=placing!==null&&(placing===11?WATER.includes(t)||RING.includes(t):!WATER.includes(t))&&s<0&&!silo&&dc<0;return `<button data-a="tile" data-i="${t}" aria-label="${s<0?'Spot':ST[s].n} ${t+1}" class="${open?'open':''}" style="z-index:${(t/9|0)*10+9}" ${open||(placing===null&&(s>=0||silo||dc>=0||WATER.includes(t)))?'':'disabled'}>${silo?SILO:dc>=0?decorArt(t,dc):s<0?'':artFor(s)}</button>`}).join(''));
  const R=S.rows,H=R,m=$('map');m.style.aspectRatio=S.cols+'/'+H;m.style.setProperty('--cols',S.cols);$('tiles').style.gridTemplateColumns=`repeat(${S.cols},1fr)`;size();
  $('tiles').style.gridTemplateRows=`repeat(${R},1fr)`;m.style.setProperty('--t',115/H+'%');m.style.setProperty('--b',(H-3.85)*100/H+'%');
  skin();scenery();backdrop();document.body.dataset.bg=S.bg;$('map').dataset.bl=S.bl;$('map').dataset.dk=S.dk||'';const full=(S.pos.filter(p=>p!==null).length+S.silos.length+S.deco.filter(x=>x!==null).length)/(S.cols*R-5);
  $('sign').innerHTML=canGrow()&&full>=.7?'<button data-a="sign">🪧 More room!</button>':'';
  let h='';
  if(tab==='Kitchen')h=ST.map((s,i)=>!isProd(i)?card(s.n,btn('place',placing===i?'Cancel':S.pos[i]===null?'Place':'Move',`data-i="${i}"`)):S.own[i]?card(`${s.n}, level ${S.lv[i]}<br>${S.pos[i]===null?'Not placed':rate(i).toFixed(1)+' per second<br><i data-st="'+i+'"></i>'+(near(i)?', neighbor bonus':'')}`,btn('place',placing===i?'Cancel':S.pos[i]===null?'Place':'Move',`data-i="${i}"`)+' '+btn('up','Up '+fmt(cost(i)),`class="go" data-i="${i}" data-need="p:${cost(i)}"`)):card(s.n,btn('buy','Buy '+fmt(price(i)),`class="go" data-i="${i}" data-need="p:${price(i)}"`))).join('')+card(`Ducks: ${S.ducks} of 12<br>You need one more duck than stations`,S.ducks<12?btn('duck',`Invite ${SP[sp(S.ducks)][0]} ${fmt(duckPrice())}`,`class="go" data-need="p:${duckPrice()}"`):'All here')+card(`Duck silos: ${S.silos.length} placed of ${S.siloOwned}<br>Each stores 30 minutes while you’re away`,(S.silos.length<S.siloOwned?btn('place',placing==='s'?'Cancel':'Place','data-i="s"'):'')+(S.silos.length?' '+btn('pick','Pick up'):'')+' '+btn('silo','Buy 2 🐚','data-need="shell:2"'))+card('Pond decorations',btn('n-pick','Choose'));
  if(tab==='Quests')h=card('<span id="ft"></span>',btn('focus',S.focus?'End':'Focus','class="go"'))+`<div class="card"><input type="text" id="title" maxlength="60" placeholder="Drink water" aria-label="New quest"><label><input type="checkbox" id="daily">Daily</label>${btn('add','Add')}</div>`+S.tasks.map((t,i)=>card(`<b data-t="${i}"></b>${t.daily?' (daily)':''}`,btn('do',t.on===day()?'Done':'Complete',`class="go" data-i="${i}" ${t.on===day()?'disabled':''}`)+' '+btn('del','✕',`data-i="${i}" aria-label="Delete"`))).join('')+`<p>Each quest gives 3 dew and a 15-minute 2× boost. Rainy day shields: ${S.shield}</p>`;
  if(tab==='Play'){h=Object.entries(GAMES).map(([id,g])=>card(`${g[0]}<br><span data-cd="${id}"></span>`,btn('play','Play',`class="go" data-i="${id}" ${PROD.some(n=>S.pos[n]!==null)?'':'disabled'}`))).join('')}
  if(tab==='Shop'){h=card('1 Star Shell 🐚',btn('shell','1000 🪨','data-need="p:1000"'))+card('30-minute 2× boost',btn('boost','10 💧','data-need="dew:10"'))+card('Duck hats',btn('d-hats','Open'))+card('Duck shop',btn('d-shop','Open'))+card('Water sounds',btn('sound',amb?'Turn off':'Turn on'))+card('Account and cloud save',btn('c-acct','Open'))+card('Looks for buildings and backgrounds',btn('c-shop','Open'))+card('Redeem a code',btn('x-code','Enter'))+card('Premium store 🥚',btn('x-shop','Open'))+card('Ponds, leaderboard, races (preview)',btn('x-hub','Visit'))+card('Save backup',btn('backup','Open'))+card('Photo mode',btn('photo','Snap'))+card('Sleep mode, 30-minute fade',btn('sleep',S.sleep?'Wake':'Sleep'))+card('Friend gifts',btn('send','Send')+' '+btn('open','Open'));}
  if(tab==='Journal')h=PROD.map(i=>[ST[i],i]).map(([s,i])=>S.pos[i]!==null||S.lv[i]>1?card(`<b>${s.n}</b><br>${s.note}${S.lv[i]>=25?' ⭐':''}${badge(i)}`,''):card('An undiscovered recipe','?')).join('')+card(`Hats found: ${S.hats.length-1} of ${HATS.length-1}`,'');
  if(tab==='Quests')h+=card('Micro-wins, +1 💧 once an hour',Object.entries(WINS).map(([k,v])=>btn('win',v,`data-i="${k}"`)).join(' '));
  if(tab==='Journal')h+='<p><b>Postcards</b></p>'+(S.cards.map(n=>card(`${GUESTS[n][0]} <b>${GUESTS[n][1]}</b><br>${GUESTS[n][2]}`,'')).join('')||'<p>Finish 3 quests in a day to meet a visitor.</p>');
  if(tab==='Kitchen')h=card(`Duckweed: ${S.weed} 🌿`,btn('t-feed','Feed ducks'))+h;
  if(tab==='Trophy')h=TIERS.slice(0,Math.max(S.tier+1,S.earn.length)).map((t,n)=>card(`<b>${t.n}</b><br>Earned ${fmt(S.earn[n]||0)} 🪨<br>`+CUPS.map((c,k)=>{const need=c[1]*t.x,id=n+'-'+k;return `<span style="color:${c[2]}">🏆</span> ${c[0]} at ${fmt(need)}: ${c[4]} `+(S.claimed[id]?'✓':(S.earn[n]||0)>=need?btn('t-cup','Claim',`class="go" data-i="${id}"`):'')}).join('<br>'),'')).join('');
  if(tab==='Kitchen'&&canGrow())h+=card(`Pond size ${S.cols} × ${S.rows}`,btn('grow','Expand '+fmt(growCost()),`class="go" data-need="p:${growCost()}"`));
  if(tab==='Quests')h+=orderCard();
  put('panel',h);
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=S.tasks[e.dataset.t].name);
  $('sheet').style.display=tab?'flex':'none';
  $('nav').innerHTML=[['Kitchen','🔨','Build'],['Play','🎮','Games'],['Quests','📝','Quests'],['Shop','🛍️','Shop'],['Journal','📖','Journal'],['Trophy','🏆','Trophies']].map(([t,icon,label])=>btn('tab',`${icon}<small>${label}</small>`,`data-i="${t}" class="${t===tab?'on':''}"`)).join('')+(S.goalHidden&&GOALS[S.goal||0]?btn('g-open','🎯<small>Goal</small>','aria-label="Show goal"'):'');
  top_();
}
const boost=m=>S.boost=Math.max(S.boost,Date.now())+m*6e4;
function tick(){
  if(document.hidden)return;adminCheck();
  const now=Date.now(),gap=Math.max(0,(now-S.last)/1000),dt=gap>60?Math.min(gap,S.silos.length*1800*(S.tier>=6?2:1)+(S.silos.length?1800*R('basket'):0)):gap;
  act();
  const{W,P}=plan(Math.floor(now/T)),base=gap>60?ST.reduce((a,_,i)=>a+rate(i),0)*(P?W/P:0):working().reduce((a,i)=>a+rate(i),0);
  const g=base*(dt+Math.min(dt,Math.max(0,(S.boost-S.last)/1000)))*(gap>60?.6+.15*E('riser'):1);
  S.p+=g;S.earn[S.tier]=(S.earn[S.tier]||0)+g;S.last=now;
  if(gap>600&&g)window.back=g;if(gap>60&&g)$('note').textContent=`Your flock made ${Math.floor(g).toLocaleString()} pebbles while you were away. Your silos hold ${S.silos.length*30} minutes.`;
  if(S.trip&&now>=S.trip.end){const n={4:1,8:2,24:5}[S.trip.h];S.relics+=n;S.trip=null;$('note').textContent=`Your explorer is back with ${n} kitchen relic${n>1?'s':''}!`;save()}
  if(S.focus&&now>=S.focus){S.focus=0;S.dew+=10;S.down+=2;$('note').textContent='Focus done: 10 dew and 2 golden down.';blip(780);draw();save()}
  act();top_();
}
