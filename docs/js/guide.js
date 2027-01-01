// guide.js: Daily missions, menu help and unlocking tabs.
// GUIDE: daily missions, one-line help on every menu and tabs that unlock as you learn
const HELP={Kitchen:'Tap <b>Place</b>, then a dashed square. <b>Up</b> makes a station earn more.',Quests:'Finish a mission, then tap <b>Claim</b>.',Play:'Pick a game. Read the steps, then tap OK.',Shop:'Spend rewards on looks, hats and ducks.',Journal:'Your story, duck friends and postcards.',Trophy:'Earn pebbles, then claim trophies.'};
const unlocked=t=>({Shop:3,Journal:4,Trophy:5}[t]||0)<=(S.goal||0)||S.tier>0||levels()>=30;
const hearts=()=>Object.values(S.hearts||{}).reduce((a,b)=>a+b,0);
// name, how much, how to count it
const MISSIONS=[['Upgrade stations 5 times',5,()=>levels()],['Play 2 mini-games',2,()=>S.games||0],['Fill a soup order',1,()=>S.served||0],['Pet 2 ducks (in Journal)',2,hearts],['Upgrade stations 10 times',10,()=>levels()],['Play 1 mini-game',1,()=>S.games||0]];
function today_(){if(S.mis?.day!==day()){const n=Math.floor(dayNo()),first=(S.goal||0)<5;const list=first?[0,5,2]:[n%6,(n+1)%6,(n+2)%6];S.mis={day:day(),list,base:list.map(i=>MISSIONS[i][2]()),got:[]}}return S.mis}
function missionCard(){const m=today_();return '<p><b>Today’s missions</b></p>'+m.list.map((i,k)=>{const[name,need]=MISSIONS[i],n=Math.max(0,Math.min(need,MISSIONS[i][2]()-m.base[k])),got=m.got.includes(k);
  return `<div class="card"><span>${name}<br>${'●'.repeat(n)}${'○'.repeat(need-n)}</span>${btn('m-claim',got?'✓':'Claim',`class="go" data-i="${k}" ${got||n<need?'disabled':''}`)}</div>`}).join('')+'<p>Each gives 3 💧, 3 🌿 and a 15-minute 2× boost.</p>'}
setInterval(()=>{const rookie=(S.goal||0)<5&&S.tier===0;document.body.classList.toggle('rookie',rookie);const g=GOALS[S.goal||0];
  if(rookie&&g?.[1]&&$('tut').style.display!=='block'){if(tab===g[1])delete document.body.dataset.tut;else document.body.dataset.tut=g[1]}},700);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="m-claim"]');if(!b)return;const m=today_(),k=+b.dataset.i,i=m.list[k];
  if(m.got.includes(k)||MISSIONS[i][2]()-m.base[k]<MISSIONS[i][1])return;m.got.push(k);S.dew+=3;S.weed+=3;S.done++;boost(15);S.qd={d:day(),n:S.qd&&S.qd.d===day()?S.qd.n+1:1};
  const d=dayNo();if(d!==S.sd){const gap=d-S.sd;if(gap===2&&S.shield){S.shield--;S.streak++}else S.streak=gap===1?S.streak+1:1;S.sd=d}boom(b,['⭐','💧','✨'],12)});
