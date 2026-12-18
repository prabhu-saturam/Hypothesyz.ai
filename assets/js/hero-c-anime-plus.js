/* Hero version C (anime.js globe, plus: data flow, card links, cursor tilt, scroll): header, reveal, counters, form message, rotating phrase (subset of main.js) */
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
/* ---- globe "plus": built and animated with anime.js v5 (no image assets) ----
   Same code-drawn 3D wireframe sphere as the anime.js hero, plus:
   1 data dots that travel along the mesh into the AI Plan pill
   2 animated lines that tie each floating card to a node on the globe (node pulses with the card)
   3 desktop: the globe tilts toward the cursor and turns faster on hover
   4 the globe turns a little as the page scrolls */
const A=window.anime;
const hv=$('.hv');
const NS='http://www.w3.org/2000/svg';
const mk=(tag,attrs,parent)=>{const n=document.createElementNS(NS,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);if(parent)parent.appendChild(n);return n};
/* brand colours only: teal-600 #0da092 -> navy-500 #5670a2 -> navy-800 #001866 */
const C0=[13,160,146],C1=[86,112,162],C2=[0,24,102];
const mix=t=>{t=Math.max(0,Math.min(1,t));const [a,b,u]=t<.55?[C0,C1,t/.55]:[C1,C2,(t-.55)/.45];return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*u)).join(',')+')'};
const fib=n=>{const p=[],g=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),t=g*i;p.push([Math.cos(t)*r,y,Math.sin(t)*r])}return p};
const knn=(p,k)=>{const e=new Set,out=[];p.forEach((a,i)=>{p.map((b,j)=>[j,(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2]).filter(x=>x[0]!==i).sort((x,y)=>x[1]-y[1]).slice(0,k).forEach(([j])=>{const key=i<j?i+'-'+j:j+'-'+i;if(!e.has(key)){e.add(key);out.push([i,j])}})});return out};
/* state animated by anime.js: ry spin, s scale, reveal mesh draw-in, tx/ty cursor tilt, speed hover boost, sr scroll turn */
const G={ry:0,s:0,reveal:0,tx:0,ty:0,speed:1,sr:0};
let draw=null;
if(hv){
 const host=$('.hv-g',hv);host.textContent='';
 const svg=mk('svg',{class:'g3d',viewBox:'0 0 520 520',width:520,height:520,'aria-hidden':'true',focusable:'false'},host);
 const defs=mk('defs',{},svg);
 const rg=mk('linearGradient',{id:'g3dRim',x1:'0',y1:'0',x2:'1',y2:'0'},defs);
 [['0','#0da092','.81'],['.55','#5670a2','.81'],['1','#001866','1']].forEach(([o,c,a])=>mk('stop',{offset:o,'stop-color':c,'stop-opacity':a},rg));
 const ring=mk('circle',{class:'g3d-ring',cx:260,cy:260,r:211,fill:'none',stroke:'#001866','stroke-opacity':.3,'stroke-width':1.6,'stroke-dasharray':'2.7 10.8'},svg);
 const gHalo=mk('g',{},svg),gIn=mk('g',{},svg);
 const gOut=mk('g',{},svg),gFlow=mk('g',{},svg),gPing=mk('g',{},svg);
 const rim=mk('circle',{cx:260,cy:260,r:182,fill:'none',stroke:'url(#g3dRim)','stroke-width':2},svg);
 const mesh=(n,k,R,g,w,nodeR)=>{const p=fib(n),e=knn(p,k),adj=p.map(()=>[]);e.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});return{p,R,nodeR,adj,
   lines:e.map(([a,b])=>({a,b,el:mk('line',{'stroke-width':w,'stroke-linecap':'round'},g)})),
   dots:p.map(()=>mk('circle',{r:0},g))}};
 const outer=mesh(150,4,178,gOut,1.2,3.2), inner=mesh(56,3,104,gIn,.8,2);
 const halo=Array.from({length:160},()=>{const u=Math.random()*2-1,t=Math.random()*Math.PI*2,r=Math.sqrt(1-u*u),R=196+Math.random()*58;
   return{v:[Math.cos(t)*r,u*.86,Math.sin(t)*r],R,size:.9+Math.random()*1.6,c:mix(Math.random()),tw:1,el:null}});
 halo.forEach(h=>{h.el=mk('circle',{fill:h.c},gHalo)});
 const proj=(v,R,a)=>{const tilt=-.38+G.tx,ct=Math.cos(tilt),st=Math.sin(tilt),ca=Math.cos(a),sa=Math.sin(a);let x=v[0]*ca+v[2]*sa,z=-v[0]*sa+v[2]*ca,y=v[1];const y2=y*ct-z*st,z2=y*st+z*ct;const f=1+z2*.08;return[260+x*R*G.s*f,260+y2*R*G.s*f,z2]};
 const ang=()=>G.ry+G.ty+G.sr;
 const paint=(m,a,front)=>{const P=m.p.map(v=>proj(v,m.R,a)),n=m.lines.length,shown=Math.floor(n*G.reveal);
   m.lines.forEach((l,i)=>{const p=P[l.a],q=P[l.b],z=(p[2]+q[2])/2,o=i<shown?(front?.08+.82*(z+1)/2:.05+.28*(z+1)/2):0;
     l.el.setAttribute('x1',p[0].toFixed(1));l.el.setAttribute('y1',p[1].toFixed(1));l.el.setAttribute('x2',q[0].toFixed(1));l.el.setAttribute('y2',q[1].toFixed(1));
     l.el.setAttribute('stroke',mix(((p[0]+q[0])/2-82)/356));l.el.setAttribute('stroke-opacity',o.toFixed(3))});
   m.dots.forEach((d,i)=>{const p=P[i],k=(p[2]+1)/2;
     d.setAttribute('cx',p[0].toFixed(1));d.setAttribute('cy',p[1].toFixed(1));
     d.setAttribute('r',(m.nodeR*(.45+.75*k)*G.s).toFixed(2));
     d.setAttribute('fill',k<.45?'#99aac9':mix((p[0]-82)/356));
     d.setAttribute('fill-opacity',((front?.25+.75*k:.2+.4*k)*Math.min(1,G.reveal*1.5)).toFixed(3))});
   return P};
 let P=[];
 /* 1: data dots, each walks 3 to 5 hops toward the front of the sphere, then slides into the centre */
 const flows=[];
 const spawn=()=>{if(!P.length)return;const back=P.map((p,i)=>[p,i]).filter(([p])=>p[2]>-.1&&p[2]<.45);if(!back.length)return;
   let i=back[Math.floor(Math.random()*back.length)][1];const path=[i];const hops=3+Math.floor(Math.random()*3);
   for(let h=0;h<hops;h++){const nb=outer.adj[i].filter(j=>!path.includes(j)).sort((a,b)=>P[b][2]-P[a][2]);if(!nb.length)break;i=nb[0];path.push(i)}
   const f={path,t:0,el:mk('circle',{r:2.6,fill:'#14ccba'},gFlow),tail:mk('circle',{r:5,fill:'#14ccba','fill-opacity':.18},gFlow)};flows.push(f);
   A.animate(f,{t:path.length,duration:path.length*520,ease:'inOutSine',onComplete:()=>{f.el.remove();f.tail.remove();flows.splice(flows.indexOf(f),1)}})};
 const flowPos=f=>{const n=f.path.length,k=Math.min(Math.floor(f.t),n-1),u=f.t-k,a=P[f.path[k]],b=k+1<n?P[f.path[k+1]]:[260,260,1];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,n-f.t]};
 /* 2: card links, drawn in an overlay inside the scaled box so they share the cards' coordinates */
 const inBox=$('.hv-in',hv);
 const over=mk('svg',{class:'hv-links',viewBox:'0 0 648 612',width:648,height:612,'aria-hidden':'true',focusable:'false'});
 inBox.insertBefore(over,$('.hv-ai',inBox));
 const cards=$$('.hv-c',hv).map(c=>({c,node:-1,x:NaN,y:NaN,line:mk('line',{stroke:'#0da092','stroke-opacity':0,'stroke-width':1.6,'stroke-dasharray':'3 5','stroke-linecap':'round'},over),end:mk('circle',{r:4,fill:'#fff',stroke:'#14ccba','stroke-width':2,'fill-opacity':0,'stroke-opacity':0},over),pulse:mk('circle',{r:4,fill:'none',stroke:'#14ccba','stroke-width':1.5,'stroke-opacity':0},over),o:0}));
 const toBox=(x,y)=>{const gs=parseFloat(getComputedStyle(host).scale)||1;return[324+(x-260)*gs,304+(y-260)*gs]};
 const links=()=>{const ir=inBox.getBoundingClientRect(),s=ir.width/648||1;
   cards.forEach(k=>{const r=k.c.getBoundingClientRect(),cx=(r.left+r.width/2-ir.left)/s,cy=(r.top+r.height/2-ir.top)/s,w=r.width/s;
     const ax=cx<324?cx+w/2-6:cx-w/2+6,ay=cy,dl=Math.hypot(324-ax,304-ay)||1,tx=ax+(324-ax)/dl*80,ty=ay+(304-ay)/dl*80;
     const cur=k.node<0?null:toBox(P[k.node][0],P[k.node][1]);if(k.node<0||P[k.node][2]<-.05||(cur[0]-tx)**2+(cur[1]-ty)**2>60*60){let best=-1,bd=1e9;P.forEach((p,i)=>{if(p[2]<.05)return;const q=toBox(p[0],p[1]),d=(q[0]-tx)**2+(q[1]-ty)**2;if(d<bd){bd=d;best=i}});k.node=best}
     if(k.node<0)return;const q=toBox(P[k.node][0],P[k.node][1]);
     if(isNaN(k.x)){k.x=q[0];k.y=q[1]}else{k.x+=(q[0]-k.x)*.12;k.y+=(q[1]-k.y)*.12}
     k.line.setAttribute('x1',ax.toFixed(1));k.line.setAttribute('y1',ay.toFixed(1));k.line.setAttribute('x2',k.x.toFixed(1));k.line.setAttribute('y2',k.y.toFixed(1));
     k.line.setAttribute('stroke-opacity',(.85*k.o).toFixed(3));
     [k.end,k.pulse].forEach(e=>{e.setAttribute('cx',k.x.toFixed(1));e.setAttribute('cy',k.y.toFixed(1))});
     k.end.setAttribute('fill-opacity',k.o);k.end.setAttribute('stroke-opacity',k.o)})};
 draw=()=>{P=paint(outer,ang(),true);paint(inner,-ang()*1.4+.8,false);
   halo.forEach(h=>{const p=proj(h.v,h.R,-ang()*.6),k=(p[2]+1)/2;h.el.setAttribute('cx',p[0].toFixed(1));h.el.setAttribute('cy',p[1].toFixed(1));
     h.el.setAttribute('r',(h.size*(.6+.6*k)).toFixed(2));h.el.setAttribute('fill-opacity',((.35+.65*k)*h.tw*G.s).toFixed(3))});
   flows.forEach(f=>{const p=flowPos(f),fade=Math.min(1,p[2]*1.5);[f.el,f.tail].forEach(e=>{e.setAttribute('cx',p[0].toFixed(1));e.setAttribute('cy',p[1].toFixed(1))});f.el.setAttribute('fill-opacity',fade.toFixed(2));f.tail.setAttribute('fill-opacity',(.18*fade).toFixed(2))});
   links()};
 const ping=(x,y,color)=>{const c=mk('circle',{cx:x,cy:y,r:2,fill:'none',stroke:color,'stroke-width':1.5},gPing);
   A.animate(c,{r:[2,16],strokeOpacity:[.9,0],duration:1400,ease:'outQuad',onComplete:()=>c.remove()})};
 const randomPing=()=>{const f=P.map((p,i)=>[p,i]).filter(([p])=>p[2]>.45);if(!f.length)return;const [p]=f[Math.floor(Math.random()*f.length)];ping(p[0],p[1],mix((p[0]-82)/356))};
 const cardPulse=k=>{A.animate(k.pulse,{r:[4,18],strokeOpacity:[.9,0],duration:1300,ease:'outQuad'})};
 hv._globe={ring,rim,halo,randomPing,spawn,cards,cardPulse,host};
 G.s=1;G.reveal=1;cards.forEach(k=>k.o=1);draw();
}
if(A&&hv){hv.classList.add('ax');if(!reduce){G.s=0;G.reveal=0;hv._globe.cards.forEach(k=>k.o=0);draw&&draw();A.utils.set(['.hv-ai','.hv-c'],{opacity:0})}}
const globe=el=>{
 if(!A||!draw){$$('[data-count]',el).forEach(countUp);return}
 const {animate,createTimeline,createTimer,stagger,utils}=A,g=el._globe;
 if(reduce){G.s=1;G.reveal=1;draw();utils.set(['.hv-ai','.hv-c'],{opacity:1});return}
 /* rotation clock: about one turn every 48s at speed 1; redraws every frame */
 let last=performance.now();
 createTimer({loop:true,onUpdate:()=>{const now=performance.now(),dt=Math.min(64,now-last);last=now;G.ry+=dt/48000*Math.PI*2*G.speed;draw()}});
 /* entrance: sphere grows, mesh draws itself, AI Plan pops, cards rise and link up */
 createTimeline()
  .add(G,{s:[0,1],duration:1400,ease:'outExpo'})
  .add(G,{reveal:[0,1],duration:1800,ease:'inOutQuad'},'-=1000')
  .add(g.rim,{opacity:[0,1],duration:800,ease:'outQuad'},'-=1600')
  .add('.hv-ai',{opacity:[0,1],scale:[0,1],duration:1100,ease:'outElastic(1,.55)'},'-=1200')
  .add('.hv-c',{opacity:[0,1],y:[24,0],scale:[.9,1],duration:900,ease:'outExpo',delay:stagger(140),onBegin:()=>$$('[data-count]',el).forEach(countUp)},'-=900')
  .add(g.cards,{o:[0,1],duration:700,ease:'outQuad',delay:stagger(140),onComplete:()=>g.cards.forEach((k,i)=>setTimeout(()=>g.cardPulse(k),i*140))},'-=500');
 /* AI icon: both sparkles spin in with the pill, then the big one breathes and sways while the small one twinkles */
 createTimeline({delay:900})
  .add('.ai-spark .sp-big',{scale:[0,1],rotate:[-120,0],duration:1000,ease:'outBack(1.6)'})
  .add('.ai-spark .sp-small',{scale:[0,1],rotate:[-180,0],opacity:[0,1],duration:800,ease:'outBack(2)'},'-=600');
 /* then both sparkles play together, rest 6s, and repeat */
 createTimeline({delay:2600,loop:true,loopDelay:6000})
  .add('.ai-spark .sp-big',{keyframes:[{scale:1.18,rotate:-10,duration:450},{scale:.92,rotate:8,duration:400},{scale:1,rotate:0,duration:450}],ease:'inOutSine'})
  .add('.ai-spark .sp-small',{keyframes:[{scale:.5,rotate:90,opacity:.55,duration:450},{scale:1.3,rotate:180,opacity:1,duration:400},{scale:1,rotate:180,duration:450}],ease:'inOutSine'},0);
 /* 2: link lines march toward the globe; each card's node pulses on its own beat */
 g.cards.forEach((k,i)=>{animate(k.line,{strokeDashoffset:[0,-16],duration:900,ease:'linear',loop:true});
   createTimer({duration:[4200,5000,4600][i],delay:4000+i*900,loop:true,onLoop:()=>g.cardPulse(k)})});
 /* 1: a new data dot every ~0.55s */
 createTimer({duration:550,delay:2600,loop:true,onLoop:()=>g.spawn()});
 /* dashed orbit ring, particle twinkle, random pings, AI Plan breathing */
 animate(g.ring,{strokeDashoffset:[0,-135],duration:9000,ease:'linear',loop:true});
 animate(g.halo,{tw:[1,.25],duration:()=>utils.random(1400,3200),delay:()=>utils.random(0,3000),ease:'inOutSine',loop:true,alternate:true});
 createTimer({duration:900,loop:true,delay:2600,onLoop:()=>g.randomPing()});
 animate('.hv-ai',{scale:[1,1.06],duration:2200,delay:2800,ease:'inOutSine',loop:true,alternate:true});
 /* cards float around the globe, each on its own rhythm */
 $$('.hv-c',el).forEach((c,i)=>{
  animate(c,{x:[0,[10,-12,8][i]],duration:[5200,6100,5600][i],delay:3000,ease:'inOutSine',loop:true,alternate:true});
  animate(c,{y:[0,[-12,10,-9][i]],duration:[3700,4300,3900][i],delay:3000,ease:'inOutSine',loop:true,alternate:true});
 });
 /* 3: desktop only, tilt toward the cursor and spin faster while hovered */
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
    animate(G,{ty:nx*.5,tx:-ny*.35,duration:700,ease:'outQuad'})});
  el.addEventListener('pointerenter',()=>animate(G,{speed:3,duration:900,ease:'outQuad'}));
  el.addEventListener('pointerleave',()=>{animate(G,{speed:1,duration:1400,ease:'outQuad'});animate(G,{tx:0,ty:0,duration:1200,ease:'outElastic(1,.6)'})});
 }
 /* 5: the globe turns a little as the page scrolls */
 addEventListener('scroll',()=>animate(G,{sr:scrollY*.004,duration:600,ease:'outQuad'}),{passive:true});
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
