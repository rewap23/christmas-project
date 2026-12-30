// The sky over one place at one moment, from the star catalogue in stars.js.

// Local wall-clock time in a named time zone -> the exact instant (handles daylight saving)
function instant({date, time, timeZone}) {
  const want = Date.parse(`${date}T${time}:00Z`);
  const f = new Intl.DateTimeFormat('en-US', {timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric'});
  const wall = t => { const p = {}; for (const x of f.formatToParts(t)) p[x.type] = +x.value; return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); };
  let t = want;
  for (let i = 0; i < 2; i++) t += want - wall(t);
  return new Date(t);
}

// Returns altitude/azimuth in degrees for every catalogue star, line and visible planet
function computeSky(met) {
  const A = Astronomy, when = instant(met), time = A.MakeTime(when);
  const here = new A.Observer(met.latitude, met.longitude, 0);
  const rot = A.Rotation_EQJ_HOR(time, here), rad = Math.PI / 180;
  const at = (ra, dec) => {
    const c = Math.cos(dec * rad);
    const s = A.HorizonFromVector(A.RotateVector(rot, new A.Vector(c * Math.cos(ra * rad), c * Math.sin(ra * rad), Math.sin(dec * rad), time)), 'normal');
    return {alt: s.lat, az: s.lon};
  };
  const stars = STARS.map(([ra, dec, mag, bv, name]) => ({...at(ra, dec), mag, bv, name}));
  const lines = LINES.map(l => l.map(([ra, dec]) => at(ra, dec)));
  const bodies = ['Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].map(name => {
    const e = A.Equator(name, time, here, true, true), h = A.Horizon(time, here, e.ra, e.dec, 'normal');
    return {name, alt: h.altitude, az: h.azimuth, mag: A.Illumination(name, time).mag};
  });
  return {when, stars, lines, bodies};
}

// Draws it as seen lying on your back: overhead in the middle, horizon at the rim, east on the left
function drawSky(canvas, sky) {
  const size = canvas.clientWidth, dpr = window.devicePixelRatio || 1;
  if (!size) return;
  canvas.width = canvas.height = Math.round(size * dpr);
  const g = canvas.getContext('2d'), mid = size / 2, R = mid - 24, rad = Math.PI / 180;
  const snow = '#FCF1DB', k = Math.max(.75, size / 640);
  const xy = p => { const r = R * Math.tan((90 - p.alt) / 2 * rad); return [mid - r * Math.sin(p.az * rad), mid - r * Math.cos(p.az * rad)]; };
  g.scale(dpr, dpr);
  g.font = `600 ${size < 420 ? 13 : 15}px "Instrument Sans",system-ui,sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = snow;
  for (const [t, x, y] of [['N', mid, 10], ['S', mid, size - 10], ['E', 9, mid], ['W', size - 9, mid]]) g.fillText(t, x, y);

  g.save();
  g.beginPath(); g.arc(mid, mid, R, 0, 7);
  const bg = g.createRadialGradient(mid, mid, 0, mid, mid, R);
  bg.addColorStop(0, '#0b1511'); bg.addColorStop(1, '#22392f');
  g.fillStyle = bg; g.fill(); g.clip();

  g.strokeStyle = '#7B925E'; g.globalAlpha = .6; g.lineWidth = 1; g.beginPath();
  for (const l of sky.lines) for (let i = 1; i < l.length; i++) {
    if (Math.max(l[i - 1].alt, l[i].alt) < 0 || Math.min(l[i - 1].alt, l[i].alt) < -40) continue;
    g.moveTo(...xy(l[i - 1])); g.lineTo(...xy(l[i]));
  }
  g.stroke(); g.globalAlpha = 1;

  for (const s of sky.stars) {
    if (s.alt < 0) continue;
    const [x, y] = xy(s);
    g.fillStyle = s.bv < .1 ? '#dfe9ff' : s.bv < 1 ? '#fffaf0' : '#ffd2a0';
    g.globalAlpha = Math.min(1, 1.15 - s.mag * .13);
    g.beginPath(); g.arc(x, y, k * Math.max(.5, 4.1 - s.mag * .72), 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  const seen = sky.bodies.filter(b => b.alt > 0 && (b.name === 'Moon' || b.mag < 2));
  for (const b of seen) {
    const [x, y] = xy(b);
    g.fillStyle = snow; g.beginPath(); g.arc(x, y, k * (b.name === 'Moon' ? 9 : 5), 0, 7); g.fill();
  }

  // Names, brightest first, skipping any that would collide
  const used = [];
  const named = [...seen, ...sky.stars.filter(s => s.name && s.alt > 6 && s.mag < 2.2).sort((a, b) => a.mag - b.mag)];
  g.font = `400 ${size < 420 ? 13 : 16}px "Instrument Serif",Georgia,serif`;
  g.fillStyle = snow; g.strokeStyle = '#101d17'; g.lineWidth = 3; g.lineJoin = 'round';
  for (const s of named) {
    const [x, y] = xy(s), w = g.measureText(s.name).width / 2 + 3, ty = y + 14 * Math.max(k, .9);
    const far = [[x - w, ty + 7], [x + w, ty + 7]].some(([a, b]) => Math.hypot(a - mid, b - mid) > R);
    if (far || used.some(u => Math.abs(u.x - x) < u.w + w && Math.abs(u.y - ty) < 15)) continue;
    used.push({x, y: ty, w});
    g.strokeText(s.name, x, ty); g.fillText(s.name, x, ty);
  }
  g.restore();
  g.strokeStyle = snow; g.lineWidth = 1.5; g.beginPath(); g.arc(mid, mid, R, 0, 7); g.stroke();
}
