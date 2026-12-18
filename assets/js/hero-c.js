/* Hero version C: header, reveal, counters, form message, rotating phrase (subset of main.js) */
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
/* ---- reveal + play ---- */
const countUp=el=>{const to=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'';if(reduce){return}const t0=performance.now(),dur=1200;const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=pre+Math.round(to*e)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const play=el=>{el.classList.add('in');$$('[data-count]',el).forEach(countUp);$$('circle.ar[data-pct]',el).forEach(c=>c.style.strokeDasharray=c.dataset.pct+' 100')};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');if(t.hasAttribute('data-play'))play(t);io.unobserve(t)}}),{rootMargin:'0px 0px -12% 0px',threshold:.15});
$$('.rv,[data-play]').forEach(el=>{if(reduce){el.classList.add('in');if(el.hasAttribute('data-play'))play(el)}else io.observe(el)});

/* ---- header ---- */
const hdr=$('#hdr');const onScroll=()=>hdr.classList.toggle('stuck',scrollY>24);addEventListener('scroll',onScroll,{passive:true});onScroll();
const mb=$('#menuBtn'),mn=$('#mnav');
const setMenu=o=>{mn.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');mb.innerHTML=ic(o?'close':'menu')};
mb.addEventListener('click',()=>setMenu(!mn.classList.contains('open')));
$$('a',mn).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('open')){setMenu(false);mb.focus()}});
const spy=$$('[data-spy]');const sects=spy.map(a=>document.getElementById(a.dataset.spy));
const spyIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){spy.forEach(a=>a.removeAttribute('aria-current'));const a=spy.find(a=>a.dataset.spy===e.target.id);if(a)a.setAttribute('aria-current','page')}}),{rootMargin:'-45% 0px -50% 0px'});
sects.forEach(s=>s&&spyIO.observe(s));

/* ---- forms ---- */
$$('[data-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const v=$('input',f).value.trim();const m=f.querySelector('.msg')||f.nextElementSibling;m.textContent=v?`Thanks. This prototype isn't connected yet, so no assessment was started for “${v}”.`:'Enter a company name to start.'}));

/* ---- hero rotating phrase ---- */
const rot=$('#rot'),ph=$$('.rotc>span',rot);let ri=0;
const fit=()=>{rot.style.setProperty('--pw',ph[ri].offsetWidth+'px')};fit();
/* Figma timing: sparks fade out (.2s), phrase column slides up (.5s ease-in-out), sparks move to the new edges and pop back in */
if(!reduce)setInterval(()=>{rot.classList.remove('pop');rot.classList.add('hide');
 setTimeout(()=>{const a=ph[ri];a.classList.remove('on');a.classList.add('gone');ri=(ri+1)%ph.length;const b=ph[ri];b.classList.remove('gone');void b.offsetWidth;b.classList.add('on');fit();
  setTimeout(()=>{a.classList.add('nt');a.classList.remove('gone');void a.offsetWidth;a.classList.remove('nt')},550)},200);
 setTimeout(()=>{rot.classList.remove('hide');void rot.offsetWidth;rot.classList.add('pop')},700)},3000);
document.fonts&&document.fonts.ready.then(fit);
}
