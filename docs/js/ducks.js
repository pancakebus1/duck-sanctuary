// ducks.js: Duck shifts, movement, animation and weather.
const hand=(x,c)=>`<ellipse cx="80" cy="69" rx="10" ry="7" fill="${c}" ${O}/>`;
const TOOLS=[
`<path d="M80 68l40-17" stroke="#a86f45" stroke-width="8" stroke-linecap="round"/><ellipse cx="122" cy="50" rx="9" ry="7" fill="#a86f45" ${O}/>`,
`<path d="M88 61h34v11q-18 8-34 0z" fill="#eef3f5" ${O}/>`,
`<path d="M82 55h24v24H82zM106 64l18-12" fill="#8cc6e8" ${O}/><path d="M126 58v5m-6 3v5" stroke="#4aa6d8" stroke-width="5" stroke-linecap="round"/>`,
`<path d="M88 54q14-9 28 0l5 29H83z" fill="#e8cf95" ${O}/>`];
function sky(){
  const h=new Date().getHours(),w=S.wx&&S.wx!=='Auto'?S.wx:h>=18||h<6?'Dusk':'Day',r=()=>Math.random()*95;
  $('sky').className=w;
  $('sky').innerHTML=w==='Day'?'':Array.from({length:16},()=>`<i style="left:${r()}%;top:${r()}%;animation-delay:-${r()/15}s">${w==='Rain'?'💧':w==='Snow'?'❄️':''}</i>`).join('')+(w==='Dusk'?'<b style="left:16%;top:2%">🏮</b><b style="right:16%;bottom:2%">🏮</b>':'');
}
const T=45000,els=[];
const POND=[[27,1.45],[53,1.95],[31,2.7]];
// One duck per station or play area, three in the pond, everyone else in the coop.
// Money stations fill first. The order shifts each turn so every duck gets every spot.
function plan(n){
  const D=S.ducks-(S.trip?1:0),on=PROD.filter(i=>S.pos[i]!==null),W=Math.min(on.length,D);
  const areas=[4,5,11].filter(i=>S.pos[i]!==null).map(i=>'a'+i).concat('s');
  const k=(n+Math.floor(n/D))%areas.length,free=[...areas.slice(k),...areas.slice(0,k),'s','s'],job=[];
  for(let j=0;j<D;j++){const d=(n+j)%D;job[d]=j<W?'w'+on[(n+j)%on.length]:free[j-W]||'i'}
  return{job,W,P:on.length};
}
const working=()=>els.filter(e=>e&&e.dataset.there&&e.dataset.s[0]==='w').map(e=>+e.dataset.s.slice(1));
const depth=el=>el.style.zIndex=Math.round((parseFloat(el.style.top)*S.rows/100+.85)*10);
const LOOKING={w:'work',a4:'rest',a5:'bounce',a11:'slide',s:'swim',f:'study',i:'coop'};
function dress(el,d,job,arrived){
  const h=HATS[S.hat],w=arrived&&job[0]==='w';
  el.className='duck '+(arrived?LOOKING[job[0]==='w'?'w':job]||'':'walk');
  el.firstChild.innerHTML=w?duck(sp(d),h).replace('0 0 100 100','0 0 135 100').replace('</svg>',`<g class="t t${job.slice(1)%4}">${TOOLS[job.slice(1)%4]}</g>${hand(0,SP[sp(d)][1])}</svg>`):duck(sp(d),h,arrived&&job==='a4');
  el.style.width=(w?23:15)*5/S.cols+'%';
}
function send(el,d,job,n){
  const R=S.rows,at=job[0]==='w'||job[0]==='a'?S.pos[+job.slice(1)]:job==='i'?S.pos[6]:null;
  let x,y,flip=false;
  if(job==='s'){const q=POND[(d+n)%3],slot=POND[els.filter(e=>e&&e!==el&&e.dataset.s==='s').length%3]||q;const z=SIZES[S.pondSize??1][1];x=(50+(slot[0]+7.5-50)*z-7.5)*5/S.cols;y=(2.5+(slot[1]+.4-2.5)*z-.4)*100/R}
  else if(at===null){x=8+d*7;y=(R-.75)*100/R}
  else{const c=at%9,r=at/9|0,w=job[0]==='w';x=(w?(c?c*20-11:9):c*20+(job==='i'?4:2.5))*5/S.cols;y=(r+(w?.05:job==='a5'?-.12:job==='i'?.2:.05))*100/R;flip=w&&!c}
  el.dataset.s=job;delete el.dataset.there;el.style.visibility='';clearTimeout(el.t);
  dress(el,d,job,false);
  el.firstChild.style.transform=flip||(job[0]!=='w'&&x<parseFloat(el.style.left))?'scaleX(-1)':'';
  el.style.left=x+'%';el.style.top=y+'%';depth(el);
  if(at!==null&&job[0]!=='s')el.style.zIndex=(at/9|0)*10+12;
  el.t=setTimeout(()=>{el.dataset.there=1;dress(el,d,job,true);if(job==='i'&&at!==null)el.style.visibility='hidden'},2900);
}
function act(){
  const n=Math.floor(Date.now()/T),{job}=plan(n),box=$('ducks');
  for(let d=0;d<S.ducks;d++){
    let el=els[d];
    if(!el){el=els[d]=document.createElement('div');el.innerHTML='<span></span><small></small>';el.style.left=10+d*7+'%';el.style.top='80%';el.dataset.s='';box.append(el)}
    let j=job[d];if(S.focus&&j&&j[0]!=='w')j='f';if(j==='i'&&S.pos[6]===null)j='f';
    el.style.display=j?'':'none';if(!j){el.dataset.s='';delete el.dataset.there;continue}
    const id=[sp(d),j,S.pos[j==='i'?6:+j.slice(1)],S.hat,S.rows,S.cols];
    if(el.dataset.id!==''+id){el.dataset.id=''+id;el.querySelector('small').textContent=SP[sp(d)][0];send(el,d,j,n)}
  }
  els.forEach((e,d)=>{if(d>=S.ducks)e.style.display='none'});
  premiumPets();if(!S.traits.legacy)box.querySelector('.legacy:not(.pet)')?.remove();
}
function waddle(){
  if(S.traits.legacy&&!$('ducks').querySelector('.legacy:not(.pet)')){const l=document.createElement('div');l.className='duck baby legacy';l.style.left='45%';l.style.top='75%';l.innerHTML=`<span>${duck(1,'#ffc94d')}</span><small>Legacy</small>`;$('ducks').append(l)}
  $('ducks').querySelectorAll('.baby,[data-s=f]').forEach((el,i)=>{const x=el.dataset.s==='f'?12+i*9:5+Math.random()*78,y=el.dataset.s==='f'?80:(.2+Math.random()*(S.rows-1))*100/S.rows;
    el.firstChild.style.transform=x<parseFloat(el.style.left)?'scaleX(-1)':'';el.style.left=x+'%';el.style.top=y+'%';depth(el)})}
function pops(){
  const pop=(x,y,t)=>`<span class="pop" style="left:${x}%;top:${y}%">${t}</span>`;
  let h=working().map(i=>{const p=S.pos[i];return pop((p%9*20+5)*5/S.cols,(p/9|0)*100/S.rows,'+'+fmt(rate(i)*3))}).join('');
  els.forEach(e=>{if(e?.dataset.there&&(e.dataset.s==='a4'||e.dataset.s==='s'||e.dataset.s==='a5'))h+=pop(parseFloat(e.style.left)+7,parseFloat(e.style.top),e.dataset.s==='a4'?'💤':'🎵')});
  $('fx').innerHTML=h}
