(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Seven pieces that rearrange into a small picture of each promise: [left, top, width, height, radius, rejected] */
const N = [0, 1, 2, 3, 4, 5, 6], pc = v => v + '%', row = i => pc(i * 14.6);
/* A square of h (cqh) or w (cqw), whichever is smaller, centred in one of seven equal slots */
const slot = (i, h, w, middle) => { const s = `min(${h}cqh, ${w}cqw)`; return [`calc(${(i + .5) * 14.286}cqw - ${s} / 2)`, middle ? `calc(50cqh - ${s} / 2)` : `calc(100cqh - ${s})`, s, s]; };
const shapes = [
  N.map(i => [pc(i * 14.4), pc(84 - i * 14), pc(13.4), pc(16 + i * 14)]),
  [[0, 30], [9, 30], [22, 34], [36, 28], [50, 28], [60, 32], [76, 24]].map(([x, w], i) => [pc(x), row(i), pc(w), pc(12)]),
  [[0, 31], [32, 20], [53, 15], [69, 11], [81, 8], [90, 5], [96, 4]].map(([x, w]) => [pc(x), '0%', pc(w), '100%']),
  [100, 82, 66, 52, 40, 30, 20].map((w, i) => ['0%', row(i), pc(w), pc(12)]),
  [[30, 0, 40], [15, 26, 34.5], [50.5, 26, 34.5], [0, 52, 32.7], [33.7, 52, 32.6], [67.3, 52, 32.7], [0, 78, 100]].map(([x, y, w]) => [pc(x), pc(y), pc(w), pc(22)]),
  N.map(i => { const no = [1, 4, 6].includes(i); return [...slot(i, no ? 56 : 92, no ? 8.4 : 13.2, true), '.14em', no]; }),
  [100, 62, 80, 62, 80, 62, 62].map((d, i) => [...slot(i, d, d * .134, false), '50%'])
];
const colours = ['#001866', '#fff', '#07766b', '#001866', '#fff', '#07766b', '#001866'];
const arrange = (box, k, cols = colours) => $$('i', box).forEach((el, i) => {
  const [x, y, w, h, r, no] = shapes[k][i];
  const set = { '--x': x, '--y': y, '--w': w, '--h': h, '--r': r || '.06em', '--c': cols[i], '--n': i };
  for (const p in set) el.style.setProperty(p, set[p]);
  el.classList.toggle('no', !!no);
});
const box = $('#pieces'), phrases = $$('#phrase > span');
let cur = 0, timer = 0, paused = reduce, heroSeen = true;
const show = k => { phrases[cur].classList.remove('on'); cur = k; phrases[cur].classList.add('on'); arrange(box, cur); };
const tick = () => { clearInterval(timer); if (!paused && heroSeen) timer = setInterval(() => show((cur + 1) % phrases.length), 3000); };
arrange(box, 0);
const pause = $('#pause');
const label = () => { pause.textContent = paused ? 'Play the animation' : 'Pause the animation'; };
pause.removeAttribute('aria-pressed');
pause.addEventListener('click', () => { paused = !paused; label(); if (!paused) show((cur + 1) % phrases.length); tick(); });
label();
new IntersectionObserver(([e]) => { heroSeen = e.isIntersecting; tick(); }).observe(box);

/* Closing: the pieces start as a ranking and settle into the roadmap when they come into view */
const end = $('#endPieces'), endCols = ['#14ccba', '#fff', '#99aac9', '#14ccba', '#fff', '#99aac9', '#14ccba'];
arrange(end, reduce ? 0 : 3, endCols);
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { arrange(end, 0, endCols); o.disconnect(); } }, { threshold: .5 }).observe(end);

/* Rank the pitches */
const pitches = [
  { n: 'Order handling', t: 'Supply chain', roi: 3.2, months: 3, sources: 9 },
  { n: 'Shelf replenishment', t: 'Stores', roi: 2.8, months: 8, sources: 11 },
  { n: 'Invoice matching', t: 'Finance', roi: 2.4, months: 2, sources: 7 },
  { n: 'Product search', t: 'Online', roi: 1.9, months: 5, sources: 4 },
  { n: 'CV screening', t: 'HR', roi: 1.1, months: 4, sources: 2 }
];
const by = {
  roi: { max: 3.2, f: v => v.toFixed(1) + 'x', say: p => `${p.n} returns the most: ${p.roi}x what it costs.` },
  months: { max: 8, asc: 1, f: v => v + ' months', say: p => `${p.n} shows a result first, in ${p.months} months.` },
  sources: { max: 11, f: v => v + ' sources', say: p => `${p.n} has the most evidence: ${p.sources} sources.` }
};
const rank = $('#rank');
const rows = pitches.map(p => { const li = document.createElement('li'); li.innerHTML = `<div class="bar"><strong>${p.n}</strong><small>${p.t}</small></div><output></output>`; rank.append(li); return li; });
const rankBy = key => {
  const m = by[key], before = rows.map(r => r.getBoundingClientRect().top);
  const order = pitches.map((p, i) => i).sort((a, b) => m.asc ? pitches[a][key] - pitches[b][key] : pitches[b][key] - pitches[a][key]);
  order.forEach(i => { rank.append(rows[i]); $('.bar', rows[i]).style.setProperty('--p', pitches[i][key] / m.max * 100 + '%'); $('output', rows[i]).textContent = m.f(pitches[i][key]); });
  $('#verdict').textContent = m.say(pitches[order[0]]);
  if (!reduce) rows.forEach((r, i) => { const d = before[i] - r.getBoundingClientRect().top; if (d) r.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.3,.7,.1,1)' }); });
};
$('#rankBy').addEventListener('change', e => rankBy(e.target.value));
rankBy('roi');

/* Interviews: role and time decide the questions */
const asks = [
  ['CEO', ['Where should the business be in three years?', 'Which decision would you most like to make faster?', 'What would make the board say no to an AI plan?', 'Which part of the business should change first?', 'What have you already tried with AI?']],
  ['LoB head', ['Which costs grew faster than revenue last year?', 'Where do you lose margin that you could win back?', 'Which number do you check every morning?', 'What would you do with 10% more capacity?', 'Which target worries you most this year?']],
  ['Director', ['Which process ties up the most people?', 'Where does the same data get typed in twice?', 'How often does this process run?', 'What happens when a step goes wrong?', 'Which step would your team remove first?']],
  ['Tech owner', ['Where does the order data live?', 'Which reports do people really use?', 'Which systems are hard to connect?', 'Who owns the quality of each data set?', 'What sample data can you share?']]
];
const amount = { 15: 2, 30: 3, 45: 5 };
let role = 0, mins = 30;
const drawQs = () => {
  const [who, qs] = asks[role], n = amount[mins];
  $('#qhead').textContent = `${who}, ${mins} minutes, ${n} questions`;
  $('#qlist').innerHTML = qs.slice(0, n).map((q, i) => `<li style="--n:${i}">${q}</li>`).join('');
};
const roleBtns = $$('#roles button');
roleBtns.forEach((b, i) => b.addEventListener('click', () => { role = i; roleBtns.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); drawQs(); }));
$('#mins').addEventListener('change', e => { mins = +e.target.value; drawQs(); });
drawQs();

/* Roadmap: start and length in quarters of the width */
const plan = [
  ['Board', [[0, 1, 'Plan approved', 'l'], [1, 3, 'Results reviewed every quarter', 'l']]],
  ['Supply chain', [[0, 1, 'Order handling', 'q'], [1.5, 2, 'Demand forecasts']]],
  ['Finance', [[0, 1, 'Invoice matching', 'q'], [2, 1.5, 'Cash planning']]],
  ['Stores', [[1, 1.5, 'Shelf replenishment'], [2.5, 1.5, 'Staff planning']]],
  ['Online', [[1, 1, 'Product search'], [2, 2, 'Personal offers']]],
  ['Tech and data', [[0, 2, 'Connect order and stock data', 'l'], [2, 2, 'Shared data platform', 'l']]]
];
$('#gantt').innerHTML = `<div class="row head"><span></span><div class="track"><span>Quick wins</span><span>Year 1</span><span>Year 2</span><span>Year 3</span></div></div>` +
  plan.map(([n, bars]) => `<div class="row"><span>${n}</span><div class="track">${bars.map(([s, l, t, c = '']) => `<i class="${c}" style="--s:${s};--l:${l}">${t}</i>`).join('')}</div></div>`).join('');

/* Report pages */
const pages = $('#pages'), steps = $$('[data-step]');
const syncPages = () => { steps[0].disabled = pages.scrollLeft < 8; steps[1].disabled = pages.scrollLeft + pages.clientWidth > pages.scrollWidth - 8; };
steps.forEach(b => b.addEventListener('click', () => pages.scrollBy({ left: +b.dataset.step * ($$('.pg', pages)[1].offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' })));
pages.addEventListener('scroll', syncPages, { passive: true }); addEventListener('resize', syncPages); syncPages();

/* Evidence */
const sources = [
  ['Orders by phone and email are <mark>entered by hand in two systems</mark> before they reach the warehouse.', 'Annual report, page 42', 'High certainty'],
  ['Handling is still slower than we want. <mark>Double entry is the main reason</mark>, and we are looking at it.', 'Q3 earnings call, 00:31:12', 'Medium certainty: no figure was given'],
  ['An order takes us 12 minutes. <mark>Three of those are typing it in again.</mark>', 'Supply chain director, interview', 'High certainty']
];
const openSrc = i => { const [q, w, c] = sources[i]; $('#excerpt').innerHTML = `<p>${q}</p><footer><strong>${w}</strong><span>${c}</span></footer>`; };
$('#src').addEventListener('change', e => openSrc(+e.target.value)); openSrc(0);
const calcBtn = $('#showCalc'), calc = $('#calc');
calcBtn.addEventListener('click', () => { const open = calc.hidden; calc.hidden = !open; calcBtn.setAttribute('aria-expanded', open); calcBtn.textContent = open ? 'Hide The Evidence' : 'Show Us The Evidence'; });

/* Diagrams start when they scroll into view */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .25 });
$$('[data-play]').forEach(el => reduce ? el.classList.add('in') : io.observe(el));

/* Forms: not connected to a backend yet */
$$('[data-form]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const input = $('input', f), v = input.value.trim(), msg = $('.msg', f);
  input.setAttribute('aria-invalid', !v);
  msg.textContent = v ? `This page is a prototype, so no assessment was started for ${v}. Email getassessment@hypothesyz.ai to book one.` : 'Enter a company name first.';
  if (!v) input.focus();
}));
$('[data-focus]').addEventListener('click', e => { e.preventDefault(); const t = $('#co2'); $('#assess').scrollIntoView(); t.focus({ preventScroll: true }); });

/* Phone menu */
const burger = $('.burger'), menu = $('#menu');
const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
})();
