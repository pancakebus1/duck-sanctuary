// artlooks.js: Game levels and art-inspired themes.
// ARTLOOKS: game levels and art-inspired themes (public-domain inspiration or original designs only)
S.glv=S.glv||{};S.dk=S.dk||'';
const TARGET={ripple:18,beat:30,flick:12,stir:8,match:6,odd:10,drop:40,stack:8,hop:12,tie:12,sketch:4,towel:12,cloud:6,ferry:3};
const need=(id,L)=>Math.ceil(TARGET[id]*(1+.2*(L-1)));
const MOTIF={};
const ringAt=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="14 7" opacity=".8"/>`;
const blob=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f((i*97+31)%400,(i*53)%180,i)).join('');
[['swirl','Starry swirls','#111c55','#3b59a8','#24316a','#151d45','hue-rotate(195deg) saturate(1.7)',ringAt(70,90,34,'#ffe27a')+ringAt(70,90,17,'#fff')+ringAt(200,60,46,'#9fc4ff')+ringAt(200,60,24,'#ffe27a')+ringAt(330,160,22,'#fff')],
['wave','Great wave','#f3e6c8','#d8e6e2','#3f6f9e','#1f4773','hue-rotate(180deg) saturate(1.2)','<path d="M0 700q60-110 140-70-50 0-40 45 60-30 120 20t180-30v135H0z" fill="#2a5a8c"/><path d="M0 700q60-110 140-70M130 655l8-14m-30 6l2-15m46 40l14-6" stroke="#fff" stroke-width="7" fill="none"/>'],
['lily','Water lilies','#b9d4ea','#d8c7e8','#8fb89a','#5f8f86','saturate(.8) hue-rotate(40deg)',many(14,(x,y)=>blob(x,640+y*.8,30,9,'#6fa57ecc')+blob(x+8,634+y*.8,7,5,'#f4a9c4'))],
['gilt','Golden mosaic','#6b4a12','#e8c25a','#b8862b','#8a5f18','sepia(1) saturate(3)',many(46,(x,y,i)=>`<rect x="${x}" y="${i%2?y:620+y}" width="${6+i%4*3}" height="${6+i%4*3}" fill="${['#ffe58a','#fff6cf','#2f6b5a','#a83b2b'][i%4]}" opacity=".8"/>`)],
['bloom','Desert bloom','#8fc3e8','#ffd9b8','#d98a63','#a85a45','saturate(1.5) hue-rotate(-20deg)',[0,72,144,216,288].map(a=>`<ellipse cx="62" cy="62" rx="20" ry="44" fill="#fff4ec" stroke="#e79a8c" stroke-width="3" transform="rotate(${a} 62 100)"/>`).join('')+blob(62,100,17,17,'#f2b53a')],
['stencil','Street stencil','#b9bcc0','#d9d6d0','#7d7f86','#4c4e55','grayscale(1) contrast(1.6)','<path d="M0 660h400M0 705h400M0 750h400M60 660v45M190 660v45M320 660v45M125 705v45M255 705v45" stroke="#0003" stroke-width="3"/>'+many(30,(x,y)=>blob(x,620+y,3,3,'#e0453a'))]
].forEach(([id,n,top,low,far,near,f,m])=>{BG[id]=[0,top,low,far,near];MOTIF[id]=m;STYLE[id]=[n,'shell',3,f,`<g transform="translate(62 2) scale(.09 .06)">${m}</g>`+blob(84,16,9,9,far)+blob(84,16,4,4,low)];
  LOOKS.push(['bg',id,n+' background','shell',3],['dk','d'+id,n+' ducks','down',10]);
  document.head.insertAdjacentHTML('beforeend',`<style>#map[data-dk=d${id}] .duck svg{filter:${f}!important}</style>`)});
