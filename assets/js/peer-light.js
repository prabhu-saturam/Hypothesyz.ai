/* Peer benchmark chart of index.html, both themes (Figma 593:52263, Prabhu, Dec 29). Colours are in hero-typing.css. */
(()=>{const s=document.querySelector('.pl');if(!s)return;
const g=(v,m,d)=>Math.exp(-.5*((v-m)/d)**2),dens=v=>.55*g(v,3.35,.62)+.45*g(v,2.35,.48);
const draw=()=>{const W=s.clientWidth;if(!W)return;
 const base=168,x0=W<500?8:24,x1=W-x0,step=W<500?10:W<900?12:14,r=step/2-2,rows=W<500?9:8,at=l=>x0+(l-1)/4*(x1-x0),you=at(3.1);
 let mx=0,h='',col=0;for(let v=1;v<=5;v+=.005)mx=Math.max(mx,dens(v));
 for(let x=x0+step/2;x<=x1;x+=step,col++){const n=Math.round(dens(1+(x-x0)/(x1-x0)*4)/mx*rows);
  for(let i=0;i<n;i++)h+=`<circle class="d${x>you?'':' b'}" cx="${x.toFixed(1)}" cy="${base-8-r-i*step}" r="${r}" style="--dl:${(col*.012+i*.03).toFixed(2)}s"/>`}
 h+=`<rect y="${base}" width="${W}" height="2" class="ax"/>`;
 for(let l=1;l<=5;l++)h+=`<rect x="${at(l)-1}" y="${base-3}" width="2" height="8" class="tk"/><text x="${at(l)}" y="197" text-anchor="middle">${l}</text>`;
 h+=`<path d="M${you} 20V${base}" stroke="#14ccba" stroke-width="2" stroke-dasharray="4 4"/><circle class="glow rg" cx="${you}" cy="${base+1}" r="8.5" fill="#14ccba" stroke-width="3"/>`;
 h+=`<g transform="translate(${you-35.4} -12)"><rect class="glow" width="72" height="32" rx="16" fill="#14ccba"/><path class="ln" transform="translate(10 8)" stroke="#001866" d="M8 2.4L9.28 6.72L13.6 8L9.28 9.28L8 13.6L6.72 9.28L2.4 8L6.72 6.72Z"/><text class="you" x="32" y="21">You</text>`;
 if(W>600)h+=`<path class="ln ar" transform="translate(90 8)" d="M3.2 8H12.8M8.8 12L12.8 8L8.8 4"/><text class="ah" x="114" y="21">Peers ahead</text>`;
 s.innerHTML=h+'</g>'};
new ResizeObserver(draw).observe(s)})();
