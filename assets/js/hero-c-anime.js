/* Hero version C (anime.js globe): header, reveal, counters, form message, rotating phrase (subset of main.js) */
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
/* ---- globe: built and animated with anime.js v5 (no image assets) ----
   A real 3D wireframe sphere drawn into SVG: an outer mesh and an inner mesh turning in
   opposite directions, a particle halo, a dashed orbit ring and the rim. anime.js drives the
   rotation clock, the entrance, the particle twinkle, the node pings, the AI pill and the cards. */
const A=window.anime;
const hv=$('.hv');
const NS='http://www.w3.org/2000/svg';
const mk=(tag,attrs,parent)=>{const n=document.createElementNS(NS,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);if(parent)parent.appendChild(n);return n};
/* brand colours only: teal-600 #0da092 -> navy-500 #5670a2 -> navy-800 #001866 */
const C0=[13,160,146],C1=[86,112,162],C2=[0,24,102];
const mix=t=>{t=Math.max(0,Math.min(1,t));const [a,b,u]=t<.55?[C0,C1,t/.55]:[C1,C2,(t-.55)/.45];return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*u)).join(',')+')'};
/* evenly spread points on a sphere (Fibonacci lattice) */
const fib=n=>{const p=[],g=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),t=g*i;p.push([Math.cos(t)*r,y,Math.sin(t)*r])}return p};
/* join each point to its nearest neighbours: gives the triangulated mesh look */
const knn=(p,k)=>{const e=new Set,out=[];p.forEach((a,i)=>{p.map((b,j)=>[j,(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2]).filter(x=>x[0]!==i).sort((x,y)=>x[1]-y[1]).slice(0,k).forEach(([j])=>{const key=i<j?i+'-'+j:j+'-'+i;if(!e.has(key)){e.add(key);out.push([i,j])}})});return out};
const G={ry:0,s:0,reveal:0};          /* state animated by anime.js */
let draw=null;
if(hv){
 const host=$('.hv-g',hv);host.textContent='';
 const svg=mk('svg',{class:'g3d',viewBox:'0 0 520 520',width:520,height:520,'aria-hidden':'true',focusable:'false'},host);
 const defs=mk('defs',{},svg);
 const rg=mk('linearGradient',{id:'g3dRim',x1:'0',y1:'0',x2:'1',y2:'0'},defs);
 [['0','#0da092','.81'],['.55','#5670a2','.81'],['1','#001866','1']].forEach(([o,c,a])=>mk('stop',{offset:o,'stop-color':c,'stop-opacity':a},rg));
 const ring=mk('circle',{class:'g3d-ring',cx:260,cy:260,r:211,fill:'none',stroke:'#001866','stroke-opacity':.3,'stroke-width':1.6,'stroke-dasharray':'2.7 10.8'},svg);
 const gHalo=mk('g',{},svg),gIn=mk('g',{},svg),gOut=mk('g',{},svg),gPing=mk('g',{},svg);
 const rim=mk('circle',{cx:260,cy:260,r:182,fill:'none',stroke:'url(#g3dRim)','stroke-width':2},svg);
 const mesh=(n,k,R,g,w,nodeR)=>{const p=fib(n),e=knn(p,k);return{p,R,nodeR,
   lines:e.map(([a,b])=>({a,b,el:mk('line',{'stroke-width':w,'stroke-linecap':'round'},g)})),
   dots:p.map(()=>mk('circle',{r:0},g))}};
 const outer=mesh(150,4,178,gOut,1.2,3.2), inner=mesh(56,3,104,gIn,.8,2);
 /* halo: particles in a loose shell outside the sphere */
 const halo=Array.from({length:160},()=>{const u=Math.random()*2-1,t=Math.random()*Math.PI*2,r=Math.sqrt(1-u*u),R=196+Math.random()*58;
   return{v:[Math.cos(t)*r,u*.86,Math.sin(t)*r],R,size:.9+Math.random()*1.6,c:mix(Math.random()),tw:1,el:null}});
 halo.forEach(h=>{h.el=mk('circle',{fill:h.c},gHalo)});
 const TILT=-.38,ct=Math.cos(TILT),st=Math.sin(TILT);
 const proj=(v,R,a)=>{const ca=Math.cos(a),sa=Math.sin(a);let x=v[0]*ca+v[2]*sa,z=-v[0]*sa+v[2]*ca,y=v[1];const y2=y*ct-z*st,z2=y*st+z*ct;const f=1+z2*.08;return[260+x*R*G.s*f,260+y2*R*G.s*f,z2]};
 const paint=(m,a,front)=>{const P=m.p.map(v=>proj(v,m.R,a)),n=m.lines.length,shown=Math.floor(n*G.reveal);
   m.lines.forEach((l,i)=>{const p=P[l.a],q=P[l.b],z=(p[2]+q[2])/2,o=i<shown?(front?.08+.82*(z+1)/2:.05+.28*(z+1)/2):0;
     l.el.setAttribute('x1',p[0].toFixed(1));l.el.setAttribute('y1',p[1].toFixed(1));l.el.setAttribute('x2',q[0].toFixed(1));l.el.setAttribute('y2',q[1].toFixed(1));
     l.el.setAttribute('stroke',mix(((p[0]+q[0])/2-82)/356));l.el.setAttribute('stroke-opacity',o.toFixed(3))});
   m.dots.forEach((d,i)=>{const p=P[i],k=(p[2]+1)/2;d.setAttribute('cx',p[0].toFixed(1));d.setAttribute('cy',p[1].toFixed(1));
     d.setAttribute('r',(m.nodeR*(.45+.75*k)*G.s).toFixed(2));d.setAttribute('fill',k<.45?'#99aac9':mix((p[0]-82)/356));d.setAttribute('fill-opacity',((front?.25+.75*k:.2+.4*k)*Math.min(1,G.reveal*1.5)).toFixed(3))});
   return P};
 let lastOuter=[];
 draw=()=>{lastOuter=paint(outer,G.ry,true);paint(inner,-G.ry*1.4+.8,false);
   halo.forEach(h=>{const p=proj(h.v,h.R,-G.ry*.6),k=(p[2]+1)/2;h.el.setAttribute('cx',p[0].toFixed(1));h.el.setAttribute('cy',p[1].toFixed(1));
     h.el.setAttribute('r',(h.size*(.6+.6*k)).toFixed(2));h.el.setAttribute('fill-opacity',((.35+.65*k)*h.tw*G.s).toFixed(3))})};
 /* a ping: a ring that grows out of a random front-facing node */
 const ping=()=>{const front=lastOuter.map((p,i)=>[p,i]).filter(([p])=>p[2]>.45);if(!front.length)return;const [p]=front[Math.floor(Math.random()*front.length)];
   const c=mk('circle',{cx:p[0],cy:p[1],r:2,fill:'none',stroke:mix((p[0]-82)/356),'stroke-width':1.5},gPing);
   A.animate(c,{r:[2,16],strokeOpacity:[.9,0],duration:1400,ease:'outQuad',onComplete:()=>c.remove()})};
 hv._globe={ring,rim,halo,ping};
 G.s=1;G.reveal=1;draw();
}
if(A&&hv){hv.classList.add('ax');if(!reduce){G.s=0;G.reveal=0;draw&&draw();A.utils.set(['.hv-ai','.hv-c'],{opacity:0})}}
const globe=el=>{
 if(!A||!draw){$$('[data-count]',el).forEach(countUp);return}
 const {animate,createTimeline,createTimer,stagger,utils}=A,g=el._globe;
 if(reduce){G.s=1;G.reveal=1;draw();utils.set(['.hv-ai','.hv-c'],{opacity:1});return}
 /* rotation clock: one full turn every 48s, redraws the sphere every frame */
 animate(G,{ry:Math.PI*2,duration:48000,ease:'linear',loop:true,onUpdate:draw});
 /* entrance: sphere grows from the centre, then the mesh draws itself edge by edge */
 createTimeline()
  .add(G,{s:[0,1],duration:1400,ease:'outExpo'})
  .add(G,{reveal:[0,1],duration:1800,ease:'inOutQuad'},'-=1000')
  .add(g.rim,{opacity:[0,1],duration:800,ease:'outQuad'},'-=1600')
  .add('.hv-ai',{opacity:[0,1],scale:[0,1],duration:1100,ease:'outElastic(1,.55)'},'-=1200')
  .add('.hv-c',{opacity:[0,1],y:[24,0],scale:[.9,1],duration:900,ease:'outExpo',delay:stagger(140),onBegin:()=>$$('[data-count]',el).forEach(countUp)},'-=900');
 /* dashed orbit ring creeps round */
 animate(g.ring,{strokeDashoffset:[0,-135],duration:9000,ease:'linear',loop:true});
 /* particles twinkle, each on its own timing */
 animate(g.halo,{tw:[1,.25],duration:()=>utils.random(1400,3200),delay:()=>utils.random(0,3000),ease:'inOutSine',loop:true,alternate:true});
 /* nodes ping now and then */
 createTimer({duration:700,loop:true,delay:2600,onLoop:()=>g.ping()});
 /* AI Plan breathes */
 animate('.hv-ai',{scale:[1,1.06],duration:2200,delay:2800,ease:'inOutSine',loop:true,alternate:true});
 /* cards float around the globe, each on its own rhythm */
 $$('.hv-c',el).forEach((c,i)=>{
  animate(c,{x:[0,[10,-12,8][i]],duration:[5200,6100,5600][i],delay:3000,ease:'inOutSine',loop:true,alternate:true});
  animate(c,{y:[0,[-12,10,-9][i]],duration:[3700,4300,3900][i],delay:3000,ease:'inOutSine',loop:true,alternate:true});
 });
};
/* ---- reveal + play ---- */
const countUp=el=>{const to=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'';if(reduce){return}const t0=performance.now(),dur=1200;const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=pre+Math.round(to*e)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const play=el=>{el.classList.add('in');if(el.classList.contains('hv'))globe(el);else $$('[data-count]',el).forEach(countUp)};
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
