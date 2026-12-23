/* Light / dark switch. The choice is saved in the browser; a one-line script in <head> applies it before the page is drawn.
   Sends a "themechange" event so the hero globe can redraw in the new colours. */
(()=>{
const root=document.documentElement,btn=document.getElementById('themeSw'),KEY='hypothesyz-theme';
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
label();
})();
