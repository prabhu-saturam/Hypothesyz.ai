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

/* Stakeholder assessment: one strand per interview question, all of them ending in one plan (Figma 555:1087, card 768 x 640) */
const leaders=[['CEO','eye',6,79,273.5],['LoB heads','chart',8,213,291.5],['Directors','flow',10,347,315.5],['Tech owners','db',8,501,345.5]];
const qsLines=leaders.map(([,,q,y,end],k)=>Array.from({length:q},(_,j)=>`<path class="qs-l" pathLength="1" stroke="url(#qsG${k})" style="--d:${(.15+k*.12+j*.03).toFixed(2)}s" d="M228 ${y+j*10}C400 ${y+j*10} 424 ${end+(q-1-j)*3} 616 ${end+(q-1-j)*3}"/>`).join('')).join('');
$('#ldr').innerHTML=`<div class="qs-card" role="img" aria-label="${leaders.map(([r,,q])=>`${r}: ${q} questions`).join(', ')}. All answers lead to one plan."><svg class="qs-svg" viewBox="0 0 768 640" aria-hidden="true"><defs>${leaders.map((_,k)=>`<linearGradient id="qsG${k}" class="qs-g${k}" gradientUnits="userSpaceOnUse" x1="224" y1="0" x2="616" y2="0"><stop stop-opacity=".6"/><stop offset=".55"/><stop class="qs-end" offset="1"/></linearGradient>`).join('')}</defs><g opacity=".28">${qsLines}</g>${qsLines}${leaders.map(([,,q,y],k)=>Array.from({length:q},(_,j)=>`<circle class="qs-o qs-c${k}" cx="228" cy="${y+j*10}" r="4"/>`).join('')).join('')}</svg>${leaders.map(([r,i,q],k)=>`<span class="qs-who" style="--y:${104+k*144}"><span class="qs-av">${ic(i)}</span><span class="qs-t"><b>${r}</b><i>${q}</i></span></span>`).join('')}<span class="qs-plan"><b>1</b><i>plan</i></span></div><p class="qs-cap">Questions per leader · sample plan, illustrative</p>`;

/* The solution: radial roadmap (Figma 551:1190). Rings from the centre: quick wins, year 1, 2, 3; five workstreams around them. Tech & data has no work in year 3 (dashed). */
const solSeg=[['M467.002 249.984C469.255 246.183 474.183 244.905 477.806 247.433C489.929 255.893 500.211 266.77 507.987 279.41C515.762 292.049 520.835 306.13 522.92 320.766C523.543 325.14 520.181 328.962 515.773 329.26L487.836 331.147C483.428 331.445 479.663 328.095 478.818 323.759C477.353 316.241 474.546 309.025 470.511 302.465C466.475 295.905 461.3 290.146 455.25 285.449C451.76 282.739 450.468 277.869 452.721 274.068L467.002 249.984Z',
  'M515.967 338.556C520.384 338.669 523.904 342.347 523.464 346.744C521.994 361.453 517.515 375.735 510.276 388.689C503.036 401.643 493.219 412.94 481.46 421.901C477.946 424.579 472.969 423.508 470.559 419.805L455.282 396.34C452.872 392.637 453.959 387.717 457.332 384.863C463.18 379.917 468.109 373.947 471.867 367.223C475.625 360.499 478.127 353.173 479.276 345.6C479.939 341.232 483.56 337.728 487.976 337.841L515.967 338.556Z',
  'M462.538 424.511C464.595 428.422 463.101 433.288 459.049 435.049C445.491 440.942 430.84 444 416 444C401.16 444 386.509 440.942 372.951 435.049C368.899 433.288 367.405 428.422 369.462 424.511L382.492 399.728C384.549 395.817 389.374 394.366 393.51 395.918C400.681 398.61 408.298 400 416 400C423.702 400 431.319 398.61 438.49 395.918C442.626 394.366 447.451 395.817 449.508 399.728L462.538 424.511Z',
  'M361.441 419.805C359.031 423.508 354.054 424.579 350.54 421.901C338.781 412.94 328.964 401.643 321.724 388.689C314.485 375.735 310.006 361.453 308.536 346.744C308.096 342.347 311.616 338.669 316.033 338.556L344.024 337.841C348.44 337.728 352.061 341.232 352.724 345.6C353.873 353.173 356.375 360.499 360.133 367.223C363.891 373.947 368.82 379.917 374.668 384.863C378.041 387.717 379.128 392.637 376.718 396.34L361.441 419.805Z',
  'M316.227 329.26C311.819 328.962 308.457 325.14 309.08 320.766C311.165 306.13 316.238 292.049 324.013 279.41C331.789 266.77 342.071 255.893 354.194 247.433C357.817 244.905 362.745 246.183 364.998 249.984L379.279 274.068C381.532 277.869 380.24 282.739 376.75 285.449C370.7 290.146 365.525 295.905 361.489 302.465C357.454 309.025 354.647 316.241 353.182 323.759C352.337 328.095 348.572 331.445 344.164 331.147L316.227 329.26Z'],
 ['M491.219 203.916C493.406 200.077 498.303 198.72 502.028 201.096C522.393 214.082 539.584 231.532 552.276 252.162C564.968 272.793 572.792 296.005 575.202 320.038C575.643 324.434 572.223 328.193 567.811 328.414L539.845 329.811C535.433 330.032 531.705 326.628 531.181 322.24C529.193 305.597 523.617 289.548 514.8 275.218C505.984 260.887 494.174 248.674 480.214 239.395C476.535 236.949 475.177 232.087 477.363 228.248L491.219 203.916Z',
  'M567.995 337.222C572.413 337.258 575.987 340.871 575.731 345.282C574.33 369.394 567.485 392.914 555.668 414.058C543.851 435.202 527.405 453.356 507.602 467.183C503.979 469.713 499.03 468.562 496.684 464.818L481.821 441.088C479.476 437.344 480.629 432.429 484.203 429.831C497.762 419.976 509.051 407.279 517.259 392.592C525.467 377.905 530.367 361.637 531.656 344.924C531.996 340.519 535.578 336.962 539.996 336.997L567.995 337.222Z',
  'M489.085 469.276C491.21 473.15 489.799 478.032 485.824 479.961C464.092 490.501 440.222 496 416 496C391.778 496 367.908 490.501 346.176 479.961C342.201 478.032 340.79 473.15 342.915 469.276L356.378 444.725C358.502 440.851 363.355 439.46 367.366 441.313C382.584 448.34 399.175 452 416 452C432.825 452 449.416 448.34 464.634 441.313C468.645 439.46 473.498 440.851 475.622 444.725L489.085 469.276Z',
  'M335.316 464.818C332.97 468.562 328.021 469.713 324.398 467.183C304.595 453.356 288.149 435.202 276.332 414.058C264.515 392.914 257.67 369.394 256.269 345.282C256.013 340.871 259.587 337.258 264.005 337.222L292.004 336.997C296.422 336.962 300.004 340.519 300.344 344.924C301.633 361.637 306.533 377.905 314.741 392.592C322.949 407.279 334.238 419.976 347.797 429.831C351.371 432.429 352.524 437.344 350.179 441.088L335.316 464.818Z',
  'M264.189 328.414C259.777 328.193 256.357 324.434 256.798 320.038C259.208 296.005 267.032 272.793 279.724 252.162C292.416 231.532 309.607 214.082 329.972 201.096C333.697 198.72 338.594 200.077 340.781 203.916L354.637 228.248C356.823 232.087 355.465 236.949 351.786 239.395C337.826 248.674 326.016 260.887 317.2 275.218C308.383 289.548 302.807 305.597 300.819 322.24C300.295 326.628 296.567 330.032 292.155 329.811L264.189 328.414Z'],
 ['M515.543 157.935C517.699 154.078 522.582 152.687 526.354 154.986C554.921 172.402 578.995 196.354 596.566 224.915C614.137 253.476 624.662 285.763 627.326 319.114C627.678 323.518 624.234 327.25 619.82 327.435L591.845 328.611C587.43 328.796 583.721 325.365 583.326 320.965C581.004 295.123 572.723 270.131 559.09 247.97C545.457 225.81 526.883 207.15 504.864 193.426C501.114 191.089 499.724 186.232 501.88 182.375L515.543 157.935Z',
  'M620 336.022C624.418 336.023 628.015 339.606 627.848 344.022C626.582 377.455 617.419 410.155 601.059 439.426C584.7 468.698 561.65 493.637 533.838 512.234C530.165 514.689 525.228 513.504 522.912 509.741L508.238 485.894C505.922 482.131 507.108 477.219 510.756 474.727C532.181 460.093 549.958 440.672 562.651 417.96C575.344 395.248 582.571 369.932 583.809 344.015C584.02 339.602 587.582 336.019 592 336.019L620 336.022Z',
  'M515.504 514.087C517.659 517.944 516.286 522.832 512.35 524.84C482.548 540.046 449.533 548 416 548C382.467 548 349.452 540.046 319.65 524.84C315.714 522.832 314.341 517.944 316.496 514.087L330.153 489.644C332.308 485.787 337.174 484.425 341.13 486.394C364.356 497.957 389.982 504 416 504C442.018 504 467.644 497.957 490.87 486.394C494.826 484.425 499.692 485.787 501.847 489.644L515.504 514.087Z',
  'M309.088 509.741C306.772 513.504 301.835 514.689 298.162 512.234C270.35 493.637 247.3 468.698 230.941 439.426C214.581 410.155 205.418 377.455 204.152 344.022C203.985 339.606 207.582 336.023 212 336.022L240 336.019C244.418 336.019 247.981 339.602 248.191 344.015C249.429 369.932 256.656 395.248 269.349 417.96C282.042 440.672 299.819 460.093 321.244 474.727C324.892 477.219 326.078 482.131 323.762 485.894L309.088 509.741Z',
  'M212.18 327.435C207.765 327.25 204.322 323.518 204.674 319.114C207.338 285.763 217.863 253.476 235.434 224.915C253.005 196.354 277.079 172.402 305.646 154.986C309.418 152.687 314.301 154.078 316.457 157.935L330.12 182.375C332.276 186.232 330.886 191.089 327.136 193.426C305.117 207.15 286.543 225.81 272.91 247.97C259.277 270.131 250.996 295.123 248.674 320.965C248.279 325.365 244.57 328.796 240.155 328.611L212.18 327.435Z'],
 ['M539.904 111.983C542.043 108.116 546.918 106.705 550.717 108.96C587.472 130.769 618.42 161.199 640.856 197.668C663.292 234.137 676.5 275.48 679.394 318.121C679.693 322.529 676.235 326.244 671.82 326.409L643.84 327.458C639.425 327.624 635.727 324.177 635.401 319.77C632.807 284.708 621.843 250.735 603.38 220.723C584.917 190.711 559.536 165.608 529.409 147.484C525.623 145.206 524.214 140.351 526.352 136.485L539.904 111.983Z',
  'M671.997 334.87C676.416 334.85 680.026 338.417 679.912 342.834C678.805 385.558 667.341 427.418 646.451 464.795C625.562 502.172 595.916 533.871 560.107 557.2C556.405 559.611 551.475 558.406 549.176 554.632L534.61 530.719C532.312 526.946 533.517 522.036 537.204 519.602C566.546 500.232 590.853 474.088 608.043 443.329C625.233 412.571 634.765 378.168 635.888 343.028C636.029 338.612 639.58 335.013 643.998 334.993L671.997 334.87Z',
  'M541.877 558.914C544.05 562.762 542.698 567.653 538.786 569.708C500.952 589.586 458.818 600 416 600C373.182 600 331.048 589.586 293.214 569.708C289.302 567.653 287.95 562.762 290.123 558.914L303.89 534.533C306.063 530.686 310.937 529.342 314.86 531.374C346.083 547.537 380.764 556 416 556C451.236 556 485.917 547.537 517.14 531.373C521.063 529.342 525.937 530.686 528.11 534.533L541.877 558.914Z',
  'M282.824 554.632C280.525 558.406 275.595 559.611 271.893 557.2C236.084 533.871 206.438 502.172 185.549 464.795C164.659 427.418 153.195 385.558 152.088 342.834C151.974 338.417 155.584 334.85 160.002 334.87L188.002 334.993C192.42 335.013 195.971 338.612 196.112 343.028C197.235 378.168 206.767 412.571 223.957 443.329C241.147 474.088 265.454 500.232 294.796 519.602C298.483 522.036 299.688 526.946 297.39 530.719L282.824 554.632Z',
  'M160.18 326.409C155.765 326.244 152.307 322.529 152.606 318.121C155.5 275.48 168.708 234.137 191.144 197.668C213.58 161.199 244.528 130.769 281.283 108.96C285.082 106.705 289.957 108.116 292.096 111.983L305.648 136.485C307.786 140.351 306.377 145.206 302.591 147.484C272.464 165.608 247.083 190.711 228.62 220.723C210.157 250.735 199.193 284.708 196.599 319.77C196.274 324.177 192.575 327.624 188.16 327.458L160.18 326.409Z']];
const solWs=[['Board\u00a0& strategy','flag',665,183,'r t',[1,1,1,1]],['Lines\u00a0of business','layers',671,478,'r b',[1,1,1,1]],['Tech\u00a0& data','db',416,628,'r',[1,1,1,0]],['Use cases','sparkle',161,478,'l b',[1,1,1,1]],['People','users',167,183,'l t',[1,1,1,1]]];
const solYr=[['Quick wins',250],['Year 1',198],['Year 2',146],['Year 3',94]],amp=t=>t.replace('&','&amp;');
const solIc={flag:'<svg class="i" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 17.5V3M4.5 3.5H14.5L12.5 7L14.5 10.5H4.5"/></svg>'};
$('#casc').innerHTML=`<div class="sr-stage" role="img" aria-label="Sample roadmap for a retailer, from the centre outwards. ${solWs.map(([n,,,,,a])=>amp(n)+': '+(a[3]?'quick wins to year 3':'quick wins to year 2')).join('. ')}."><svg class="sr-svg" viewBox="0 0 880 672" aria-hidden="true"><defs><radialGradient id="srGlow"><stop stop-color="#14ccba" stop-opacity=".4"/><stop offset="1" stop-color="#14ccba" stop-opacity="0"/></radialGradient></defs><path class="sr-orbit" d="M416 628A292 292 0 1 1 539.4 600.64"/><circle cx="416" cy="336" r="200" fill="url(#srGlow)"/>${solSeg.map((r,j)=>r.map((d,k)=>`<path class="sr-s s${j}${solWs[k][5][j]?'':' off'}" style="--d:${(.15+j*.22+k*.05).toFixed(2)}s" d="${d}"/>`).join('')).join('')}<circle cx="416" cy="336" r="52" fill="#fff"/><g class="sr-store"><path d="M405.5 320.5L407.37 314.67H424.63L426.5 320.5M405.5 320.5a3.5 3.5 0 0 0 7 0a3.5 3.5 0 0 0 7 0a3.5 3.5 0 0 0 7 0M407.83 324V333.33H424.17V324M413.67 333.33V327.5H418.33V333.33"/></g></svg>${solYr.map(([t,y],j)=>`<span class="sr-y y${j}" style="--x:416;--y:${y}">${t}</span>`).join('')}<span class="sr-y sr-core" style="--x:416;--y:349">Retail</span>${solWs.map(([n,i,x,y,c],k)=>`<span class="sr-b ${c}" style="--x:${x};--y:${y};--d:${(.75+k*.08).toFixed(2)}s">${solIc[i]||ic(i)}<b>${amp(n)}</b></span>`).join('')}</div><p class="sr-cap">Sample roadmap · illustrative retailer</p>`;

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
