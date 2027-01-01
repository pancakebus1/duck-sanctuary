// games.js: All mini-games.
let endGame=()=>{};
const GAMES={
ripple:['Ripple Catch','Catch ingredients. Rocks and boots cost 2.',100,30],
beat:['Waddle Rhythm','Tap as the duck touches the circle for 1, or dead on the lily pad for 3.',30,30],
flick:['Feed the Ducks','Swipe up to toss bread. Longer swipes fly farther. The 💗 duck is worth 3.',100,30],
stir:['Soup Stirring','Drag circles around the pot, about one a second.',80,15],
match:['Lantern Match','Find the matching pairs.',150,15],
odd:['Spot the Odd Duck','Tap the duck that looks different.',50,8],
drop:['Raindrop Plinko','Tap to drop a pebble. The middle cup pays most.',10,8],
stack:['Feather Stack','Tap to land each feather on the one below.',150,15],
hop:['Lilypad Hop','Tap the dewdrop pad. Never the frog.',40,8],
tie:['Herb Bundle Tie','Swipe the way the arrow points.',80,8],
sketch:['Driftwood Sketch','Trace the dots in order, starting at yellow.',400,15],
towel:['Sauna Towel Fold','Tap towels from widest to narrowest.',60,8],
cloud:['Reflection Memory','Match the pairs of hats and snacks.',200,15],
ferry:['Moonbeam Ferry','Drag the boat to the top without bumping a sleeping duck.',500,30]};
function ask(t,h){$('modal').classList.toggle('dock',peek!==null&&!playing);if(peek!==null&&!playing)focusSite(peek);$('gh').innerHTML=`<b>${t}</b><br>${h}`;$('game').style.display='none';$('modal').style.display='grid'}
let peek=null;
const close_=()=>{peek=null;unfocus();$('modal').classList.remove('dock');$('modal').style.display='none'};
function info(i){if(i<0)return;const t=ST[i];peek=i;
  ask(t.n,(isProd(i)?`Level ${S.lv[i]}${badge(i)}<br>${fmtRate(rate(i))} 🪨 per second${near(i)?' with neighbor bonus':''}<br>${working().includes(i)?'Duck working':'Paused, waiting for a duck'}`:i===6?nests():'A spot for off-shift ducks')+`<br><br>${btn('l-open','Looks',`data-i="${i}"`)} ${btn('place','Move',`data-i="${i}"`)} ${btn('remove','Put away',`data-i="${i}"`)} ${isProd(i)?btn('up','Upgrade '+fmt(cost(i)),`class="go" data-i="${i}" data-need="p:${cost(i)}"`):''} ${btn('wait','Close')}`);top_()}
function startGame(id){
  const L=pick(id),[name,help,pay,mins]=GAMES[id],g=$('game'),timers=[],every=(f,ms)=>timers.push(setInterval(f,ms===1000?ms:ms/(1+.12*(L-1))));
  const add=(tag,css,html='')=>{const e=document.createElement(tag);e.style.cssText=css;e.innerHTML=html;g.append(e);return e};
  let score=0,left=30,combo=0,best=0;tab=null;draw();playing=true;g.dataset.g=id;$('modal').classList.add('playing');g.style.display='';$('modal').style.display='grid';S.cds[id]=Date.now()+mins*6e4;save();
  const head=()=>$('gh').innerHTML=`<b>${name} · Level ${L}</b><br>${help}<br><b>${left}s · score ${score}${combo>1?' · combo '+combo+'! (+2 every 5)':''}</b>`;
  const point=n=>{combo=n>0?combo+1:0;best=Math.max(best,combo);score=Math.max(0,score+n+(combo&&combo%5===0?2:0));blip(n>0?500+score*15:180);head()};
  head();every(()=>{left--;head();if(left<=0)endGame()},1000);
  if(id==='ripple'){every(()=>{const bad=Math.random()<.35,gold=!bad&&Math.random()<.12,list=bad?['🪨','🥾']:gold?['⭐']:['🌿','🌽','🍄'];
    const b=add('button',`left:${Math.random()*78}%;top:${Math.random()*78}%;width:76px;height:76px;font-size:40px;padding:0`,list[Math.random()*list.length|0]);
    b.className='drift';b.style.setProperty('--x',Math.random()*140-70+'px');
    b.onpointerdown=()=>{point(bad?-2:gold?3:1);b.remove()};setTimeout(()=>b.remove(),1100)},430)}
  if(id==='stir'){add('div','position:absolute;inset:0;display:grid;place-items:center;font-size:210px;pointer-events:none','🍲');
    let a=null,sum=0,t=0,dir=1;const arrow=add('div','position:absolute;top:6px;left:0;right:0;text-align:center;font-size:56px;pointer-events:none','↻');
    g.onpointerdown=()=>{a=null;sum=0;t=Date.now()};
    g.onpointermove=e=>{if(!e.buttons)return;const r=g.getBoundingClientRect(),n=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);
      if(a!==null)sum+=Math.atan2(Math.sin(n-a),Math.cos(n-a));a=n;
      if(Math.abs(sum)>6.28){const took=Date.now()-t;if(Math.sign(sum)!==dir)$('gh').append(' Wrong way!');else if(took>650&&took<1400){point(1);if(score%3===0){dir=-dir;arrow.textContent=dir>0?'↻':'↺'}}else $('gh').append(took<650?' Too fast!':' Too slow!');sum=0;t=Date.now()}}}
  if(id==='flick'){let from,hungry=0;const pets=[0,1].map(k=>({x:k*50,v:k?-1.5:2,y:6+k*26,e:add('div',`position:absolute;top:${6+k*26}%;width:27%;pointer-events:none`,duck(k,HATS[S.hat]))}));
    const heart=add('div','position:absolute;pointer-events:none;font-size:36px','💗');
    add('div','position:absolute;bottom:3%;left:44%;font-size:53px;pointer-events:none','🍞');
    every(()=>{pets.forEach(q=>{q.x+=q.v;if(q.x>80||q.x<0)q.v=-q.v;q.e.style.left=q.x+'%';q.e.firstChild.style.transform=q.v<0?'scaleX(-1)':''});heart.style.left=pets[hungry].x+13+'%';heart.style.top=pets[hungry].y-4+'%'},30);
    g.onpointerdown=e=>from=e;
    g.onpointerup=e=>{if(!from||from.clientY-e.clientY<30)return;const tx=50+(e.clientX-from.clientX)/g.clientWidth*250,ty=85-(from.clientY-e.clientY)/g.clientHeight*220;from=null;
      const c=add('div','position:absolute;left:47%;top:85%;font-size:30px;transition:.45s ease-out;pointer-events:none','🟤');c.offsetWidth;c.style.left=tx-3+'%';c.style.top=ty+'%';
      setTimeout(()=>{c.remove();const k=pets.findIndex(q=>Math.abs(tx-q.x-10)<13&&Math.abs(ty-q.y-9)<13);if(k<0||!playing)return;point(k===hungry?3:1);hungry=Math.random()*2|0;pets[k].e.animate([{transform:'none'},{transform:'translateY(-18px) rotate(12deg)'},{transform:'none'}],400)},450)}}
  if(id==='odd'){const round=()=>{g.textContent='';const n=12,box=add('div','display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px'),kind=Math.random()*3|0,odd=Math.random()*n|0,how=Math.random()*4|0;
    for(let k=0;k<n;k++){const o=k===odd,b=document.createElement('button');b.className='cell';b.innerHTML=duck(o&&how===0?(kind+1)%3:kind,o&&how===1?'#e0452f':'',o&&how===2);
      if(o&&how===2)b.firstChild.insertAdjacentHTML('beforeend','<text x="74" y="22" font-size="26" font-weight="800" fill="#335">zZ</text>');
      if(o&&how===3)b.firstChild.insertAdjacentHTML('beforeend','<path d="M35 30h22v14H35zm27 0h22v14H62zm-5 5h5" fill="#111" stroke="#111" stroke-width="3"/>');
      b.onclick=()=>{if(o){boom(b,['✨','⭐'],10);point(1);round()}else point(-1)};box.append(b)}};round()}
  if(id==='beat'){const ducks=[];[0,1,2].forEach(l=>{add('div',`position:absolute;left:${l*33.3+5}%;bottom:16%;width:23%;height:84px;border:4px dashed #5b4034;border-radius:50%;text-align:center;font-size:61px;line-height:76px`,'🪷');
      add('div',`position:absolute;top:0;bottom:0;left:${l*33.3}%;width:33.3%;z-index:2`).onpointerdown=()=>{const pad=g.clientHeight*.84-42,off=d=>Math.abs(d.e.offsetTop+d.e.offsetHeight/2-pad);
        const d=ducks.filter(d=>d.l===l&&d.e.isConnected&&off(d)<75).sort((a,b)=>off(a)-off(b))[0];if(d){d.e.remove();point((off(d)<28?3:1)*(d.gold?2:1))}else point(-1)}});
    every(()=>{const l=Math.random()*3|0,gold=Math.random()<.15,t=left>15?2.4:1.9,e=add('div',`position:absolute;left:${l*33.3+8}%;top:0;width:25%;pointer-events:none;animation:drop ${t}s linear forwards;${gold?'filter:drop-shadow(0 0 9px gold)':''}`,duck(l,''));ducks.push({l,e,gold});setTimeout(()=>{if(e.isConnected&&playing)point(-3);e.remove()},t*1000)},800)}
  if(id==='match'||id==='cloud'){const set=(id==='match'?'🏮⭐🌙🍀🐟🌸🍄🐌':'🧢👒🎩👑🍞🍓🥨🌽🥐🍒').match(/./gu),deal=()=>{g.textContent='';const box=add('div','display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px');let open=[],found=0;
      set.flatMap(x=>[x,x]).sort(()=>Math.random()-.5).forEach(x=>{const b=document.createElement('button');b.className='cell';b.textContent='?';b.dataset.v=x;box.append(b);
        b.onclick=()=>{if(open.length>1||b.textContent!=='?')return;b.textContent=x;flip(b);open.push(b);if(open.length<2)return;
          if(open[0].textContent===x){open.forEach(o=>{o.classList.add('hit');boom(o,['✨','⭐','💛'],8)});open=[];point(1);if(++found===set.length)setTimeout(()=>playing&&deal(),400)}else setTimeout(()=>{open.forEach(o=>{o.textContent='?';flip(o)});open=[]},600)}})};deal()}
  if(id==='drop'){const PAY=[50,0,10,2,0,2,10,0,50];let chips=5,lucky=4;const balls=[];
    const hud=add('div','position:absolute;top:2px;left:0;right:0;text-align:center;font-size:22px;color:#ffe27a');const show=()=>hud.textContent='🪙'.repeat(chips)+` ${chips} left`;show();
    const cups=PAY.map((v,i)=>{const c=add('div',`position:absolute;bottom:0;left:${i*11.11}%;width:11.11%`,`${v}×`);c.className='cup'+(v>=50?' big':v?'':' nil');return c});
    const light=()=>cups.forEach((c,i)=>c.classList.toggle('lucky',i===lucky));light();
    for(let r=0;r<7;r++)for(let c=0;c<9+(r%2?-1:0);c++)add('i',`left:${(c+.5+(r%2)/2)*11.11}%;top:${22+r*9}%`).className='peg';
    PAY.forEach((_,i)=>{const b=add('button',`position:absolute;top:9%;left:${i*11.11+.4}%;width:10.3%;height:38px;min-width:0;min-height:0;padding:0;font-size:18px`,'▼');b.className='slot';
      b.onpointerdown=()=>{if(!chips)return;chips--;show();balls.push({x:(i+.5)*11.11,r:0,e:add('div',`left:${(i+.5)*11.11}%;top:15%`)});const q=balls[balls.length-1];q.gold=Math.random()<.12;q.e.className=q.gold?'chip gold':'chip'}});
    every(()=>{for(const q of [...balls]){if(q.r<8){q.x=Math.max(5.5,Math.min(94.5,q.x+(Math.random()<.5?-5.55:5.55)));q.e.style.left=q.x+'%';q.e.style.top=20+q.r*9+'%';q.r++;continue}
        balls.splice(balls.indexOf(q),1);q.e.remove();const k=Math.min(8,q.x/11.11|0),win=PAY[k]*(k===lucky?3:1)*(q.gold?5:1);point(win);
        if(PAY[k]>=50){point(S.pot||20);S.pot=20}else S.pot=Math.min(100,(S.pot||20)+3);if(win>=10){const j=add('div','',`${win>=50?'JACKPOT':'BIG WIN'}<br>+${win}`);j.className='jackpot';boom(j,['🪙','⭐','💰','✨'],win>=50?45:20);setTimeout(()=>j.remove(),1300)}
        lucky=Math.random()*9|0;light();if(!chips&&!balls.length)setTimeout(()=>endGame(),1400)}},170)}
  const at=e=>{const q=g.getBoundingClientRect();return[(e.clientX-q.left)/q.width*100,(e.clientY-q.top)/q.height*100]};
  const spot=(x,y,t,size=48)=>add('div',`position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);font-size:${size}px;pointer-events:none`,t);
  if(id==='stack'){let px=30,x=0,v=2,n=0;const bar=(l,b)=>add('div',`position:absolute;left:${l}%;bottom:${b*8}%;width:36%;height:8%`,feather(['#ff9fbd','#8fcdf5','#fff','#ffd86b'][b%4]));every(()=>{const w=add('span',`top:${Math.random()*80}%`);w.className='wisp';setTimeout(()=>w.remove(),2400)},420);
    bar(px,0);let cur=bar(0,1);every(()=>{x+=v*(1+n*.15);if(x>64||x<0)v=-v;cur.style.left=x+'%'},25);
    g.onpointerdown=()=>{if(Math.abs(x-px)<18){point(1);px=x;n++}else{point(-1);cur.remove()}if(n>8){g.textContent='';n=0;bar(px,0)}cur=bar(x,n+1)}}
  if(id==='hop'){const next=()=>{g.textContent='';const good=Math.random()*9|0,bad=(good+1+(Math.random()*8|0))%9;for(let n=0;n<9;n++){const b=add('button',`left:${n%3*33+7}%;top:${(n/3|0)*31+8}%;width:64px;height:64px`,n===good?'💧':n===bad?'🐸':'🪷');b.onpointerdown=()=>{point(n===good?1:n===bad?-3:-1);next()}}};next();every(next,950)}
  if(id==='tie'){let d,from,flip;const next=()=>{g.textContent='';d=Math.random()*4|0;flip=Math.random()<.3;if(flip)spot(50,90,'🔄 Go opposite!',24);spot(50,30,'🌿',90);spot(50,70,['➡️','⬇️','⬅️','⬆️'][d],60)};next();
    g.onpointerdown=e=>from=e;g.onpointerup=e=>{if(!from)return;const x=e.clientX-from.clientX,y=e.clientY-from.clientY;from=null;if(Math.hypot(x,y)<30)return;const got=Math.abs(x)>Math.abs(y)?(x>0?0:2):(y>0?1:3);point(got===(flip?(d+2)%4:d)?1:-1);next()}}
  if(id==='sketch'){let dots;const next=()=>{g.textContent='';const k=3+(Math.random()*4|0),r=k%2?k*2:k;dots=Array.from({length:18},(_,n)=>{const a=n/12*6.283,w=30+8*Math.cos(a*k),x=50+w*Math.cos(a),y=50+w*Math.sin(a);return{x,y,e:spot(x,y,'⚪',18)}});dots[0].e.textContent='🟡'};next();
    g.onpointermove=e=>{if(!e.buttons)return;const[x,y]=at(e);const q=dots[0];if(q&&Math.hypot(q.x-x,q.y-y)<8){q.e.textContent='🟢';dots.shift();if(dots[0])dots[0].e.textContent='🟡';else{point(1);next()}}}}
  if(id==='towel'){const next=()=>{g.textContent='';const N=Math.min(7,5+(score/5|0));let want=N;Array.from({length:N},(_,k)=>k+1).sort(()=>Math.random()-.5).forEach((w,n)=>{const b=add('button',`left:${50-(20+w*11)/2}%;top:${n*100/N+1}%;width:${20+w*11}%;height:${100/N-3}%;min-height:0`,'🧺');b.onclick=()=>{if(w!==want)return point(-1);want--;b.remove();point(1);if(!want)next()}})};next()}
  if(id==='ferry'){let x=50,y=90,held=false;const boat=spot(x,y,'⛵',34),move=()=>{boat.style.left=x+'%';boat.style.top=y+'%'};
    const naps=[18,32,46,60,74].map((ny,n)=>({y:ny,x:n*23,v:.8+n%3*.45,e:spot(0,ny,'🦆',34)}));
    g.onpointerdown=e=>{const[a,b]=at(e);held=Math.hypot(a-x,b-y)<14};g.onpointerup=()=>held=false;
    g.onpointermove=e=>{if(held){[x,y]=at(e);move();if(y<9){point(1);held=false;x=50;y=90;move()}}};
    every(()=>naps.forEach(q=>{q.x=(q.x+q.v)%100;q.e.style.left=q.x+'%';if(Math.hypot(q.x-x,q.y-y)<9){point(-1);held=false;x=50;y=90;move()}}),30);
    let w=null,T=0;every(()=>{T++;if(!w){if(Math.random()<.012)w={x:-14,b:28+Math.random()*40,e:add('div','position:absolute;width:17%;pointer-events:none',duck(2,'#e0452f'))};return}
      w.x+=.7;const wy=w.b+Math.sin(T/14)*20;w.e.style.left=w.x+'%';w.e.style.top=wy-6+'%';if(Math.hypot(w.x+8-x,wy-y)<11){point(-1);held=false;x=50;y=90;move()}if(w.x>105){w.e.remove();w=null}},30);
    every(()=>{const k=add('span',`left:${x}%;top:${y+4}%`);k.className='wake';setTimeout(()=>k.remove(),900)},200);
    const logs=[36,58].map((ly,n)=>({y:ly,x:n*55,e:spot(0,ly,'🪵',34)}));every(()=>logs.forEach(q=>{q.x=(q.x+100.6)%101;q.e.style.left=q.x+'%';if(Math.hypot(q.x-x,q.y-y)<9){point(-1);held=false;x=50;y=90;move()}}),30)}
  MORE[id]?.({g,add,every,point});
  endGame=()=>{if(!playing)return;playing=false;$('modal').classList.remove('playing');timers.forEach(clearInterval);g.onpointerdown=g.onpointermove=g.onpointerup=null;g.textContent='';$('modal').style.display='none';
    const coins=Math.round(score*pay*TIERS[S.tier].x*(1+.25*(L-1))*(PROD.some(n=>S.pos[n]!==null)?1:0)),down=Math.min(5,score/6|0);S.p+=coins;S.earn[S.tier]=(S.earn[S.tier]||0)+coins;S.weed+=Math.ceil(score/4);S.down+=down;track('game',{game:id,score});if(id==='stir'&&score>=10)boost(5);
    $('note').textContent=`${name}: ${fmt(coins)} pebbles and ${down} golden down${id==='stir'&&score>=10?', plus a 5-minute boost':''}.`;S.games=(S.games||0)+1;S.best[id]=Math.max(S.best[id]||0,score);const goal=need(id,L),stars=Math.min(3,score*2/goal|0),up=stars>=2&&L<10&&L===(S.glv[id]||1);if(up)S.glv[id]=L+1;award(id,L,stars,score,goal);if(stars===3)S.weed+=5;draw();save();ask(name,`<div style="font-size:61px">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>Score ${score}, best combo ${best}<br><b>${up?'Level '+(L+1)+' unlocked!':L<10?'Score '+goal+' to level up.':'Top level!'}</b><br>${fmt(coins)} 🪨 and ${down} ✨${stars===3?' plus 5 🌿':''}<br><br>${btn('wait','Done')}`)};
}
let outside=false;
$('modal').addEventListener('pointerdown',e=>outside=e.target.id==='modal');
$('modal').addEventListener('click',e=>{if(!playing&&outside&&e.target.id==='modal')close_()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!playing)close_()});
