// pond.js: Pond styles, map zoom and close-up detail.
// POND: pond styles and size, map zoom and close-up detail
// name, currency (blank is free), price, water colour, sparkle
const PONDS=[['Clear','',0,''],['Sunny teal','',0,'#5fd0c4'],['Lily green','',0,'#9ccf8a'],['Midnight','shell',3,'#3b4a8c','✦'],['Rose water','down',8,'#f4b6cf','✿'],['Frozen','down',10,'#d9f2ff','❄'],['Lagoon','dew',30,'#2fb5d6','🐠'],['Honey','dew',40,'#f0c15a','✧'],['Galaxy','eggs',15,'#4a2f7a','★'],['Rainbow','eggs',20,'url(#rainbow)','✨']];
const SIZES=[['Small',.62,[20]],['Medium',1,[11,19,20,21,29]],['Large',1.25,[10,11,12,19,20,21,28,29,30]]];
function applyPond(){const w=SIZES[S.pondSize??1][2];WATER.splice(0,99,...w);RING.splice(0,99,...new Set(w.flatMap(t=>[t-9,t+9,t-1,t+1]).filter(t=>t>=0&&t%9<8&&!w.includes(t))))}
function pondMenu(){S.ponds=S.ponds||[];const icon={dew:'💧',down:'✨',shell:'🐚',eggs:'🥚'};
  ask('Your pond',`<p>Size<br>${SIZES.map((z,i)=>btn('p-size',z[0],`data-i="${i}" ${(S.pondSize??1)===i?'disabled':''}`)).join(' ')}</p>`+PONDS.map(([n,c,v,col],i)=>{const own=!c||S.ponds.includes(i),use=(S.pond||0)===i;
    return `<div class="card"><span><span style="display:inline-block;width:26px;height:26px;border-radius:50%;border:2px solid;vertical-align:middle;background:${col?.startsWith('url')?'linear-gradient(90deg,#ff9fbd,#ffe27a,#9fb8ff)':col||'var(--water)'}"></span> ${n}</span>${btn('p-look',use?'In use':own?'Use':v+' '+icon[c],`data-i="${i}" ${use||(!own&&S[c]<v)?'disabled':''}`)}</div>`}).join('')+btn('wait','Close'))}
let zoom=1,viewH=0,viewW=0;
// the map area only changes height when the screen width changes, so it can't chase the browser toolbar
function size(){const v=$('view');if(!v)return;if(innerWidth!==viewW){viewW=innerWidth;viewH=Math.max(260,innerHeight-300);v.style.height=viewH+'px'}
  const w=Math.round(Math.min((v.clientWidth||innerWidth)-8,(viewH-24)*S.cols/S.rows)*zoom)+'px';if($('world').style.width!==w)$('world').style.width=w;v.classList.toggle('zoomed',zoom>=1.6)}
function zoomTo(z){const v=$('view'),x=(v.scrollLeft+v.clientWidth/2)/(v.scrollWidth||1),y=(v.scrollTop+v.clientHeight/2)/(v.scrollHeight||1);
  zoom=Math.min(3.5,Math.max(1,z));size();v.scrollLeft=x*v.scrollWidth-v.clientWidth/2;v.scrollTop=y*v.scrollHeight-v.clientHeight/2}
let pinch=0,from0=1;const gap=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
$('view').addEventListener('touchstart',e=>{if(e.touches.length===2){pinch=gap(e.touches);from0=zoom}},{passive:true});
$('view').addEventListener('touchmove',e=>{if(e.touches.length===2&&pinch){e.preventDefault();zoomTo(from0*gap(e.touches)/pinch)}},{passive:false});
$('view').addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoomTo(zoom*(e.deltaY<0?1.15:.87))}},{passive:false});
addEventListener('resize',size);
const HD=['M30 60l2 2m36-2l2 2M44 78h12M34 48q6 3 12 1','M20 55l3 3m6-6l3 3m40 20h10m-8 5h8','M28 30l3 5m22-16l1 6m16 9l-3 5','M34 72h8m18 0h8M38 80h24M60 40l10 8','M20 70q8 5 16 2m30 3q8-2 14-7','M28 40h2m26-6h2m14 14h2M42 66v18','M30 70h8v10h-8m40-10h-8v10h8','M38 50h6m14-8h6M30 84h40','M34 52h10m14 4h6M36 62h6','M40 36h20M30 74q20 8 40 0','M26 30l-4 12m56-12l4 12M40 72h20','M24 72l8 4m36 2l8-6M44 30h12'];
ST.forEach((t,i)=>t.art=t.art.replace('</g></svg>',`<g class="hd" fill="none" stroke="#5b4034" stroke-width="1.3" stroke-linecap="round"><path d="${HD[i]||''}"/><circle cx="12" cy="86" r="2.5" fill="#fff"/><circle cx="88" cy="87" r="2.5" fill="#ffd34d"/><circle cx="82" cy="95" r="3" fill="#e0453a"/><path d="M82 92v6M8 95h7m66-71l3-3m-3 0l3 3"/></g></g></svg>`));
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="p-"],[data-a^="z-"]');if(!b)return;const a=b.dataset.a,k=+b.dataset.i;peek=null;
  if(a==='z-in')zoomTo(zoom*1.4);else if(a==='z-out')zoomTo(zoom/1.4);
  else if(a==='p-size'){if(SIZES[k][2].some(t=>S.silos.includes(t)||S.deco.includes(t)||S.pos.some((p,i)=>p===t&&i!==11)))$('note').textContent='Move things off the new water squares first.',close_();else{S.pondSize=k;save();draw();pondMenu()}}
  else if(a==='p-look'){const[,c,v]=PONDS[k];if(c&&!S.ponds.includes(k)){if(S[c]<v)return;S[c]-=v;S.ponds.push(k)}S.pond=k;save();draw();pondMenu()}});
