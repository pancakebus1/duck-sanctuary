// scenery.js: The hand-drawn map and building detail.
// SCENERY: the hand-drawn map and extra building detail
const line='stroke="#5b4034" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
const DETAIL=[
`<path d="M24 62q4 20 18 26M16 52h-7m75 0h7" fill="none" ${line}/><path d="M25 55q2 16 10 24" stroke="#fff7" stroke-width="5" fill="none"/>`,
`<path d="M14 62h18m40 16h14M20 74h30" stroke="#8a5a35" stroke-width="2" fill="none"/><path d="M70 80l9-12 5 8z" fill="#72b865" ${line}/>`,
`<path d="M22 66h56M26 76h48M40 58v30m20-30v30" stroke="#8a5238" stroke-width="2" fill="none"/>`,
`<path d="M58 30h12m-20 10h26M60 52h24m-20 30h20" stroke="#b08a55" stroke-width="2" fill="none"/>`,
`<path d="M14 66l14-6m-10 16l18-8m30 12l18-10m-14-10l14 4" stroke="#a9803f" stroke-width="2" fill="none"/>`,
`<path d="M40 70h20m-18 9h16" stroke="#c9a77a" stroke-width="2"/><path d="M14 56q10-22 30-25" stroke="#fff8" stroke-width="5" fill="none"/>`,
`<path d="M24 56h52M24 68h12m28 0h12M24 80h12m28 0h12M22 40l10-9m14-2l10-9m8 18l10 6" stroke="#8a4a38" stroke-width="2" fill="none"/>`,
`<path d="M22 58h14m30 0h12M20 72h10m42 0h10M30 46q20-18 40 0" stroke="#a9753f" stroke-width="2" fill="none"/>`,
`<path d="M32 56q0 18 8 26" stroke="#fff8" stroke-width="5" fill="none"/>`,
`<path d="M28 50l4 30M22 37h56" stroke="#fff6" stroke-width="4" fill="none"/>`,
`<path d="M28 20l-7 24m21-28l-3 28m19-28l3 28m11-24l7 24" stroke="#fff5" stroke-width="5"/>`,
`<path d="M18 46l12-6m40 2l14 8M16 70l10 6m48-8l10-4" stroke="#6d675f" stroke-width="2" fill="none"/>`];
const clump=(x,y)=>`<path d="M${x} ${y}q2-12 6-1q3-16 7 0q4-10 6 1" fill="#7fbf65" ${line}/>`;
ST.forEach((t,i)=>t.art=t.art.replace('</g></svg>',(DETAIL[i]||'')+clump(4,93)+clump(78,94)+'</g></svg>'));
let scene='';
function scenery(){const[,,,pf,pm]=PONDS[S.pond||0],k=SIZES[S.pondSize??1][1],key=[S.rows,S.cols,S.pond,S.pondSize]+'',Wd=100*S.cols;if(scene===key&&$('scene'))return;scene=key;
  let seed=7;const r=(a,b)=>a+(seed=(seed*16807)%2147483647)/2147483647*(b-a),H=100*S.rows,dry=(x,y)=>((x-250)/(165*k))**2+((y-250)/(165*k))**2>1;
  const many=(n,f)=>{let out='';for(let i=0;i<n;i++){const x=r(12,Wd-22),y=r(16,H-12);if(dry(x,y))out+=f(x,y)}return out};
  const pond='M250 112C320 105 392 150 386 225C398 300 360 390 268 386C195 398 112 355 115 270C100 190 165 118 250 112Z';
  const flower=(x,y)=>{const c=['#ff9fbd','#fff','#ffd34d','#c3a6f2'][r(0,4)|0];return `<g fill="${c}" ${line} stroke-width="1.5">`+[[0,-5],[5,0],[0,5],[-5,0]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="4"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3" fill="#f2a93b"/></g>`};
  const pad=(x,y,n)=>`<path d="M${x} ${y}l20-7a22 13 0 1 0 1 12z" fill="#6fae5c" ${line}/>`+(n?flower(x-9,y-4):'');
  const reed=(x,y)=>`<path d="M${x} ${y}q-3-28 2-48m9 48q2-22-2-34m-15 34q-2-16-8-26" fill="none" stroke="#4f8a4c" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="${x+2}" cy="${y-50}" rx="4.5" ry="12" fill="#8a5a35" ${line}/>`;
  let stones='';for(let a=0;a<6.28;a+=.27)stones+=`<ellipse cx="${250+Math.cos(a)*143+r(-5,5)}" cy="${250+Math.sin(a)*143+r(-5,5)}" rx="${r(11,19)}" ry="${r(8,13)}" fill="${r(0,1)<.5?'#d8cdb4':'#bfb29a'}" ${line}/>`;
  let fence='';for(let x=8;x<Wd-10;x+=34)fence+=`<path d="M${x} 34V10l7-8 7 8v24z" fill="#e0b075" ${line}/>`;
  const old=$('scene');if(old)old.remove();
  $('map').insertAdjacentHTML('afterbegin',`<svg id="scene" viewBox="0 0 ${Wd} ${H}" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;border-radius:14px">
  ${many(26,(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="${r(20,44)}" ry="${r(10,22)}" fill="${r(0,1)<.5?'#ffffff22':'#2f5d3018'}"/>`)}
  <path d="M14 ${H-8}Q90 ${H-70} 130 360" fill="none" stroke="#e8d3a0" stroke-width="30" stroke-linecap="round" stroke-dasharray="2 38"/>
  <path d="M0 18H${Wd}M0 28H${Wd}" stroke="#a9774f" stroke-width="5"/>${fence}
  ${many(90,(x,y)=>`<path d="M${x} ${y}q1-9 4 0q3-12 6 0q3-8 5 0" fill="none" stroke="#4f8a4c" stroke-width="2" stroke-linecap="round"/>`)}${many(30,flower)}<g class="hd">${many(34,(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="#e0453a" stroke="#5b4034"/><path d="M${x} ${y-4}v8" stroke="#5b4034"/>`)}${many(24,(x,y)=>`<path d="M${x} ${y}v-7" stroke="#fff1d6" stroke-width="3"/><path d="M${x-6} ${y-6}q6-9 12 0z" fill="#ff7f73" stroke="#5b4034"/>`)}${many(30,(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#cfc3a8" stroke="#5b4034"/>`)}</g>
  <defs><linearGradient id="rainbow"><stop stop-color="#ff9fbd"/><stop offset=".35" stop-color="#ffe27a"/><stop offset=".65" stop-color="#8fe0b0"/><stop offset="1" stop-color="#9fb8ff"/></linearGradient></defs><g transform="translate(250 250) scale(${k}) translate(-250 -250)"><g filter="url(#rough)">${stones}<path d="${pond}" style="fill:${pf||'var(--water)'}" ${line} stroke-width="4"/><path d="${pond}" fill="#0b5a7a22" transform="translate(45 48) scale(.82)"/></g>
  <path d="M160 190q20-14 40 0m90 140q22-12 44 0M185 320q14-9 30 0M300 165q14-9 30 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>
  ${pad(170,235)}${pad(322,215,1)}${pad(235,345,1)}${pad(280,155)}${reed(128,300)}${reed(372,335)}${reed(362,170)}<path d="M200 300q14-9 28 0l10-7v14l-10-7q-14 9-28 0zM300 200q-14-9-28 0l-10-7v14l10-7q14 9 28 0z" fill="#ff9f5a" opacity=".55"/><ellipse cx="250" cy="250" rx="128" ry="128" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 22" opacity=".7"/><g class="hd" fill="none" stroke="#fff" stroke-width="1.5">${[[170,200],[330,290],[240,180],[200,340],[310,170]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="4"/><ellipse cx="${x}" cy="${y}" rx="20" ry="8" opacity=".5"/><circle cx="${x+30}" cy="${y+14}" r="2.5"/>`).join('')}</g>${pm?[[190,205],[305,245],[215,305],[285,325],[195,265]].map(([x,y])=>`<text x="${x}" y="${y}" font-size="22" fill="#fff" opacity=".85">${pm}</text>`).join(''):''}</g></svg>`)}
