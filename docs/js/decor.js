// decor.js: Decorations, news and version notes.
// DECOR: decoration picker and menu, plus news and version notes
const DECOR={'🌷':['Tulips','p',300],'🏮':['Lantern','p',300],'🌾':['Reeds','p',300],'🌼':['Daisies','p',300],'🪴':['Bonsai','dew',40],'🍄':['Toadstool','down',5],'🌸':['Blossom','shell',2],'🔮':['Crystal ball','shell',3],'🗿':['Old statue','down',8],'🎡':['Big wheel','eggs',15]};
const CUR={p:'🪨',dew:'💧',down:'✨',shell:'🐚',eggs:'🥚'};
S.inv=S.inv||{};S.fancy=S.fancy||{};let swapAt=null;
const classic=['🌷','🏮','🌾','🌼'],iconAt=t=>S.style[t]||classic[S.deco.indexOf(t)%4];
const decorArt=(t,dc)=>{const e=S.style[t]||classic[dc%4];return S.fancy?.[t]?`<span class="fancy">${e}</span>`:e};
const have=k=>S.inv[k]>0,canGet=k=>have(k)||S[DECOR[k]?.[1]]>=DECOR[k]?.[2];
function take(k){if(have(k))S.inv[k]--;else if(canGet(k))S[DECOR[k][1]]-=DECOR[k][2];else return false;return true}
function picker(){const keys=[...new Set([...Object.keys(DECOR),...Object.keys(S.inv).filter(have)])];
  ask(swapAt===null?'Choose a decoration':'Swap for',keys.map(k=>`<div class="card"><span style="font-size:30px">${k} <small>${DECOR[k]?.[0]||'Special'}</small></span>${btn('n-get',have(k)?`Use (${S.inv[k]})`:DECOR[k][2]+' '+CUR[DECOR[k][1]],`data-i="${k}" ${canGet(k)?'':'disabled'}`)}</div>`).join('')+btn('wait','Close'))}
function putDecor(i){const k=S.pick;if(k&&take(k)){S.deco.push(i);S.style[i]=k}S.pick=null}
function removeDecor(t){S.deco[S.deco.indexOf(t)]=null;delete S.style[t];delete S.fancy[t]}
function decoMenu(t){const k=iconAt(t),d=DECOR[k];ask(`${k} ${d?.[0]||'Special decoration'}`,`${btn('move','Move',`data-i="${t}"`)} ${btn('n-swap','Swap',`data-i="${t}"`)} ${btn('n-store','Put in inventory',`data-i="${t}"`)}<br><br>${d?btn('n-sell',`Sell for ${Math.floor(d[2]/2)} ${CUR[d[1]]}`,`data-i="${t}"`):''} ${S.fancy[t]?'Upgraded ✨':btn('n-shine','Upgrade look: 5 ✨',`data-i="${t}" ${S.down<5?'disabled':''}`)}<br><br>${btn('wait','Close')}`)}
// add a line at the top of NOTES with every update
const NOTES=[['1.7','The Game house, a story and a pink pack','Tap the Game house to play. Games have 10 levels, stars and a daily challenge. A story unfolds as you move sanctuaries. The game runs cooler.'],['1.6','Casino plinko and livelier games','Tap a building to zoom in on it. Plinko, feathers, ferry, memory, odd duck and rhythm are rebuilt. Hold 💡 to keep upgrading. Game champions are on the leaderboard.'],['1.5','Pond styles and map zoom','Tap the water to change the pond’s look and size. Pinch or use ➕ ➖ to zoom and see extra detail. Duck looks moved to the Duck shop.'],['1.4','Reminders, soup orders and daily gifts','Turn on reminders in Settings. Customers order soup in Quests. A daily gift and a welcome-back summary greet you. The game runs lighter behind menus.'],['1.3','Bigger ponds, game levels, art looks','The pond grows sideways and down. Mini-games now have 5 levels. New art-inspired looks are in the Shop.'],['1.2','Choose your decorations','Tap one to move, swap, store, sell or upgrade it. Weather and a low-effects switch are in Settings. Waterfalls fit anywhere in the pond. Games rest half as long.'],['1.1','Hold to upgrade','Keep pressing to keep upgrading. Moving on starts with three ducks, and Migration asks more for bigger feathers.'],['1.0','Welcome to the pond','Goals, clear game instructions and accounts.']];
async function news(){S.seenNews=NOTES[0][0];save();$('quit').blur();document.querySelector('.corner.news').classList.remove('fresh');
  let mail=[];try{if(CFG.url)mail=await api('/rest/v1/news?select=title,body,featured&order=created_at.desc&limit=10')}catch(e){}
  ask('📣 News',mail.map(m=>`<div class="card"><span><b>${esc(m.title)}</b><br>${esc(m.body)}</span>${m.featured?btn('c-visit','Visit pond',`data-i="${esc(m.featured)}"`):''}</div>`).join('')+'<p><b>Updates</b></p>'+NOTES.map(([v,t,b])=>`<div class="card"><span><b>v${v} ${t}</b><br>${b}</span></div>`).join('')+btn('wait','Close'))}
setTimeout(()=>document.querySelector('.corner.news')?.classList.toggle('fresh',S.seenNews!==NOTES[0][0]),0);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="n-"]');if(!b)return;const a=b.dataset.a.slice(2),k=b.dataset.i,t=+k;peek=null;
  if(a==='news')news();else if(a==='pick'){swapAt=null;picker()}
  else if(a==='get'){if(swapAt===null){S.pick=k;placing='n';tab=null;close_();$('note').textContent='Tap a dashed spot.'}else if(take(k)){const old=iconAt(swapAt);S.inv[old]=(S.inv[old]||0)+1;S.style[swapAt]=k;delete S.fancy[swapAt];swapAt=null;close_()}}
  else if(a==='swap'){swapAt=t;picker()}
  else if(a==='store'){const i=iconAt(t);S.inv[i]=(S.inv[i]||0)+1;removeDecor(t);close_()}
  else if(a==='sell'){const d=DECOR[iconAt(t)];if(d){S[d[1]]+=Math.floor(d[2]/2);removeDecor(t)}close_()}
  else if(a==='shine'&&S.down>=5){S.down-=5;S.fancy[t]=1;close_()}});
