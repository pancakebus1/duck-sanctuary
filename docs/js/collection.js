// collection.js: Station looks, hats, duck shop, roster and start screen.
// COLLECTION: station looks, hats, duck shop, coop roster and the start screen
const sp=d=>S.roster[d]??d;
const ic={down:'✨',shell:'🐚',eggs:'🥚',dew:'💧'};
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${O}/>`,shape=(d,c)=>`<path d="${d}" fill="${c}" ${O}/>`;
// id: name, currency, price, color filter, drawing added on top
const STYLE={spring:['Spring','dew',20,'hue-rotate(20deg) brightness(1.08)',dot(12,20,7,'#ff9fbd')+dot(86,16,6,'#fff')+dot(92,60,5,'#ff9fbd')],
summer:['Summer','dew',20,'saturate(1.5)',dot(86,14,10,'#ffd34d')+shape('M2 30q16-24 32 0z','#ff7a6b')+'<path d="M18 30v30" stroke="#5b4034" stroke-width="3"/>'],
autumn:['Autumn','dew',20,'sepia(.5) saturate(2) hue-rotate(-20deg)',shape('M8 14q14-6 12 10-14 4-12-10z','#e8792b')+shape('M82 24q16-4 8 12-14 0-8-12z','#c9452c')+shape('M14 90q12-8 16 2-10 8-16-2z','#e0a12c')],
winter:['Winter','dew',20,'saturate(.45) brightness(1.15)',shape('M20 24q14-20 30-10 18-12 30 10-8 8-14 0-8 12-16 0-8 10-16 0-8 8-14 0z','#fff')+dot(8,48,3,'#fff')+dot(92,40,4,'#fff')],
urban:['Urban','down',10,'grayscale(.6) contrast(1.2)',shape('M2 92V40h14v52zM84 92V26h14v66z','#7d8799')+'<path d="M6 50h6M6 62h6M88 36h6M88 50h6M88 64h6" stroke="#ffe27a" stroke-width="4"/>'],
rural:['Rural','down',10,'sepia(.35) saturate(1.3)',shape('M2 92q2-24 26-18v18z','#e8c25a')+'<path d="M66 92V70m16 22V70m16 22V70M62 76h38M62 85h38" stroke="#8a5a35" stroke-width="4"/>'],
suburb:['Suburban','down',10,'brightness(1.05)',shape('M4 92V74l5-6 5 6v18zM18 92V74l5-6 5 6v18z','#fff')+shape('M76 52h20v14H76z','#5aa9e6')+'<path d="M86 66v26" stroke="#5b4034" stroke-width="4"/>'],
royal:['Royal','eggs',20,'hue-rotate(230deg) saturate(1.6)',shape('M32 20l4-18 10 10 4-12 4 12 10-10 4 18z','#ffd34d')],
candy:['Candy','down',15,'hue-rotate(-45deg) saturate(1.7)',dot(12,24,10,'#ff7fc0')+dot(88,30,9,'#7fe0d0')+'<path d="M12 34v26M88 39v24" stroke="#fff" stroke-width="4"/>'],
pirate:['Pirate','shell',3,'sepia(.7) brightness(.9)','<path d="M14 58V4" stroke="#5b4034" stroke-width="4"/>'+shape('M14 6h30l-8 9 8 9H14z','#333')+dot(26,15,4,'#fff')],
space:['Space','shell',4,'hue-rotate(190deg) saturate(1.4)',dot(84,18,11,'#c3a6f2')+'<path d="M66 24q18 4 36-14" fill="none" stroke="#ffd34d" stroke-width="3"/>'+dot(10,14,3,'#fff')+dot(30,6,2,'#fff')],
fairy:['Fairy garden','shell',4,'hue-rotate(60deg) brightness(1.1)',shape('M2 80q12-22 26 0zM78 84q10-18 20 0z','#ff7f73')+shape('M12 80h8v12h-8zM85 84h6v8h-6z','#fff1d6')+dot(14,22,3,'#fff49a')+dot(88,44,4,'#fff49a')]};
function artFor(i,id=S.sl?.[i]){const L=STYLE[id];return L?ST[i].art.replace('<g class="art"',`<g style="filter:${L[3]}"><g class="art"`).replace('</svg>','</g>'+L[4]+'</svg>'):ST[i].art}
const hat=(d,c)=>`<path d="${d}" fill="${c}" ${O}/>`;
HATS.push(hat('M34 14h42L68-2H42z','#333')+hat('M28 14h54v6H28z','#333'),hat('M35 16l4-20 10 10 6-13 6 13 10-10 4 20z','#ffd34d'),hat('M32 17q4-28 46 0z','#fff')+dot(55,0,6,'#ff6f61'),hat('M24 18q31-16 62 0-31 8-62 0z','#e8c25a')+hat('M40 13q15-20 30 0z','#e8c25a'),dot(42,10,7,'#ff9fbd')+dot(55,6,7,'#ffd34d')+dot(68,10,7,'#c3a6f2'),hat('M55 12l-20-12v22zM55 12l20-12v22z','#e0646c'),hat('M38 16l17-30 17 30z','#6c8fd6')+dot(55,-14,4,'#fff'));
const HATNAMES=['No hat','Leaf cap','Red beanie','Blue beanie','Plum beanie','Top hat','Crown','Santa bobble','Straw hat','Flower crown','Big bow','Wizard cone'];
const first=SP.length;
SP.push(['Cayuga','#24453c','#1f5a46','#444',''],['Crested','#fff6e0','#fff6e0','#ff9f43','<circle cx="55" cy="8" r="13" fill="#fff" stroke="#5b4034" stroke-width="3"/>'],['Merganser','#a8683c','#222','#555','<path d="M28 30q4-30 40-18-22 2-24 22z" fill="#fff"/>'],['Harlequin','#4d6f9c','#3d5a86','#888','<path d="M34 24q8 14 0 30M70 16q10 6 12 18" stroke="#fff" stroke-width="6" fill="none"/>'],['Bufflehead','#fff','#333','#8899aa','<path d="M30 30q24-38 50-4z" fill="#fff"/>'],['Smew','#fff','#fff','#667','<ellipse cx="47" cy="37" rx="12" ry="10" fill="#222"/>'],['Rainbow duck','#8fd6ee','#ffb3d1','#ffd23f','<path d="M28 30q27-30 54 0" stroke="#9be07a" stroke-width="7" fill="none"/>'],['Moon duck','#5b5f97','#c9c4f0','#ffd23f','<path d="M62 12a12 12 0 1010 18 14 14 0 01-10-18z" fill="#fff2a8"/>']);
const DUCKSHOP=[['down',8],['down',8],['down',12],['down',12],['shell',3],['shell',3],['eggs',20],['eggs',30]];
function ensure(){S.sl=S.sl||{};S.styles=S.styles||[];S.roster=S.roster||{};S.spx=S.spx||[];S.hats=S.hats||Array.from({length:(S.hat||0)+1},(_,i)=>i)}ensure();
const card_=(t,b)=>`<div class="card"><span>${t}</span><span>${b}</span></div>`;
const pic=h=>`<div style="width:56px;display:inline-block;vertical-align:middle">${h}</div>`;
const buyBtn=(a,i,own,using,cur,n)=>btn(a,using?'In use':own?'Use':n+' '+ic[cur],`data-i="${i}" ${using||(!own&&S[cur]<n)?'disabled':''}`);
const styles=i=>ask(`Looks for ${ST[i].n}`,card_(pic(ST[i].art)+' Classic',buyBtn('l-wear',i+':',true,!S.sl[i]))+Object.entries(STYLE).map(([k,v])=>card_(pic(artFor(i,k))+' '+v[0],buyBtn('l-wear',i+':'+k,S.styles.includes(k),S.sl[i]===k,v[1],v[2]))).join('')+'<p>A look you buy can be used on any building.</p>'+btn('wait','Close'));
const hats=()=>ask('Duck hats',HATNAMES.map((n,i)=>card_(pic(duck(0,HATS[i]))+' '+n,buyBtn('d-hat',i,S.hats.includes(i),S.hat===i,'down',5))).join('')+btn('wait','Close'));
const shopDucks=()=>ask('Duck shop','New ducks don’t add to your flock. Swap them in at the coop.'+DUCKSHOP.map(([c,n],k)=>{const id=first+k,own=S.spx.includes(id);return card_(pic(duck(id,''))+' '+SP[id][0],own?'Owned':btn('d-buy',n+' '+ic[c],`data-i="${k}" ${S[c]<n?'disabled':''}`))}).join('')+packCard()+'<p><b>Duck looks</b></p>'+[['dk','','Classic ducks','down',0],...LOOKS.filter(l=>l[0]==='dk')].map(([,k,n,c,v])=>card_(n,btn('c-look',(S.dk||'')===k?'In use':!k||S.looks.includes(k)?'Use':v+' '+ic[c],`data-i="dk:${k}" ${!k||S.looks.includes(k)||S[c]>=v?'':'disabled'}`))).join('')+btn('wait','Close'));
const owned=()=>[...new Set([...Array.from({length:S.ducks},(_,i)=>i),...S.spx])];
const roster=()=>ask('Active ducks',`Your flock holds ${S.ducks}. Tap Swap to change who is in it.`+Array.from({length:S.ducks},(_,d)=>card_(pic(duck(sp(d),''))+' '+SP[sp(d)][0],btn('d-slot','Swap',`data-i="${d}"`))).join('')+btn('wait','Close'));
const bench=d=>{const used=Array.from({length:S.ducks},(_,n)=>sp(n)),free=owned().filter(x=>!used.includes(x));ask('Swap in',(free.map(x=>card_(pic(duck(x,''))+' '+SP[x][0],btn('d-swap','Choose',`data-i="${d}:${x}"`))).join('')||'<p>No spare ducks yet. Visit the duck shop.</p>')+btn('d-pick','Back'))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="l-"],[data-a^="d-"]');if(!b)return;const a=b.dataset.a,k=b.dataset.i;peek=null;
  if(a==='l-open')styles(+k);
  else if(a==='l-wear'){const[i,id]=k.split(':'),v=STYLE[id];if(v&&!S.styles.includes(id)){if(S[v[1]]<v[2])return;S[v[1]]-=v[2];S.styles.push(id)}S.sl[i]=id;save();styles(+i)}
  else if(a==='d-hats')hats();else if(a==='d-shop')shopDucks();else if(a==='d-pick')roster();else if(a==='d-slot')bench(+k);
  else if(a==='d-hat'){const i=+k;if(!S.hats.includes(i)){if(S.down<5)return;S.down-=5;S.hats.push(i)}S.hat=i;save();hats()}
  else if(a==='d-buy'){const[c,n]=DUCKSHOP[k];if(S[c]>=n){S[c]-=n;S.spx.push(first+ +k);save();shopDucks()}}
  else if(a==='d-swap'){const[d,x]=k.split(':').map(Number);S.roster[d]=x;save();roster()}});
function title(){const t=document.createElement('div');t.id='title_';
  t.innerHTML=`<div class="card" style="flex-direction:column;width:min(90%,340px);text-align:center;padding:20px"><div style="width:140px">${duck(0,HATS[S.hat])}</div><h1 style="margin:0">Duck Sanctuary</h1>${auth?`<span>Welcome back, ${esc(auth.name)}</span>`:''}<button class="go" data-s="go">${auth?'Continue':'Start'}</button>${auth?'':'<button data-s="acct">Create account</button><button data-s="acct">Sign in</button><small>Without an account, progress stays on this device only.</small>'}</div>`;
  t.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;t.remove();if(b.dataset.s==='acct'){close_();account()}
    if(!S.toured){const w=setInterval(()=>{const m=$('modal').style.display;if(!m||m==='none'){clearInterval(w);S.toured=1;save();tour(0)}},300)}};document.body.append(t)}
setTimeout(title,0);
