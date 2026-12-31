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
stack:['Feather Stack','Tap to drop each cushion on the one below.',150,15],
hop:['Lilypad Hop','Tap the dewdrop pad. Never the frog.',40,8],
tie:['Herb Bundle Tie','Swipe the way the arrow points.',80,8],
sketch:['Driftwood Sketch','Trace the dots in order, starting at yellow.',400,15],
towel:['Sauna Towel Fold','Tap towels from widest to narrowest.',60,8],
cloud:['Reflection Memory','Match the pairs of hats and snacks.',200,15],
ferry:['Moonbeam Ferry','Drag the boat to the top without bumping a sleeping duck.',500,30]};
function ask(t,h){$('gh').innerHTML=`<b>${t}</b><br>${h}`;$('game').style.display='none';$('modal').style.display='grid'}
let peek=null;
const close_=()=>{peek=null;$('modal').style.display='none'};
function info(i){if(i<0)return;const t=ST[i];peek=i;
  ask(t.n,(isProd(i)?`Level ${S.lv[i]}${badge(i)}<br>${rate(i).toFixed(1)} 🪨 per second${near(i)?' with neighbor bonus':''}<br>${working().includes(i)?'Duck working':'Paused, waiting for a duck'}`:i===6?nests():'A spot for off-shift ducks')+`<br><br>${btn('l-open','Looks',`data-i="${i}"`)} ${btn('place','Move',`data-i="${i}"`)} ${btn('remove','Put away',`data-i="${i}"`)} ${isProd(i)?btn('up','Upgrade '+fmt(cost(i)),`class="go" data-i="${i}" data-need="p:${cost(i)}"`):''} ${btn('wait','Close')}`);top_()}
function startGame(id){
  const L=S.glv[id]||1,[name,help,pay,mins]=GAMES[id],g=$('game'),timers=[],every=(f,ms)=>timers.push(setInterval(f,ms===1000?ms:ms/(1+.12*(L-1))));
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
  if(id==='odd'){const round=()=>{g.textContent='';const box=add('div','display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px'),sp=Math.random()*3|0,N=score>8?24:score>4?20:16,odd=Math.random()*N|0,how=Math.random()*3|0;
    for(let n=0;n<N;n++){const o=n===odd,b=document.createElement('button');b.className='cell';b.innerHTML=duck(sp,o&&how===1?'#6c8fd6':'',o&&how===0);
      if(o&&how===2)b.firstChild.style.transform='scaleX(-1)';b.onclick=()=>{point(o?1:-1);if(o)round()};box.append(b)}};round()}
  if(id==='beat'){const ducks=[];[0,1,2].forEach(l=>{add('div',`position:absolute;left:${l*33.3+5}%;bottom:4%;width:23%;height:84px;border:4px dashed #5b4034;border-radius:50%;text-align:center;font-size:61px;line-height:76px`,'🪷');
      add('div',`position:absolute;top:0;bottom:0;left:${l*33.3}%;width:33.3%;z-index:2`).onpointerdown=()=>{const pad=g.clientHeight*.96-42,off=d=>Math.abs(d.e.offsetTop+d.e.offsetHeight/2-pad);
        const d=ducks.filter(d=>d.l===l&&d.e.isConnected&&off(d)<75).sort((a,b)=>off(a)-off(b))[0];if(d){d.e.remove();point((off(d)<28?3:1)*(d.gold?2:1))}}});
    every(()=>{const l=Math.random()*3|0,gold=Math.random()<.15,t=left>15?2.4:1.9,e=add('div',`position:absolute;left:${l*33.3+8}%;top:0;width:25%;pointer-events:none;animation:drop ${t}s linear forwards;${gold?'filter:drop-shadow(0 0 9px gold)':''}`,duck(l,''));ducks.push({l,e,gold});setTimeout(()=>e.remove(),t*1000)},800)}
  if(id==='match'||id==='cloud'){const set=(id==='match'?'🏮⭐🌙🍀🐟🌸🍄🐌':'🧢👒🎩👑🍞🍓🥨🌽🥐🍒').match(/./gu),deal=()=>{g.textContent='';const box=add('div','display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px');let open=[],found=0;
      set.flatMap(x=>[x,x]).sort(()=>Math.random()-.5).forEach(x=>{const b=document.createElement('button');b.className='cell';b.textContent='?';box.append(b);
        b.onclick=()=>{if(open.length>1||b.textContent!=='?')return;b.textContent=x;open.push(b);if(open.length<2)return;
          if(open[0].textContent===x){open=[];point(1);if(++found===set.length)setTimeout(()=>playing&&deal(),400)}else setTimeout(()=>{open.forEach(o=>o.textContent='?');open=[]},600)}})};deal()}
  if(id==='drop'){[1,2,5,2,1].forEach((v,i)=>add('div',`position:absolute;bottom:0;left:${i*20}%;width:20%;border:2px solid;text-align:center`,v));
    for(let r=0;r<5;r++)for(let c=0;c<6;c++)add('div',`position:absolute;top:${18+r*13}%;left:${c*19+(r%2)*9}%`,'🪷');
    let busy=false,lucky=2;const star=add('div','position:absolute;bottom:24px;left:40%;width:20%;text-align:center;pointer-events:none','⭐×2');g.onpointerdown=e=>{if(busy)return;busy=true;const q=g.getBoundingClientRect();let x=(e.clientX-q.left)/q.width*100,y=5;
      const ball=add('div','position:absolute;transition:.2s linear','🪨');
      every(()=>{if(!ball.isConnected)return;y+=13;x=Math.max(2,Math.min(92,x+(Math.random()<.5?-9:9)));ball.style.left=x+'%';ball.style.top=Math.min(y,88)+'%';
        if(y>=88){ball.remove();busy=false;const k=Math.min(4,x/20|0);point([1,2,5,2,1][k]*(k===lucky?2:1));lucky=Math.random()*5|0;star.style.left=lucky*20+'%'}},200)}}
  const at=e=>{const q=g.getBoundingClientRect();return[(e.clientX-q.left)/q.width*100,(e.clientY-q.top)/q.height*100]};
  const spot=(x,y,t,size=48)=>add('div',`position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);font-size:${size}px;pointer-events:none`,t);
  if(id==='stack'){let px=30,x=0,v=2,n=0;const bar=(l,b)=>add('div',`position:absolute;left:${l}%;bottom:${b*8}%;width:36%;height:8%;background:#f6c1cf;border:2px solid #5b4034;border-radius:12px`);
    bar(px,0);let cur=bar(0,1);every(()=>{x+=v*(1+n*.15);if(x>64||x<0)v=-v;cur.style.left=x+'%'},25);
    g.onpointerdown=()=>{if(Math.abs(x-px)<18){point(1);px=x;n++}else{point(-1);cur.remove()}if(n>8){g.textContent='';n=0;bar(px,0)}cur=bar(x,n+1)}}
  if(id==='hop'){const next=()=>{g.textContent='';const good=Math.random()*9|0,bad=(good+1+(Math.random()*8|0))%9;for(let n=0;n<9;n++){const b=add('button',`left:${n%3*33+7}%;top:${(n/3|0)*31+8}%;width:64px;height:64px`,n===good?'💧':n===bad?'🐸':'🪷');b.onpointerdown=()=>{point(n===good?1:n===bad?-3:-1);next()}}};next();every(next,950)}
  if(id==='tie'){let d,from,flip;const next=()=>{g.textContent='';d=Math.random()*4|0;flip=Math.random()<.3;if(flip)spot(50,90,'🔄 Go opposite!',24);spot(50,30,'🌿',90);spot(50,70,['➡️','⬇️','⬅️','⬆️'][d],60)};next();
    g.onpointerdown=e=>from=e;g.onpointerup=e=>{if(!from)return;const x=e.clientX-from.clientX,y=e.clientY-from.clientY;from=null;if(Math.hypot(x,y)<30)return;const got=Math.abs(x)>Math.abs(y)?(x>0?0:2):(y>0?1:3);point(got===(flip?(d+2)%4:d)?1:-1);next()}}
  if(id==='sketch'){let dots;const next=()=>{g.textContent='';const k=3+(Math.random()*4|0),r=k%2?k*2:k;dots=Array.from({length:12},(_,n)=>{const a=n/12*6.283,w=30+8*Math.cos(a*k),x=50+w*Math.cos(a),y=50+w*Math.sin(a);return{x,y,e:spot(x,y,'⚪',18)}});dots[0].e.textContent='🟡'};next();
    g.onpointermove=e=>{if(!e.buttons)return;const[x,y]=at(e);const q=dots[0];if(q&&Math.hypot(q.x-x,q.y-y)<8){q.e.textContent='🟢';dots.shift();if(dots[0])dots[0].e.textContent='🟡';else{point(1);next()}}}}
  if(id==='towel'){const next=()=>{g.textContent='';const N=Math.min(7,5+(score/5|0));let want=N;Array.from({length:N},(_,k)=>k+1).sort(()=>Math.random()-.5).forEach((w,n)=>{const b=add('button',`left:${50-(20+w*11)/2}%;top:${n*100/N+1}%;width:${20+w*11}%;height:${100/N-3}%;min-height:0`,'🧺');b.onclick=()=>{if(w!==want)return point(-1);want--;b.remove();point(1);if(!want)next()}})};next()}
  if(id==='ferry'){let x=50,y=90,held=false;const boat=spot(x,y,'⛵',34),move=()=>{boat.style.left=x+'%';boat.style.top=y+'%'};
    const naps=[18,32,46,60,74].map((ny,n)=>({y:ny,x:n*23,v:.8+n%3*.45,e:spot(0,ny,'🦆',34)}));
    g.onpointerdown=e=>{const[a,b]=at(e);held=Math.hypot(a-x,b-y)<14};g.onpointerup=()=>held=false;
    g.onpointermove=e=>{if(held){[x,y]=at(e);move();if(y<9){point(1);held=false;x=50;y=90;move()}}};
    every(()=>naps.forEach(q=>{q.x=(q.x+q.v)%100;q.e.style.left=q.x+'%';if(Math.hypot(q.x-x,q.y-y)<9){point(-1);held=false;x=50;y=90;move()}}),30)}
  endGame=()=>{if(!playing)return;playing=false;$('modal').classList.remove('playing');timers.forEach(clearInterval);g.onpointerdown=g.onpointermove=g.onpointerup=null;g.textContent='';$('modal').style.display='none';
    const coins=Math.round(score*pay*TIERS[S.tier].x*(1+.25*(L-1))),down=Math.min(5,score/6|0);S.p+=coins;S.earn[S.tier]=(S.earn[S.tier]||0)+coins;S.weed+=Math.ceil(score/4);S.down+=down;track('game',{game:id,score});if(id==='stir'&&score>=10)boost(5);
    $('note').textContent=`${name}: ${coins} pebbles and ${down} golden down${id==='stir'&&score>=10?', plus a 5-minute boost':''}.`;const goal=need(id,L),stars=Math.min(3,score*2/goal|0),up=stars>=2&&L<5;if(up)S.glv[id]=L+1;if(stars===3)S.weed+=5;draw();save();ask(name,`<div style="font-size:61px">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>Score ${score}, best combo ${best}<br><b>${up?'Level '+(L+1)+' unlocked!':L<5?'Score '+goal+' to level up.':'Top level!'}</b><br>${coins} 🪨 and ${down} ✨${stars===3?' plus 5 🌿':''}<br><br>${btn('wait','Done')}`)};
}
let outside=false;
$('modal').addEventListener('pointerdown',e=>outside=e.target.id==='modal');
$('modal').addEventListener('click',e=>{if(!playing&&outside&&e.target.id==='modal')close_()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!playing)close_()});
