// hold.js: Press and hold to keep upgrading.
// HOLD: keep pressing an upgrade button to keep upgrading
let held=null,didHold=false;
function release(){if(!held)return;clearTimeout(held.wait);clearInterval(held.run);held=null;if(didHold){setTimeout(()=>didHold=false,400);save();draw();if(peek!==null)info(peek);track('up')}}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a=up]');release();didHold=false;if(!b||b.disabled)return;const i=+b.dataset.i;held={};
  held.wait=setTimeout(()=>{held.run=setInterval(()=>{if(!b.isConnected||S.p<cost(i))return release();didHold=true;S.p-=cost(i);S.lv[i]++;b.textContent=`Lv ${S.lv[i]} · ${fmt(cost(i))}`;b.dataset.need='p:'+cost(i);blip(600+S.lv[i]%12*40);top_()},110)},350);
  b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release)},true);
for(const n of ['pointerup','pointercancel','blur','contextmenu'])window.addEventListener(n,release);
document.addEventListener('visibilitychange',release);
// the tap that ends a hold must not buy one more
window.addEventListener('click',e=>{if(didHold){didHold=false;e.stopImmediatePropagation()}},true);
