/* Hero background dots (Figma 521:14383): scattered dots drift along 17 lanes, line up on the way to the globe,
   and leave it as 5 ordered rows. Drawn on one canvas in Figma units (1728 x 952 frame), placed and scaled from the
   globe's real position. Below 1024px the globe sits under the text, so the same flow runs from top to bottom.
   Around the pointer the dots line up into their lanes and light up, then loosen again when it moves on.
   Colours come from --flow-dot, --flow-teal and --flow-alpha (hero-flow.css). Pauses off screen; still with Reduce Motion. */
(()=>{
const hero=document.querySelector('.hd'),cv=hero&&hero.querySelector('.hd-flow'),hv=hero&&hero.querySelector('.hv');
if(!cv||!hv)return;
const ctx=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,stacked=matchMedia('(max-width:1023px)');
/* Figma frame: globe centre 1284,468 */
const GX=1284,LANES=17,GAP=19,IN_END=1145,OUT=1476,OUT_PITCH=12,SPEED=40,REACH=250;   /* SPEED: px per second next to the globe, REACH: how far the pointer's effect goes to each side */
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>{t=clamp(t);return t*t*(3-2*t)};
const spread=x=>1+2.75*ease((1100-x)/1200);                /* how far the lanes fan out */
const loose=x=>Math.pow(clamp((1000-x)/1000,0,1.2),1.6);   /* how far a dot strays from its lane */
const pitch=x=>lerp(23,17,ease((x-430)/440));              /* distance between two dots of a lane */
const rnd=(a,b)=>{let h=Math.imul(a+101,374761393)^Math.imul(b+7919,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
let W=0,H=0,s=1,gx=0,gy=0,vert=false,start=0,table=[],T=1,col={},t=0,last=0,raf=0,seen=true,quiet=[],text=[];
let aim=0,mx=0,on=0,hot=0;   /* pointer: where it is along the flow, the eased position, over the hero or not, eased strength */
const focus=x=>hot<.004?0:hot*ease((REACH-Math.abs(x-mx))/(REACH*.6));
/* table: dot number along a lane -> x, so dots keep their number and simply move on */
const build=()=>{table=[];let x=start;while(x<IN_END+30){table.push(x);x+=pitch(x)/4}T=(table.length-2)/4};
const at=u=>{const k=u*4,i=Math.floor(k);return table[i]+(table[i+1]-table[i])*(k-i)};
const colours=()=>{const c=getComputedStyle(hero),v=n=>c.getPropertyValue(n).trim();col={dot:v('--flow-dot')||'#99aac9',teal:v('--flow-teal')||'#14ccba',a:+v('--flow-alpha')||.6}};
const measure=()=>{
 const h=hero.getBoundingClientRect(),b=hv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);
 W=h.width;H=h.height;s=b.width/648;gx=b.left-h.left+324*s;gy=b.top-h.top+304*s;vert=stacked.matches;
 const w=Math.round(W*d),ht=Math.round(H*d);if(cv.width!==w||cv.height!==ht){cv.width=w;cv.height=ht}
 ctx.setTransform(d,0,0,d,0,0);start=GX-(vert?gy:gx)/s-90;build();
 /* tablet and phone: dots go faint behind the small text they pass */
 quiet=vert?[...hero.querySelectorAll('.sub,.points')].map(e=>{const q=e.getBoundingClientRect();return[q.top-h.top,q.bottom-h.top]}):[];
 /* text blocks: lined-up dots stay dimmer behind them, so the copy is easy to read */
 text=[...hero.querySelectorAll('.h1,.sub,.points')].map(e=>{const q=e.getBoundingClientRect();return[q.left-h.left,q.right-h.left,q.top-h.top,q.bottom-h.top]});
 hero.style.setProperty('--gx',gx.toFixed(1)+'px');hero.style.setProperty('--gy',gy.toFixed(1)+'px');hero.style.setProperty('--gr',(900*s).toFixed(1)+'px');
};
const dot=(x,off,r,a,teal,f=0)=>{
 const m=(x-GX)*s,o=off*s,px=vert?gx+o:gx+m,py=vert?gy+m:gy+o;
 if(a<.01||px<-4||px>W+4||py<-4||py>H+4)return;
 for(const q of quiet){const d=Math.max(q[0]-py,py-q[1],0);if(d<28)a*=lerp(.3,1,d/28)}
 if(f>0){let m=1;for(const q of text){const d=Math.max(q[0]-px,px-q[1],q[2]-py,py-q[3],0);if(d<32)m=Math.min(m,lerp(.12,1,d/32))}
  a=lerp(a,Math.min(1,Math.max(a,col.a)*1.5),f*m);r+=.35*f*m}
 ctx.globalAlpha=a;ctx.fillStyle=teal?col.teal:col.dot;ctx.beginPath();ctx.arc(px,py,r*Math.max(.7,Math.min(1.15,s)),0,6.2832);ctx.fill();
};
const draw=()=>{
 ctx.clearRect(0,0,W,H);
 const run=t*SPEED/17,first=Math.floor(-run);
 for(let l=0;l<LANES;l++){const base=(l-8)*GAP,teal=l%4===1,ph=rnd(l,3);
  for(let k=first-1;k<first+T+1;k++){const u=k+run+ph;if(u<0||u>=T)continue;
   const x0=at(u),f=focus(x0),j=loose(x0)*(1-.96*f),a1=rnd(l,k),a2=rnd(l+40,k),a3=rnd(l+80,k);
   const x=x0+(a1-.5)*90*j+(a3-.5)*4;
   const y=base*spread(x0)+(a2-.5)*170*j+Math.sin(t*(.35+a3*.5)+a1*6.28)*(2+9*j)*clamp(j*6);
   const big=clamp((lerp(.17,1.1,ease((x0-300)/520))-a3)*8);
   dot(x,y,1.5+.5*big,col.a*lerp(.45,1,ease((x0-120)/720))*(1-ease((x-1105)/40)),teal,x<1105?f:0)}}
 /* past the globe: 5 straight rows, 24px apart */
 const end=vert?1592:GX+(W-gx)/s+OUT_PITCH,shift=(t*SPEED)%OUT_PITCH;
 for(let r=0;r<5;r++)for(let x=OUT+shift;x<end;x+=OUT_PITCH)
  dot(x,(r-2)*24,2,col.a*(r<2?1:.7)*clamp((x-OUT)/12)*(vert?1-ease((x-1510)/80):1),r<2,vert?0:focus(x));
 ctx.globalAlpha=1;
};
const tick=now=>{const dt=Math.min(.05,(now-last)/1000);t+=dt;last=now;
 mx+=(aim-mx)*(1-Math.exp(-dt*9));hot+=(on-hot)*(1-Math.exp(-dt*(on?5:3)));draw();raf=requestAnimationFrame(tick)};
const go=()=>{cancelAnimationFrame(raf);raf=0;if(!reduce&&seen&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}};
const relayout=()=>{measure();draw()};
/* mouse, pen, or a finger while it touches the hero */
const point=e=>{const h=hero.getBoundingClientRect();aim=GX+(vert?e.clientY-h.top-gy:e.clientX-h.left-gx)/s;if(hot<.02)mx=aim;on=1};
const leave=()=>{on=0};
if(!reduce){for(const n of['pointermove','pointerdown'])hero.addEventListener(n,point,{passive:true});
 for(const n of['pointerleave','pointercancel'])hero.addEventListener(n,leave);
 hero.addEventListener('pointerup',e=>{if(e.pointerType==='touch')leave()});}
t=60;colours();relayout();cv.classList.add('on');
new ResizeObserver(relayout).observe(hero);
stacked.addEventListener('change',relayout);
document.fonts&&document.fonts.ready.then(relayout);
document.addEventListener('themechange',()=>{colours();draw()});
document.addEventListener('visibilitychange',go);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(hero);
})();
