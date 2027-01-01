// story.js: Game house, level maps, story, pink pack, idle saver.
// STORY: game house, level maps, story chapters, pink pack, idle saver and fine detail
ST[12]={n:'Game house',r:0,c:0,art:svg(`<path d="M16 46h68v42H16z" fill="#b99cf0" ${O}/><path d="M6 50L50 12l44 38z" fill="#ff8fb8" ${O}/><path d="M38 88V66q12-12 24 0v22z" fill="#5b4034"/><circle cx="50" cy="36" r="11" fill="#fff" ${O}/><path d="M45 36h10m-5-5v10" stroke="#5b4034" stroke-width="3"/><path class="hd" d="M22 56h10v10H22zm46 0h10v10H68z" fill="#fff49a" stroke="#5b4034"/>`)};
function ensureHouse(){if(S.pos[12]!=null)return;S.pos[12]=[4,36,...Array.from({length:81},(_,n)=>n)].find(t=>t%9<S.cols&&(t/9|0)<S.rows&&!WATER.includes(t)&&!S.pos.includes(t)&&!S.silos.includes(t)&&!S.deco.includes(t))??null}
S.sel=S.sel||{};S.stars=S.stars||{};
const pick=id=>Math.min(S.sel[id]||99,S.glv[id]||1);
const levelMap=id=>'<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px">'+Array.from({length:10},(_,n)=>{const L=n+1,open=L<=(S.glv[id]||1);return btn('s-level',`${open?L:'🔒'}<br><small>${'★'.repeat(S.stars[id]?.[L]||0)||'·'}</small>`,`data-i="${id}:${L}" ${open?'':'disabled'} class="${L===pick(id)?'go':''}"`)}).join('')+'</div>';
const dailyId=()=>Object.keys(TARGET)[Math.floor(dayNo())%Object.keys(TARGET).length];
const dailyCard=()=>{const id=dailyId();return `<div class="card"><span><b>Daily challenge: ${GAMES[id][0]}</b><br>${S.dailyDone===day()?'Done. A new one tomorrow.':'Earn 2 stars for 1 🐚 and 5 💧'}</span>${btn('play','Play',`data-i="${id}"`)}</div>`};
function award(id,L,stars){const m=S.stars[id]=S.stars[id]||{};if(stars===3&&(m[L]||0)<3)S.shell++;m[L]=Math.max(m[L]||0,stars);S.sel[id]=0;
  if(id===dailyId()&&stars>=2&&S.dailyDone!==day()){S.dailyDone=day();S.shell++;S.dew+=5;$('note').textContent='Daily challenge won: 1 🐚 and 5 💧!'}}
let counting=0;
function countdown(id){const me=++counting;let n=3;const step=()=>{if(me!==counting||$('modal').style.display!=='grid'||(n<3&&!$('gh').textContent.startsWith('Get ready')))return;if(!n)return startGame(id);ask('Get ready',`<div style="font-size:80px">${n--}</div>${btn('wait','Cancel')}`);setTimeout(step,600)};step()}
const STORY=['Grandma Mallard’s soup once fed the whole pond. Her recipe book is missing its pages. Light the first pot.','A page floats down the creek: “good soup needs good grain.” The old mill creaks awake.','In the mountain steam you find her scarf, and a note: “rest is an ingredient.”','A café owner remembers her. “She traded soup for stories,” he says, and hands you a page.','Among the clouds, ducks speak of a migration she led every year.','In the grove, her herb seeds are still sprouting. She planted them for whoever came next.','Under the stars a tide carries in a bottle. Her handwriting: “almost there.”','On the terrace, every duck you have fed gathers. Only one page is left.','The last page: “The secret was never in the pot. It was who you shared it with.”'];
const storyCard=()=>'<p><b>Grandma Mallard’s recipe</b></p>'+STORY.slice(0,Math.max(S.tier,S.seenTier||0)+1).map((t,i)=>`<div class="card"><span><b>Chapter ${i+1}</b><br>${t}</span></div>`).join('');
const PINK=SP.length;
SP.push(['Rosy duck','#ffb3cd','#ff8fb8','#ffd23f',''],['Bubblegum duck','#ff9fd0','#ffd3e8','#ff7a9c','<circle cx="62" cy="12" r="9" fill="#ff5fa2"/>'],['Flamingo duck','#ff7f9f','#ff9db4','#444','']);DUCKSHOP.push(['shell',3],['shell',3],['down',12]);
const flowers=(c,n=26)=>Array.from({length:n},(_,i)=>`<circle cx="${(i*83+20)%400}" cy="${(i*137)%800}" r="${4+i%4*3}" fill="${c}" opacity=".7"/>`).join('');
[['blossomsky','Blossom sky','#ffb7d0','#fff0f5','#e98fb0','#c96d94','#fff'],['cotton','Cotton candy','#c9b6ff','#ffd1e8','#f3a6cc','#b98fd8','#fff6fb'],['rosegarden','Rose garden','#f7a8b8','#ffe3d8','#8fae7a','#5f8a5c','#e8487a']].forEach(([id,n,top,low,far,near,dot])=>{BG[id]=[0,top,low,far,near];MOTIF[id]=flowers(dot);LOOKS.push(['bg',id,n,'down',10])});
LOOKS.push(['dk','dpink','Pink ducks','down',10]);document.head.insertAdjacentHTML('beforeend','<style>#map[data-dk=dpink] .duck svg{filter:sepia(1) hue-rotate(290deg) saturate(3) brightness(1.1)!important}</style>');
PONDS.push(['Pink lotus','down',10,'#ffc1da','🌸']);
const packCard=()=>card_('<b>Pink pack</b><br>3 pink ducks, 3 pink skies and pink duck paint',btn('s-pack',S.pinkPack?'Owned':'12 🐚',S.pinkPack||S.shell<12?'disabled':''));
function fine(kind){const birds=[[60,190],[95,205],[280,215]].map(([x,y])=>`<path d="M${x} ${y}q7-8 14 0q7-8 14 0" fill="none" stroke="#4a3a55" stroke-width="2" opacity=".6"/>`).join(''),tufts=Array.from({length:40},(_,i)=>`<path d="M${(i*61)%400} ${668+(i*29)%128}q2-13 5 0q3-18 6 0q3-11 5 0" fill="none" stroke="#0003" stroke-width="2"/>`).join('');
  return (kind==='star'?Array.from({length:40},(_,i)=>`<circle cx="${(i*89)%400}" cy="${(i*47)%420}" r="${1+i%3*.6}" fill="#fff"/>`).join(''):birds)+tufts}
let touched=Date.now();for(const n of ['pointerdown','touchstart','keydown','wheel'])addEventListener(n,()=>{touched=Date.now();document.body.classList.remove('idle')},{passive:true,capture:true});
setInterval(()=>{if(Date.now()-touched>45e3&&!playing)document.body.classList.add('idle')},5000);
setTimeout(()=>$('splash')?.remove(),1100);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="s-"]');if(!b)return;const a=b.dataset.a.slice(2),k=b.dataset.i;peek=null;
  if(a==='level'){const[id,L]=k.split(':');S.sel[id]=+L;play(id)}
  else if(a==='pack'&&!S.pinkPack&&S.shell>=12){S.shell-=12;S.pinkPack=1;for(let i=0;i<3;i++)S.spx.push(PINK+i);S.looks.push('blossomsky','cotton','rosegarden','dpink');save();shopDucks()}});
