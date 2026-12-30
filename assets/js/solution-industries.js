/* The solution (index-typing-hero.html): the centre of the roadmap goes through seven business categories. Prabhu's list and order, Dec 29.
   main.js draws the diagram with "Retail" in the centre; this script puts the rotating list in its place. Load it after main.js. */
(()=>{
const HOLD=2400;   /* milliseconds per category */
const LIST=[
 ['Retail','M4.5 9.5L6.4 4H17.6L19.5 9.5M4.5 9.5a2.5 2.5 0 0 0 5 0a2.5 2.5 0 0 0 5 0a2.5 2.5 0 0 0 5 0M6 12.3V20.5H18V12.3M10 20.5V15.5H14V20.5'],
 ['Manufacturing','M3.5 20.5V11L9 14.5V11L14.5 14.5V4H19.5L20.5 20.5ZM8 17.5H8.01M12 17.5H12.01M16 17.5H16.01'],
 ['CPG','M12 3L20 7.2V16.8L12 21L4 16.8V7.2ZM4 7.2L12 11.5L20 7.2M12 11.5V21M8 5.1L16 9.3'],
 ['Supply Chain','M5 17H2.5V6H14V17H9M14 10H18.2L21.5 13.4V17H20M16 17H14M9 17a2 2 0 1 1-4 0a2 2 0 1 1 4 0M20 17a2 2 0 1 1-4 0a2 2 0 1 1 4 0'],
 ['Healthcare','M9.5 4H14.5V9.5H20V14.5H14.5V20H9.5V14.5H4V9.5H9.5Z'],
 ['Media &<br>Martech','M4 9.8V14.2H7.5L17 18.7V5.3L7.5 9.8ZM20.3 10V14M8.2 14.5L9.4 19.5H12.2L11 16'],
 ['CRM / ERP','M5.5 3.5H18.5a2 2 0 0 1 2 2V18.5a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2ZM3.5 9H20.5M9.5 9V20.5M13 13H17M13 16.5H17']];
const solr=document.querySelector('.solr'),stage=solr&&solr.querySelector('.sr-stage');if(!stage)return;
stage.classList.add('sr-turns');
/* a slightly larger white centre, so that the long names fit; the ring around it starts at 72 */
stage.querySelector('.sr-svg circle[r="52"]').setAttribute('r',63);
stage.setAttribute('aria-label',stage.getAttribute('aria-label').replace('for a retailer','by industry (retail, manufacturing, CPG, supply chain, healthcare, media and martech, CRM and ERP)'));
solr.querySelector('.sr-cap').remove();      /* no "illustrative" notes on this page (Prabhu, Dec 29) */
const mid=document.createElement('span');mid.className='sr-mid';
mid.innerHTML=LIST.map(([t,d],k)=>`<span class="${k?'':'on'}${t==='Manufacturing'?' long':''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><b>${t}</b></span>`).join('');
stage.append(mid);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const items=[...mid.children];let k=0,timer=0,seen=false;
const next=()=>{items.forEach(e=>e.classList.remove('gone'));items[k].classList.replace('on','gone');k=(k+1)%items.length;items[k].classList.add('on')};
const run=()=>{clearInterval(timer);if(seen&&!document.hidden)timer=setInterval(next,HOLD)};      /* it waits while the diagram is off screen */
new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()},{threshold:.35}).observe(stage);
document.addEventListener('visibilitychange',run);
})();

/* Stakeholder assessment on this page: the caption keeps only what the numbers mean */
(()=>{const c=document.querySelector('.qs-cap');if(c)c.textContent='Questions per leader'})();
