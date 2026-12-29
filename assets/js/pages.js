/* Contact us and Schedule a demo: reveal on scroll, header, mobile menu (same behaviour as main.js) and the booking calendar. */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---- reveal ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.1});
$$('.rv').forEach(el=>reduce?el.classList.add('in'):io.observe(el));

/* ---- header ---- */
const hdr=$('#hdr'),onScroll=()=>hdr.classList.toggle('stuck',scrollY>24);addEventListener('scroll',onScroll,{passive:true});onScroll();
const mb=$('#menuBtn'),mn=$('#mnav');
const setMenu=o=>{mn.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');mb.innerHTML=`<svg class="i" aria-hidden="true"><use href="#${o?'close':'menu'}"/></svg>`};
mb.addEventListener('click',()=>setMenu(!mn.classList.contains('open')));
$$('a',mn).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('open')){setMenu(false);mb.focus()}});

/* ---- booking ---- */
const bk=$('#booking');if(!bk)return;

/* To connect Calendly: put the event link in data-calendly on #booking, e.g. data-calendly="https://calendly.com/your-team/15min".
   The real Calendly calendar then takes the place of the one below, in the page's colours. */
const link=bk.dataset.calendly.trim();
if(link){
 bk.classList.add('live');
 const box=document.createElement('div');box.className='bk-cal';bk.append(box);
 const draw=()=>{const dark=document.documentElement.dataset.theme==='dark',u=new URL(link);
  Object.entries({hide_event_type_details:1,background_color:dark?'0a1030':'ffffff',text_color:dark?'ffffff':'18181a',primary_color:dark?'14ccba':'07766b'}).forEach(([k,v])=>u.searchParams.set(k,v));
  box.innerHTML='';Calendly.initInlineWidget({url:u.href,parentElement:box})};
 const s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';
 s.onload=()=>{draw();document.addEventListener('themechange',draw)};
 s.onerror=()=>{box.remove();bk.classList.remove('live')};
 document.head.append(s);
}

/* Until then: weekdays of the next 60 days can be picked and sent as an email request */
const MAIL='contact@saturam.com',DAYS=60;
const grid=$('#bkDays'),title=$('#bkMonth'),prev=$('#bkPrev'),next=$('#bkNext'),pick=$('#bkPick'),zone=$('#bkZone');
const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate()),last=new Date(today);last.setDate(last.getDate()+DAYS);
let y=today.getFullYear(),m=today.getMonth(),sel=null;
/* if no weekday is left this month, open on the next one */
const open=d=>d>today&&d<=last&&d.getDay()%6!==0;
if(!Array.from({length:31},(_,k)=>new Date(y,m,k+1)).some(d=>d.getMonth()===m&&open(d)))m++;
const long=d=>d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
const draw=()=>{
 const first=new Date(y,m,1),n=new Date(y,m+1,0).getDate();
 title.textContent=first.toLocaleDateString('en-US',{month:'long',year:'numeric'});
 prev.disabled=first<=today;next.disabled=new Date(y,m+1,1)>last;
 grid.replaceChildren(...Array.from({length:n},(_,k)=>{
  const d=new Date(y,m,k+1),ok=open(d),el=document.createElement(ok?'button':'span');
  el.className='bk-d'+(+d===+today?' bk-now':'');el.textContent=k+1;
  if(!k)el.style.gridColumnStart=d.getDay()+1;
  if(ok){el.type='button';el.setAttribute('aria-label',long(d));el.setAttribute('aria-pressed',+d===+sel);
   el.addEventListener('click',()=>{sel=d;$$('button',grid).forEach(b=>b.setAttribute('aria-pressed',b===el));show()})}
  return el}));
};
const show=()=>{if(!sel)return;
 $('b',pick).textContent=long(sel);
 $('a',pick).href=`mailto:${MAIL}?subject=${encodeURIComponent('Demo request: '+long(sel))}&body=${encodeURIComponent(`Hello Hypothesyz team,\n\nI would like a 15-minute demo on ${long(sel)}.\nMy time zone: ${zone.value.replaceAll('_',' ')}\nThe line of business we want to start with: \n`)}`;
 pick.hidden=false};
const go=k=>{const d=new Date(y,m+k,1);y=d.getFullYear();m=d.getMonth();draw();const b=k>0?next:prev;if(b.disabled)(k>0?prev:next).focus()};
prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));

/* time zones: the visitor's own first */
const mine=(Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC').replace('Asia/Calcutta','Asia/Kolkata');   /* some browsers still use the old name */
const zones=[...new Set([mine,'UTC','America/Los_Angeles','America/Denver','America/Chicago','America/New_York','America/Sao_Paulo','Europe/London','Europe/Paris','Asia/Dubai','Asia/Kolkata','Asia/Singapore','Asia/Tokyo','Australia/Sydney'])];
const clock=z=>new Date().toLocaleTimeString('en-US',{timeZone:z,hour:'numeric',minute:'2-digit'}).toLowerCase();
const place=z=>z==='UTC'?'UTC Time':z.split('/').pop().replaceAll('_',' ')+' Time';
zones.forEach(z=>zone.add(new Option('',z)));
const tick=()=>[...zone.options].forEach(o=>o.text=`${place(o.value)} (${clock(o.value)})`);
tick();setInterval(tick,30000);
zone.addEventListener('change',show);
draw();
})();
