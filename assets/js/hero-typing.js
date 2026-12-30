/* Typewriter effect for the rotating phrases in the hero headline (index-typing-hero.html).
   hero-dots-themes.js decides when the phrase changes and moves the dots at that moment. This script watches for that change:
   the old phrase is deleted while the dots leave, and the new one is typed while they form its diagram. */
(()=>{
const TYPE=58,ERASE=20,PAUSE=110,FIRST=700;   /* milliseconds: per letter typed, per letter deleted, before typing, before the first phrase */
const rot=document.querySelector('.hx-rot');
if(!rot||matchMedia('(prefers-reduced-motion: reduce)').matches)return;      /* without animations the headline stays as it is */
const line=document.createElement('i'),done=document.createElement('b'),caret=document.createElement('span'),rest=document.createElement('s');
line.className='hx-type';caret.className='hx-caret';line.append(done,caret,rest);
const current=()=>rot.querySelector('.hx-on').textContent;
let text=current(),n=0,timer=0;
const show=()=>{done.textContent=text.slice(0,n);rest.textContent=text.slice(n)};
const later=(f,ms)=>{clearTimeout(timer);timer=setTimeout(f,ms)};
const type=()=>{
 if(n>=text.length){line.classList.add('rest');return}
 line.classList.remove('rest');n++;show();
 later(type,text[n-1]===' '?TYPE*1.5:TYPE*(.7+Math.random()*.6))};      /* a little uneven, like a person typing */
const erase=next=>{
 line.classList.remove('rest');
 if(n>0){n--;show();later(()=>erase(next),ERASE)}
 else{text=next;show();later(type,PAUSE)}};
rot.append(line);rot.classList.add('hx-typing');show();later(type,FIRST);
let shown=text;
new MutationObserver(()=>{const next=current();if(next!==shown){shown=next;erase(next)}}).observe(rot,{subtree:true,attributes:true,attributeFilter:['class']});
})();
