// art.js: The drawings: ducks, stations, decorations. Your artist starts here.
// ART: replace duck() and ST[i].art with your artist's images
const O='stroke="#5b4034" stroke-width="3.5" stroke-linejoin="round"';
const svg=b=>`<svg viewBox="0 0 100 100" aria-hidden="true">${b}</svg>`;
const HATS=['','#6fae5c','#e0646c','#6c8fd6','#a777c4'];
// name, body, head, bill, markings
const SP=[
['Mallard','#b9b0a6','#2f8a62','#ffd23f','<path d="M36 61q19 9 38 0" stroke="#fff" stroke-width="5" fill="none"/>'],
['Pekin','#fffaf0','#fffaf0','#ff9f43',''],
['Mandarin','#8a5a86','#f2a04e','#e8525a','<path d="M30 34q18-20 46-6" stroke="#fff" stroke-width="7" fill="none"/><path d="M28 45l18 4-20 8 22 0" fill="#e9772f"/>'],
['Wood duck','#b06a45','#27705c','#e8604c','<path d="M30 30q22-18 46-6M33 50q9 4 8 14" stroke="#fff" stroke-width="4" fill="none"/>'],
['Teal','#c8c3bb','#a5522f','#555','<ellipse cx="46" cy="37" rx="13" ry="9" fill="#2f9a78"/>'],
['Ruddy duck','#a54b30','#fff','#5aa9e6','<path d="M28 34q27-42 55 0z" fill="#333"/>'],
['Eider','#f7f5ee','#f7f5ee','#b7c46a','<path d="M29 27q27-25 52 0l-27 5z" fill="#333"/>'],
['Tufted duck','#4a4652','#4a4652','#9bb7cc','<path d="M45 14q-24-6-28 20" stroke="#4a4652" stroke-width="7" fill="none"/><ellipse cx="50" cy="72" rx="22" ry="10" fill="#fff"/>']];
const COST=[0,0,0,500,2500,6000,15000,40000];
const duck=(i,h,z)=>{const[,b,hd,bill,mark]=SP[i];const eye=x=>z?`<path d="M${x-5} 37q5 5 10 0" fill="none" ${O}/>`:`<circle cx="${x}" cy="37" r="6" fill="#fff"/><circle cx="${x+1}" cy="38" r="4" fill="#33231c"/><circle cx="${x+2}" cy="36" r="1.5" fill="#fff"/>`;
return svg(`<path d="M35 88v7m27-7v7" ${O}/><path d="M18 66L3 48q18-2 28 8z" fill="${b}" ${O}/><ellipse cx="48" cy="69" rx="35" ry="23" fill="${b}" ${O}/><circle cx="55" cy="39" r="29" fill="${hd}" ${O}/><path class="wing" d="M24 64q20-10 30 6-14 14-30-6z" fill="${b}" ${O}/>${mark}<g class="eye">${eye(47)}${eye(72)}</g><ellipse cx="60" cy="49" rx="12" ry="6" fill="${bill}" ${O}/><path d="M37 48h5m35 0h4" stroke="#ff8d8d" stroke-width="5" stroke-linecap="round"/><path d="M22 66q13 17 30 2" fill="none" ${O}/>${h?`<path d="M31 16q24-30 48 0z" fill="${h}" ${O}/>`:''}`)};
const ST=[
{n:'Soup cauldron',r:1.8,c:0,note:'Pond broth that tastes like a slow Sunday.',art:svg(`<path d="M35 28q-8-9 0-18m25 18q-8-9 0-18" fill="none" stroke="#fff" stroke-width="5"/><path d="M15 45h70q0 45-35 45T15 45z" fill="#8d8fa3" ${O}/><ellipse cx="50" cy="45" rx="37" ry="10" fill="#f6b85a" ${O}/>`)},
{n:'Chopping station',r:1.2,c:0,note:'Reed salad, chopped with great seriousness.',art:svg(`<rect x="10" y="48" width="80" height="34" rx="12" fill="#d9a066" ${O}/><path d="M25 58l30-32 12 10-27 27z" fill="#e8eef0" ${O}/><circle cx="70" cy="60" r="9" fill="#ff8c5a" ${O}/>`)},
{n:'Herb garden',r:4,c:2000,note:'Mint tea for ducks with cold feet.',art:svg(`<path d="M30 60V35m22 25V22m20 38V38" ${O}/><g fill="#72b865" ${O}><circle cx="30" cy="33" r="12"/><circle cx="52" cy="22" r="13"/><circle cx="72" cy="37" r="11"/></g><path d="M12 58h76l-8 30H20z" fill="#c98660" ${O}/>`)},
{n:'Waterwheel mill',r:9,c:8000,note:'Warm seed bread, still crackling.',art:svg(`<path d="M25 45l27-28 33 28v43H25z" fill="#f3d9a4" ${O}/><path d="M18 49l34-35 40 35" fill="none" stroke="#c4604f" stroke-width="9"/><circle cx="28" cy="70" r="22" fill="#b47b4e" ${O}/><path d="M28 48v44M6 70h44" ${O}/>`)},
{n:'Rest nest',r:0,c:0,art:svg(`<ellipse cx="50" cy="68" rx="44" ry="24" fill="#d9b36c" ${O}/><ellipse cx="50" cy="63" rx="30" ry="13" fill="#f6dfe6" ${O}/>`)},
{n:'Bouncy mushroom',r:0,c:0,art:svg(`<path d="M36 58h28l5 30H31z" fill="#fff1d6" ${O}/><path d="M7 64q4-38 43-38t43 38q-43 13-86 0z" fill="#ff7f73" ${O}/><g fill="#fff"><circle cx="30" cy="48" r="7"/><circle cx="57" cy="39" r="6"/><circle cx="73" cy="55" r="5"/></g>`)},
{n:'Duck coop',r:0,c:0,art:svg(`<path d="M18 45h64v43H18z" fill="#d9a066" ${O}/><path d="M7 50L50 12l43 38z" fill="#c4604f" ${O}/><path d="M37 88V66q13-15 26 0v22z" fill="#5b4034" ${O}/><ellipse cx="50" cy="86" rx="15" ry="6" fill="#e3bd6d" ${O}/>`)}];
const EXTRA=[
`<g fill="#fff6cf"><circle class="bub" cx="36" cy="45" r="5"/><circle class="bub" cx="60" cy="44" r="4" style="animation-delay:-.6s"/></g><path class="bub" d="M35 92q5-14 10 0m10 0q5-16 10 0" fill="#ff8a3d"/>`,
`<g ${O}><circle cx="20" cy="84" r="8" fill="#8fce6a"/><ellipse cx="82" cy="85" rx="12" ry="7" fill="#f2b33d"/></g>`,
`<g class="bub" fill="#ffb3c7" ${O}><circle cx="24" cy="50" r="6"/><circle cx="78" cy="52" r="6"/><circle cx="54" cy="47" r="6"/></g>`,
`<g class="wheel"><circle cx="28" cy="70" r="22" fill="#b47b4e" ${O}/><path d="M28 48v44M6 70h44M13 55l30 30m0-30L13 85" ${O}/></g><rect x="56" y="62" width="14" height="14" fill="#9fd8ee" ${O}/>`];
ST.forEach((t,i)=>t.art=t.art.replace('aria-hidden="true">','aria-hidden="true"><ellipse cx="50" cy="90" rx="45" ry="9" fill="#0003"/>').replace('</svg>',(EXTRA[i]||'')+'</svg>'));
