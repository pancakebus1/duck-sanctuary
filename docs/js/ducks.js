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
// one duck is always off shift, so a full kitchen needs one more duck than stations
function plan(n){
  const on=PROD.filter(i=>S.pos[i]!==null),D=S.ducks-(S.trip?1:0),W=Math.min(on.length,D-1),job=[];
  for(let j=0;j<W;j++)job[(n+j)%D]='w'+on[(n+j)%on.length];
  for(let j=W;j<D;j++){const d=(n+j)%D;job[d]=(n+j-W)%2?'p':'r'}
  return{job,W,P:on.length};
}
const working=()=>[...$('ducks').children].filter(e=>e.dataset.there&&e.dataset.s[0]==='w').map(e=>+e.dataset.s.slice(1));
function show(el,d,st){
  const h=HATS[S.hat],k=st[0];el.className='duck '+({w:'work',r:'rest',p:'play',i:'coop',f:'study'}[k]||'roam');
  el.firstChild.innerHTML=k==='w'?duck(sp(d),h).replace('0 0 100 100','0 0 135 100').replace('</svg>',`<g class="t t${st.slice(1)%4}">${TOOLS[st.slice(1)%4]}</g>${hand(0,SP[sp(d)][1])}</svg>`):duck(sp(d),h,k==='r');
  el.style.width=k==='w'?'23%':k==='i'?'13%':'17%';
}
function act(){
  const{job}=plan(Math.floor(Date.now()/T)),box=$('ducks');
  els.forEach((e,d)=>e.style.display=d<S.ducks?'':'none');premiumPets();if(!S.traits.legacy)box.querySelector('.legacy:not(.pet)')?.remove();
  const away=els[S.ducks-1];if(away){away.style.display=S.trip?'none':'';if(S.trip){delete away.dataset.there;away.dataset.id=away.dataset.s='';clearTimeout(away.t)}}
  job.forEach((j,d)=>{
    if(!box.children.length)box.innerHTML=[30,62].map(x=>`<div class="duck roam baby" style="left:${x}%;top:82%"><span>${duck(1,'')}</span></div>`).join('');
    let el=els[d];
    if(!el){el=document.createElement('div');el.innerHTML=`<span></span><small></small>`;el.style.left=10+d*11+'%';el.style.top='75%';el.className='duck roam';box.append(el);els[d]=el}
    let st=j,at=S.pos[j[0]==='w'?+j.slice(1):j==='r'?4:5];
    if(j==='p'&&S.pos[11]!==null&&!(d%2))at=S.pos[11];else if(j==='p'&&(at===null||d%2)){st='s';at=null}else if(at===null){st='i';at=S.pos[6];if(at===null)st='s'}
    if(S.focus&&st[0]!=='w')st='f';
    el.querySelector('small').textContent=SP[sp(d)][0];const id=sp(d)+','+st+','+at+','+S.hat+','+S.rows;if(el.dataset.id===id)return;
    el.dataset.id=id;el.style.visibility='';el.dataset.s=st;delete el.dataset.there;clearTimeout(el.t);
    show(el,d,'x');el.classList.add('walk');
    if(st==='f'||st==='s'){if(st==='s'){el.dataset.there=1;el.className='duck'}waddle();return}
    const c=at%5,r=at/5|0,w=st[0]==='w',H=S.rows;
    const pool=st==='p',x=st==='r'?c*20+3.5+(d%3-1)*3:pool?c*20+3.5+(d%3-1)*4:st==='i'?c*20+4:w?(c?c*20-11:9):Math.min(82,c*20+(d%3-1)*7+2),y=st==='r'?(r+.08)*100/H:pool?(r-.15+d%2*.08)*100/H:st==='i'?(r+.2)*100/H:(r*20+(w?1:d%3*3-1))*5/H;
    el.firstChild.style.transform=(w?!c:x<parseFloat(el.style.left))?'scaleX(-1)':'';el.style.left=x+'%';el.style.top=y+'%';depth(el);if(pool||st==='r')el.style.zIndex=r*10+10+d%2;
    el.t=setTimeout(()=>{el.dataset.there=1;show(el,d,st);if(st==='i')el.style.visibility='hidden';if(st==='p'||st==='r'){el.style.width='13%'}el.classList.toggle('slide',st==='p'&&at===S.pos[11]);if(!w)el.firstChild.style.transform=''},2900);
  });
}
const depth=el=>el.style.zIndex=Math.round((parseFloat(el.style.top)*S.rows/100+.85)*10);
function waddle(){if(S.traits.legacy&&!$('ducks').querySelector('.legacy')){const l=document.createElement('div');l.className='duck baby legacy';l.style.left='45%';l.style.top='40%';l.innerHTML=`<span>${duck(1,'#ffc94d')}</span><small>Legacy</small>`;$('ducks').append(l)}
  const H=S.rows,kids=[...$('ducks').children];let lead=kids.find(e=>e.dataset.s==='s'||e.dataset.s==='f');
  kids.filter(e=>'sf'.includes(e.dataset.s||'?')||e.classList.contains('baby')).forEach((el,i)=>{
    const baby=el.classList.contains('baby');let x=5+Math.random()*78,y=(.2+Math.random()*(S.rows-1))*100/H;
    if(el.dataset.s==='s'){const a=Math.random()*6.28,m=Math.random();x=41.5+Math.cos(a)*m*17;y=(1.85+Math.sin(a)*m*.8)*100/H}
    if(el.dataset.s==='f'){x=14+i*9;y=60}
    if(baby&&lead){x=parseFloat(lead.style.left)+9;y=parseFloat(lead.style.top)+4}
    if(baby)lead=el;
    const wet=(a,b)=>((a+8.5-50)/24)**2+((b*H/100+.65-2.5)/1.25)**2<1,to=wet(x,y);
    if(!to||!wet(parseFloat(el.style.left),parseFloat(el.style.top)))el.classList.remove('swim');
    el.firstChild.style.transform=x<parseFloat(el.style.left)?'scaleX(-1)':'';el.style.left=x+'%';el.style.top=y+'%';depth(el);
    clearTimeout(el.w);if(to)el.w=setTimeout(()=>el.classList.add('swim'),2800);
  })}
function pops(){const all=[...$('ducks').children].filter(e=>e.style.visibility!=='hidden'),pop=(x,y,t)=>`<span class="pop" style="left:${x}%;top:${y}%">${t}</span>`;
  let h=working().map(i=>{const p=S.pos[i];return pop(p%5*20+5,(p/5|0)*100/S.rows,'+'+fmt(rate(i)*3))}).join('');
  all.forEach((a,n)=>{const ax=parseFloat(a.style.left),ay=parseFloat(a.style.top),st=a.dataset.s;
    if(st==='r'||st==='i'&&Math.random()<.2)h+=pop(ax+8,ay,'💤');if(st==='p'||st==='s')h+=pop(ax+8,ay,'🎵');
    const b=all.slice(n+1).find(b=>Math.hypot(ax-parseFloat(b.style.left),ay-parseFloat(b.style.top))<15);
    if(b&&Math.random()<.6)h+=pop(ax+9,ay-2,['💕','Quack!','✨'][Math.random()*3|0])});
  $('fx').innerHTML=h}
