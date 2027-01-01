// polish.js: Building close-up, upgrade and game effects, champions.
// POLISH: building close-up, upgrade effects, game effects and champions
let zoomBack=null;
const cell=i=>$('tiles').children[(i/9|0)*S.cols+i%9];
function focusSite(i){const p=S.pos[i],v=$('view');if(p===null)return;if(zoomBack===null)zoomBack=zoom;zoomTo(2.4);const t=cell(p);
  if(t)setTimeout(()=>{const a=t.getBoundingClientRect(),b=v.getBoundingClientRect();v.scrollBy?.({left:a.left+a.width/2-b.left-b.width/2,top:a.top+a.height/2-b.top-b.height*.28,behavior:'smooth'})},30)}
function unfocus(){if(zoomBack!==null){zoomTo(zoomBack);zoomBack=null}}
const boom=(el,icons,n)=>{const r=el.getBoundingClientRect();if(S.fx!=='lite')burst(r.left+r.width/2,r.top+r.height/2,icons,n)};
function fxAt(i,icons=['✨','⭐','🪨'],n=14){const p=S.pos[i],t=p===null?null:cell(p);if(!t||S.fx==='lite')return;boom(t,icons,n);
  t.animate?.([{transform:'translateY(-26px) scale(1.25)'},{transform:'scale(1.2,.75)'},{transform:'scale(.92,1.12)'},{transform:'none'}],{duration:550});
  const ring=document.createElement('span');ring.className='shine';ring.style.left=(p%9+.5)*100/S.cols+'%';ring.style.top=((p/9|0)+.5)*100/S.rows+'%';$('map').append(ring);setTimeout(()=>ring.remove(),800)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,i=+b.dataset.i;
  if(a==='up'||a==='e-up')setTimeout(()=>fxAt(i),30);
  else if(a==='tile'&&placing!==null){const site=typeof placing==='number'?placing:null;if(site!==null)setTimeout(()=>fxAt(site,['💨','✨','🌼'],12),30)}},true);
const best=()=>PROD.filter(i=>S.pos[i]!==null&&cost(i)<=S.p).map(i=>{const now=rate(i);S.lv[i]++;const gain=rate(i)-now;S.lv[i]--;return[gain/cost(i),i]}).sort((a,b)=>b[0]-a[0])[0]?.[1];
const feather=c=>`<svg viewBox="0 0 120 30" preserveAspectRatio="none" style="width:100%;height:100%"><path d="M4 17Q30-4 80 4q30 4 36 10-14 12-46 13Q30 30 4 17z" fill="${c}" stroke="#5b4034" stroke-width="2"/><path d="M2 20Q55 12 114 14" fill="none" stroke="#5b4034" stroke-width="2.5"/><path d="M28 16l12-10m4 9l14-11m4 11l15-10m2 11l13-8M30 18l12 8m6-10l13 10m7-11l12 10" stroke="#5b403488" stroke-width="1.5"/></svg>`;
const flip=el=>el.animate?.([{transform:'rotateY(90deg) scale(1.08)'},{transform:'none'}],{duration:280});
const champs=list=>'<p><b>Mini-game champions</b></p>'+Object.entries(GAMES).map(([id,g])=>{const top=list.map(q=>[q.name,+q.layout?.best?.[id]||0]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return `<div class="card"><span><b>${g[0]}</b><br>${top.map((x,n)=>`${['🥇','🥈','🥉'][n]} ${esc(x[0])}: ${x[1]}`).join('<br>')||'No score yet'}</span></div>`}).join('');
