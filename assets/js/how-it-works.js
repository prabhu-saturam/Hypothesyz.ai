/* How it works: scroll turns the dial and moves 100 dots through three pictures.
   One number drives everything: v = 0 (phase 1) to 2 (phase 3). render(v) draws any point in between, so it runs both ways. */
(()=>{
const sec=document.getElementById('how-it-works');if(!sec)return;
const $=(s,r=sec)=>r.querySelector(s),$$=(s,r=sec)=>[...r.querySelectorAll(s)];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),rad=a=>a*Math.PI/180;

/* ---- the three pictures: dot centres on the 732x560 Figma card. First 72 dots = public record, last 28 = gaps / your leaders ---- */
const P1=[[308.66,244.65],[347.44,236.51],[291.13,223.09],[415.32,239.87],[325.21,217.31],[370.14,220.53],[310.59,193.58],[399.22,216.57],[374.03,187.18],[331.55,144.23],[363.97,158.73],[401.84,188.3],[363.33,130.7],[393.03,155.5],[395.52,126.61],[405.98,100.84],[441.6,181.19],[439.14,107.04],[450.48,145.71],[458.84,87.46],[452.29,219.85],[467.66,167.49],[488.48,142.16],[513.06,127.37],[500.38,167.63],[539.99,120.55],[527.95,154.4],[500.61,195.63],[555.85,150.87],[583.33,155.09],[482.85,225.1],[527.57,210.15],[589.06,190.14],[559.32,212.28],[509.57,232.9],[585.51,223.36],[547.17,237.94],[461.74,246],[573.51,252.29],[592.72,272.65],[605.68,297.29],[495.46,262.6],[571.78,297.64],[529.81,287.94],[581.29,323.76],[546.18,314.3],[501.56,289.45],[518.31,321.28],[522.02,350.56],[516.97,377.99],[492.23,349.7],[466.85,299.71],[483.89,377.06],[468.49,400.17],[446.62,319.23],[431.11,349.94],[412.9,403.92],[439.01,286.87],[409.85,369.84],[416.4,326.31],[391.56,345.75],[364.76,355.02],[337.01,356.33],[435.01,259.73],[353.82,325.49],[385.37,290.98],[325.96,323.26],[352.6,296],[299.8,313.69],[402.71,265.52],[361.35,269.38],[331.79,260.75],
[347.7,197.54],[335.63,171.7],[370.27,103.75],[429.05,205.66],[420,162.61],[425.46,131.82],[467.37,121.33],[489.53,104.34],[515.36,93.86],[472.8,197.28],[533.1,182.92],[562.33,182.33],[606.96,241],[526.28,256.26],[554.37,274.59],[552.59,341.8],[551.13,369.54],[468.9,270.65],[490.86,317.29],[466.04,339.27],[454.45,367.34],[436.12,388.61],[384.8,381.95],[413.65,297.71],[382.84,318.61],[324.34,290.54],[299.78,277.54],[380.62,248.87]].map(([x,y])=>[x-84,y+34]);        /* pictures 1 and 2 are centred on the card, at 366,280 */
/* phase 2: rays around the microphone, [angle, radii...] in the order of the Figma dots */
const RAYS=[[198,68,92,116,140],[216,68,92],[234,68,92],[252,92,116,140,68],[270,164,188,68,92,116,140],[288,140,68,92,116],[306,68,92],[324,68,92],[342,116,140,68,92],[0,68,92,116,140,164,188],[18,68,92,116,140],[36,68,92],[54,68,92],[72,92,116,140,68],[90,68,92,116,140,164,188],[108,68,92,116,140],[126,68,92],[144,68,92],[162,92,116,140,68],[180,68,92,116,140,164,188],
[198,164,188],[216,116],[234,116],[252,164,188],[270,212],[288,164,188],[306,116],[324,116],[342,188,164],[0,212],[18,164,188],[36,116],[54,116],[72,164,188],[90,212],[108,188,164],[126,116],[144,116],[162,164,188],[180,212]];
const P2=RAYS.flatMap(([a,...rs])=>rs.map(r=>[366+r*Math.cos(rad(a)),280+r*Math.sin(rad(a))]));
/* phase 3: five use cases, two lines of dots each: [public, public, leaders, leaders] */
const ROWS=[[12,11,4,5],[9,8,3,4],[8,7,2,3],[5,5,2,2],[4,3,1,2]];
const line=(k,l,from,n)=>Array.from({length:n},(_,i)=>[232+(from+i)*24,62+k*84+l*24]);
const P3=[...ROWS.flatMap((r,k)=>[...line(k,0,0,r[0]),...line(k,1,0,r[1])]),...ROWS.flatMap((r,k)=>[...line(k,0,r[0],r[2]),...line(k,1,r[1],r[3])])];
const PICS=[P1,P2,P3],RAD=[10,8,10];
/* icons: [phase, sprite name, centre x, centre y, tile radius, icon size, class] */
const ICONS=[[0,'doc',170,208,24,20,''],[0,'mic',330,76,24,20,''],[0,'chart',526,148,24,20,''],[0,'news',562,352,24,20,''],
[1,'mic',366,280,40,36,'mic'],[1,'eye',498,148,28,24,'k2'],[1,'chart',498,412,28,24,'k2'],[1,'flow',234,412,28,24,'k2'],[1,'db',234,148,28,24,'k2'],
[2,'truck',174,74,22,20,'k3'],[2,'store',174,158,22,20,'k3'],[2,'screen',174,242,22,20,'k3'],[2,'chart',174,326,22,20,'k3'],[2,'users',174,410,22,20,'k3'],[2,'bolt',638,74,22,20,'bolt'],[2,'bolt',542,158,22,20,'bolt']];

/* ---- colours come from the CSS variables, so both themes work ---- */
let C;
const readColours=()=>{const cs=getComputedStyle(sec),rgb=n=>{let h=cs.getPropertyValue('--hiw-'+n).trim().slice(1);if(h.length===3)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
 const three=n=>[1,2,3].map(k=>rgb(n+'-'+k));C={card:three('card'),pub:three('pub'),led:three('led'),line:three('led-line'),on:rgb('no-on'),no:rgb('no'),mk:rgb('mk'),mkOn:rgb('mk-on'),mi:rgb('mk-icon'),miOn:rgb('mk-icon-on')}};
const css=(a,b,t)=>`rgb(${a.map((x,i)=>Math.round(mix(x,b[i],t))).join()})`;
const at=(list,v)=>{const i=Math.min(1,Math.floor(v));return css(list[i],list[i+1],ease(clamp(v-i)))};

/* number card: its width, and how far it may hang out on the left of a picture card of width w */
const wide=matchMedia('(min-width:1024px)');
const statW=k=>clamp(176*k,150,176),sideRoom=w=>wide.matches?72:(document.documentElement.clientWidth-w)/2-8;

/* ---- one picture card ---- */
const makeScene=card=>{
 const svg=$('svg',card),orbit=$('.hiw-orbit',card),infos=[$$('.hiw-stat p',card),$$('.hiw-key',card)];
 svg.innerHTML=ICONS.map(([k,n,,,r,s,c])=>`<g class="hiw-ic ${c}"><circle class="bg" r="${r}"/><use href="#${n}" x="${-s/2}" y="${-s/2}" width="${s}" height="${s}"/></g>`).join('')+`<g class="pub">${'<circle/>'.repeat(72)}</g><g class="led" stroke-width="2">${'<circle/>'.repeat(28)}</g>`;
 const icons=$$('.hiw-ic',svg),gp=$('.pub',svg),gl=$('.led',svg),dots=[...gp.children,...gl.children];
 let sm=false,md=false;
 /* medium card: pictures 1 and 2 are a little smaller, clear of the key.
    small card: pictures 1 and 2 are cropped to their own square, picture 3 is scaled into it */
 const pos=(k,x,y)=>!sm?(md&&k<2?[366+(x-366)*.9,268+(y-280)*.9,.9]:[x,y,1]):k<2?[x-366+230,y-280+234,1]:[(x-406)*.88+230,(y-242)*.88+200,.88];
 const size=([w,h,small])=>{const k=w/732,sw=statW(k);sm=small;
  const foot=w<560?100:12;                /* small card: room under the picture; a wide, low card has the number and key beside it */
  card.style.setProperty('--sw',sw+'px');card.style.setProperty('--ov',Math.max(sw-142*k,Math.min(48*k,sideRoom(w)))+'px');md=!sm&&w<560;card.classList.toggle('sm',sm);card.classList.toggle('md',md);card.style.width=w+'px';card.style.height=h+'px';card.style.setProperty('--k',k);
  if(sm){svg.setAttribute('viewBox','0 0 460 460');svg.style.top='12px';svg.style.height=(h-12-foot)+'px'}else{svg.setAttribute('viewBox','0 0 732 560');svg.style.top='';svg.style.height=''}
  /* the ring is an image: place it over the same point of the drawing */
  const s=sm?Math.min(w,h-12-foot)/460:w/732,[ox,oy]=pos(0,366,280),l=sm?(w-460*s)/2:0,t=sm?12+(h-12-foot-460*s)/2:0;
  const d=416*s*pos(0,0,0)[2];
  Object.assign(orbit.style,{width:d+'px',height:d+'px',left:l+ox*s-d/2+'px',top:t+oy*s-d/2+'px'})};
 const render=(v,grow=1)=>{
  const i=Math.min(1,Math.floor(v)),f=clamp(v-i),A=PICS[i],B=PICS[i+1];
  dots.forEach((d,n)=>{const o=(n*37%100)/100,t=ease(clamp(f*1.35-o*.35)),a=pos(i,...A[n]),b=pos(i+1,...B[n]);
   d.setAttribute('cx',mix(a[0],b[0],t).toFixed(2));d.setAttribute('cy',mix(a[1],b[1],t).toFixed(2));
   d.setAttribute('r',Math.max(0,mix(RAD[i]*a[2],RAD[i+1]*b[2],t)*ease(clamp(grow*1.6-o*.6))-(n>71?1:0)).toFixed(2))});   /* the last 28 have a 2px line, half of it outside */
  gp.setAttribute('fill',at(C.pub,v));gl.setAttribute('fill',at(C.led,v));gl.setAttribute('stroke',at(C.line,v));
  card.style.background=at(C.card,v);
  icons.forEach((g,n)=>{const[k,,x,y,,,c]=ICONS[n],w=ease(clamp(1-Math.abs(v-k)*2.4))*(k?1:clamp(grow*2-1)),[px,py,s]=pos(k,x,y),ps=s;g.setAttribute('transform',`translate(${px} ${py}) scale(${(ps*mix(.6,1,w)).toFixed(3)})`);g.setAttribute('opacity',w.toFixed(3))});
  orbit.style.opacity=clamp(1-v*2.4);orbit.style.transform=`rotate(${v*60}deg) scale(${1-v*.15})`;
  infos.forEach(set=>set.forEach((el,k)=>{const w=clamp(1-Math.abs(v-k)*1.9);el.style.opacity=w;el.style.visibility=w?'visible':'hidden'}));
 };
 return{size,render};
};

/* ---- parts of the pinned stage ---- */
const track=$('.hiw-track'),pin=$('.hiw-pin'),head=$('.hiw-h'),viz=$('.hiw-stage>.hiw-viz'),card=$('.hiw-card',viz),dial=$('.hiw-dial'),disc=$('svg',dial),ticks=$('.hiw-ticks'),nos=$$('.hiw-no'),marks=$$('.hiw-mk'),texts=$$('.hiw-p');
const room=matchMedia('(min-height:600px), (max-width:1023px) and (min-height:530px)'),still=matchMedia('(prefers-reduced-motion: reduce)');
const main=makeScene(card);let stills=null,pinned=null,v=0,grow=0,R=360,drop=0,hh=0,raf=0,last=0;

const renderAll=()=>{main.render(v,grow);
 const side=wide.matches,sign=side?1:-1;
 ticks.setAttribute('transform',`rotate(${-36*v*sign} 460 460)`);
 const off=side?Math.max(56,R*.18):44,cx=side?0:dial.clientWidth/2,cy=side?0:R*-.81+8+drop;
 nos.forEach((b,k)=>{const th=36*(k-v),near=ease(clamp(1-Math.abs(k-v))),a=rad(side?th:90-th),r=R+off;
  b.style.transform=`translate(-50%,-50%) translate(${(cx+r*Math.cos(a)).toFixed(1)}px,${(cy+r*Math.sin(a)).toFixed(1)}px) rotate(${(th*sign).toFixed(2)}deg) scale(${mix(.667,1,near).toFixed(3)})`;
  const o=clamp(2-Math.abs(k-v));b.style.opacity=o;b.style.visibility=o<.05?'hidden':'visible';b.style.color=css(C.no,C.on,near);
  /* the phase's icon travels with its number, on the rim; the current one is larger and dark */
  const m=marks[k];m.style.transform=`translate(-50%,-50%) translate(${(cx+R*Math.cos(a)).toFixed(1)}px,${(cy+R*Math.sin(a)).toFixed(1)}px) scale(${mix(.75,1,near).toFixed(3)})`;
  const mo=side||drop?o:near;m.style.opacity=mo;m.style.visibility=mo<.05?'hidden':'visible';m.style.background=css(C.mk,C.mkOn,near);m.style.color=css(C.mi,C.miOn,near);
  if(near>.5)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 texts.forEach((t,k)=>{const w=clamp(1-Math.abs(v-k)*1.9);t.style.opacity=w;t.style.transform=`translateY(${((k-v)*56).toFixed(1)}px)`});
};

/* ---- scroll position to phase. A phase is never shown half way: passing a border plays the whole turn to the next phase,
   also when the visitor stops scrolling right on it. The borders have some slack, so tiny scrolls do not flip back and forth.
   A fast flick over two borders still shows the card in between: one turn at a time, with a short rest (HOLD) ---- */
const BORDERS=[.32,.68],SLACK=.02,CENTRE=[.12,.5,.88],TURN=900,HOLD=700;
let phase=0,from=0,turn=1,landed=-HOLD,direct=null;       /* landed: when the last turn ended; direct: phase chosen by a click on its number, no stop in between */
                                         /* turn: 0 to 1 while going from v = from to v = phase */
const progress=()=>clamp((-track.getBoundingClientRect().top-hh)/(track.offsetHeight-pin.offsetHeight));
const phaseAt=p=>{let k=phase;while(k<2&&p>BORDERS[k]+SLACK)k++;while(k>0&&p<BORDERS[k-1]-SLACK)k--;return k};
const frame=now=>{raf=0;if(!pinned)return;const dt=last?Math.min(50,now-last):16;last=now;
 let k=phaseAt(progress());if(direct===k)direct=null;if(direct!==null)k=direct;
 const back=(k-phase)*(phase-from)<0;                             /* turning round half way: follow at once */
 if(k!==phase&&(direct!==null||back||(turn===1&&now-landed>=HOLD))){phase=direct!==null?k:phase+Math.sign(k-phase);from=v;turn=0}
 if(turn<1){turn=Math.min(1,turn+dt/TURN);v=turn<1?mix(from,phase,ease(turn)):phase;if(turn===1){landed=now;from=phase}}
 if(seen&&grow<1)grow=Math.min(1,grow+dt/1100);
 renderAll();if(turn<1||k!==phase||(seen&&grow<1))raf=requestAnimationFrame(frame);else last=0};
const kick=()=>{if(!raf&&pinned){raf=requestAnimationFrame(frame)}};
let seen=false;
new IntersectionObserver(es=>{if(es[0].isIntersecting){seen=true;kick()}},{threshold:.35}).observe(card);
/* ---- no card can be skipped by a fast flick (Prabhu, Dec 25). While the stage is pinned, wheel, trackpad and touch scrolling cannot go
   further than the zone of the card on screen until that card has been fully shown for HOLD. The stage does not move while pinned, so the
   hold is not visible as a jump. Links, the phase numbers, the keyboard and the scrollbar are never held. ---- */
const AHEAD=[BORDERS[0]+SLACK+.004,BORDERS[1]+SLACK+.004,.86],BACK=[.14,BORDERS[0]-SLACK-.004,BORDERS[1]-SLACK-.004];
let hand=false,quiet=0,before=null;       /* hand: the visitor is scrolling by wheel, trackpad or finger; before: progress at the last scroll event */
const shown=()=>turn===1&&performance.now()-landed>=HOLD;
/* where scrolling from progress a to b has to stop, or null */
const stopAt=(a,b)=>{const k=phase,e=.004;
 if(b>a&&a<=AHEAD[k]+e&&b>AHEAD[k]&&(k<2||!shown()))return AHEAD[k];
 if(b<a&&a>=BACK[k]-e&&b<BACK[k]&&(k>0||!shown()))return BACK[k];
 return null};
const byHand=()=>{hand=true;clearTimeout(quiet);quiet=setTimeout(()=>{hand=false},400)};
const goTo=q=>{const y=track.getBoundingClientRect().top+scrollY+hh+q*(track.offsetHeight-pin.offsetHeight);scrollTo({top:y,behavior:'instant'})};
addEventListener('scroll',()=>{if(!pinned)return;
 if(hand)byHand();
 const r=track.getBoundingClientRect();let q=progress();
 if(before===null)before=q;
 if(hand&&direct===null){
  if(before===0&&q>0||before===1&&q<1)landed=Math.max(landed,performance.now());      /* just arrived: the first card gets its time too */
  const s=stopAt(before,q);if(s!==null){goTo(s);q=s}
 }else if(q===0||q===1){                                              /* passed by a link: be ready for the way back */
  const k=q<.5?0:2;if(k!==phase||turn<1){phase=from=v=k;turn=1;renderAll()}}
 before=q;
 if(phaseAt(q)!==phase)kick()},{passive:true});
track.addEventListener('wheel',e=>{if(!pinned||e.ctrlKey||!e.deltaY)return;byHand();
 const q=progress(),px=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
 if(direct===null&&e.cancelable&&q>0&&q<1&&stopAt(q,q+px/(track.offsetHeight-pin.offsetHeight))!==null&&Math.abs(q-(px>0?AHEAD:BACK)[phase])<.006)e.preventDefault()},{passive:false});
['wheel','touchmove'].forEach(e=>addEventListener(e,byHand,{passive:true}));
['click','mousedown','keydown'].forEach(e=>addEventListener(e,()=>{hand=false},{capture:true,passive:true}));
['wheel','pointerdown','touchstart','keydown'].forEach(e=>addEventListener(e,()=>{if(direct!==null){direct=null;kick()}},{passive:true}));
nos.forEach((b,k)=>b.addEventListener('click',()=>{direct=k;kick();scrollTo({top:track.getBoundingClientRect().top+scrollY+hh+CENTRE[k]*(track.offsetHeight-pin.offsetHeight),behavior:'smooth'})}));

/* ---- layout ---- */
const stage=$('.hiw-stage'),HEADER=96;      /* height of the site header bar after scrolling */
/* on desktop the card is drawn at 90% of the room it has (Prabhu, Dec 24), with its right edge on the page grid */
const DESK=.9;
/* width, height, small? The small card is for phones, and wherever the number card would cover the icons of picture 3 */
const fit=(w,h)=>{const c=Math.min(w,h*732/560);return c<400||statW(c/732)-142*c/732>sideRoom(c)?[w,Math.min(h,w*1.28),true]:[c,c*560/732,false].map(x=>wide.matches&&x?x*DESK:x)};
const toRight=(el,w)=>el.style.paddingLeft=wide.matches?el.clientWidth-w+'px':'';
const layout=()=>{
 const m=room.matches&&!still.matches;
 if(m!==pinned){pinned=m;sec.classList.toggle('pinned',m);sec.classList.toggle('stacked',!m);
  if(!m){texts.forEach(t=>{t.style.opacity='';t.style.transform=''});
   if(!stills)stills=texts.map((t,k)=>{const x=viz.cloneNode(true);$('.hiw-card>svg',x).innerHTML='';t.append(x);return{el:x,s:makeScene($('.hiw-card',x)),k}})}
  else if(stills){stills.forEach(x=>x.el.remove());stills=null}}
 if(!m){stills.forEach(x=>{const f=fit(x.el.clientWidth,1e4);x.s.size(f);toRight(x.el,f[0]);x.s.render(x.k)});return}
 hh=wide.matches?0:head.offsetHeight;sec.style.setProperty('--hh',hh+'px');sec.style.setProperty('--pin-h',pin.offsetHeight+'px');
 const cap=$('.cap',viz),capH=cap.offsetHeight+parseFloat(getComputedStyle(cap).marginTop);
 const box=fit(viz.clientWidth,Math.max(160,viz.clientHeight-capH));const mid=box[1]/2/(wide.matches?DESK:1);main.size(box);toRight(viz,box[0]);card.style.marginTop=mid-box[1]/2+'px';      /* same centre line as the dial */
 sec.style.setProperty('--cy',mid+'px');
 /* tall desktop windows: heading, card and caption sit in the middle of the space below the site header (Prabhu, Dec 25) */
 const above=head.offsetTop+parseFloat(getComputedStyle(head).paddingTop)-HEADER,below=pin.offsetHeight-(stage.offsetTop+card.offsetTop+card.offsetHeight+capH);
 sec.style.setProperty('--down',wide.matches?Math.max(0,Math.round((below-above)/2))+'px':'0px');
 R=disc.getBoundingClientRect().width*360/920;drop=wide.matches?0:parseFloat(getComputedStyle(dial).getPropertyValue('--drop'))||0;
 sec.style.setProperty('--ov',Math.max(0,parseFloat(card.style.getPropertyValue('--ov'))-(parseFloat(viz.style.paddingLeft)||0))+'px');
 if(!raf){v=from=phase=phaseAt(progress());turn=1;renderAll()}
};
readColours();layout();
new ResizeObserver(layout).observe(sec);
addEventListener('resize',layout,{passive:true});
[wide,room,still].forEach(q=>q.addEventListener('change',layout));
document.fonts&&document.fonts.ready.then(layout);
document.addEventListener('themechange',()=>{readColours();if(pinned)renderAll();else layout()});
})();
