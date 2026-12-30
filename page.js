{
const $ = id => document.getElementById(id);
const C = {red: '#7F1A1C', mint: '#7B925E', snow: '#FCF1DB', pine: '#192B23', cocoa: '#563A25'};
const wait = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 1;

// Text from gifts.js, with ____ shown as an underlined blank
const isBlank = /_{3,}/g;
function put(el, text) {
  el.replaceChildren();
  text.split(isBlank).forEach((t, i) => {
    if (i) { const b = document.createElement('span'); b.className = 'blank'; b.textContent = '\u00a0'; el.append(b); }
    el.append(t);
  });
}

/* ---------- wrapping paper and boxes ---------- */
// paper, ribbon, pattern colour, pattern, width, height
const WRAPS = [
  ['snow', 'red', 'red', 'stripe', 92, 70],
  ['mint', 'snow', 'pine', 'dot', 80, 92],
  ['pine', 'snow', 'snow', 'star', 96, 82],
  ['snow', 'pine', 'mint', 'plaid', 84, 58],
  ['red', 'snow', 'snow', 'dot', 90, 88],
  ['mint', 'red', 'snow', 'stripe', 96, 62],
  ['snow', 'mint', 'red', 'star', 78, 94],
  ['red', 'mint', 'snow', 'plaid', 94, 72],
  ['pine', 'red', 'mint', 'stripe', 82, 84],
  ['snow', 'red', 'pine', 'dot', 96, 64],
  ['red', 'pine', 'snow', 'stripe', 80, 90],
  ['mint', 'pine', 'snow', 'star', 92, 72],
];
const star = (x, y, r, n = 5, inner = .45) => 'M' + Array.from({length: n * 2}, (_, i) => {
  const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r * inner : r;
  return (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1);
}).join('L') + 'Z';
const MOTIF = {
  stripe: c => `<path d="M0 0H5V18H0z" fill="${c}"/>`,
  dot: c => `<circle cx="4.5" cy="4.5" r="2.3" fill="${c}"/><circle cx="13.5" cy="13.5" r="2.3" fill="${c}"/>`,
  star: c => `<path d="${star(4.5, 5, 3.6)}${star(13.5, 14, 2.4)}" fill="${c}"/>`,
  plaid: c => `<path d="M0 0H7V18H0zM0 0V7H18V0z" fill="${c}" opacity=".55"/><path d="M12 0V18M0 12H18" stroke="${c}"/>`,
};
$('papers').innerHTML = WRAPS.map((w, i) => `<pattern id="w${i}" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="${C[w[0]]}"/>${MOTIF[w[3]](C[w[2]])}</pattern>`).join('');

function box(i) {
  const [, rib, , , w, h] = WRAPS[i % WRAPS.length], r = C[rib], x = 60 - w / 2, y = 124 - h, f = `url(#w${i % WRAPS.length})`;
  const shade = `fill="#0b0f0c" opacity=".22"`;
  return `<svg viewBox="0 0 120 130" aria-hidden="true">
  <ellipse cx="64" cy="124" rx="${w / 2 + 8}" ry="5" fill="#0b0f0c" opacity=".35"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/><rect x="${x + w * .72}" y="${y}" width="${w * .28}" height="${h}" ${shade}/>
  <rect x="${x}" y="${y}" width="${w}" height="6" ${shade}/>
  <rect class="band-v" x="53" y="${y}" width="14" height="${h}" fill="${r}"/>
  <g class="lid"><rect x="${x - 4}" y="${y - 13}" width="${w + 8}" height="16" fill="${f}"/><rect x="${x - 4 + w * .74}" y="${y - 13}" width="${w * .26 + 8}" height="16" ${shade}/>
  <rect class="band-v" x="53" y="${y - 13}" width="14" height="16" fill="${r}"/></g>
  <g class="bow" fill="${r}" stroke="#0b0f0c" stroke-opacity=".3"><path d="M60 ${y - 14}C46 ${y - 34} 28 ${y - 32} 31 ${y - 21}C33 ${y - 12} 50 ${y - 12} 60 ${y - 14}C74 ${y - 34} 92 ${y - 32} 89 ${y - 21}C87 ${y - 12} 70 ${y - 12} 60 ${y - 14}z"/><path d="M58 ${y - 14}L44 ${y - 1}L52 ${y - 2}L55 ${y + 5}zM62 ${y - 14}L76 ${y - 1}L68 ${y - 2}L65 ${y + 5}z"/><circle cx="60" cy="${y - 15}" r="5.5"/></g></svg>`;
}

/* ---------- the tree ---------- */
const TIERS = [[190, 400, 172], [118, 318, 142], [58, 228, 106], [20, 142, 68]]; // top, bottom, half width
const tier = ([t, b, w], half) => {
  const right = `Q${200 + w * .32} ${t + (b - t) * .62} ${200 + w} ${b}`;
  const n = 5, s = w * 2 / n; let hem = '';
  for (let i = 0; i < n; i++) { const x = 200 + w - s * (i + 1); if (half && x < 200) break; hem += `Q${x + s / 2} ${b + 20} ${x} ${b}`; }
  return half ? `M200 ${t}${right}${hem}L${200 + w * .2} ${b}Q${200 + w * .16} ${t + (b - t) * .6} 200 ${t}z` : `M200 ${t}${right}${hem}Q${200 - w * .32} ${t + (b - t) * .62} 200 ${t}z`;
};
const GLOBE = [200, 256, 42], bulbs = [];
for (const [t, b, w] of TIERS) {
  const n = Math.round(w / 13), q = .74, y = t + (b - t) * q;
  for (let i = 0; i < n; i++) {
    const u = (i + .5) / n * 2 - 1, bx = 200 + u * w * .56, by = y + 20 * (1 - u * u) + 6 * u;
    if (Math.hypot(bx - GLOBE[0], by - GLOBE[1]) > GLOBE[2] + 9) bulbs.push([bx, by]);
  }
}
// ornaments: x, y, size, colour, stripe colour (no stripe colour = plain)
const BAUBLES = [[196, 90, 7, 'red', 'snow'], [172, 158, 8, 'snow', 'red'], [230, 164, 9, 'red'], [122, 216, 8, 'red', 'snow'], [279, 215, 8, 'cocoa', 'snow'],
  [96, 304, 9, 'snow', 'red'], [126, 292, 8, 'cocoa'], [276, 298, 9, 'red', 'snow'], [306, 305, 8, 'snow', 'pine'],
  [66, 387, 9, 'red', 'snow'], [120, 384, 10, 'cocoa', 'snow'], [172, 392, 9, 'snow', 'red'], [232, 390, 10, 'red'], [284, 384, 9, 'snow', 'pine'], [334, 388, 9, 'red', 'snow']];
const bauble = ([x, y, r, c, s]) => `<g transform="translate(${x} ${y})"><path d="M0 ${-r - 6}V${-r}" stroke="${C.snow}"/><rect x="-2.5" y="${-r - 3}" width="5" height="4" fill="${C.snow}"/><circle r="${r}" fill="${C[c]}"/>
  ${s ? `<path d="M${-r * .95} ${-r * .3}Q0 ${r * .25} ${r * .95} ${-r * .3}V${r * .25}Q0 ${r * .8} ${-r * .95} ${r * .25}z" fill="${C[s]}"/>` : ''}
  <path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.6} ${r * 1.6} 0 0 0 0 ${-r}z" fill="#0b0f0c" opacity=".25"/><circle cx="${-r * .4}" cy="${-r * .45}" r="${r * .2}" fill="#fff" opacity=".8"/></g>`;
const k = GLOBE[2] / 248; // the snow globe is a circle of radius 248 centred on 353,497 in the picture
$('tree').innerHTML = `
<defs><clipPath id="globe"><circle cx="${GLOBE[0]}" cy="${GLOBE[1]}" r="${GLOBE[2]}"/></clipPath></defs>
<ellipse cx="206" cy="434" rx="180" ry="13" fill="#0b0f0c" opacity=".3"/>
<path d="M182 395H218L223 436H177z" fill="#3a2616"/>
${TIERS.map((t, i) => `<path d="${tier(t)}" fill="${['#5f7548', '#6b8152', C.mint, '#879d69'][i]}"/><path d="${tier(t, 1)}" fill="${C.pine}" opacity=".3"/>`).join('')}
${bulbs.map(([x, y], i) => `<circle class="halo" data-i="${i}" cx="${x}" cy="${y}" r="11"/><circle class="bulb" data-i="${i}" cx="${x}" cy="${y}" r="4.2"/>`).join('')}
${BAUBLES.map(bauble).join('')}
<path d="M200 ${GLOBE[1] - GLOBE[2] - 14}V${GLOBE[1] - GLOBE[2]}" stroke="${C.snow}" stroke-width="2"/>
<image href="pictures/milk-mocha-christmas.jpeg" x="${GLOBE[0] - 353 * k}" y="${GLOBE[1] - 497 * k}" width="${735 * k}" height="${893 * k}" clip-path="url(#globe)"/>
<circle cx="${GLOBE[0]}" cy="${GLOBE[1]}" r="${GLOBE[2]}" fill="none" stroke="${C.snow}" stroke-width="3.5"/>
<path id="rays" d="${star(200, 20, 74, 12, .3)}" fill="${C.snow}"/><path id="star" d="${star(200, 20, 23)}"/>`;

/* ---------- red panda, bunny and azaleas ---------- */
const shadow = (x, rx) => `<ellipse cx="${x}" cy="173" rx="${rx}" ry="6" fill="#0b0f0c" opacity=".35"/>`;
const eyes = (x1, x2, y) => [x1, x2].map(x => `<circle cx="${x}" cy="${y}" r="5.5" fill="#1c120c"/><circle cx="${x + 1.8}" cy="${y - 2}" r="1.8" fill="#fff"/>`).join('');
const parcel = (paper, rib) => `<rect x="60" y="124" width="40" height="32" fill="${paper}"/><rect x="88" y="124" width="12" height="32" fill="#0b0f0c" opacity=".18"/><path d="M77 124h6v32h-6zM60 137h40v6H60z" fill="${rib}"/><path d="M80 124C70 110 60 114 64 121C67 126 76 125 80 124C90 110 100 114 96 121C93 126 84 125 80 124z" fill="${rib}"/>`;
const fur = '#D9834C', deep = '#A24E2A', dark = '#3a2114', pink = '#E88FA6';
$('panda').innerHTML = `${shadow(88, 70)}
<path d="M108 158C150 168 166 132 146 98" fill="none" stroke="${fur}" stroke-width="27" stroke-linecap="round"/>
<path d="M108 158C150 168 166 132 146 98" fill="none" stroke="${deep}" stroke-width="27" stroke-dasharray="9 12" stroke-dashoffset="-14"/>
<ellipse cx="80" cy="134" rx="42" ry="39" fill="${fur}"/><ellipse cx="80" cy="142" rx="29" ry="30" fill="${dark}"/>
<ellipse cx="55" cy="167" rx="17" ry="9" fill="${dark}"/><ellipse cx="105" cy="167" rx="17" ry="9" fill="${dark}"/>
<path d="M30 58C20 34 24 16 32 15C46 15 60 26 64 36zM130 58C140 34 136 16 128 15C114 15 100 26 96 36z" fill="${C.snow}"/>
<path d="M36 48C30 34 31 25 35 24C43 25 50 31 53 37zM124 48C130 34 129 25 125 24C117 25 110 31 107 37z" fill="${deep}"/>
<ellipse cx="80" cy="67" rx="52" ry="41" fill="${fur}"/>
<path d="M57 72C48 84 50 98 62 103M103 72C112 84 110 98 98 103" stroke="${deep}" stroke-width="11" fill="none" stroke-linecap="round"/>
<ellipse cx="39" cy="77" rx="11" ry="14" fill="${C.snow}"/><ellipse cx="121" cy="77" rx="11" ry="14" fill="${C.snow}"/>
<ellipse cx="57" cy="47" rx="9" ry="5.5" transform="rotate(-18 57 47)" fill="${C.snow}"/><ellipse cx="103" cy="47" rx="9" ry="5.5" transform="rotate(18 103 47)" fill="${C.snow}"/>
<ellipse cx="80" cy="86" rx="20" ry="15" fill="${C.snow}"/>${eyes(59, 101, 65)}
<ellipse cx="80" cy="79" rx="6.5" ry="4.5" fill="#1c120c"/><path d="M80 83V88M72 88Q76 93 80 88Q84 93 88 88" stroke="#1c120c" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M44 102Q80 122 116 102L118 113Q80 134 42 113z" fill="${C.mint}"/>
${parcel(C.red, C.snow)}<ellipse cx="58" cy="141" rx="9" ry="12" fill="${dark}"/><ellipse cx="102" cy="141" rx="9" ry="12" fill="${dark}"/>`;

const coat = '#FFF9EE', coat2 = '#E9DCC4';
$('bunny').innerHTML = `${shadow(82, 52)}<circle cx="118" cy="150" r="13" fill="${coat2}"/>
<g transform="rotate(-9 60 60)"><ellipse cx="60" cy="36" rx="13" ry="35" fill="${coat}"/><ellipse cx="60" cy="38" rx="6.5" ry="25" fill="${pink}"/></g>
<g transform="rotate(12 100 60)"><ellipse cx="100" cy="36" rx="13" ry="35" fill="${coat}"/><ellipse cx="100" cy="38" rx="6.5" ry="25" fill="${pink}"/></g>
<ellipse cx="80" cy="138" rx="38" ry="35" fill="${coat2}"/><ellipse cx="77" cy="138" rx="34" ry="34" fill="${coat}"/>
<ellipse cx="57" cy="167" rx="17" ry="9" fill="${coat}"/><ellipse cx="103" cy="167" rx="17" ry="9" fill="${coat2}"/>
<ellipse cx="80" cy="86" rx="42" ry="34" fill="${coat}"/>
<ellipse cx="52" cy="97" rx="8" ry="5" fill="${pink}" opacity=".6"/><ellipse cx="108" cy="97" rx="8" ry="5" fill="${pink}" opacity=".6"/>${eyes(62, 98, 85)}
<path d="M75 92h10l-5 6z" fill="${pink}" stroke="${pink}" stroke-width="2" stroke-linejoin="round"/><path d="M73 101Q77 105 80 100Q83 105 87 101" stroke="#1c120c" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M48 111Q80 128 112 111L113 121Q80 138 47 121z" fill="${C.red}"/>
${parcel(C.mint, C.red)}<ellipse cx="58" cy="142" rx="9" ry="11" fill="${coat}"/><ellipse cx="102" cy="142" rx="9" ry="11" fill="${coat2}"/>`;

// azalea: five ruffled petals, freckles on the top one, long curved stamens
const azalea = ([x, y, s, turn, c]) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">
  ${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 0C-13 -7 -15 -19 -8 -23Q-5 -27 0 -23Q5 -27 8 -23C15 -19 13 -7 0 0z" fill="${c}" stroke="#B93E70" stroke-width=".9"/><path transform="rotate(${a})" d="M0 -3V-17" stroke="#B93E70" stroke-width="1" opacity=".5"/>`).join('')}
  <circle r="5" fill="#C23B72"/><path d="M-3 -9h.1M3 -10h.1M0 -13h.1M-4 -14h.1M4 -15h.1" stroke="#9C2456" stroke-width="2" stroke-linecap="round"/>
  <path d="M0 0Q-5 8 -11 9M0 0Q-1 9 -4 14M0 0Q4 9 5 14M0 0Q7 6 12 8" stroke="#FFE3EC" stroke-width="1.3" fill="none"/><path d="M-11 9h.1M-4 14h.1M5 14h.1M12 8h.1" stroke="#7a2346" stroke-width="3" stroke-linecap="round"/></g>`;
const leaf = ([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0C-12 -12 -9 -28 0 -36C9 -28 12 -12 0 0z" fill="#8FA96F" stroke="${C.pine}" stroke-width="1"/>`;
$('azaleas').innerHTML = `${shadow(77, 36)}
${[[30, 82, -62], [44, 46, -38], [75, 34, 0], [108, 46, 38], [122, 82, 62], [22, 62, -50], [128, 62, 50]].map(leaf).join('')}
<path d="M24 88L62 172H90L128 88Q76 66 24 88z" fill="#E6D6B6"/>
${[[52, 42, .95, 10, '#F29BBB'], [98, 42, .95, -20, '#EE82AA'], [75, 28, .85, 40, '#F7B4CC'], [30, 68, .95, -15, '#EE82AA'], [120, 68, .95, 25, '#F29BBB'], [75, 58, 1.15, 0, '#F7A6C3'], [50, 82, 1, 30, '#F7B4CC'], [101, 82, 1, -8, '#F29BBB']].map(azalea).join('')}
<path d="M20 90Q46 112 76 100Q106 112 132 90L92 172H60z" fill="${C.snow}"/><path d="M76 100Q106 112 132 90L92 172H82z" fill="#0b0f0c" opacity=".12"/>
<path d="M50 134Q76 143 102 134L98 144Q76 151 55 144z" fill="${C.red}"/><path d="M76 141C62 124 46 128 50 138C54 147 68 144 76 141C90 124 106 128 102 138C98 147 84 144 76 141zM74 142L62 162L71 159L77 143zM78 142L90 162L81 159L75 143z" fill="${C.red}" stroke="#5c1012" stroke-width=".8"/>`;

/* ---------- opening presents ---------- */
const opened = new Set(), buttons = [], dlg = $('dlg');
let current = 0, run = 0, sky = null;
function progress() {
  const share = opened.size / GIFTS.length, all = share === 1;
  document.querySelectorAll('.bulb,.halo').forEach(b => {
    // spread the lights so each present switches on some all over the tree
    b.classList.toggle('on', (+b.dataset.i * 7 % bulbs.length) < share * bulbs.length);
  });
  for (const id of ['star', 'rays']) $(id).classList.toggle('on', all);
  $('count').textContent = all ? 'All opened. Tap any present to see it again.' : opened.size ? `${opened.size} of ${GIFTS.length} opened` : 'Tap a present';
  put($('intro'), all ? PAGE.finale : PAGE.intro);
}
function skyFigure(fig) {
  const c = document.createElement('canvas'), cap = document.createElement('figcaption');
  c.setAttribute('role', 'img'); c.style.aspectRatio = 1;
  fig.append(c, cap);
  try {
    sky ??= computeSky(MET);
    const day = new Intl.DateTimeFormat('en-US', {timeZone: MET.timeZone, dateStyle: 'long', timeStyle: 'short'}).format(sky.when);
    put(cap, `${day}, ${MET.place}. Overhead is the center; the rim is the horizon.`);
    c.setAttribute('aria-label', `Star map for ${day}`);
    drawSky(c, sky);
    document.fonts?.ready.then(() => c.isConnected && drawSky(c, sky));
  } catch (e) { console.error(e); cap.textContent = 'The sky could not be drawn. Check the MET settings in gifts.js.'; }
}
function photoFigure(fig, g) {
  const img = new Image();
  img.alt = g.alt || g.title;
  img.onerror = () => { const d = document.createElement('div'); d.className = 'need'; d.textContent = `Add a photo here: ${g.photo}`; img.replaceWith(d); };
  img.src = encodeURI(g.photo);
  fig.append(img);
}
function reveal(i) {
  const g = GIFTS[i], fig = $('fig'), text = $('text');
  $('box').hidden = true; $('card').hidden = false; $('card').className = g.sky ? 'sky' : '';
  put($('name'), g.title);
  text.replaceChildren(...g.text.trim().split(/\n\s*\n/).map(t => { const p = document.createElement('p'); put(p, t); return p; }));
  fig.replaceChildren();
  g.sky ? skyFigure(fig) : photoFigure(fig, g);
  opened.add(i); buttons[i].classList.add('open');
  buttons[i].setAttribute('aria-label', `Present ${i + 1}, opened: ${g.title}`);
  progress();
  dlg.scrollTop = 0; $('name').focus({preventScroll: true});
}
function show(i) {
  current = i; run++;
  $('card').hidden = true; $('box').hidden = false; $('box').className = '';
  $('box').innerHTML = box(i) + '<span>Pull the ribbon</span>';
  dlg.showModal(); dlg.scrollTop = 0;
  opened.has(i) ? reveal(i) : $('box').focus();
}
$('box').onclick = () => {
  if ($('box').classList.contains('untied')) return;
  const mine = run, i = current, next = (f, ms) => setTimeout(() => mine === run && dlg.open && f(), ms * wait);
  $('box').classList.add('untied');
  next(() => $('box').classList.add('off'), 550);
  next(() => reveal(i), 1100);
};
$('close').onclick = () => dlg.close();
dlg.onclose = () => { run++; buttons[current].focus({preventScroll: true}); };
GIFTS.forEach((g, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'gift'; b.innerHTML = box(i);
  b.setAttribute('aria-label', `Present ${i + 1}, wrapped`);
  b.onclick = () => show(i);
  buttons.push(b); $('gifts').append(b);
});
let raf = 0;
const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const c = $('fig').querySelector('canvas'); if (c && sky) drawSky(c, sky); }); });
ro.observe($('fig'));

document.title = PAGE.title;
put($('title'), PAGE.title);
progress();

// Draft reminder: disappears by itself when every blank is filled and every photo exists
const left = JSON.stringify([PAGE, MET, GIFTS]).match(isBlank)?.length || 0;
const photos = GIFTS.filter(g => g.photo).map(g => new Promise(done => { const i = new Image(); i.onload = () => done(0); i.onerror = () => done(1); i.src = encodeURI(g.photo); }));
Promise.all(photos).then(m => {
  const missing = m.reduce((a, b) => a + b, 0), parts = [];
  if (left) parts.push(`${left} blank${left > 1 ? 's' : ''} to fill`);
  if (missing) parts.push(`${missing} photo${missing > 1 ? 's' : ''} to add`);
  if (/_{3,}/.test(MET.place)) parts.push('sky uses a stand-in place');
  $('draft').textContent = `Draft: ${parts.join(', ')}. Edit gifts.js`;
  $('draft').hidden = !parts.length;
});
}
