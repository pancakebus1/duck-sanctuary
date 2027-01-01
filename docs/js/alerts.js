// alerts.js: Reminders, welcome back, daily gift and soup orders.
// ALERTS: reminders, welcome back, daily gift and customer orders
$('quit').onclick=()=>endGame();
const LN=window.Capacitor?.Plugins?.LocalNotifications;
const canAdvance=()=>{const n=S.tier===8?null:TIERS[S.tier+1];return !!n&&S.p>=n.c&&levels()>=n.lv};
const fullAt=()=>S.silos.length?S.last+S.silos.length*18e5*(S.tier>=6?2:1):0;
async function tell(tag,body){try{const r=await navigator.serviceWorker?.getRegistration();if(r)await r.showNotification('Duck Sanctuary',{body,tag});else new Notification('Duck Sanctuary',{body,tag})}catch(e){}}
let nudged=Date.now();
setInterval(()=>{const on=S.notify&&document.hidden;
  if(canAdvance()&&S.toldTier!==S.tier+1){S.toldTier=S.tier+1;const t=`You can move to ${TIERS[S.tier+1].n}! Tap 🗺️.`;$('note').textContent=t;if(on)tell('tier',t)}
  if(!on)return;const now=Date.now(),full=fullAt();
  if(full&&now>=full&&S.toldFull!==S.last){S.toldFull=S.last;tell('silo','Your duck silos are full. Come collect!')}
  if(now-Math.max(S.last,nudged)>108e5){nudged=now;tell('visit','Your ducks would love a visit.')}},60000);
// in the iPhone app these are scheduled on the phone, so they arrive with the game closed
document.addEventListener('visibilitychange',()=>{if(!LN)return;LN.cancel({notifications:[{id:1},{id:2}]});if(!document.hidden||!S.notify)return;
  const n=(id,body,at)=>({id,title:'Duck Sanctuary',body,schedule:{at:new Date(at)}});
  LN.schedule({notifications:[...(fullAt()>Date.now()?[n(1,'Your duck silos are full. Come collect!',fullAt())]:[]),n(2,'Your ducks would love a visit.',Date.now()+216e5)]})});
const GUESTNAMES=['Duchess','Old Puddles','Sir Quackers','Nana Reed','Little Pip'];
function orderCard(){if(!S.order&&Date.now()>=(S.nextOrder||0)){const on=PROD.filter(i=>S.pos[i]!==null);if(on.length){const i=on[Math.random()*on.length|0];S.order={i,who:(S.served||0)%5,c:Math.max(100,Math.floor(rate(i)*120))}}}
  const o=S.order;return '<p><b>Soup orders</b></p>'+(o?`<div class="card"><span>${GUESTNAMES[o.who]} wants a bowl from your ${ST[o.i].n.toLowerCase()}.<br>Reward: 2 💧, 1 ✨, 4 🌿</span>${btn('r-serve',fmt(o.c)+' 🪨',`class="go" data-need="p:${o.c}"`)}</div>`:'<p>The next customer is on the way.</p>')}
let offered=false;
setInterval(()=>{document.body.classList.toggle('busy',!!tab||($('modal').style.display==='grid'&&!$('modal').classList.contains('dock')));
  if(!S.toured||playing||admin||$('title_')||$('tut').style.display==='block'||$('modal').style.display==='grid'||tab)return;
  const gift=S.gift!==day()&&!offered,b=window.back;if(!gift&&!b)return;offered=true;window.back=0;
  ask(b?'Welcome back!':'Daily gift',(b?`Your ducks earned <b>${fmt(b)} 🪨</b> while you were away.<br>${S.silos.length?'':'Place duck silos to earn more.<br>'}<br>`:'')+(gift?btn('r-gift','Open today’s gift 🎁','class="go"')+' ':'')+btn('wait','Close'))},1000);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="r-"]');if(!b)return;const a=b.dataset.a.slice(2);
  if(a==='gift'&&S.gift!==day()){const d=dayNo();S.run=d-(S.giftDay||0)===1?(S.run||0)+1:1;S.giftDay=d;S.gift=day();const dew=2+Math.min(7,S.run);S.dew+=dew;S.weed+=3;const bonus=S.run%7===0;if(bonus)S.shell++;
    ask('🎁 Day '+S.run,`${dew} 💧 and 3 🌿${bonus?' and 1 🐚':''}<br>Come back tomorrow for more.<br><br>${btn('wait','Yay')}`)}
  else if(a==='serve'&&S.order&&S.p>=S.order.c){S.p-=S.order.c;S.dew+=2;S.down++;S.weed+=4;S.served=(S.served||0)+1;S.order=null;S.nextOrder=Date.now()+6e5;blip(880);$('note').textContent='Delicious! Order filled.'}
  else if(a==='toggle'){S.notify=!S.notify;if(S.notify){try{LN?LN.requestPermissions():Notification.requestPermission()}catch(x){$('note').textContent='This browser can’t show reminders.'}}save();settings()}});
if('serviceWorker' in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('sw.js').catch(()=>{});
