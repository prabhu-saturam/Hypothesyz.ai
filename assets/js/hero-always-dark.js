/* The header is dark while it is over the dark hero and follows the page theme below it. */
(()=>{
const box=document.getElementById('hdrTheme'),hdr=document.getElementById('hdr'),hero=document.getElementById('top');
if(!box||!hdr||!hero)return;
const set=()=>{const dark=hero.getBoundingClientRect().bottom>hdr.offsetHeight/2;if(dark)box.dataset.theme='dark';else delete box.dataset.theme};
addEventListener('scroll',set,{passive:true});addEventListener('resize',set);set();
})();
