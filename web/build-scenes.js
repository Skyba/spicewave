// Building scenes: something gets built over the focus block and is finished when it ends.
// Each scene plans its whole build up front from a seed, then shows as much of it as the block's progress allows.
// A new block (progress dropping back) starts a new build; the seed survives a resize, so the build does too.
const bSeeds = {};
function bRng(seed) {
  let a = seed >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function bBegin(name, f, cycle, make) {
  const p = progress(f, cycle);
  if (st && p < st.lastP - 0.3) { st = null; bSeeds[name] = undefined; }
  if (!st) {
    if (bSeeds[name] === undefined) bSeeds[name] = Math.random() * 2 ** 31 | 0;
    st = make(bRng(bSeeds[name]));
  }
  st.lastP = p;
  return p;
}
function bLayer(W, H) { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
const bClamp = t => t < 0 ? 0 : t > 1 ? 1 : t;
const bEase = t => (t = bClamp(t), t * t * (3 - 2 * t));
const bLerp = (a, b, t) => a + (b - a) * t;
const bShuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function bTone(hex, m, add = 0) {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${[n >> 16, n >> 8 & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * m + add))))})`;
}
function bPath(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); }
function bGlow(x, y, r, rgb, a) {
  const q = g.createRadialGradient(x, y, 0, x, y, r);
  q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r);
}

// --- Block stacker: plays itself, a little carelessly at first and more carefully as the block goes on.
// Full rows wait for the next beat to clear.
const bShapes = [[[0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1]],
  [[1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [2, 1]], [[2, 0], [0, 1], [1, 1], [2, 1]]];
const bRots = bShapes.map(s => {
  const out = [], seen = new Set();
  let c = s;
  for (let i = 0; i < 4; i++) {
    const mx = Math.min(...c.map(v => v[0])), my = Math.min(...c.map(v => v[1]));
    const n = c.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const key = JSON.stringify(n);
    if (!seen.has(key)) { seen.add(key); out.push(n); }
    c = c.map(([x, y]) => [-y, x]);
  }
  return out;
});
const bTones = ['#7fb7be', '#d9a26c', '#c97b84', '#8fb98b', '#a99bd6', '#d6c36f', '#6f97c9'];
function bFits(b, cells, x, y) {
  for (const [cx, cy] of cells) {
    const X = x + cx, Y = y + cy;
    if (X < 0 || X >= 10 || Y >= 20 || (Y >= 0 && b[Y][X])) return false;
  }
  return true;
}
function bDropY(b, cells, x) {
  let y = -2;
  if (!bFits(b, cells, x, y)) return null;
  while (bFits(b, cells, x, y + 1)) y++;
  return y;
}
function bHeight(b) { const y = b.findIndex(r => r.some(v => v)); return y < 0 ? 0 : 20 - y; }
function bScore(b, cells, x, y) {
  const t = b.map(r => r.slice());
  for (const [cx, cy] of cells) { if (y + cy < 0) return -1e9; t[y + cy][x + cx] = 1; }
  let lines = 0;
  const kept = t.filter(r => { const full = r.every(v => v); if (full) lines++; return !full; });
  while (kept.length < 20) kept.unshift(new Array(10).fill(0));
  let agg = 0, holes = 0, bump = 0, prev = -1;
  for (let x = 0; x < 10; x++) {
    let h = 0, seen = false;
    for (let y = 0; y < 20; y++) { if (kept[y][x]) { if (!seen) { h = 20 - y; seen = true; } } else if (seen) holes++; }
    agg += h; if (prev >= 0) bump += Math.abs(h - prev); prev = h;
  }
  return -0.51 * agg + 0.76 * lines - 0.36 * holes - 0.18 * bump;
}
function bStackStep(s, dt, p) {
  s.t += dt;
  if (s.mode === 'spawn') {
    if (s.t < 0.2) return;
    const kind = s.next; s.next = s.r() * 7 | 0;
    let best = null;
    const noise = 1.8 * (1 - p);
    bRots[kind].forEach((cells, r) => {
      const wd = Math.max(...cells.map(v => v[0])) + 1;
      for (let x = 0; x + wd <= 10; x++) {
        const y = bDropY(s.b, cells, x);
        if (y === null) continue;
        const v = bScore(s.b, cells, x, y) + (s.r() - 0.5) * noise;
        if (!best || v > best.v) best = { v, r, x, y };
      }
    });
    if (!best || best.v < -1e8 || bHeight(s.b) > 15) { s.mode = 'wipe'; s.t = 0; return; }
    s.cur = { k: kind, r: 0, x: 3, y: -2, tr: best.r, tx: best.x, ty: best.y };
    s.mode = 'align'; s.t = 0;
  } else if (s.mode === 'align') {
    const c = s.cur;
    while (s.t > 0.09) {
      s.t -= 0.09;
      if (c.r !== c.tr) c.r = (c.r + 1) % bRots[c.k].length;
      else if (c.x !== c.tx) c.x += Math.sign(c.tx - c.x);
      else { s.mode = 'drop'; s.t = 0; break; }
    }
  } else if (s.mode === 'drop') {
    const c = s.cur;
    c.y = Math.min(c.ty, c.y + dt * (9 + 12 * slow));
    if (c.y >= c.ty) {
      for (const [cx, cy] of bRots[c.k][c.r]) if (c.ty + cy >= 0) s.b[c.ty + cy][c.x + cx] = c.k + 1;
      s.cur = null; s.full = [];
      s.b.forEach((row, y) => { if (row.every(v => v)) s.full.push(y); });
      s.mode = s.full.length ? 'full' : 'spawn'; s.t = 0;
    }
  } else if (s.mode === 'full') {
    if ((hit && s.t > 0.15) || s.t > 1.6) { s.mode = 'clear'; s.t = 0; }
  } else if (s.mode === 'clear') {
    if (s.t > 0.35) {
      s.b = s.b.filter((_, y) => !s.full.includes(y));
      while (s.b.length < 20) s.b.unshift(new Array(10).fill(0));
      s.lines += s.full.length; s.full = []; s.mode = 'spawn'; s.t = 0;
    }
  } else if (s.mode === 'wipe') {
    // Too high: the rows fall away from the top, one by one, and play starts again.
    if (s.t > 0.07) { s.t = 0; const y = s.b.findIndex(r => r.some(v => v)); if (y < 0) s.mode = 'spawn'; else s.b[y].fill(0); }
  }
}
function bCell(x, y, cs, tone, a) {
  g.globalAlpha = a;
  g.fillStyle = tone; g.fillRect(x + 1, y + 1, cs - 2, cs - 2);
  g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(x + 1, y + 1, cs - 2, Math.max(1, cs * 0.14));
  g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x + 1, y + cs - 1 - cs * 0.14, cs - 2, cs * 0.14);
  g.globalAlpha = 1;
}
function stackDraw(w, dt, f, W, H, k) {
  const p = bBegin('stack', f, 600, r => ({ r, b: Array.from({ length: 20 }, () => new Array(10).fill(0)), next: r() * 7 | 0, cur: null, mode: 'spawn', t: 0, lines: 0, glow: 0, full: [] }));
  const s = st;
  if (!f.rest) bStackStep(s, dt, p);
  const cs = Math.floor(Math.min(H * 0.72 / 20, W * 0.5 / 10)), bw = cs * 10, bh = cs * 20;
  const x0 = Math.round((W - bw) / 2), y0 = Math.round((H - bh) / 2 + cs);
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#07090e'); bg.addColorStop(1, '#0d1018');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  s.glow = Math.max(0, s.glow - dt * 1.5);
  if (hit && !f.rest) s.glow = 1;
  g.fillStyle = 'rgba(255,255,255,.025)'; g.fillRect(x0, y0, bw, bh);
  g.strokeStyle = 'rgba(255,255,255,.035)'; g.lineWidth = 1; g.beginPath();
  for (let x = 1; x < 10; x++) { g.moveTo(x0 + x * cs + 0.5, y0); g.lineTo(x0 + x * cs + 0.5, y0 + bh); }
  g.stroke();
  g.strokeStyle = `rgba(170,200,255,${0.14 + 0.16 * s.glow})`; g.lineWidth = 1.5 * k;
  g.beginPath(); g.moveTo(x0 - 3 * k, y0); g.lineTo(x0 - 3 * k, y0 + bh + 3 * k); g.lineTo(x0 + bw + 3 * k, y0 + bh + 3 * k); g.lineTo(x0 + bw + 3 * k, y0); g.stroke();
  const dim = f.rest ? 0.5 : 1;
  for (let y = 0; y < 20; y++) for (let x = 0; x < 10; x++) if (s.b[y][x]) bCell(x0 + x * cs, y0 + y * cs, cs, bTones[s.b[y][x] - 1], dim);
  if (s.mode === 'full' || s.mode === 'clear') {
    const a = s.mode === 'full' ? 0.14 + 0.1 * Math.sin(s.t * 7) : 0.3 + 0.6 * bClamp(s.t / 0.2);
    g.fillStyle = `rgba(255,255,255,${a})`;
    for (const y of s.full) g.fillRect(x0, y0 + y * cs, bw, cs);
  }
  const c = s.cur;
  if (c && !f.rest) {
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = k;
    for (const [cx, cy] of bRots[c.k][c.tr]) if (c.ty + cy >= 0) g.strokeRect(x0 + (c.tx + cx) * cs + 3, y0 + (c.ty + cy) * cs + 3, cs - 6, cs - 6);
    for (const [cx, cy] of bRots[c.k][c.r]) bCell(x0 + (c.x + cx) * cs, y0 + (c.y + cy) * cs, cs, bTones[c.k], 1);
  }
  // Next piece and the line count, to the right of the well.
  const sx = x0 + bw + cs * 1.4, ps = Math.round(cs * 0.6);
  g.fillStyle = 'rgba(255,255,255,.4)'; g.font = sans(cs * 0.42, 600); g.textAlign = 'left'; g.textBaseline = 'top';
  g.fillText('NEXT', sx, y0);
  for (const [cx, cy] of bRots[s.next][0]) bCell(sx + cx * ps, y0 + cs * 0.9 + cy * ps, ps, bTones[s.next], dim * 0.85);
  g.fillStyle = 'rgba(255,255,255,.4)'; g.fillText('LINES', sx, y0 + cs * 3.2);
  g.fillStyle = 'rgba(255,255,255,.75)'; g.font = sans(cs * 0.8, 300); g.fillText(String(s.lines), sx, y0 + cs * 3.8);
}

// --- City: an empty isometric grid gets roads, then plots, then buildings rising from the back to the front.
// When the block ends the evening comes and the windows light up.
const bCityTones = ['#c9b8a6', '#a9b7c6', '#b9a9b9', '#c6c0a4', '#9fb3ad', '#b4bcc8'];
function bCityPlan(r, W, H) {
  const N = 16, c = (N - 1) / 2;
  const lines = () => { const s = new Set(); for (let v = 1 + (r() * 2 | 0); v < N - 1; v += 3 + (r() * 3 | 0)) s.add(v); return s; };
  const RI = lines(), RJ = lines();
  const tiles = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) tiles.push({ i, j, ri: RI.has(i), rj: RJ.has(j) });
  const roads = tiles.filter(t => t.ri || t.rj).map(t => ({ t, o: Math.hypot(t.i - c, t.j - c) + r() * 3 })).sort((a, b) => a.o - b.o).map(v => v.t);
  const lots = bShuffle(tiles.filter(t => !t.ri && !t.rj), r);
  const blds = [];
  for (const t of lots) {
    const d = Math.min(1, Math.hypot(t.i - c, t.j - c) / (c * 1.3));
    t.park = r() < 0.08;
    if (t.park) continue;
    const fl = 1 + Math.floor(r() * (1.2 + 11 * (1 - d) ** 2));
    blds.push({ i: t.i, j: t.j, fl, tone: bCityTones[r() * bCityTones.length | 0], lit: Array.from({ length: fl * 6 }, () => r() < 0.5) });
  }
  blds.sort((a, b) => a.i + a.j - (b.i + b.j));
  const tw = Math.min(W * (W < H ? 0.96 : 0.84) / N, H * 0.8 / (N * 0.5 + 4.5)), th = tw / 2;
  const oy = (H - N * th) / 2 + 2.2 * th;
  const P = (i, j) => [W / 2 + (i - j) * tw / 2, oy + (i + j) * th / 2];
  const ways = [...[...RI].map(v => ['i', v]), ...[...RJ].map(v => ['j', v])];
  const cars = Array.from({ length: 18 }, () => ({ way: ways[r() * ways.length | 0], pos: r() * N, dir: r() < 0.5 ? 1 : -1, v: 0.35 + r() * 0.45 }));
  return { r, N, RI, RJ, tiles, roads, lots, blds, tw, th, fh: th * 0.55, P, cars, done: 0, night: 0, key: '', ground: bLayer(W, H), build: bLayer(W, H), groundN: null, buildN: null };
}
function bCityGround(s, ctx, W, H, nRoads, nLots, night) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  if (night) { bg.addColorStop(0, '#02040a'); bg.addColorStop(1, '#0a0e18'); } else { bg.addColorStop(0, '#0c1320'); bg.addColorStop(1, '#1a2231'); }
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  if (night) { const r = bRng(7); ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 120; i++) ctx.fillRect(r() * W, r() * H * 0.45, 1.2, 1.2); }
  const { P, N } = s;
  const roads = new Set(s.roads.slice(0, nRoads)), lots = new Set(s.lots.slice(0, nLots));
  for (const t of s.tiles) {
    const q = [P(t.i, t.j), P(t.i + 1, t.j), P(t.i + 1, t.j + 1), P(t.i, t.j + 1)];
    ctx.fillStyle = roads.has(t) ? (night ? '#151922' : '#2b313d') : lots.has(t) ? (t.park ? (night ? '#0d1912' : '#2a4634') : (night ? '#0b0f16' : '#1e2633')) : (night ? '#080b11' : '#151c28');
    bPath(ctx, q); ctx.fill();
    ctx.strokeStyle = night ? 'rgba(255,255,255,.025)' : 'rgba(255,255,255,.04)'; ctx.lineWidth = 1; ctx.stroke();
    if (roads.has(t) && t.ri !== t.rj) {
      const [a, b] = t.ri ? [P(t.i + 0.5, t.j + 0.2), P(t.i + 0.5, t.j + 0.8)] : [P(t.i + 0.2, t.j + 0.5), P(t.i + 0.8, t.j + 0.5)];
      ctx.strokeStyle = night ? 'rgba(255,220,150,.12)' : 'rgba(255,255,255,.14)';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    if (lots.has(t) && t.park) {
      for (const [u, v] of [[0.32, 0.35], [0.68, 0.45], [0.45, 0.72]]) {
        const [x, y] = P(t.i + u, t.j + v);
        ctx.fillStyle = night ? '#12261a' : '#3d6b4a';
        ctx.beginPath(); ctx.ellipse(x, y - s.th * 0.25, s.tw * 0.09, s.tw * 0.09, 0, 0, TAU); ctx.fill();
      }
    }
  }
  if (night) {
    // Street lights along the finished roads.
    for (const t of s.roads) {
      if (t.ri === t.rj) continue;
      const [x, y] = P(t.i + 0.5, t.j + 0.5);
      const q = ctx.createRadialGradient(x, y, 0, x, y, s.tw * 0.35);
      q.addColorStop(0, 'rgba(255,200,120,.16)'); q.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.fillStyle = q; ctx.fillRect(x - s.tw * 0.35, y - s.tw * 0.35, s.tw * 0.7, s.tw * 0.7);
    }
  }
}
function bCityBox(s, ctx, b, h, night) {
  const { P, fh } = s, m = 0.13;
  const a = P(b.i + m, b.j + m), bb = P(b.i + 1 - m, b.j + m), c = P(b.i + 1 - m, b.j + 1 - m), d = P(b.i + m, b.j + 1 - m);
  const up = (q, z) => [q[0], q[1] - z];
  const m0 = night ? 0.2 : 0.86;
  ctx.fillStyle = bTone(b.tone, 0.72 * m0); bPath(ctx, [d, c, up(c, h), up(d, h)]); ctx.fill();
  ctx.fillStyle = bTone(b.tone, 0.52 * m0); bPath(ctx, [c, bb, up(bb, h), up(c, h)]); ctx.fill();
  ctx.fillStyle = bTone(b.tone, 0.95 * m0, night ? 4 : 0); bPath(ctx, [up(a, h), up(bb, h), up(c, h), up(d, h)]); ctx.fill();
  const floors = Math.floor(h / fh + 0.001);
  if (!floors) return;
  // Windows: three per face per floor; lit at night, dark glass by day.
  let n = 0;
  for (const [p0, p1] of [[d, c], [c, bb]]) {
    for (let fl = 0; fl < floors; fl++) for (let q = 0; q < 3; q++) {
      const lit = b.lit[n++ % b.lit.length];
      ctx.fillStyle = night ? (lit ? '#ffcf7e' : 'rgba(0,0,0,.35)') : 'rgba(20,30,48,.42)';
      const u0 = (q + 0.28) / 3, u1 = (q + 0.72) / 3, z0 = fl * fh + fh * 0.28, z1 = fl * fh + fh * 0.72;
      const A = [bLerp(p0[0], p1[0], u0), bLerp(p0[1], p1[1], u0)], B = [bLerp(p0[0], p1[0], u1), bLerp(p0[1], p1[1], u1)];
      bPath(ctx, [up(A, z0), up(B, z0), up(B, z1), up(A, z1)]); ctx.fill();
    }
  }
}
function cityDraw(w, dt, f, W, H, k) {
  const p = bBegin('city', f, 600, r => bCityPlan(r, W, H));
  const s = st, nB = s.blds.length;
  const nR = Math.round(bClamp(p / 0.14) * s.roads.length), nL = Math.round(bClamp((p - 0.14) / 0.06) * s.lots.length);
  const key = nR + ',' + nL;
  if (key !== s.key) { s.key = key; bCityGround(s, s.ground.getContext('2d'), W, H, nR, nL, false); }
  const S0 = 0.2, S = 0.74, slot = S / nB, dur = 4 * slot;
  const start = i => S0 + i * slot;
  const bc = s.build.getContext('2d');
  while (s.done < nB && p >= start(s.done) + dur) { const b = s.blds[s.done++]; bCityBox(s, bc, b, b.fl * s.fh, false); }
  const want = p >= 0.985 ? 1 : 0;
  s.night = bClamp(s.night + (want ? dt / 5 : -dt / 2));
  if (s.night > 0 && !s.groundN) {
    s.groundN = bLayer(W, H); s.buildN = bLayer(W, H);
    bCityGround(s, s.groundN.getContext('2d'), W, H, s.roads.length, s.lots.length, true);
    const nc = s.buildN.getContext('2d');
    for (const b of s.blds) bCityBox(s, nc, b, b.fl * s.fh, true);
  }
  g.drawImage(s.ground, 0, 0);
  if (s.night > 0) { g.globalAlpha = s.night; g.drawImage(s.groundN, 0, 0); g.globalAlpha = 1; }
  if (nR === s.roads.length) {
    const night = s.night > 0.5;
    g.fillStyle = night ? '#ffe7b0' : 'rgba(225,232,245,.75)';
    for (const c of s.cars) {
      c.pos += c.dir * c.v * dt * (f.rest ? 0.5 : 0.6 + 0.9 * slow);
      if (c.pos > s.N) c.pos -= s.N; if (c.pos < 0) c.pos += s.N;
      const lane = c.way[1] + 0.5 + c.dir * 0.17;
      const [x, y] = c.way[0] === 'i' ? s.P(lane, c.pos) : s.P(c.pos, lane);
      g.fillRect(x - 1.2 * k, y - 1.2 * k, 2.4 * k, 2.4 * k);
    }
  }
  g.drawImage(s.build, 0, 0);
  for (let i = s.done; i < nB && start(i) < p; i++) {
    const b = s.blds[i], h = b.fl * s.fh * bEase((p - start(i)) / dur);
    if (h > 0.5) bCityBox(s, g, b, h, false);
  }
  if (s.night > 0) { g.globalAlpha = s.night; g.drawImage(s.buildN, 0, 0); g.globalAlpha = 1; }
}

// --- Construction site: a crane lifts panels one at a time and the tower rises floor by floor.
// The scaffolding comes down at the end, and in the break the windows are lit.
function bSiteBg(W, H, gy, night) {
  const c = bLayer(W, H), x = c.getContext('2d'), r = bRng(11);
  const sky = x.createLinearGradient(0, 0, 0, gy);
  if (night) { sky.addColorStop(0, '#02040a'); sky.addColorStop(1, '#0d1220'); }
  else { sky.addColorStop(0, '#0b1424'); sky.addColorStop(0.7, '#2a2a40'); sky.addColorStop(1, '#4a3640'); }
  x.fillStyle = sky; x.fillRect(0, 0, W, gy);
  if (night) { x.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 140; i++) x.fillRect(r() * W, r() * gy * 0.7, 1.2, 1.2); }
  // A distant skyline.
  let px = 0;
  while (px < W) {
    const bw = W * (0.03 + r() * 0.05), bh = gy * (0.05 + r() * 0.16);
    x.fillStyle = night ? '#070a12' : '#161a28'; x.fillRect(px, gy - bh, bw, bh);
    if (night) { x.fillStyle = 'rgba(255,210,140,.35)'; for (let i = 0; i < bh * bw / 900; i++) x.fillRect(px + r() * bw, gy - r() * bh, 2, 2); }
    px += bw + W * r() * 0.01;
  }
  x.fillStyle = night ? '#05070b' : '#0e1015'; x.fillRect(0, gy, W, H - gy);
  x.fillStyle = night ? '#0b0e14' : '#1b1e25'; x.fillRect(0, gy, W, Math.max(2, H * 0.004));
  return c;
}
function craneDraw(w, dt, f, W, H, k) {
  const N = 16, B = 3;
  const gy = H * 0.86, fh = H * 0.54 / N;
  const p = bBegin('crane', f, 600, r => ({ r, lit: Array.from({ length: N * B * 3 }, () => r() < 0.55), night: 0, sparks: [], mastY: null, day: bSiteBg(W, H, gy, false), dark: bSiteBg(W, H, gy, true), time: 0 }));
  const s = st;
  s.time += dt;
  const tw = Math.min(W * 0.28, fh * N * 0.6), tx = W * 0.44 - tw / 2, pw = tw / B;
  const pf = Math.min(N, p / 0.9 * N), fi = Math.floor(pf), topY = gy - fi * fh;
  s.night = bClamp(s.night + (f.rest || p >= 0.995 ? dt / 4 : -dt / 2));
  g.drawImage(s.day, 0, 0);
  if (s.night > 0) { g.globalAlpha = s.night; g.drawImage(s.dark, 0, 0); g.globalAlpha = 1; }
  // Crane geometry. The mast climbs three floors at a time to stay above the work.
  const mx = tx + tw + Math.max(fh * 1.6, tw * 0.24), mw = fh * 0.5;
  const want = gy - fh * (3 * Math.ceil((Math.min(fi, N - 1) + 1) / 3) + 3.6);
  s.mastY = s.mastY == null ? want : s.mastY + (want - s.mastY) * Math.min(1, dt * 0.6);
  const jy = s.mastY, px = tx - tw * 0.55, jl = mx - px + tw * 0.22, cj = jl * 0.3, hiY = jy + fh * 1.3;
  // Where the hook is in the current panel's cycle: down to the pile, up, across, down onto the tower, back.
  let hx = mx - jl * 0.3, hy = hiY, carry = false, placed = 0, bi = 0, t = 0;
  if (fi < N) {
    const fr = pf - fi; bi = Math.floor(fr * B); t = fr * B - bi;
    const dropX = tx + (bi + 0.5) * pw, pickY = gy - fh, dropY = topY - fh;
    const seg = (a, b) => bEase((t - a) / (b - a));
    if (t < 0.12) { hx = px; hy = bLerp(hiY, pickY, seg(0, 0.12)); }
    else if (t < 0.18) { hx = px; hy = pickY; carry = true; }
    else if (t < 0.38) { hx = px; hy = bLerp(pickY, hiY, seg(0.18, 0.38)); carry = true; }
    else if (t < 0.62) { hx = bLerp(px, dropX, seg(0.38, 0.62)); hy = hiY; carry = true; }
    else if (t < 0.78) { hx = dropX; hy = bLerp(hiY, dropY, seg(0.62, 0.78)); carry = true; }
    else if (t < 0.84) { hx = dropX; hy = dropY; placed = 1; }
    else { hx = bLerp(dropX, px, seg(0.84, 1)); hy = bLerp(dropY, hiY, seg(0.84, 0.92)); placed = 1; }
  }
  const sway = carry && hy < gy - fh * 1.5 ? Math.sin(s.time * 1.4) * fh * 0.05 * (0.4 + slow) : 0;
  // The tower: finished panels with glass; lit windows fade in at night.
  const panel = (q, b) => {
    const x = tx + b * pw, y = gy - (q + 1) * fh;
    g.fillStyle = '#3a404a'; g.fillRect(x, y, pw, fh);
    g.fillStyle = '#22303f'; g.fillRect(x + pw * 0.08, y + fh * 0.22, pw * 0.84, fh * 0.64);
    g.fillStyle = 'rgba(170,200,230,.1)'; g.fillRect(x + pw * 0.08, y + fh * 0.22, pw * 0.84, fh * 0.14);
    if (s.night > 0) {
      g.globalAlpha = s.night;
      for (let i = 0; i < 3; i++) { g.fillStyle = s.lit[(q * B + b) * 3 + i] ? '#ffcf7e' : '#0a0e15'; g.fillRect(x + pw * (0.1 + i * 0.27), y + fh * 0.25, pw * 0.25, fh * 0.58); }
      g.globalAlpha = 1;
    }
    g.fillStyle = '#4d535c'; g.fillRect(x, y + fh * 0.88, pw, fh * 0.12);
  };
  for (let q = 0; q < fi; q++) for (let b = 0; b < B; b++) panel(q, b);
  if (fi < N) for (let b = 0; b < bi + placed; b++) panel(fi, b);
  // Scaffolding up to a floor above the work; it comes down from the top at the end.
  const down = bClamp((p - 0.92) / 0.07);
  const sh = (Math.min(fi + 1, N) * fh + fh * 0.4) * (1 - down);
  if (sh > 1) {
    g.strokeStyle = `rgba(175,180,190,${0.5 * (1 - s.night * 0.6)})`; g.lineWidth = k; g.beginPath();
    for (const [x0, x1] of [[tx - fh * 0.55, tx - fh * 0.05], [tx + tw + fh * 0.05, tx + tw + fh * 0.55]]) {
      g.moveTo(x0, gy); g.lineTo(x0, gy - sh); g.moveTo(x1, gy); g.lineTo(x1, gy - sh);
      for (let y = gy, i = 0; y > gy - sh; y -= fh, i++) {
        const y1 = Math.max(gy - sh, y - fh);
        g.moveTo(x0, y1); g.lineTo(x1, y1);
        if (i % 2) { g.moveTo(x0, y); g.lineTo(x1, y1); } else { g.moveTo(x1, y); g.lineTo(x0, y1); }
      }
    }
    g.stroke();
  }
  // Pile of panels waiting on the ground.
  g.fillStyle = '#2f343c';
  for (let i = 0; i < 3; i++) g.fillRect(px - pw * 1.3, gy - (i + 1) * fh * 0.22, pw * 0.95, fh * 0.2);
  if (fi < N && t < 0.12) { g.fillStyle = '#3a404a'; g.fillRect(px - pw / 2, gy - fh, pw, fh); }
  // The crane.
  const yel = bTone('#c99a3c', 1 - 0.55 * s.night);
  g.strokeStyle = yel; g.lineWidth = 1.4 * k; g.beginPath();
  g.moveTo(mx - mw / 2, gy); g.lineTo(mx - mw / 2, jy); g.moveTo(mx + mw / 2, gy); g.lineTo(mx + mw / 2, jy);
  for (let y = gy, i = 0; y > jy; y -= mw, i++) { const y1 = Math.max(jy, y - mw); g.moveTo(mx + (i % 2 ? mw : -mw) / 2, y); g.lineTo(mx + (i % 2 ? -mw : mw) / 2, y1); g.moveTo(mx - mw / 2, y1); g.lineTo(mx + mw / 2, y1); }
  const apex = jy - mw * 2.4, jt = jy - mw * 0.75, jx0 = mx - jl;
  g.moveTo(jx0, jy); g.lineTo(mx + cj, jy); g.moveTo(jx0 + mw, jt); g.lineTo(mx, jt);
  for (let x = mx, i = 0; x > jx0 + mw; x -= mw, i++) { g.moveTo(x, i % 2 ? jy : jt); g.lineTo(x - mw, i % 2 ? jt : jy); }
  g.moveTo(jx0, jy); g.lineTo(jx0 + mw, jt);
  g.moveTo(mx - mw / 2, jy); g.lineTo(mx, apex); g.lineTo(mx + mw / 2, jy);
  g.moveTo(mx, apex); g.lineTo(jx0 + jl * 0.35, jt); g.moveTo(mx, apex); g.lineTo(mx + cj, jy);
  g.stroke();
  g.fillStyle = bTone('#5a5f68', 1 - 0.5 * s.night); g.fillRect(mx + cj * 0.55, jy, cj * 0.42, mw * 1.6);
  g.fillStyle = yel; g.fillRect(mx + mw / 2, jy, mw * 1.2, mw * 1.1);
  // Trolley, cable, hook and the hanging panel.
  const trx = hx - sway * 0.3;
  g.fillStyle = bTone('#8a8f98', 1 - 0.5 * s.night); g.fillRect(trx - mw * 0.5, jy, mw, mw * 0.4);
  g.strokeStyle = 'rgba(200,205,215,.55)'; g.lineWidth = k;
  g.beginPath(); g.moveTo(trx, jy + mw * 0.4); g.lineTo(hx + sway, hy - fh * 0.35); g.stroke();
  g.fillStyle = '#c4473b'; g.fillRect(hx + sway - mw * 0.22, hy - fh * 0.42, mw * 0.44, mw * 0.5);
  if (carry) {
    const x = hx + sway - pw / 2;
    g.beginPath(); g.moveTo(hx + sway, hy - fh * 0.2); g.lineTo(x + pw * 0.1, hy); g.moveTo(hx + sway, hy - fh * 0.2); g.lineTo(x + pw * 0.9, hy); g.stroke();
    g.fillStyle = '#3a404a'; g.fillRect(x, hy, pw, fh);
    g.fillStyle = '#22303f'; g.fillRect(x + pw * 0.08, hy + fh * 0.22, pw * 0.84, fh * 0.64);
  }
  // Welding sparks on the beat while work goes on, and the red warning lights.
  if (hit && !f.rest && fi < N) {
    const sx = tx + pw * (1 + (s.r() * (B - 1) | 0)), sy = topY;
    for (let i = 0; i < 7; i++) s.sparks.push({ x: sx, y: sy, vx: (s.r() - 0.5) * fh * 3, vy: -s.r() * fh * 2, life: 0.5 + s.r() * 0.4 });
  }
  g.strokeStyle = 'rgba(255,190,90,.9)'; g.lineWidth = k; g.beginPath();
  s.sparks = s.sparks.filter(q => {
    q.life -= dt; q.vy += fh * 9 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
    g.moveTo(q.x, q.y); g.lineTo(q.x - q.vx * 0.02, q.y - q.vy * 0.02);
    return q.life > 0;
  });
  g.stroke();
  const blink = s.time % 1.8 < 0.3 ? 0.9 : 0.15;
  bGlow(mx, apex, fh * 0.5, '255,60,50', blink);
  bGlow(jx0, jy, fh * 0.4, '255,60,50', blink);
}

// --- Brick model: a small model put together brick by brick on a turning plate: a house, a rocket or a lighthouse.
const bGlass = '#9fd0e8';
function bModel(r) {
  const v = [], add = (x, y, z, c) => v.push({ x, y, z, c });
  const ring = (z, rad, c, solid) => {
    for (let x = 0; x < 11; x++) for (let y = 0; y < 11; y++) {
      const d = Math.hypot(x - 5, y - 5);
      if (d <= rad && (solid || d > rad - 1.3)) add(x, y, z, typeof c === 'function' ? c(x, y) : c);
    }
  };
  const kind = r() * 3 | 0;
  let plate;
  if (kind === 0) {
    plate = '#3d6b45';
    for (let z = 0; z < 4; z++) for (let x = 1; x <= 9; x++) for (let y = 2; y <= 8; y++) {
      if (x !== 1 && x !== 9 && y !== 2 && y !== 8) continue;
      if (y === 8 && (x === 4 || x === 5) && z < 3) { add(x, y, z, '#6b4428'); continue; }
      const win = (z === 1 || z === 2) && ((y === 8 && [2, 7, 8].includes(x)) || (y === 2 && [3, 4, 6, 7].includes(x)) || ((x === 1 || x === 9) && y >= 4 && y <= 6));
      add(x, y, z, win ? bGlass : '#e6dcc4');
    }
    for (let l = 0; l <= 4; l++) {
      const z = 4 + l;
      for (let x = 0; x <= 10; x++) { add(x, 1 + l, z, '#a3473b'); if (9 - l !== 1 + l) add(x, 9 - l, z, '#a3473b'); }
      for (const x of [1, 9]) for (let y = 2 + l; y <= 8 - l; y++) add(x, y, z, '#e6dcc4');
    }
    add(7, 4, 8, '#8d8680'); add(7, 4, 9, '#8d8680');
  } else if (kind === 1) {
    plate = '#4a4f58';
    for (let z = 0; z < 4; z++) for (const d of [3, 4]) {
      if (d === 4 && z > 1) continue;
      add(5 + d, 5, z, '#c4473b'); add(5 - d, 5, z, '#c4473b'); add(5, 5 + d, z, '#c4473b'); add(5, 5 - d, z, '#c4473b');
    }
    for (let z = 0; z <= 10; z++) ring(z, 2.6, (x, y) => z === 5 && y === 7 && x === 5 ? bGlass : z === 8 || z === 9 ? '#c4473b' : '#ecebe6');
    ring(11, 2.2, '#c4473b'); ring(12, 1.5, '#c4473b'); ring(13, 1.0, '#c4473b', true); add(5, 5, 14, '#c4473b');
  } else {
    plate = '#2b5570';
    ring(0, 4.3, '#77736c', true); ring(1, 3.4, '#6a665f', true);
    for (let z = 2; z <= 11; z++) ring(z, 3 - (z - 2) * 0.1, Math.floor((z - 2) / 2) % 2 ? '#c4473b' : '#ecebe6');
    ring(12, 3.0, '#3b3f45', true);
    ring(13, 1.6, '#ffe08a', true); ring(14, 1.6, '#ffe08a', true);
    ring(15, 1.8, '#3b3f45', true); add(5, 5, 16, '#c4473b');
  }
  v.sort((a, b) => a.z - b.z || Math.atan2(a.y - 5, a.x - 5) - Math.atan2(b.y - 5, b.x - 5));
  const idx = new Map(v.map((b, i) => [b.x + b.y * 16 + b.z * 256, i]));
  return { v, idx, kind, plate, top: Math.max(...v.map(b => b.z)) + 1 };
}
function brickDraw(w, dt, f, W, H, k) {
  const p = bBegin('brick', f, 600, r => ({ ...bModel(r), a: r() * TAU, tones: new Map(), time: 0 }));
  const s = st, n = s.v.length, pos = Math.min(n, p / 0.98 * n), placed = Math.floor(pos), frac = pos - placed;
  s.time += dt;
  s.a += dt * (f.rest ? 0.05 : 0.07 + 0.08 * slow);
  const ca = Math.cos(s.a), sa = Math.sin(s.a), E = 0.56, sE = Math.sin(E), cE = Math.cos(E);
  const S = Math.min(W * 0.62 / 15.6, H * 0.8 / (s.top * cE + 15.6 * sE));
  const ox = W / 2, oy = H / 2 + s.top * cE * S / 2 - 1.5 * S * sE;
  const proj = (x, y, z) => { const dx = x - 5.5, dy = y - 5.5; return [ox + (dx * ca - dy * sa) * S, oy + (dx * sa + dy * ca) * S * sE - z * S * cE]; };
  const lit = f.rest || p >= 1;
  const bg = g.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, Math.max(W, H) * 0.7);
  bg.addColorStop(0, '#1a1620'); bg.addColorStop(1, '#060508');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const tone = (c, m) => { const key = c + (m * 24 | 0); let t = s.tones.get(key); if (!t) { t = bTone(c, (m * 24 | 0) / 24); s.tones.set(key, t); } return t; };
  // Shadow and base plate.
  g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(ox, oy + S * 1.2 * sE, S * 9, S * 9 * sE, 0, 0, TAU); g.fill();
  const pc = [[-0.5, -0.5], [11.5, -0.5], [11.5, 11.5], [-0.5, 11.5]];
  for (let i = 0; i < 4; i++) {
    const [x0, y0] = pc[i], [x1, y1] = pc[(i + 1) % 4], nx = Math.sign(y1 - y0), ny = -Math.sign(x1 - x0);
    if (nx * sa + ny * ca <= 0) continue;
    g.fillStyle = tone(s.plate, 0.55 - 0.15 * (nx * ca - ny * sa));
    bPath(g, [proj(x0, y0, 0), proj(x1, y1, 0), proj(x1, y1, -0.35), proj(x0, y0, -0.35)]); g.fill();
  }
  g.fillStyle = tone(s.plate, 0.9); bPath(g, pc.map(([x, y]) => proj(x, y, 0))); g.fill();
  const has = (x, y, z) => { const i = s.idx.get(x + y * 16 + z * 256); return i !== undefined && i < placed; };
  const items = [];
  for (let i = 0; i < Math.min(n, placed + 1); i++) {
    const b = s.v[i], dx = b.x + 0.5 - 5.5, dy = b.y + 0.5 - 5.5, zo = i === placed ? 2.4 * (1 - bEase(frac * 1.6)) : 0;
    items.push({ b, zo, a: i === placed ? bClamp(frac * 5) : 1, d: (dx * sa + dy * ca) * cE + (b.z + zo + 0.5) * sE });
  }
  items.sort((a, b) => a.d - b.d);
  const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const { b, zo, a } of items) {
    const { x, y } = b, z = b.z + zo, c = lit && b.c === bGlass ? '#ffd27a' : b.c;
    g.globalAlpha = a;
    for (const [nx, ny] of sides) {
      if (nx * sa + ny * ca <= 0 || (!zo && has(x + nx, y + ny, b.z))) continue;
      const x0 = nx > 0 ? x + 1 : x, y0 = ny > 0 ? y + 1 : y;
      const q = nx ? [[x0, y, z], [x0, y + 1, z]] : [[x, y0, z], [x + 1, y0, z]];
      g.fillStyle = tone(c, 0.66 - 0.2 * (nx * ca - ny * sa));
      bPath(g, [proj(...q[0]), proj(...q[1]), proj(q[1][0], q[1][1], z + 1), proj(q[0][0], q[0][1], z + 1)]); g.fill();
    }
    if (zo || !has(x, y, b.z + 1)) {
      g.fillStyle = tone(c, 0.94);
      bPath(g, [proj(x, y, z + 1), proj(x + 1, y, z + 1), proj(x + 1, y + 1, z + 1), proj(x, y + 1, z + 1)]); g.fill();
      const [sx, sy] = proj(x + 0.5, y + 0.5, z + 1), rx = S * 0.29, ry = rx * sE, sh = S * 0.17 * cE;
      g.fillStyle = tone(c, 0.7); g.beginPath(); g.ellipse(sx, sy, rx, ry, 0, 0, TAU); g.fill(); g.fillRect(sx - rx, sy - sh, 2 * rx, sh);
      g.fillStyle = tone(c, 1.06); g.beginPath(); g.ellipse(sx, sy - sh, rx, ry, 0, 0, TAU); g.fill();
    }
  }
  g.globalAlpha = 1;
  if (s.kind === 2 && lit) {
    // The lighthouse lamp glows and its beam turns.
    const [lx, ly] = proj(5.5, 5.5, 14), ph = s.time * 0.7, ext = Math.cos(ph) * W * 0.45, spread = S * 1.6;
    bGlow(lx, ly, S * 4, '255,220,140', 0.35 + 0.15 * slow);
    const beam = g.createLinearGradient(lx, ly, lx + ext, ly);
    beam.addColorStop(0, `rgba(255,225,150,${0.18 * Math.abs(Math.sin(ph)) + 0.05})`); beam.addColorStop(1, 'rgba(255,225,150,0)');
    g.fillStyle = beam; bPath(g, [[lx, ly], [lx + ext, ly - spread * 3], [lx + ext, ly + spread * 3]]); g.fill();
  }
}

// --- Blueprint: an architect's floor plan drawing itself on blue paper: outer walls, inner walls, doors and
// windows, dimensions, room names, and the title block.
function bPlan(r) {
  const Wm = Math.round(110 + r() * 50) / 10, Dm = Math.round(75 + r() * 30) / 10;
  const rooms = [], walls = [];
  const split = (x, y, w, h, depth) => {
    const canV = w >= 5.4, canH = h >= 5.4;
    if ((!canV && !canH) || w * h < 14 + r() * 10 || depth > 3) { rooms.push({ x, y, w, h }); return; }
    const vert = canV && (!canH || (w > h ? r() < 0.8 : r() < 0.2));
    if (vert) {
      const c = Math.round((x + w * (0.38 + 0.24 * r())) * 10) / 10;
      walls.push({ v: true, at: c, a: y, b: y + h, open: [] });
      split(x, y, c - x, h, depth + 1); split(c, y, x + w - c, h, depth + 1);
    } else {
      const c = Math.round((y + h * (0.38 + 0.24 * r())) * 10) / 10;
      walls.push({ v: false, at: c, a: x, b: x + w, open: [] });
      split(x, y, w, c - y, depth + 1); split(x, c, w, y + h - c, depth + 1);
    }
  };
  split(0, 0, Wm, Dm, 0);
  const outer = [{ v: false, at: 0, a: 0, b: Wm, open: [] }, { v: false, at: Dm, a: 0, b: Wm, open: [] }, { v: true, at: 0, a: 0, b: Dm, open: [] }, { v: true, at: Wm, a: 0, b: Dm, open: [] }];
  // Doors in the inner walls, clear of the junctions where other walls meet them.
  const doors = [];
  for (const wl of walls) {
    const joins = walls.filter(o => o !== wl && o.v !== wl.v && Math.abs(o.a - wl.at) < 0.01 || o !== wl && o.v !== wl.v && Math.abs(o.b - wl.at) < 0.01).filter(o => o.at > wl.a && o.at < wl.b).map(o => o.at);
    for (let i = 0; i < 30; i++) {
      const t = wl.a + 0.75 + r() * (wl.b - wl.a - 1.5);
      if (joins.every(j => Math.abs(j - t) > 0.8)) { wl.open.push([t - 0.42, t + 0.42]); doors.push({ wl, t, side: r() < 0.5 ? 1 : -1, end: r() < 0.5 ? 1 : -1 }); break; }
    }
  }
  const order = rooms.map((rm, i) => i).sort((a, b) => rooms[b].w * rooms[b].h - rooms[a].w * rooms[a].h);
  const names = ['KITCHEN', 'BEDROOM', 'BEDROOM 2', 'STUDY', 'DINING', 'BEDROOM 3', 'STORAGE', 'LAUNDRY', 'OFFICE', 'GUEST'];
  order.forEach((ri, n) => { rooms[ri].name = n === 0 ? 'LIVING' : n === order.length - 1 ? 'BATH' : n === order.length - 2 && order.length > 5 ? 'WC' : names[n - 1]; });
  // Windows on outside walls; the front door goes into the living room.
  const windows = [];
  const living = rooms[order[0]];
  const sidesOf = rm => [[outer[0], rm.y === 0, rm.x, rm.x + rm.w], [outer[1], Math.abs(rm.y + rm.h - Dm) < 0.01, rm.x, rm.x + rm.w], [outer[2], rm.x === 0, rm.y, rm.y + rm.h], [outer[3], Math.abs(rm.x + rm.w - Wm) < 0.01, rm.y, rm.y + rm.h]].filter(s => s[1]);
  const front = sidesOf(living).sort((a, b) => (b[0] === outer[1]) - (a[0] === outer[1]))[0];
  let entry = null;
  if (front) { const t = front[2] + (front[3] - front[2]) * 0.28; front[0].open.push([t - 0.5, t + 0.5]); entry = { wl: front[0], t, side: front[0] === outer[1] || front[0] === outer[3] ? -1 : 1, end: -1, w: 0.5 }; }
  for (const rm of rooms) for (const [wl, , a, b] of sidesOf(rm)) {
    const len = b - a;
    if (len < 2) continue;
    const isFront = entry && wl === entry.wl && entry.t > a && entry.t < b;
    if (isFront && len < 3.4) continue;
    const t = isFront ? a + len * 0.72 : (a + b) / 2, hw = rm.name === 'BATH' || rm.name === 'WC' ? 0.35 : Math.min(0.8, len * 0.22);
    wl.open.push([t - hw, t + hw]); windows.push({ wl, a: t - hw, b: t + hw });
  }
  return { Wm, Dm, rooms, walls, outer, doors, entry, windows };
}
function bPlanStrokes(pl, portrait) {
  const ph = [[], [], [], [], [], []];
  const L = (x1, y1, x2, y2, kind) => ({ t: 'l', a: [x1, y1], b: [x2, y2], kind });
  const segs = (wl, th, list) => {
    const op = wl.open.slice().sort((a, b) => a[0] - b[0]);
    let s = wl.a;
    for (const [a, b] of [...op, [wl.b, wl.b]]) {
      const e = a === wl.b ? b : a - th / 2, s1 = s === wl.a ? s : s + th / 2;
      if (e - s1 > 0.05) list.push(wl.v ? L(wl.at, s1, wl.at, e, th > 0.2 ? 'outer' : 'inner') : L(s1, wl.at, e, wl.at, th > 0.2 ? 'outer' : 'inner'));
      s = b;
    }
  };
  for (const wl of pl.outer) segs(wl, 0.3, ph[0]);
  for (const wl of pl.walls) segs(wl, 0.15, ph[1]);
  const pt = (wl, t, off) => wl.v ? [wl.at + off, t] : [t, wl.at + off];
  for (const d of [...pl.doors, ...(pl.entry ? [pl.entry] : [])]) {
    const hw = d.w || 0.42, hinge = d.t - d.end * hw, tip = d.t + d.end * hw, len = 2 * hw;
    const h = pt(d.wl, hinge, 0), leaf = pt(d.wl, hinge, d.side * len);
    ph[2].push({ ...L(h[0], h[1], leaf[0], leaf[1], 'leaf') });
    const a0 = Math.atan2(leaf[1] - h[1], leaf[0] - h[0]), q = pt(d.wl, tip, 0), a1 = Math.atan2(q[1] - h[1], q[0] - h[0]);
    let da = a1 - a0; if (da > Math.PI) da -= TAU; if (da < -Math.PI) da += TAU;
    ph[2].push({ t: 'a', c: h, r: len, a0, a1: a0 + da });
  }
  for (const wn of pl.windows) for (const off of [-0.13, 0, 0.13]) { const a = pt(wn.wl, wn.a, off), b = pt(wn.wl, wn.b, off); ph[2].push(L(a[0], a[1], b[0], b[1], 'thin')); }
  // Dimensions: overall width and depth, and a chain of room widths along the bottom.
  const dim = (x1, y1, x2, y2, label, out) => {
    const v = x1 === x2, ex = v ? [out, 0] : [0, out];
    ph[3].push(L(x1 - ex[0] * 0.75, y1 - ex[1] * 0.75, x1 + ex[0] * 0.15, y1 + ex[1] * 0.15, 'thin'));
    ph[3].push(L(x2 - ex[0] * 0.75, y2 - ex[1] * 0.75, x2 + ex[0] * 0.15, y2 + ex[1] * 0.15, 'thin'));
    ph[3].push(L(x1, y1, x2, y2, 'thin'));
    for (const [x, y] of [[x1, y1], [x2, y2]]) ph[3].push(L(x - 0.15, y + 0.15, x + 0.15, y - 0.15, 'tick'));
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    ph[3].push({ t: 'x', at: v ? [mx + out * 0.32, my] : [mx, my + out * 0.32], s: label, size: 0.3, rot: v ? -Math.PI / 2 : 0 });
  };
  dim(0, -1, pl.Wm, -1, pl.Wm.toFixed(2), -1);
  dim(-1, 0, -1, pl.Dm, pl.Dm.toFixed(2), -1);
  const xs = [...new Set(pl.rooms.filter(rm => Math.abs(rm.y + rm.h - pl.Dm) < 0.01).flatMap(rm => [rm.x, rm.x + rm.w]).map(v => Math.round(v * 10) / 10))].sort((a, b) => a - b);
  for (let i = 0; i + 1 < xs.length; i++) dim(xs[i], pl.Dm + 1, xs[i + 1], pl.Dm + 1, (xs[i + 1] - xs[i]).toFixed(2), 1);
  for (const rm of pl.rooms) {
    const size = Math.min(0.36, rm.w / (rm.name.length * 0.75), rm.h / 3);
    ph[4].push({ t: 'x', at: [rm.x + rm.w / 2, rm.y + rm.h / 2 - size * 0.35], s: rm.name, size, bold: true });
    ph[4].push({ t: 'x', at: [rm.x + rm.w / 2, rm.y + rm.h / 2 + size * 0.85], s: (rm.w * rm.h).toFixed(1) + ' m²', size: size * 0.72 });
  }
  const bx = portrait ? pl.Wm - 4.6 : pl.Wm + 1.8, by = portrait ? pl.Dm + 2.2 : pl.Dm - 2.6, bw = 4.6, bh = 2.6;
  ph[5].push(L(bx, by, bx + bw, by, 'thin'), L(bx + bw, by, bx + bw, by + bh, 'thin'), L(bx + bw, by + bh, bx, by + bh, 'thin'), L(bx, by + bh, bx, by, 'thin'), L(bx, by + 0.95, bx + bw, by + 0.95, 'thin'));
  const date = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
  ph[5].push({ t: 'x', at: [bx + 0.2, by + 0.48], s: 'RESIDENCE', size: 0.34, bold: true, left: true },
    { t: 'x', at: [bx + 0.2, by + 1.3], s: 'GROUND FLOOR PLAN', size: 0.22, left: true },
    { t: 'x', at: [bx + 0.2, by + 1.72], s: 'SCALE 1:100', size: 0.22, left: true },
    { t: 'x', at: [bx + 0.2, by + 2.14], s: date + '   SHEET A-101', size: 0.22, left: true });
  const share = [0.2, 0.17, 0.14, 0.2, 0.16, 0.11];
  const len = s => s.t === 'l' ? Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) : s.t === 'a' ? s.r * Math.abs(s.a1 - s.a0) : s.s.length * s.size;
  const out = [];
  let p0 = 0;
  ph.forEach((list, i) => {
    const total = list.reduce((a, s) => a + len(s), 0) || 1;
    let p = p0;
    for (const s of list) { const d = len(s) / total * share[i] * 0.98; s.p0 = p; s.p1 = p + d; p += d; out.push(s); }
    p0 += share[i] * 0.98;
  });
  return out;
}
function bInk(c, s, u, k, sc, X, Y) {
  c.strokeStyle = c.fillStyle = 'rgba(236,244,255,.9)';
  if (s.t === 'l') {
    c.lineWidth = s.kind === 'outer' ? 0.3 * sc : s.kind === 'inner' ? 0.15 * sc : s.kind === 'tick' ? 2 * k : s.kind === 'leaf' ? 1.6 * k : k;
    c.lineCap = s.kind === 'outer' || s.kind === 'inner' ? 'square' : 'butt';
    if (s.kind === 'thin') c.strokeStyle = 'rgba(220,235,255,.7)';
    const ex = bLerp(s.a[0], s.b[0], u), ey = bLerp(s.a[1], s.b[1], u);
    c.beginPath(); c.moveTo(X(s.a[0]), Y(s.a[1])); c.lineTo(X(ex), Y(ey)); c.stroke();
    return [X(ex), Y(ey)];
  }
  if (s.t === 'a') {
    c.lineWidth = k; c.strokeStyle = 'rgba(220,235,255,.6)'; c.setLineDash([4 * k, 3 * k]);
    const a = bLerp(s.a0, s.a1, u);
    c.beginPath(); c.arc(X(s.c[0]), Y(s.c[1]), s.r * sc, s.a0, a, s.a1 < s.a0); c.stroke(); c.setLineDash([]);
    return [X(s.c[0] + Math.cos(a) * s.r), Y(s.c[1] + Math.sin(a) * s.r)];
  }
  const n = Math.ceil(u * s.s.length), px = Math.max(8 * k, s.size * sc);
  c.font = `${s.bold ? 600 : 400} ${Math.round(px)}px ui-monospace, Menlo, monospace`;
  c.textAlign = s.left ? 'left' : 'center'; c.textBaseline = 'middle';
  c.save(); c.translate(X(s.at[0]), Y(s.at[1])); c.rotate(s.rot || 0);
  c.fillText(s.s.slice(0, n), 0, 0);
  const tw = c.measureText(s.s.slice(0, n)).width - (s.left ? 0 : c.measureText(s.s).width / 2);
  c.restore();
  return s.rot ? [X(s.at[0]), Y(s.at[1]) - tw] : [X(s.at[0]) + tw, Y(s.at[1])];
}
function blueprintDraw(w, dt, f, W, H, k) {
  const p = bBegin('blueprint', f, 600, r => {
    const pl = bPlan(r), portrait = W < H;
    const sc = portrait ? Math.min(W * 0.84 / (pl.Wm + 3.5), H * 0.62 / (pl.Dm + 7.5)) : Math.min(W * 0.84 / (pl.Wm + 8.8), H * 0.64 / (pl.Dm + 3.2));
    const ox = portrait ? (W - pl.Wm * sc) / 2 + 0.6 * sc : (W - (pl.Wm + 6.4) * sc) / 2 + 1.2 * sc;
    const oy = portrait ? (H - (pl.Dm + 4.8) * sc) / 2 + 1.2 * sc : (H - pl.Dm * sc) / 2;
    const paper = bLayer(W, H), c = paper.getContext('2d');
    const bg = c.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.75);
    bg.addColorStop(0, '#1b4f8a'); bg.addColorStop(1, '#0c2c57');
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const step = sc / 2;
    c.strokeStyle = 'rgba(255,255,255,.045)'; c.lineWidth = 1; c.beginPath();
    for (let x = ox % step; x < W; x += step) { c.moveTo(Math.round(x) + 0.5, 0); c.lineTo(Math.round(x) + 0.5, H); }
    for (let y = oy % step; y < H; y += step) { c.moveTo(0, Math.round(y) + 0.5); c.lineTo(W, Math.round(y) + 0.5); }
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = k; c.strokeRect(W * 0.03, H * 0.04, W * 0.94, H * 0.92);
    return { pl, strokes: bPlanStrokes(pl, portrait), sc, ox, oy, paper, done: 0, pen: 0 };
  });
  const s = st, X = v => s.ox + v * s.sc, Y = v => s.oy + v * s.sc, c = s.paper.getContext('2d');
  while (s.done < s.strokes.length && p >= s.strokes[s.done].p1) bInk(c, s.strokes[s.done++], 1, k, s.sc, X, Y);
  g.drawImage(s.paper, 0, 0);
  if (s.done < s.strokes.length && !f.rest) {
    const st1 = s.strokes[s.done];
    if (p > st1.p0) {
      const [x, y] = bInk(g, st1, bClamp((p - st1.p0) / (st1.p1 - st1.p0)), k, s.sc, X, Y);
      s.pen = Math.max(s.pen - dt * 3, 0); if (hit) s.pen = 1;
      bGlow(x, y, (6 + 6 * s.pen) * k, '200,230,255', 0.45 + 0.35 * slow);
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 1.6 * k, 0, TAU); g.fill();
    }
  }
}

// --- Circuit board: parts are placed, then copper traces route between their pins. Pulses run along finished
// traces on the beat; when the board is done its LED comes on.
const bDirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
function bRoute(grid, cols, rows, a, b) {
  const n = cols * rows * 9, dist = new Float32Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1);
  const hc = [], hs = [];
  const push = (c, s) => { hc.push(c); hs.push(s); let i = hc.length - 1; while (i) { const j = (i - 1) >> 1; if (hc[j] <= hc[i]) break; [hc[i], hc[j]] = [hc[j], hc[i]]; [hs[i], hs[j]] = [hs[j], hs[i]]; i = j; } };
  const pop = () => {
    const c = hc[0], s = hs[0], lc = hc.pop(), ls = hs.pop();
    if (hc.length) { hc[0] = lc; hs[0] = ls; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < hc.length && hc[l] < hc[m]) m = l; if (r < hc.length && hc[r] < hc[m]) m = r; if (m === i) break; [hc[i], hc[m]] = [hc[m], hc[i]]; [hs[i], hs[m]] = [hs[m], hs[i]]; i = m; } }
    return [c, s];
  };
  const goal = b.y * cols + b.x, s0 = (a.y * cols + a.x) * 9 + 8, limit = (Math.abs(a.x - b.x) + Math.abs(a.y - b.y)) * 1.8 + 12;
  dist[s0] = 0; push(0, s0);
  while (hc.length) {
    const [c, s] = pop();
    if (c > dist[s] || c > limit) continue;
    const cell = s / 9 | 0, d = s % 9;
    if (cell === goal) {
      const path = []; let q = s;
      while (q >= 0) { const cl = q / 9 | 0; path.push([cl % cols, cl / cols | 0]); q = prev[q]; }
      return path.reverse();
    }
    const x = cell % cols, y = cell / cols | 0;
    for (let nd = 0; nd < 8; nd++) {
      let turn = 0;
      if (d !== 8) { let df = Math.abs(nd - d); df = Math.min(df, 8 - df); if (df > 2) continue; turn = df === 0 ? 0 : df === 1 ? 0.9 : 2.6; }
      const [dx, dy] = bDirs[nd], nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
      const nc = ny * cols + nx;
      if (grid[nc] && nc !== goal) continue;
      if (dx && dy) { const g1 = grid[y * cols + nx], g2 = grid[ny * cols + x]; if (g1 === 1 || g2 === 1 || (g1 === 2 && g2 === 2) || g1 === 3 || g2 === 3) continue; }
      const cost = c + (dx && dy ? 1.42 : 1) + turn, ns = nc * 9 + nd;
      if (cost < dist[ns]) { dist[ns] = cost; prev[ns] = s; push(cost, ns); }
    }
  }
  return null;
}
function bBoardPlan(r, W, H, k) {
  const gp = Math.max(9 * k, Math.round(Math.min(W, H) / 34));
  const cols = Math.floor(W * 0.9 / gp), rows = Math.floor(H * 0.7 / gp);
  const ox = Math.round((W - cols * gp) / 2), oy = Math.round((H - rows * gp) / 2);
  const grid = new Uint8Array(cols * rows), parts = [];
  const free = (x, y, w, h, m) => {
    if (x - m < 1 || y - m < 1 || x + w + m > cols - 1 || y + h + m > rows - 1) return false;
    for (let yy = y - m; yy < y + h + m; yy++) for (let xx = x - m; xx < x + w + m; xx++) if (grid[yy * cols + xx]) return false;
    return true;
  };
  const place = (w, h, m, name, kind) => {
    for (let t = 0; t < 300; t++) {
      const x = 2 + (r() * (cols - w - 4) | 0), y = 2 + (r() * (rows - h - 4) | 0);
      if (!free(x, y, w, h, m)) continue;
      const pins = [];
      if (w >= h && kind !== 'pass') for (let xx = x; xx < x + w; xx++) pins.push({ x: xx, y: y - 1 }, { x: xx, y: y + h });
      else if (w >= h) pins.push({ x: x - 1, y }, { x: x + w, y });
      else if (kind !== 'pass') for (let yy = y; yy < y + h; yy++) pins.push({ x: x - 1, y: yy }, { x: x + w, y: yy });
      else pins.push({ x, y: y - 1 }, { x, y: y + h });
      for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) grid[yy * cols + xx] = 1;
      for (const q of pins) grid[q.y * cols + q.x] = 3;
      const part = { x, y, w, h, name, kind, pins };
      pins.forEach(q => { q.part = part; q.used = false; });
      parts.push(part);
      return;
    }
  };
  let u = 1;
  for (let i = 0, n = Math.max(6, Math.min(12, cols * rows / 120 | 0)); i < n; i++) { const wide = r() < 0.65; place(wide ? 3 + (r() * 4 | 0) : 2, wide ? 2 : 3 + (r() * 3 | 0), 3, 'U' + u++, 'chip'); }
  for (let i = 0; i < 6; i++) { const hz = r() < 0.5; place(hz ? 2 : 1, hz ? 1 : 2, 1, (i % 2 ? 'C' : 'R') + (i + 2 >> 1), 'pass'); }
  place(1, 1, 1, 'D1', 'led');
  // Nets: the closest pin pairs between different parts first, with some jitter, so traces stay short and tidy.
  const traces = [], pins = parts.flatMap(q => q.pins), pairs = [];
  for (let i = 0; i < pins.length; i++) for (let j = i + 1; j < pins.length; j++) {
    const a = pins[i], b = pins[j], d = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    if (a.part !== b.part && d < 16) pairs.push([d * (0.5 + r()), a, b]);
  }
  pairs.sort((a, b) => a[0] - b[0]);
  let tries = 0;
  for (const [, pa, pb] of pairs) {
    if (traces.length >= 36 || tries > 160) break;
    if (pa.used || pb.used) continue;
    tries++;
    const path = bRoute(grid, cols, rows, pa, pb);
    if (!path) continue;
    pa.used = pb.used = true;
    for (const [x, y] of path) if (grid[y * cols + x] === 0) grid[y * cols + x] = 2;
    const pts = path.filter((q, i) => i === 0 || i === path.length - 1 || (q[0] - path[i - 1][0]) !== (path[i + 1][0] - q[0]) || (q[1] - path[i - 1][1]) !== (path[i + 1][1] - q[1]))
      .map(([x, y]) => [ox + (x + 0.5) * gp, oy + (y + 0.5) * gp]);
    let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    traces.push({ pts, len });
  }
  bShuffle(traces, r);
  const total = traces.reduce((a, t) => a + t.len, 0) || 1;
  let acc = 0.1;
  for (const t of traces) { t.p0 = acc; acc += t.len / total * 0.87; t.p1 = acc; }
  parts.forEach((q, i) => { q.p0 = i / parts.length * 0.1; q.p1 = (i + 1) / parts.length * 0.1; });
  return { gp, cols, rows, ox, oy, parts, traces };
}
function bAlong(pts, d) {
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (d <= l) return [bLerp(pts[i - 1][0], pts[i][0], d / l), bLerp(pts[i - 1][1], pts[i][1], d / l), i];
    d -= l;
  }
  return [...pts[pts.length - 1], pts.length];
}
function bPart(c, b, q, a, k) {
  const { gp, ox, oy } = b, x = ox + q.x * gp, y = oy + q.y * gp, w = q.w * gp, h = q.h * gp;
  c.globalAlpha = a;
  c.fillStyle = '#d4b06a';
  for (const pn of q.pins) { c.beginPath(); c.arc(ox + (pn.x + 0.5) * gp, oy + (pn.y + 0.5) * gp, gp * 0.3, 0, TAU); c.fill(); }
  if (q.kind === 'chip') {
    c.fillStyle = '#121417'; c.fillRect(x + gp * 0.05, y - gp * 0.15, w - gp * 0.1, h + gp * 0.3);
    c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(x + gp * 0.05, y - gp * 0.15, w - gp * 0.1, gp * 0.12);
    c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.arc(x + gp * 0.4, y + gp * 0.3, gp * 0.12, 0, TAU); c.fill();
  } else if (q.kind === 'led') {
    c.fillStyle = '#20302a'; c.beginPath(); c.arc(x + w / 2, y + h / 2, gp * 0.42, 0, TAU); c.fill();
  } else {
    c.fillStyle = q.name[0] === 'R' ? '#2b2420' : '#6b5a3a'; c.fillRect(x + gp * 0.12, y + gp * 0.2, w - gp * 0.24, h - gp * 0.4);
  }
  c.fillStyle = 'rgba(235,240,230,.6)'; c.font = `500 ${Math.round(gp * 0.52)}px ui-monospace, Menlo, monospace`;
  c.textAlign = 'left'; c.textBaseline = 'bottom';
  c.fillText(q.name, x + w + gp * 0.25, y - gp * 0.15);
  c.globalAlpha = 1;
}
function bTrace(c, b, pts, upto, k) {
  c.strokeStyle = 'rgba(196,158,88,.88)'; c.lineWidth = b.gp * 0.32; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  let end = pts[0];
  if (upto === undefined) { for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); end = pts[pts.length - 1]; }
  else { const [x, y, i] = bAlong(pts, upto); for (let j = 1; j < i; j++) c.lineTo(pts[j][0], pts[j][1]); c.lineTo(x, y); end = [x, y]; }
  c.stroke();
  return end;
}
function circuitDraw(w, dt, f, W, H, k) {
  const p = bBegin('circuit', f, 600, r => {
    const b = bBoardPlan(r, W, H, k), layer = bLayer(W, H), c = layer.getContext('2d');
    const bg = c.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0f3424'); bg.addColorStop(1, '#09241a');
    c.fillStyle = '#050806'; c.fillRect(0, 0, W, H);
    const x0 = b.ox - b.gp, y0 = b.oy - b.gp, bw = (b.cols + 2) * b.gp, bh = (b.rows + 2) * b.gp, rad = b.gp;
    c.fillStyle = bg; c.beginPath(); c.roundRect(x0, y0, bw, bh, rad); c.fill();
    c.strokeStyle = 'rgba(200,230,200,.12)'; c.lineWidth = k; c.stroke();
    for (const [x, y] of [[x0 + rad, y0 + rad], [x0 + bw - rad, y0 + rad], [x0 + rad, y0 + bh - rad], [x0 + bw - rad, y0 + bh - rad]]) {
      c.fillStyle = '#c9a862'; c.beginPath(); c.arc(x, y, b.gp * 0.45, 0, TAU); c.fill();
      c.fillStyle = '#050806'; c.beginPath(); c.arc(x, y, b.gp * 0.25, 0, TAU); c.fill();
    }
    c.fillStyle = 'rgba(255,255,255,.035)';
    for (let y = 0; y < b.rows; y += 2) for (let x = 0; x < b.cols; x += 2) c.fillRect(b.ox + (x + 0.5) * b.gp, b.oy + (y + 0.5) * b.gp, 1, 1);
    return { ...b, r, layer, parts0: 0, traces0: 0, pulses: [], on: 0 };
  });
  const s = st, c = s.layer.getContext('2d');
  while (s.parts0 < s.parts.length && p >= s.parts[s.parts0].p1) bPart(c, s, s.parts[s.parts0++], 1, k);
  while (s.traces0 < s.traces.length && p >= s.traces[s.traces0].p1) {
    const t = s.traces[s.traces0++];
    bTrace(c, s, t.pts, undefined, k);
    c.fillStyle = '#d4b06a';
    for (const q of [t.pts[0], t.pts[t.pts.length - 1]]) { c.beginPath(); c.arc(q[0], q[1], s.gp * 0.3, 0, TAU); c.fill(); }
  }
  g.drawImage(s.layer, 0, 0);
  if (s.parts0 < s.parts.length) { const q = s.parts[s.parts0]; if (p > q.p0) bPart(g, s, q, bClamp((p - q.p0) / (q.p1 - q.p0)), k); }
  else if (s.traces0 < s.traces.length) {
    const t = s.traces[s.traces0];
    if (p > t.p0) { const [x, y] = bTrace(g, s, t.pts, t.len * bClamp((p - t.p0) / (t.p1 - t.p0)), k); bGlow(x, y, s.gp * 0.9, '255,220,150', 0.5 + 0.3 * slow); }
  }
  // Pulses: on the beat while working, and slowly by themselves once the board is finished.
  if (s.traces0) {
    const spawn = () => { const t = s.traces[s.r() * s.traces0 | 0]; s.pulses.push({ t, d: 0, v: s.gp * (10 + 8 * slow), back: s.r() < 0.5 }); };
    if (hit && !f.rest) { spawn(); if (slow > 0.4) spawn(); }
    if (s.r() < dt * (f.rest || p >= 0.97 ? 0.7 : 0.3)) spawn();
    s.pulses = s.pulses.filter(q => q.d < q.t.len).slice(-24);
    for (const q of s.pulses) {
      q.d += q.v * dt;
      const [x, y] = bAlong(q.back ? q.t.pts.slice().reverse() : q.t.pts, Math.min(q.d, q.t.len));
      bGlow(x, y, s.gp * 0.8, '255,235,180', 0.75);
    }
  }
  const led = s.parts.find(q => q.kind === 'led');
  s.on = bClamp(s.on + ((f.rest || p >= 0.97) && led ? dt : -dt));
  if (led && s.on > 0) { const x = s.ox + (led.x + 0.5) * s.gp, y = s.oy + (led.y + 0.5) * s.gp; bGlow(x, y, s.gp * 2.2, '120,255,150', 0.7 * s.on); g.fillStyle = `rgba(190,255,200,${s.on})`; g.beginPath(); g.arc(x, y, s.gp * 0.3, 0, TAU); g.fill(); }
}

// --- Maze: carves itself over the block, the head backing up through dead ends; in the last stretch a line solves it.
function mazeDraw(w, dt, f, W, H, k) {
  const p = bBegin('maze', f, 600, r => {
    const cs = Math.max(12 * k, Math.round(Math.min(W, H) / 22));
    const cols = Math.floor(W * 0.86 / cs), rows = Math.floor(H * 0.7 / cs), N = cols * rows;
    const ox = Math.round((W - cols * cs) / 2), oy = Math.round((H - rows * cs) / 2);
    const seen = new Uint8Array(N), open = Array.from({ length: N }, () => []), stack = [0], moves = [];
    seen[0] = 1;
    let last = 0;
    while (stack.length) {
      const c = stack[stack.length - 1], x = c % cols, y = c / cols | 0;
      const nb = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < cols && b < rows && !seen[b * cols + a]);
      if (nb.length) {
        const [a, b] = nb[r() * nb.length | 0], n = b * cols + a;
        seen[n] = 1; open[c].push(n); open[n].push(c); moves.push({ a: c, b: n, carve: true }); stack.push(n); last = moves.length;
      } else { stack.pop(); if (stack.length) moves.push({ a: c, b: stack[stack.length - 1], carve: false }); }
    }
    moves.length = last;
    const from = new Int32Array(N).fill(-1), q = [0]; from[0] = 0;
    while (q.length) { const c = q.shift(); for (const n of open[c]) if (from[n] < 0) { from[n] = c; q.push(n); } }
    const path = []; for (let c = N - 1; c !== 0; c = from[c]) path.push(c); path.push(0); path.reverse();
    const layer = bLayer(W, H), x = layer.getContext('2d');
    x.fillStyle = '#05070b'; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(255,255,255,.07)';
    for (let i = 0; i < N; i++) x.fillRect(ox + (i % cols + 0.5) * cs - 1, oy + ((i / cols | 0) + 0.5) * cs - 1, 2, 2);
    return { cs, cols, ox, oy, moves, path, layer, done: 0, pulse: 0 };
  });
  const s = st, cs = s.cs, C = i => [s.ox + (i % s.cols + 0.5) * cs, s.oy + ((i / s.cols | 0) + 0.5) * cs];
  const m = s.moves.length, pos = bClamp(p / 0.955) * m, idx = Math.min(m, Math.floor(pos)), fr = pos - idx;
  const lc = s.layer.getContext('2d');
  lc.strokeStyle = '#26344d'; lc.lineWidth = cs * 0.6; lc.lineCap = 'square'; lc.beginPath();
  while (s.done < idx) { const mv = s.moves[s.done++]; if (mv.carve) { const a = C(mv.a), b = C(mv.b); lc.moveTo(a[0], a[1]); lc.lineTo(b[0], b[1]); } }
  lc.stroke();
  g.drawImage(s.layer, 0, 0);
  g.lineCap = 'round'; g.lineWidth = cs * 0.22;
  if (idx < m) {
    // The head's recent path stays lit for a moment.
    for (let i = Math.max(0, idx - 28); i < idx; i++) {
      const mv = s.moves[i], a = C(mv.a), b = C(mv.b);
      g.strokeStyle = `rgba(150,200,255,${0.55 * (1 - (idx - i) / 28)})`;
      g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    }
    const mv = s.moves[idx], a = C(mv.a), b = C(mv.b), hx = bLerp(a[0], b[0], fr), hy = bLerp(a[1], b[1], fr);
    if (mv.carve) { g.strokeStyle = '#26344d'; g.lineWidth = cs * 0.6; g.lineCap = 'square'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(hx, hy); g.stroke(); }
    s.pulse = Math.max(0, s.pulse - dt * 2.5); if (hit && !f.rest) s.pulse = 1;
    bGlow(hx, hy, cs * (0.9 + 0.6 * s.pulse), '160,210,255', 0.55 + 0.25 * slow);
    g.fillStyle = '#d8ecff'; g.beginPath(); g.arc(hx, hy, cs * 0.14, 0, TAU); g.fill();
  }
  // Entrance and exit.
  const [sx, sy] = C(0), [ex, ey] = C(s.path[s.path.length - 1]);
  g.fillStyle = 'rgba(255,190,110,.8)';
  g.beginPath(); g.arc(sx - cs * 0.75, sy, cs * 0.12, 0, TAU); g.arc(ex + cs * 0.75, ey, cs * 0.12, 0, TAU); g.fill();
  if (p >= 0.96) {
    const L = s.path.length - 1, at = bClamp((p - 0.96) / 0.035) * L, n = Math.floor(at);
    const pts = s.path.slice(0, n + 1).map(C);
    if (n < L) { const a = C(s.path[n]), b = C(s.path[n + 1]); pts.push([bLerp(a[0], b[0], at - n), bLerp(a[1], b[1], at - n)]); }
    const breathe = f.rest || p >= 1 ? 0.75 + 0.25 * slow : 1;
    g.lineJoin = 'round'; g.lineCap = 'round';
    for (const [lw, col] of [[cs * 0.55, `rgba(255,170,80,${0.18 * breathe})`], [cs * 0.2, `rgba(255,200,120,${breathe})`]]) {
      g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const q of pts) g.lineTo(q[0], q[1]); g.stroke();
    }
    const tip = pts[pts.length - 1];
    if (n < L) bGlow(tip[0], tip[1], cs, '255,200,120', 0.7);
  }
  g.lineCap = 'butt'; g.lineJoin = 'miter';
}
