// backdrop.js: Background scenery and weather for each sanctuary.
// BACKDROP: layered scenery behind the game and weather for each sanctuary
// sky top, sky bottom, far land, near land, sun or moon, scene, weather
const THEMES=[['#9fd8f0','#fdf1d6','#a9d3a0','#6fae6c','#ffe27a','tree','petal'],['#ffd9a0','#fff3d0','#d9c66f','#a89a48','#ffb84d','reed','seed'],['#8fb8d8','#e8f4fb','#8ea4bd','#e9f1f7','#fffbe8','pine','snow'],['#f4b79a','#ffe9cf','#b98f88','#8a6670','#fff0b8','town','rain'],['#d9b8ee','#ffe3ea','#b9a0cc','#8fbf96','#fff4f6','blossom','petal'],['#ff9e5e','#ffe0a3','#c9793f','#7d5a32','#fff0a8','tree','leaf'],['#0d1238','#3b3f7a','#232a5c','#141a40','#f4f1ff','pine','star'],['#7ea8ff','#ffe6f2','#d9d3f7','#f7f3ff','#fff3a0','cloud','firefly'],['#8fe3f5','#fff6c9','#7fd0df','#4fb7cf','#ffe04d','cloud','bubble']];
const BG={autumn:[5],night:[6],paper:[0,'#f6efdc','#fbf7ea','#e3d9bd','#cfc3a0'],sunset:[3,'#8f7ad1','#ffc29a','#b66d9d','#6f4a7e']};
const theme=()=>{const b=BG[S.bg];if(!b)return THEMES[S.tier]||THEMES[0];const t=[...THEMES[b[0]]];b.slice(1).forEach((c,i)=>t[i]=c);return t};
let drawn='';
function backdrop(){const key=S.tier+S.bg;if(key===drawn)return;drawn=key;const[top,low,far,near,orb,kind]=theme();
  const P={tree:(x,y,c)=>`<path d="M${x} ${y}v-28" stroke="#6b4a32" stroke-width="7"/><circle cx="${x}" cy="${y-44}" r="24" fill="${c}"/><circle cx="${x-7}" cy="${y-52}" r="11" fill="#fff3"/>`,
    pine:(x,y,c)=>`<path d="M${x-24} ${y}l24-44-13 4 13-34 13 34-13-4 24 44z" fill="${c}"/>`,
    reed:(x,y)=>`<path d="M${x} ${y}q-6-34 3-62m8 62q5-28-1-45" fill="none" stroke="#6d7a3a" stroke-width="4"/><ellipse cx="${x+3}" cy="${y-66}" rx="5" ry="15" fill="#8a5a35"/>`,
    town:(x,y,c)=>`<path d="M${x-22} ${y}v-48l22-22 22 22v48z" fill="${c}"/><path d="M${x-11} ${y-34}h8v10h-8zm15 0h8v10h-8z" fill="#ffe59a"/>`,
    blossom:(x,y)=>P.tree(x,y,'#ffb7d0'),
    cloud:(x,y)=>`<g fill="#fff" opacity=".85"><circle cx="${x}" cy="${y-20}" r="20"/><circle cx="${x+22}" cy="${y-14}" r="15"/><circle cx="${x-22}" cy="${y-12}" r="14"/></g>`},prop=P[kind];
  const row=(y,c,n,o)=>Array.from({length:n},(_,i)=>prop(i*430/n+o,y+(i*37%23),c)).join('');
  const hill=(y,c,a)=>`<path d="M0 ${y}Q70 ${y-a} 150 ${y-8}T300 ${y-4}T400 ${y-a/2}V800H0z" fill="${c}"/>`;
  let el=$('backdrop');if(!el){document.body.insertAdjacentHTML('afterbegin','<div id="backdrop" aria-hidden="true"></div>');el=$('backdrop')}
  el.innerHTML=`<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".75" stop-color="${low}"/></linearGradient><radialGradient id="glow"><stop stop-color="${orb}"/><stop offset="1" stop-color="${orb}" stop-opacity="0"/></radialGradient></defs>
  <rect width="400" height="800" fill="url(#bsky)"/><circle cx="325" cy="82" r="75" fill="url(#glow)"/><circle cx="325" cy="82" r="26" fill="${orb}"/>
  <g fill="#fff" opacity=".55"><ellipse cx="75" cy="96" rx="46" ry="13"/><ellipse cx="98" cy="86" rx="26" ry="15"/><ellipse cx="225" cy="140" rx="54" ry="11"/></g>
  ${kind==='pine'?`<path d="M-20 560L70 330l60 120 80-200 90 210 50-100 90 200z" fill="${far}" opacity=".7"/><path d="M188 305l22-55 25 58-16-9-10 14-9-12z" fill="#fff" opacity=".85"/>`:''}
  ${hill(560,far,90)}<g opacity=".65">${row(575,far,7,15)}</g>${hill(660,near,60)}${row(700,far,5,30)}${row(800,near,6,20)}<rect width="400" height="800" fill="#000" opacity=".04"/>${fine(kind)}${MOTIF[S.bg]||''}</svg>`}
const cv=document.createElement('canvas');cv.id='weather';document.body.append(cv);
const bits=Array.from({length:18},()=>({x:Math.random(),y:Math.random(),z:.5+Math.random(),p:Math.random()*6.28}));
let painted=0,slow=0;
function paint(t){requestAnimationFrame(paint);if(document.hidden||t-painted<66)return;if(painted&&t-painted>140&&t-painted<1000)slow++;else slow=Math.max(0,slow-1);painted=t;if(slow>40&&S.fx!=='lite'&&!S.saverUsed){S.saverUsed=1;S.fx='lite';document.body.classList.add('lite');$('note').textContent='Battery saver is on. Change it in ⚙️.'}const c=cv.getContext('2d');if(!c)return;const W=innerWidth,H=innerHeight;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}c.clearRect(0,0,W,H);const kind=theme()[6];
  if(playing||S.fx==='lite'||document.body.classList.contains('busy')||document.body.classList.contains('idle')||S.sleep||(S.wx&&S.wx!=='Auto'))return;
  bits.forEach(b=>{const s=t/1000*b.z,up=kind==='bubble'||kind==='firefly',still_=kind==='star',speed={rain:.7,snow:.05,leaf:.07,petal:.055,seed:.035,bubble:.04,firefly:.012,star:0}[kind];
    let y=(b.y+s*speed)%1;if(up)y=1-y;if(still_)y=b.y*.7;const x=((b.x+(kind==='rain'||still_?0:Math.sin(s+b.p)*.03))%1)*W,Y=y*H,r=3.5*b.z;c.save();c.translate(x,Y);
    if(kind==='rain'){c.strokeStyle='#cfe6ff99';c.lineWidth=1.5;c.beginPath();c.moveTo(0,0);c.lineTo(-3,13*b.z);c.stroke()}
    else{c.rotate(kind==='leaf'||kind==='petal'?s*1.5+b.p:0);c.globalAlpha=still_||kind==='firefly'?.55+.4*Math.sin(s*1.5+b.p):.8;
      c.fillStyle={snow:'#fff',leaf:'#e0792b',petal:'#ffb3cd',seed:'#fff6d8',bubble:'#ffffff55',firefly:'#fff38a',star:'#fff'}[kind];
      if(kind==='firefly'){c.shadowBlur=12;c.shadowColor='#ffe96a'}c.beginPath();c.ellipse(0,0,r*(kind==='bubble'?2:1),r*(kind==='leaf'||kind==='petal'?.55:kind==='bubble'?2:1),0,0,7);c.fill();
      if(kind==='bubble'){c.strokeStyle='#fff';c.stroke()}}c.restore()})}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&typeof requestAnimationFrame==='function')requestAnimationFrame(paint);
