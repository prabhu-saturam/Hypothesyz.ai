/* Light / dark switch. The choice is saved in the browser; a one-line script in <head> applies it before the page is drawn.
   Sends a "themechange" event so the hero globe can redraw in the new colours. */
(()=>{
const root=document.documentElement,btn=document.getElementById('themeSw'),KEY=root.dataset.themeKey||'hypothesyz-theme';   /* a page can keep its own choice with <html data-theme-key> */
if(!btn)return;
const isDark=()=>root.dataset.theme==='dark';
const label=()=>{btn.setAttribute('aria-pressed',isDark());btn.title=isDark()?'Switch to light theme':'Switch to dark theme'};
const apply=dark=>{
 root.classList.add('theme-swap');
 if(dark)root.dataset.theme='dark';else delete root.dataset.theme;
 label();document.dispatchEvent(new Event('themechange'));
 void root.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('theme-swap')));
};
const change=dark=>{
 if(dark===isDark())return;
 if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.startViewTransition(()=>apply(dark));else apply(dark);
};
btn.addEventListener('click',()=>{const dark=!isDark();try{localStorage.setItem(KEY,dark?'dark':'light')}catch(e){}change(dark)});
/* same page open in another tab */
addEventListener('storage',e=>{if(e.key===KEY)change(e.newValue==='dark')});
/* below 1024px, where the menu button shows, the switch sits in the header; on desktop it is at the right edge of the screen */
const small=matchMedia('(max-width:1023px)'),home=document.createComment('theme switch'),menu=document.getElementById('menuBtn');
btn.before(home);
const place=()=>{if(small.matches&&menu)menu.before(btn);else home.after(btn)};
small.addEventListener('change',place);place();
label();
})();
