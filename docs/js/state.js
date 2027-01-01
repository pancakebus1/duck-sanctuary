// state.js: Saved game, earning formulas and sounds.
const KEY='duck-v1',WATER=[11,19,20,21,29],$=id=>document.getElementById(id);
let S={p:0,dew:0,down:0,tasks:[],done:0,hat:0,boost:0,last:Date.now(),focus:0,streak:0,sd:0,shield:2,shell:3,cd:0,rows:5,silos:[],siloOwned:2,cds:{},deco:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
S.lv=Array.from({length:18},(_,n)=>n).map(i=>S.lv?.[i]||1);S.pos=Array.from({length:18},(_,n)=>n).map(i=>S.pos?.[i]??null);S.own=S.own||[true,true,false,false];
S.own=Array.from({length:18},(_,n)=>[4,5,6,11,12].includes(n)||!!S.own[n]);S.weed=S.weed??10;S.dl=S.dl||[];S.earn=S.earn||[];S.claimed=S.claimed||{};
// positions are row*9+column; older 5-wide saves are converted once
const w9=t=>t==null?t:(t/5|0)*9+t%5;
function wide(d){if(d.wide)return d;if(d.pos)d.pos=d.pos.map(w9);for(const k of['silos','deco'])if(d[k])d[k]=d[k].map(w9);
  for(const k of['style','fancy'])if(d[k])d[k]=Object.fromEntries(Object.entries(d[k]).map(([t,v])=>[w9(+t),v]));d.cols=5;d.wide=1;return d}
wide(S);
// give every pond a coop once, in the first free corner or spot
if(!S.coopSet){S.coopSet=1;const free=[36,40,0,4,...Array.from({length:25},(_,t)=>w9(t))].find(t=>!WATER.includes(t)&&!S.pos.includes(t)&&!(S.silos||[]).includes(t)&&!(S.deco||[]).includes(t));S.pos[6]=free??null}S.ducks=S.ducks||3;
let tab=null,placing=null,key='',ac,amb,playing=false;
const growCost=()=>Math.floor(3000*3**(S.rows+S.cols-10)),canGrow=()=>S.rows<9||S.cols<9;
const SILO=svg(`<path d="M25 40h50v48H25z" fill="#e9c27a" ${O}/><path d="M25 57h50M25 73h50" ${O}/><circle cx="50" cy="32" r="24" fill="#ffe07a" ${O}/><circle cx="41" cy="28" r="4"/><circle cx="59" cy="28" r="4"/><ellipse cx="50" cy="39" rx="11" ry="6" fill="#ff9f43" ${O}/>`);
// strip markup from saves that come from a code or the server
function clean(v){if(typeof v==='string')return v.replace(/[<>"`]/g,'');if(Array.isArray(v))return v.map(clean);
  if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).filter(([k])=>k!=='__proto__').map(([k,x])=>[clean(k),clean(x)]));return v}
function load(d){d=wide(clean(d));for(const[k,max]of[['ducks',12],['rows',9],['cols',9],['tier',13]])if(k in d)d[k]=Math.min(max,Math.max(0,+d[k]||0));Object.assign(S,d)}
const save=()=>{if(window.wiped)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){$('note').textContent='This browser isn’t saving progress.'}};
const near=i=>S.pos.some((p,j)=>isProd(j)&&j!==i&&p!==null&&Math.abs(p%9-S.pos[i]%9)+Math.abs((p/9|0)-(S.pos[i]/9|0))===1);
const rate=i=>S.pos[i]===null?0:duckBonus(i)*ST[i].r*S.lv[i]*2**(S.lv[i]/25|0)*(near(i)?1.25:1)*TIERS[S.tier].x*(1+.1*S.feathers*(1+.1*E('hearth')))*(1+.15*R('spoon'))*(1+.1*R('paddle'))*(1+.05*(S.relics||0))*(S.traits.legacy?1.1:1)*(S.tier>=1&&i===3?2:1)*(S.tier>=2&&S.pos[4]!==null?1.2:1)*(S.tier>=5&&i===2?3:1)*(S.tier>=7?1.5:1);
const scale=()=>TIERS[S.tier].x*1.15**S.tier,price=i=>Math.floor(ST[i].c*scale());
const duckPrice=()=>Math.floor((COST[S.ducks]||0)*scale());
const cost=i=>Math.floor(50*1.18**(S.lv[i]-1)*(i>12&&i<17?i-12:i+1)*scale());
const duckBonus=i=>{const d=els.findIndex(e=>e&&e.dataset.s==='w'+i);return d<0?1:1+.05*(S.dl[d]||0)};
const day=()=>new Date().toDateString();
const dayNo=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const snd=()=>S.snd||(S.snd={m:true,s:true,mv:.4,sv:.7});
function note(f,len,vol,type='sine',at=0,to){ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(Math.max(.001,vol),t+.02);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}
function blip(f=520){const v=snd();try{if(v.s&&v.sv>0)note(f,.2,.16*v.sv,'sine',0,f*1.25)}catch(e){}}
function sound(){if(!(window.AudioContext||window.webkitAudioContext))return;if(!(window.AudioContext||window.webkitAudioContext))return;
  if(amb){amb.stop();amb=null;return}
  ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
  const b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);b.getChannelData(0).forEach((_,i,a)=>a[i]=Math.random()*2-1);
  amb=ac.createBufferSource();amb.buffer=b;amb.loop=true;const f=ac.createBiquadFilter(),g=ac.createGain();f.frequency.value=450;g.gain.value=.05;window.ag=g;amb.connect(f).connect(g).connect(ac.destination);amb.start();
}
