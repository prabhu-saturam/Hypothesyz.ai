/* Hero dots: when the headline phrase changes, the same dots travel and form that phrase's diagram.
   Everything is in Figma units (1728 x 952) and placed on the page by map(). Dot positions: hero-dots-large-data.js.
   Copy of hero-dots-themes.js for Hero-Section-Light-Dark-Large-Dots.html: the diagram dots are 18 units, the size of the dots in How it works.
   the dot colours come from hero-dots-themes.css and follow the page theme. */
(()=>{
const HOLD=4.6,MOVE=1.15,SPREAD=.5;   /* seconds: from one phrase to the next, travel time of a dot, last dot leaves this much later */
/* centre of each card and of the AI Plan button, and pins as [x, marker y, y where the pin meets its card] */
const SCENES=[
 {ready:[1518.5,696],win:[1115.5,248],sources:[1102,574],plan:[1437.5,255.5],pins:[[1120,734.3,608],[1496,497.4,652],[1120,351.7,284]]},   /* A Disruption Roadmap */
 {ready:[1126.5,444],win:[1275.5,296],sources:[1470,698],plan:[1422.5,251.5],pins:[[1124,592,488],[1273,436,332]]},                      /* A Phased Timeline */
 {ready:[1078.5,316],win:[1503.5,392],sources:[1110,622],plan:[1282.5,187.5],pins:[]},                                                  /* A Defensible Budget */
 {ready:[1330.5,364],win:[1147.5,248],sources:[1498,530],plan:[1018.5,263.5],pins:[[1147,386,284],[1275,482,408],[1531,602,564]]},        /* ROI-Ranked Use Cases */
 {ready:[1054.5,444],win:[1523.5,436],sources:[1106,650],plan:[1298.5,307.5],pins:[]},                                                  /* The Right Tech Stack */
 {ready:[1074.5,264],win:[1515.5,708],sources:[1082,622],plan:[1338.5,423.5],pins:[]},                                                  /* Vetted Tools */
 {ready:[1066.5,308],win:[1507.5,316],sources:[1286,714],plan:[1282.5,299.5],pins:[]}];                                                 /* A Right-Sized Team */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hero=$('.hx'),cv=$('.hx-dots'),stage=$('.hx-stage'),viz=$('.hx-viz'),cards=$('.hx-cards'),phrases=$$('.hx-rot>span');
const ctx=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,stacked=matchMedia('(max-width:1199px)');
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ease=t=>t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2;
let seed=7;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};

/* ---- unpack the positions ---- */
const code={};{let n=0;for(let c=35;c<127&&n<90;c++)if(c!==39&&c!==92)code[String.fromCharCode(c)]=n++}
const unpack=(groups,far)=>groups.flatMap(([c,size,a,s])=>{const out=[];
 for(let i=0;i<s.length;i+=4)out.push({x:(code[s[i]]*90+code[s[i+1]])/4-20,y:(code[s[i+2]]*90+code[s[i+3]])/4-20,r:size/2,a,c,far});return out});
const ambient=unpack(HERO_DOTS.ambient,1).map(d=>({...d,ph:rnd()*6.28}));
/* Scattered dots and diagram dots are matched apart, so the large dots of one diagram become the large dots of the next.
   Every scene gets the same number of each; spare ones wait, invisible, on top of another dot.
   Dots are then numbered column by column, so dot n has a similar place in every scene and neighbours travel together. */
const even=lists=>{const n=Math.max(...lists.map(t=>t.length)),col=Math.round(Math.sqrt(n));
 return lists.map(t=>{for(let i=t.length,m=t.length;i<n;i++)t.push({...t[Math.floor(rnd()*m)],a:0});
  t.sort((p,q)=>p.x-q.x);const o=[];for(let i=0;i<n;i+=col)o.push(...t.slice(i,i+col).sort((p,q)=>p.y-q.y));return o})};
const fars=even(HERO_DOTS.scenes.map(s=>unpack(s.far,1))),shapes=even(HERO_DOTS.scenes.map(s=>unpack(s.shape,0)));
const targets=fars.map((f,k)=>[...f,...shapes[k]]),FAR=fars[0].length,N=targets[0].length;
/* the dots: from (x0..), now (x..), and their own small differences */
const dots=Array.from({length:N},(_,i)=>{const t=targets[0][i],x=rnd()*1728,y=rnd()*952;
 return{x,y,r:1.5,a:0,c:t.c,f:1,x0:x,y0:y,r0:1.5,a0:0,c0:t.c,f0:1,at:i<FAR?i/FAR:(i-FAR)/(N-FAR),late:rnd(),bend:(rnd()-.5)*2,ph:rnd()*6.28}});

/* ---- colours between two dot colours, in 8 steps ---- */
let mix,teal,core;
const colours=()=>{const css=getComputedStyle(hero),hex=n=>css.getPropertyValue(n).trim();teal=hex('--dot-teal');core=hex('--pin-core');
 const c=['--dot-main','--dot-teal','--dot-soft'].map(n=>[1,3,5].map(i=>parseInt(hex(n).slice(i,i+2),16)));
 mix=c.map(p=>c.map(q=>Array.from({length:9},(_,i)=>`rgb(${p.map((v,j)=>Math.round(v+(q[j]-v)*i/8))})`)))};

/* ---- place on the page ---- */
let W=0,H=0,s=1,ox=0,oy=0,top=0,cur=0;
const layout=()=>{
 const h=hero.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=h.width;H=h.height;
 if(stacked.matches){const b=viz.getBoundingClientRect();s=b.width/700;ox=b.left-h.left-934*s;oy=b.top-h.top-146*s}
 else{const b=stage.getBoundingClientRect();s=b.width/1728;ox=b.left-h.left;oy=b.top-h.top}
 top=oy/s;
 const w=Math.round(W*d),ht=Math.round(H*d);if(cv.width!==w||cv.height!==ht){cv.width=w;cv.height=ht}
 ctx.setTransform(d,0,0,d,0,0);
 hero.style.setProperty('--gx',ox+1284*s+'px');hero.style.setProperty('--gy',oy+468*s+'px');hero.style.setProperty('--gr',900*Math.max(s,.75)+'px');
 for(const t of targets)for(const p of t)spot(p);
 place(false);
};
/* where a dot goes on this screen size */
const spot=p=>{p.X=p.x;p.Y=p.y;p.A=p.a;if(!p.far)return;
 if(stacked.matches){   /* the diagram is under the text: the data comes down from the top instead of from the left */
  if(p.x<1000){const t=(1000-p.x)/1000;p.Y=230-t*(230+top);p.X=1284+(p.y-600)*(.8+.5*t)*Math.max(1,W/s/900);p.A=p.a*(t>.12?.55:.8)}
  else if(p.y>780)p.A=p.a*.4;   /* keep the caption readable */
 }else if(ox>0&&p.x<600)p.X=600-(600-p.x)*(600+ox/s)/600;   /* very wide screens: reach the left edge */
};
const place=move=>{const sc=SCENES[cur],small=stacked.matches,cs=small?clamp(s*.9,.66,.9):Math.max(.82,s);
 cards.classList.toggle('hx-move',move);
 for(const el of cards.children){const[x,y]=sc[el.dataset.card],half=el.offsetWidth*cs/2+8;
  el.style.setProperty('--x',clamp(ox+x*s,half,W-half)+'px');el.style.setProperty('--y',oy+y*s+'px');el.style.setProperty('--s',cs)}
};

/* ---- change of phrase ---- */
let clock=0,since=0,first=true,oldPins=[];
const go=k=>{
 for(const p of dots){p.x0=p.x;p.y0=p.y;p.r0=p.r;p.a0=p.a;p.c0=p.c;p.f0=p.f}
 oldPins=first?[]:SCENES[cur].pins;
 if(k!==cur){const a=phrases[cur],b=phrases[k];phrases.forEach(e=>e.classList.remove('hx-gone'));a.classList.remove('hx-on');a.classList.add('hx-gone');b.classList.add('hx-on');cur=k}
 since=0;place(!first);
};
const settle=()=>{const t=targets[cur];dots.forEach((p,i)=>{const q=t[i];p.x=q.X;p.y=q.Y;p.r=q.r;p.a=q.A;p.c=q.c;p.f=q.far})};

/* ---- draw ---- */
const pin=([x,y,end],q)=>{if(q<=0)return;const X=ox+x*s,Y=oy+y*s,g=ease(clamp(q*1.6-.6)),r=ease(clamp(q*2));
 ctx.fillStyle=ctx.strokeStyle=teal;ctx.lineWidth=2*Math.max(.7,s);
 ctx.globalAlpha=1;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X,Y+(end-y)*s*g);ctx.stroke();
 ctx.globalAlpha=r;ctx.beginPath();ctx.ellipse(X,Y,13*s*r,6*s*r,0,0,6.2832);ctx.stroke();
 ctx.fillStyle=core;ctx.beginPath();ctx.arc(X,Y,5*s*r,0,6.2832);ctx.fill()};
const dot=(x,y,r,a,colour)=>{if(a<.01)return;const X=ox+x*s,Y=oy+y*s;if(X<-4||X>W+4||Y<-4||Y>H+4)return;
 ctx.globalAlpha=a;ctx.fillStyle=colour;ctx.beginPath();ctx.arc(X,Y,Math.max(.6,r*s),0,6.2832);ctx.fill()};
const draw=()=>{
 ctx.clearRect(0,0,W,H);
 for(const p of ambient)dot(p.x,p.y,p.r,p.a*(1+.5*Math.sin(clock*.9+p.ph)),mix[p.c][p.c][0]);
 const t=targets[cur],slow=first?1.5:1;
 for(let i=0;i<N;i++){const p=dots[i],q=t[i];
  /* dots leave from left to right, a little unevenly */
  const e=reduce?1:ease(clamp((since/slow-SPREAD*(.65*p.at+.35*p.late))/MOVE)),dx=q.X-p.x0,dy=q.Y-p.y0;
  let k=0;
  if(e<1){k=Math.sin(Math.PI*e)*.16*p.bend;p.x=p.x0+dx*e-dy*k;p.y=p.y0+dy*e+dx*k}else{p.x=q.X;p.y=q.Y}
  p.r=p.r0+(q.r-p.r0)*e;p.a=p.a0+(q.A-p.a0)*e;p.f=p.f0+(q.far-p.f0)*e;if(e>=.5)p.c=q.c;
  const w=reduce?0:p.f*5;   /* scattered dots keep drifting; the diagram stands still */
  dot(p.x+w*Math.sin(clock*.55+p.ph),p.y+w*Math.cos(clock*.43+p.ph*1.7),p.r,p.a,mix[p.c0][q.c][Math.round(e*8)]);
 }
 const gone=1-since/.25;for(const p of oldPins)pin(p,gone);
 const land=reduce?1:(since/slow-.95)/.7;for(const p of SCENES[cur].pins)pin(p,clamp(land));
 ctx.globalAlpha=1;
};

/* ---- run: its own clock, so it waits while the hero is off screen or the tab is hidden ---- */
let raf=0,last=0,seen=true;
const tick=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;clock+=dt;since+=dt;
 if(since>(first?HOLD+.6:HOLD)){first=false;go((cur+1)%SCENES.length)}
 draw();raf=requestAnimationFrame(tick)};
const run=()=>{cancelAnimationFrame(raf);raf=0;if(!reduce&&seen&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}};
colours();layout();
if(reduce){settle();draw()}else go(0);
cards.classList.add('hx-show');
new ResizeObserver(()=>{layout();draw()}).observe(hero);
document.fonts&&document.fonts.ready.then(()=>{layout();draw()});
document.addEventListener('visibilitychange',run);
document.addEventListener('themechange',()=>{colours();draw()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()}).observe(hero);

/* ---- form ---- */
$('.hx-search').addEventListener('submit',e=>{e.preventDefault();const v=$('#company-name').value.trim();
 $('.hx-msg').textContent=v?`Thanks. This prototype isn't connected yet, so no assessment was started for “${v}”.`:'Enter a company name to start.'});
})();
