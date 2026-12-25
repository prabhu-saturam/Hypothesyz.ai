{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;

/* ---- data-built sections ---- */
const radars=[
 {t:'Consulting firm',i:'building',v:[.3,.28,.62],c:'#5670a2',f:'rgba(86,112,162,.18)',verdict:'Slow and costly'},
 {t:'AI chatbot',i:'chat',v:[.95,.95,.32],c:'#5670a2',f:'rgba(86,112,162,.18)',verdict:'Fast but generic'},
 {t:'Hypothesyz',us:1,v:[.88,.85,.95],c:'#14ccba',f:'rgba(20,204,186,.28)',verdict:'Fast and specific'}];
const cx=150,cy=128,R=96,ang=[-90,150,30].map(a=>a*Math.PI/180);
const pt=(k,s)=>[cx+R*s*Math.cos(ang[k]),cy+R*s*Math.sin(ang[k])];
$('#gap3').innerHTML=radars.map((r,j)=>{
 const grid=[.33,.66,1].map(s=>`<polygon points="${[0,1,2].map(k=>pt(k,s).join(',')).join(' ')}" fill="none" stroke="${r.us?'rgba(255,255,255,.14)':'#e1e6f0'}"/>`).join('');
 const spokes=[0,1,2].map(k=>`<line x1="${cx}" y1="${cy}" x2="${pt(k,1)[0]}" y2="${pt(k,1)[1]}" stroke="${r.us?'rgba(255,255,255,.14)':'#e1e6f0'}"/>`).join('');
 const poly=r.v.map((s,k)=>pt(k,s).join(',')).join(' ');
 const dots=r.v.map((s,k)=>{const[p,q]=pt(k,s);return `<circle cx="${p}" cy="${q}" r="4" fill="${r.c}" stroke="${r.us?'#001866':'#fff'}" stroke-width="2"/>`}).join('');
 const head=r.us?`<svg class="logo" viewBox="0 0 209 49" role="img" aria-label="Hypothesyz"><use href="#logo"/></svg>`:`<h3><span>${ic(r.i)}</span>${r.t}</h3>`;
 return `<div class="card rad rv${r.us?' us':''}" style="--d:${j*.1}s">${head}<svg class="r" viewBox="0 0 300 250" role="img" aria-label="${r.t}: speed ${Math.round(r.v[0]*10)}, affordable ${Math.round(r.v[1]*10)}, fit ${Math.round(r.v[2]*10)} out of 10">${grid}${spokes}<g class="poly" style="--d:${.3+j*.15}s"><polygon points="${poly}" fill="${r.f}" stroke="${r.c}" stroke-width="2"/>${dots}</g><text x="150" y="20" text-anchor="middle">Speed</text><text x="44" y="226" text-anchor="middle">Affordable</text><text x="258" y="226" text-anchor="middle">Fit</text></svg><span class="verdict">${r.verdict}</span></div>`}).join('');

const S={ok:'#139241',chk:'#db8a11',miss:'#a11111',plan:'#14ccba'};
const phases=[
 {n:'01',lab:'Pre-assessment',h:'What the public record says',d:'Enter a company name. The tool reads filings, earnings calls, industry data and news, and builds the company landscape.',li:['Company profile, lines of business, tech and data stack','P&L baseline and AI Maturity','Assessment Readiness Score'],
  core:{pct:72,big:'72%',sm:'Readiness',gate:60},L:[['Profile','18','profile','ok'],['Business lines','12','layers','chk'],['Tech','9','server','chk']],R:[['Data','4','db','miss'],['P&L','6','chart','ok'],['AI maturity','7','sparkle','chk']],lg:[['Ready','ok'],['To check','chk'],['Missing','miss']]},
 {n:'02',lab:'Assessment',h:'What only your people know',d:'Short, role-specific interviews with your leaders, plus a look at your reports, data and processes.',li:['Leader interviews, fitted to each role','Data and BI assessment','Process assessment and pain points'],
  core:{pct:75,big:'3/4',sm:'Interviews'},L:[['CEO','30 min','user','ok'],['LoB heads','45 min','chart','ok']],R:[['Directors','45 min','flow','ok'],['Tech owners','40 min','db','chk']],lg:[['Done','ok'],['Scheduled','chk']]},
 {n:'03',lab:'Post-assessment',h:'The plan',d:'Use cases with KPIs and ROI, ranked with you, then built into a report you can revise until it is final.',li:['Ranked use cases with KPIs and ROI','Assessment report for the board','Phased 2 to 3 year roadmap'],
  core:{pct:100,big:'−25%',sm:'Top quick win'},L:[['Use cases','5','rank','plan'],['Quick wins','2','bolt','plan']],R:[['Roadmap','3 yrs','map','plan'],['Sources cited','56','link','plan']],lg:[['Sample · illustrative','']]}];
const node=([l,v,i,s],k)=>`<div class="nd" data-s="${s}" style="--c:${S[s]};--d:${.35+k*.08}s"><span class="bx">${ic(i)}</span><span><small>${l}</small><b>${v}</b></span></div>`;
($('#stage')||{}).innerHTML=`<nav class="stepper" aria-label="Phases">${phases.map((p,k)=>`<a href="#ph${k}" data-k="${k}"><span class="t"><i></i></span>${p.n} ${p.lab}</a>`).join('')}</nav>`+phases.map((p,k)=>{
 const g=p.core.gate?`<circle class="gate" r="7" cx="${50+38*Math.cos((p.core.gate/100)*2*Math.PI)}" cy="${50+38*Math.sin((p.core.gate/100)*2*Math.PI)}"/>`:'';
 return `<article class="ph" id="ph${k}" aria-label="Phase ${k+1} of 3: ${p.lab}"><div class="txt"><div class="ph-num"><b>${p.n}</b><span><em>Phase ${k+1} of 3</em><strong>${p.lab}</strong></span></div><h3>${p.h}</h3><p class="d">${p.d}</p><ul>${p.li.map(x=>`<li>${x.replace('&','&amp;')}</li>`).join('')}</ul></div>
 <div class="hub" role="img" aria-label="${p.lab}: ${p.core.big} ${p.core.sm}. ${[...p.L,...p.R].map(x=>x[0]+' '+x[1]).join(', ')}"><svg class="lk"></svg><div class="col l">${p.L.map(node).join('')}</div><div class="core"><svg viewBox="0 0 100 100"><circle class="tr" cx="50" cy="50" r="38"/><circle class="ar" cx="50" cy="50" r="38" pathLength="100" data-pct="${p.core.pct}" style="stroke-linecap:${p.core.pct<100?'round':'butt'}"/>${g}</svg><div><b class="${p.core.big.length>3?'long':''}">${p.core.big}</b><small>${p.core.sm}</small></div></div><div class="col r">${p.R.map((x,j)=>node(x,j+p.L.length)).join('')}</div><div class="lg">${p.lg.map(([t,s])=>`<span>${s?`<i style="--c:${S[s]}"></i>`:''}${t}</span>`).join('')}</div></div></article>`}).join('');

const leaders=[['CEO','eye',30,'Vision',6],['LoB heads','chart',45,'P&L',8],['Directors','flow',45,'Processes',10],['Tech owners','db',40,'Systems & data',8]];
$('#ldr').innerHTML=`<div class="card lp-card"><p class="lp-h">One interview per layer</p>`+leaders.map(([r,i,m,t,q],k)=>`<div class="lp lp${k+1} rv" style="--d:${.1+k*.1}s"><span class="avt">${ic(i)}</span><span class="lp-r"><b>${r}</b><span class="lp-t">${t.replace('&','&amp;')}</span></span><span class="lp-q"><span aria-hidden="true">${'<i></i>'.repeat(q)}</span>${q} questions</span></div>`).join('')+`</div><p class="lp-cap">Sample interview plan · illustrative</p>`;

const ws=[['Board & strategy','flag',[1,1,1,1],'#001866'],['Lines of business','layers',[1,1,1,1],'#37548f'],['Tech & data','db',[1,1,1,0],'#bcc7dd'],['Use cases','sparkle',[1,1,1,1],'tealfade'],['People','users',[1,1,1,1],'dash']];
const tf=['#14ccba','#69d8c8','#98e3d7','#c0eee6'];
$('#casc').innerHTML=`<div class="hdr2" aria-hidden="true"><span>Quick wins</span><span>Year 1</span><span>Year 2</span><span>Year 3</span></div>`+ws.map(([n,i,a,c],k)=>{
 const on=a.lastIndexOf(1);const lc=c==='tealfade'?'linear-gradient(90deg,#14ccba,#c0eee6)':c==='dash'?'transparent':'#e1e6f0';
 const desc=`${n}: active in ${a.map((x,j)=>x?['quick wins','year 1','year 2','year 3'][j]:'').filter(Boolean).join(', ')}`;
 return `<div class="wk rv" style="--o:${k*24}px;--d:${k*.08}s" role="img" aria-label="${desc.replace('&','&amp;')}"><span class="avt">${ic(i==='flag'?'map':i)}</span><strong>${n.replace('&','&amp;')}</strong><span class="trk" style="--len:${on};--lc:${lc}">${a.map((x,j)=>`<span><i class="${!x?'off':c==='dash'?'ds':''}" style="--c:${c==='tealfade'?tf[j]:c};--d:${.4+k*.08+j*.12}s"></i></span>`).join('')}</span></div>`}).join('');

const faqs=[['Is the Assessment Readiness Score a measure of how AI-ready we are?','No. It shows how complete the company picture is after the pre-assessment. How far along you are with AI today is shown separately, as AI Maturity.'],
 ['How much time do our leaders need to give?','A short set of questions picked for each leader’s role and the time they can give.'],
 ['How is this different from a consulting firm or an AI chatbot?','A consulting firm takes months and a large fee. A general AI chatbot only knows the web. Hypothesyz.ai reads the public record first, then adds what only your own leaders know.'],
 ['Where does our data go?','Interview notes and company data are used only for your assessment.'],
 ['Can we see a sample report first?','Yes. A sample board report shows the executive summary, recommendations, roadmap, team and every source cited.']];
($('#acc')||{}).innerHTML=faqs.map(([q,a],k)=>`<div class="it"><h3><button type="button" aria-expanded="${k===0}" aria-controls="fa${k}" id="fq${k}">${q}<span class="pm">${ic('plus')}</span></button></h3><div class="pn" id="fa${k}" role="region" aria-labelledby="fq${k}"><div><p>${a}</p></div></div></div>`).join('').replaceAll('#plus','#pls');
document.querySelector('defs').insertAdjacentHTML('beforeend','<symbol id="pls" viewBox="0 0 20 20"><path d="M10 4V16M4 10H16"/></symbol><symbol id="flag" viewBox="0 0 20 20"><path d="M4.5 17.5V3"/><path d="M4.5 3.5H14.5L12.5 7L14.5 10.5H4.5"/></symbol>');
$$('#acc button').forEach((b,k)=>{const it=b.closest('.it');if(k===0)it.classList.add('open');b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);it.classList.toggle('open',o)})});

/* ---- reveal + play ---- */
const countUp=el=>{const to=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'';if(reduce){return}const t0=performance.now(),dur=1200;const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=pre+Math.round(to*e)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const play=el=>{el.classList.add('in');$$('[data-count]',el).forEach(countUp);$$('circle.ar[data-pct]',el).forEach(c=>c.style.strokeDasharray=c.dataset.pct+' 100')};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');if(t.hasAttribute('data-play'))play(t);io.unobserve(t)}}),{rootMargin:'0px 0px -12% 0px',threshold:.15});
$$('.rv,[data-play]').forEach(el=>{if(reduce){el.classList.add('in');if(el.hasAttribute('data-play'))play(el)}else io.observe(el)});
$$('.lc').forEach(c=>{const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){$$('circle.ar',c).forEach(x=>x.style.strokeDasharray=x.dataset.pct+' 100');o.disconnect()}},{threshold:.4});o.observe(c)});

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
const rot=$('#rot');if(rot){   /* Hero-Section.html has its own headline, in hero-dots.js */
const ph=$$('.rotc>span',rot);let ri=0;
const fit=()=>{rot.style.setProperty('--pw',ph[ri].offsetWidth+'px')};fit();
/* Figma timing: sparks fade out (.2s), phrase column slides up (.5s ease-in-out), sparks move to the new edges and pop back in */
if(!reduce)setInterval(()=>{rot.classList.remove('pop');rot.classList.add('hide');
 setTimeout(()=>{const a=ph[ri];a.classList.remove('on');a.classList.add('gone');ri=(ri+1)%ph.length;const b=ph[ri];b.classList.remove('gone');void b.offsetWidth;b.classList.add('on');fit();
  setTimeout(()=>{a.classList.add('nt');a.classList.remove('gone');void a.offsetWidth;a.classList.remove('nt')},550)},200);
 setTimeout(()=>{rot.classList.remove('hide');void rot.offsetWidth;rot.classList.add('pop')},700)},3000);
document.fonts&&document.fonts.ready.then(fit);
}

if($('#how')){
/* ---- hub links ---- */
const drawHub=h=>{const svg=$('svg.lk',h),c=$('.core',h);if(getComputedStyle(svg).display==='none')return;const hb=h.getBoundingClientRect(),cb=c.getBoundingClientRect();const cx=cb.left+cb.width/2-hb.left,cy=cb.top+cb.height/2-hb.top,r=cb.width/2;
 svg.setAttribute('viewBox',`0 0 ${hb.width} ${hb.height}`);
 svg.innerHTML=$$('.nd',h).map((n,k)=>{const b=n.getBoundingClientRect(),left=b.left+b.width/2<cb.left;const nx=(left?b.right:b.left)-hb.left,ny=b.top+b.height/2-hb.top;const a=Math.atan2(ny-cy,nx-cx),sx=cx+Math.cos(a)*r,sy=cy+Math.sin(a)*r,mx=(sx+nx)/2;const s=n.dataset.s;
  return `<path class="${s==='miss'||(s==='chk'&&n.closest('#ph1'))?'dash':''}" pathLength="1" style="--d:${.2+k*.08}s" stroke="${S[s]}" d="M${sx} ${sy}C${mx} ${sy} ${mx} ${ny} ${nx} ${ny}"/>`}).join('')};
const hubs=$$('.hub');const drawAll=()=>hubs.forEach(drawHub);
new ResizeObserver(drawAll).observe($('#stage'));document.fonts&&document.fonts.ready.then(drawAll);
const goHub=h=>{if(h.classList.contains('go'))return;drawHub(h);void h.offsetWidth;h.classList.add('go');setTimeout(()=>drawHub(h),1300);const c=$('circle.ar',h);c.style.strokeDasharray=c.dataset.pct+' 100'};
/* reset a hub so its diagram builds again the next time its phase scrolls in */
const resetHub=h=>{h.classList.remove('go');const c=$('circle.ar',h);c.style.strokeDasharray='0 100'};

/* ---- how it works: scroll-driven ---- */
const how=$('#how'),steps=$$('.stepper a'),arts=$$('.ph');
const mq=matchMedia('(min-width:1024px) and (min-height:780px)');
let mode=null;
const hubIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)goHub(e.target)}),{threshold:.35});
let curK=-1;
const setPhase=(k,prog,vis=true)=>{if(k!==curK){arts.forEach((a,j)=>{if(j!==k)resetHub($('.hub',a))});curK=k}arts.forEach((a,j)=>{a.classList.toggle('on',j===k);a.setAttribute('aria-hidden',j!==k)});steps.forEach((s,j)=>{s.classList.toggle('done',j<k);if(j===k)s.setAttribute('aria-current','step');else s.removeAttribute('aria-current');$('i',s).style.width=j<k?'100%':j===k?Math.round(prog*100)+'%':'0'});const h=$('.hub',arts[k]);if(vis)goHub(h);else resetHub(h)};
const onHow=()=>{if(mode!=='sticky')return;const r=how.getBoundingClientRect(),span=how.offsetHeight-innerHeight;const p=Math.min(1,Math.max(0,-r.top/span));const k=Math.min(2,Math.floor(p*3));setPhase(k,Math.min(1,p*3-k),r.top<innerHeight*.5&&r.bottom>innerHeight*.5)};
const setMode=()=>{const m=mq.matches&&!reduce?'sticky':'flow';if(m===mode)return;mode=m;how.classList.toggle('sticky',m==='sticky');
 if(m==='sticky'){hubIO.disconnect();curK=-1;onHow()}else{arts.forEach(a=>{a.classList.remove('on');a.removeAttribute('aria-hidden');hubIO.observe($('.hub',a))})}
 requestAnimationFrame(drawAll)};
mq.addEventListener('change',setMode);setMode();
addEventListener('scroll',onHow,{passive:true});
steps.forEach((s,k)=>s.addEventListener('click',e=>{if(mode!=='sticky')return;e.preventDefault();const span=how.offsetHeight-innerHeight;scrollTo({top:how.offsetTop+span*(k/3+.02),behavior:reduce?'auto':'smooth'})}));
if(reduce)hubs.forEach(goHub);

}
/* ---- evidence markers ---- */
$$('.mk button').forEach(b=>{const c=$('#c'+b.dataset.c);const on=v=>{b.classList.toggle('hi',v);c.classList.toggle('hi',v)};b.addEventListener('mouseenter',()=>on(true));b.addEventListener('mouseleave',()=>on(false));b.addEventListener('focus',()=>on(true));b.addEventListener('blur',()=>on(false));b.addEventListener('click',()=>{c.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});on(true)})});

/* ---- peer distribution ---- */
const plot=$('#plot');
const drawPlot=()=>{const W=plot.clientWidth,H=220,base=176,x0=12,x1=W-12;const step=W<500?10:W<900?12:14,D=step-4,MAXN=W<500?9:8;
 const g=(v,m,s)=>Math.exp(-.5*((v-m)/s)**2),dens=v=>.55*g(v,3.35,.62)+.45*g(v,2.35,.48);const xAt=v=>x0+(v-1)/4*(x1-x0),you=3.1,YX=xAt(you);
 let mx=0;for(let x=x0;x<=x1;x+=2)mx=Math.max(mx,dens(1+(x-x0)/(x1-x0)*4));
 let h='';let col=0;for(let x=x0+step/2;x<=x1;x+=step,col++){const v=1+(x-x0)/(x1-x0)*4,n=Math.round(dens(v)/mx*MAXN),ah=x>YX;for(let i=0;i<n;i++)h+=`<circle class="d" cx="${x.toFixed(1)}" cy="${base-10-i*step}" r="${D/2}" fill="${ah?'#98e3d7':'#778cb6'}" style="--o:${ah?.9:.55};--dl:${(col*.012+i*.03).toFixed(2)}s"/>`}
 for(let l=1;l<=5;l++)h+=`<text x="${xAt(l)}" y="${base+28}" text-anchor="middle">${l}</text><rect x="${xAt(l)-1}" y="${base-2}" width="2" height="8" fill="#99aac9"/>`;
 h=`<rect x="0" y="${base}" width="${W}" height="2" fill="rgba(153,170,201,.5)"/>`+h+`<line x1="${YX}" y1="40" x2="${YX}" y2="${base}" stroke="#14ccba" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${YX}" cy="${base+1}" r="9" fill="#14ccba" stroke="#001866" stroke-width="3"/><g transform="translate(${YX},22)"><rect x="-30" y="-14" width="60" height="28" rx="14" fill="#14ccba"/><text x="0" y="5" text-anchor="middle" style="fill:#001866">You</text></g>${W>600?`<text x="${YX+44}" y="27" style="fill:#98e3d7">→ Peers ahead</text>`:''}`;
 plot.innerHTML=h};
new ResizeObserver(drawPlot).observe(plot);
}

/* Data sources globe: scale the 1488px stage to fit, run animations only while visible */
(()=>{const g=document.querySelector('.gsrc');if(!g)return;
const fit=()=>g.style.setProperty('--gs',Math.min(1,g.clientWidth/1488));
fit();addEventListener('resize',fit,{passive:true});
new IntersectionObserver(es=>g.classList.toggle('on',es[0].isIntersecting)).observe(g);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)g.classList.add('go');
else{const go=new IntersectionObserver(es=>{if(es[0].isIntersecting){g.classList.add('go');go.disconnect()}},{threshold:.35});go.observe(g)}})();

/* final CTA globe: spin only while on screen */
(()=>{const f=document.querySelector('.fcta');if(f)new IntersectionObserver(es=>f.classList.toggle('on',es[0].isIntersecting)).observe(f)})();

/* boardroom diagram v2: scale the 636px Figma stage to the card's width */
(()=>{const b=document.querySelector('.b2');if(!b)return;const st=b.querySelector('.b2-st');new ResizeObserver(()=>st.style.setProperty('--k',b.clientWidth/636)).observe(b)})();
