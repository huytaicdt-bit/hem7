// Engine 16-bit dùng chung cho 10 game — tự viết, không thư viện ngoài.
// Vẽ bằng bộ đệm điểm ảnh 180x320, âm thanh tự tổng hợp (sóng vuông/tam giác/nhiễu).
(function (root) {
  'use strict';
  const W = 180, H = 320, SR = 44100;
  const E = { W, H, SR, frame: 0, events: [], headless: typeof document === 'undefined' };
  const buf = new Uint32Array(W * H);
  E.buf = buf;

  // ---------- màu ----------
  const cache = {};
  function C(c) {
    if (typeof c === 'number') return c;
    let v = cache[c];
    if (v !== undefined) return v;
    let h = c.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    v = ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
    cache[c] = v;
    return v;
  }
  E.C = C;
  E.mix = function (a, b, t) {
    a = C(a); b = C(b);
    const r = (a & 255) * (1 - t) + (b & 255) * t, g = ((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t, bl = ((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t;
    return ((255 << 24) | ((bl | 0) << 16) | ((g | 0) << 8) | (r | 0)) >>> 0;
  };

  // ---------- số ngẫu nhiên có hạt giống ----------
  function rng(seed) {
    let s = seed >>> 0;
    const f = function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    f.range = (a, b) => a + f() * (b - a);
    f.int = (a, b) => Math.floor(a + f() * (b - a + 1));
    f.pick = (arr) => arr[Math.floor(f() * arr.length)];
    f.chance = (p) => f() < p;
    return f;
  }
  E.rng = rng;
  E.R = rng(Date.now() & 0xffffff);

  // ---------- vẽ ----------
  let OX = 0, OY = 0;
  E.off = function (x, y) { OX = Math.round(x); OY = Math.round(y); };
  E.cls = function (c) { buf.fill(C(c)); };
  function rect(x, y, w, h, c) {
    c = C(c); x = Math.round(x + OX); y = Math.round(y + OY); w = Math.round(w); h = Math.round(h);
    let x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(W, x + w), y1 = Math.min(H, y + h);
    for (let j = y0; j < y1; j++) { const o = j * W; for (let i = x0; i < x1; i++) buf[o + i] = c; }
  }
  E.rect = rect;
  E.px = function (x, y, c) { x = Math.round(x + OX); y = Math.round(y + OY); if (x >= 0 && y >= 0 && x < W && y < H) buf[y * W + x] = C(c); };
  E.rectb = function (x, y, w, h, c) { rect(x, y, w, 1, c); rect(x, y + h - 1, w, 1, c); rect(x, y, 1, h, c); rect(x + w - 1, y, 1, h, c); };
  E.circ = function (cx, cy, r, c) {
    c = C(c); const rr = r * r;
    for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(rr - j * j + r * 0.8)); rect(cx - w, cy + j, w * 2 + 1, 1, c); }
  };
  E.ring = function (cx, cy, r, c) {
    for (let a = 0; a < 6.283; a += 1 / Math.max(r, 1)) E.px(cx + Math.cos(a) * r, cy + Math.sin(a) * r, c);
  };
  E.line = function (x0, y0, x1, y1, c) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) E.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c);
  };
  // dải màu chuyển có hoà sắc (dither) kiểu máy 16-bit
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  E.grad = function (y0, y1, cols) {
    cols = cols.map(C); const n = cols.length - 1;
    for (let y = Math.max(0, y0 | 0); y < Math.min(H, y1); y++) {
      const t = (y - y0) / Math.max(1, y1 - y0) * n; const k = Math.min(n - 1, Math.floor(t)); const f = t - k;
      const o = y * W;
      for (let x = 0; x < W; x++) buf[o + x] = (f * 16 > bayer[(y & 3) * 4 + (x & 3)]) ? cols[k + 1] : cols[k];
    }
  };
  // vùng hoà sắc theo tỉ lệ t (0..1) giữa hai màu
  E.dither = function (x, y, w, h, a, b, t) {
    a = C(a); b = C(b); x = Math.round(x + OX); y = Math.round(y + OY);
    for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++)
      buf[j * W + i] = (t * 16 > bayer[(j & 3) * 4 + (i & 3)]) ? b : a;
  };
  E.darken = function (t) { for (let i = 0; i < buf.length; i++) { const c = buf[i]; buf[i] = ((255 << 24) | ((((c >> 16) & 255) * t) << 16) | ((((c >> 8) & 255) * t) << 8) | ((c & 255) * t)) >>> 0; } };

  // sprite từ mảng chuỗi: mỗi ký tự là một màu trong bảng, '.' là trong suốt
  E.S = function (rows, pal) {
    const h = rows.length, w = rows[0].length, d = new Uint32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const ch = rows[j][i]; d[j * w + i] = (ch === '.' || ch === ' ') ? 0 : C(pal[ch]); }
    return { w, h, d };
  };
  E.spr = function (s, x, y, flip, tint, flipY) {
    x = Math.round(x + OX); y = Math.round(y + OY); const t = tint !== undefined ? C(tint) : 0;
    for (let j = 0; j < s.h; j++) {
      const yy = y + j; if (yy < 0 || yy >= H) continue;
      const sj = flipY ? s.h - 1 - j : j;
      for (let i = 0; i < s.w; i++) {
        const xx = x + i; if (xx < 0 || xx >= W) continue;
        const v = s.d[sj * s.w + (flip ? s.w - 1 - i : i)];
        if (v) buf[yy * W + xx] = t || v;
      }
    }
  };
  // sprite phóng to nguyên lần
  E.sprS = function (s, x, y, k, flip) {
    for (let j = 0; j < s.h; j++) for (let i = 0; i < s.w; i++) { const v = s.d[j * s.w + (flip ? s.w - 1 - i : i)]; if (v) rect(x + i * k, y + j * k, k, k, v); }
  };

  // ---------- chữ điểm ảnh 3x5, có dấu tiếng Việt ----------
  const G = {
    '0': '111101101101111', '1': '010110010010111', '2': '111001111100111', '3': '111001111001111', '4': '101101111001001',
    '5': '111100111001111', '6': '111100111101111', '7': '111001001010010', '8': '111101111101111', '9': '111101111001111',
    A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111',
    F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010',
    K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010',
    P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010',
    U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010',
    Z: '111001010100111', 'Đ': '110101101101110', ' ': '000000000000000', '.': '000000000000010', ',': '000000000010100',
    '!': '010010010000010', '?': '110001010000010', ':': '000010000010000', '-': '000000111000000', '+': '000010111010000',
    'x': '000101010101000', '/': '001001010100100', '%': '101001010100101', '<': '001010100010001', '>': '100010001010100',
    '@': '000101111111010', "'": '010010000000000', '=': '000111000111000', '#': '101111101111101'
  };
  const MK = {
    '\u0302': [[1, -2], [0, -1], [2, -1]],
    '\u0306': [[0, -2], [2, -2], [1, -1]],
    '\u0301': [[2, -2], [1, -1]],
    '\u0300': [[0, -2], [1, -1]],
    '\u0309': [[0, -2], [1, -2], [1, -1]],
    '\u0303': [[1, -2], [3, -2], [0, -1], [2, -1]],
    '\u0323': [[1, 6]],
    '\u031B': [[3, 0], [3, -1]]
  };
  function glyphs(str) {
    const out = [];
    const s = String(str).replace(/đ/g, 'Đ').toUpperCase().normalize('NFD');
    for (const ch of s) {
      if (MK[ch] && out.length) out[out.length - 1].m.push(ch);
      else out.push({ c: ch === 'Đ' ? 'Đ' : ch, m: [] });
    }
    return out;
  }
  function gw(g) { return 4 + (g.m.includes('\u031B') ? 1 : 0); }
  E.textW = function (str, k) { k = k || 1; let w = 0; for (const g of glyphs(str)) w += gw(g); return Math.max(0, w - 1) * k; };
  E.text = function (str, x, y, c, k, sh) {
    k = k || 1;
    if (sh !== undefined && sh !== null) E.text(str, x + k, y + k, sh, k);
    let cx = x;
    for (const g of glyphs(str)) {
      const bits = G[g.c] || G['?'];
      for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (bits[j * 3 + i] === '1') rect(cx + i * k, y + j * k, k, k, c);
      if (g.c === 'Đ') rect(cx - k, y + 2 * k, k, k, c);
      const stack = g.m.includes('\u0302') || g.m.includes('\u0306');
      for (const m of g.m) {
        let dy = 0;
        if (stack && m !== '\u0302' && m !== '\u0306' && m !== '\u0323' && m !== '\u031B') dy = -2;
        for (const p of MK[m]) rect(cx + p[0] * k, y + (p[1] + dy) * k, k, k, c);
      }
      cx += gw(g) * k;
    }
  };
  E.textC = function (str, cx, y, c, k, sh) { E.text(str, Math.round(cx - E.textW(str, k) / 2), y, c, k, sh); };

  // ---------- hạt & rung màn hình ----------
  E.parts = [];
  E.burst = function (x, y, n, cols, sp, life, grav) {
    for (let i = 0; i < n; i++) {
      const a = E.R() * 6.283, v = (0.3 + E.R()) * (sp || 2);
      E.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: (life || 30) * (0.6 + E.R() * 0.6), c: cols[(E.R() * cols.length) | 0], g: grav === undefined ? 0.05 : grav, s: E.R() < 0.3 ? 2 : 1 });
    }
  };
  E.updParts = function () {
    for (const p of E.parts) { p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.98; p.l--; }
    E.parts = E.parts.filter(p => p.l > 0);
  };
  E.drawParts = function () { for (const p of E.parts) rect(p.x, p.y, p.s, p.s, p.c); };
  E.shakeT = 0; E.shakeA = 0;
  E.shake = function (a, t) { E.shakeA = Math.max(E.shakeA, a); E.shakeT = Math.max(E.shakeT, t || 12); };
  E.flashT = 0; E.flash = function (t) { E.flashT = t || 4; };
  E.pops = [];
  E.pop = function (str, x, y, c, k) { E.pops.push({ s: str, x, y, c, k: k || 1, l: 40 }); };

  // ---------- âm thanh tự tổng hợp ----------
  function osc(w, ph, duty) {
    const p = ph - Math.floor(ph);
    if (w === 'sq') return p < (duty || 0.5) ? 1 : -1;
    if (w === 'tri') return 4 * Math.abs(p - 0.5) - 1;
    if (w === 'saw') return 2 * p - 1;
    if (w === 'sin') return Math.sin(p * 6.2832);
    return 0;
  }
  // def: {w, f:[f0,f1], d, v, duty, arp:[bán cung], ar, a}
  E.synth = function (def, sr) {
    sr = sr || SR; const n = Math.floor(def.d * sr), out = new Float32Array(n);
    const f0 = def.f[0], f1 = def.f.length > 1 ? def.f[1] : f0; let ph = 0, nz = 0, nzh = 0, lf = 1;
    const att = (def.a || 0.004) * sr;
    for (let i = 0; i < n; i++) {
      const t = i / n; let f = f0 * Math.pow(f1 / f0, t);
      if (def.arp) f *= Math.pow(2, def.arp[Math.floor(i / sr * (def.ar || 30)) % def.arp.length] / 12);
      ph += f / sr; let s;
      if (def.w === 'noise') { nzh += f / sr; if (nzh >= 1) { nzh -= 1; lf ^= ((lf >> 1) ^ lf) & 1 ? 0 : 0; nz = Math.random() * 2 - 1; } s = nz; }
      else s = osc(def.w, ph, def.duty);
      const env = Math.min(1, i / att) * Math.pow(1 - t, def.curve || 1.4);
      out[i] = s * env * (def.v || 0.3);
    }
    return out;
  };

  // nhà soạn nhạc chiptune: tạo vòng nhạc gốc từ tiến trình hợp âm + hạt giống
  const SCALES = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10], penta: [0, 2, 4, 7, 9], mix: [0, 2, 4, 5, 7, 9, 10] };
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  // Tất cả các bè bám theo cùng một vòng 8 ô nhịp của Ngày Mất Sóng.
  // Không đổi seed, giọng, tốc độ hoặc chuỗi nốt của giai điệu chính.
  const variations = {
    tower: {bass:[1,0,0,1,0,1,0,0,1,0,1,0,0,0,1,0],arpNotes:[0,2,4,2,0,4,7,4]},
    boss:  {bass:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],arpNotes:[0,4,2,4],drums:'drive'},
    relay: {bass:[1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0],arp:false,drums:'pulse'},
    twin:  {arpNotes:[0,2,4,7,7,4,2,0],answer:true},
    live:  {bass:[1,0,0,1,0,0,1,0,0,1,0,1,0,0,1,0],arpNotes:[4,2,7,2],drums:'bounce'},
    tape:  {arpNotes:[7,4,3,2,4,2,0,2],bass:[1,0,0,0,1,0,1,0,1,0,0,1,0,0,1,0]},
    home:  {arpNotes:[7,4,2,4],bass:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],drums:'soft'}
  };
  E.arrange = (song,stage,episode)=>{
    const mix=stage===4?['','relay','twin','live','tape','home'][episode]:['','original','tower','boss'][stage];
    return { ...song,...variations[mix],mix };
  };
  E.compose = function (song, sr) {
    sr = sr || SR;
    const R = rng(song.seed || 1), sc = SCALES[song.mode || 'major'], key = song.key || 60;
    const prog = song.prog || [0, 5, 3, 4]; const bars = song.bars || 8;
    const step = 60 / (song.bpm || 130) / 4; const total = bars * 16;
    const n = Math.floor(total * step * sr); const out = new Float32Array(n);
    const deg = (d) => { const o = Math.floor(d / sc.length); return key + sc[((d % sc.length) + sc.length) % sc.length] + 12 * o; };
    function note(w, m, t0, dur, v, duty, slideTo) {
      const s0 = Math.floor(t0 * sr), len = Math.floor(dur * sr); let ph = 0; const f = mtof(m);
      for (let i = 0; i < len && s0 + i < n; i++) {
        const tt = i / len; const ff = slideTo ? f * Math.pow(mtof(slideTo) / f, tt) : f;
        ph += ff / sr; let s = osc(w, ph, duty);
        const env = Math.min(1, i / 80) * (w === 'tri' ? 1 - tt * 0.3 : Math.pow(1 - tt, 0.7));
        out[s0 + i] += s * env * v;
      }
    }
    function noise(t0, dur, v, bright) {
      const s0 = Math.floor(t0 * sr), len = Math.floor(dur * sr); let h = 0, val = 0; const R2 = rng(s0);
      for (let i = 0; i < len && s0 + i < n; i++) { h += bright / sr; if (h >= 1) { h -= 1; val = R2() * 2 - 1; } out[s0 + i] += val * v * Math.pow(1 - i / len, 3); }
    }
    function kick(t0, v) { const s0 = Math.floor(t0 * sr), len = Math.floor(0.12 * sr); let ph = 0; for (let i = 0; i < len && s0 + i < n; i++) { const tt = i / len; ph += (150 * Math.pow(0.3, tt)) / sr; out[s0 + i] += Math.sin(ph * 6.283) * v * (1 - tt); } }
    // nhịp giai điệu: motif 2 ô nhịp
    const rhy = [];
    for (let i = 0; i < 32; i++) rhy.push(i % 4 === 0 ? R() < 0.85 : i % 2 === 0 ? R() < 0.55 : R() < (song.busy || 0.2));
    const motif = []; let cur = 7;
    for (let i = 0; i < 32; i++) {
      if (!rhy[i]) { motif.push(null); continue; }
      const strong = i % 4 === 0;
      if (strong) { const ch = [0, 2, 4][R.int(0, 2)]; cur = 7 + ch + (R() < 0.3 ? -7 : 0); }
      else cur += R.pick([-2, -1, -1, 1, 1, 2, 0, 3]);
      cur = Math.max(2, Math.min(14, cur)); motif.push(cur);
    }
    const lead = song.lead || 0.25;
    for (let b = 0; b < bars; b++) {
      const root = prog[b % prog.length]; const t0b = b * 16 * step;
      const variant = Math.floor(b / 2) % 4; const mo = (b % 2) * 16;
      // giai điệu
      for (let i = 0; i < 16; i++) {
        let m = motif[mo + i]; if (m === null) continue;
        if (variant === 2 && i >= 8) m += (i % 2 ? 2 : -1);
        if (variant === 3 && b === bars - 1 && i >= 12) continue;
        let len = 1; while (i + len < 16 && motif[mo + i + len] === null && len < 4) len++;
        const midi = deg(m + root) + (song.oct || 12);
        note('sq', midi, t0b + i * step, len * step * 0.92, 0.11, lead);
        if (song.echo !== false) note('sq', midi, t0b + (i + 3) * step, len * step * 0.8, 0.035, lead);
        if(song.answer && b%2 && i<14)note('tri',midi-12,t0b+(i+2)*step,len*step*.85,.075);
      }
      // bè trầm
      const bassPat = song.bass || [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0];
      for (let i = 0; i < 16; i++) if (bassPat[i]) note('tri', deg(root) - 12 + (i === 6 || i === 14 ? 12 : 0), t0b + i * step, step * 1.6, 0.22);
      // rải hợp âm
      const arp=song.arpNotes||[0,2,4,7], soft=song.drums==='soft';
      if (song.arp !== false) for (let i = 0; i < 16; i+=soft?2:1) {
        const tone=arp[(soft?i/2:i)%arp.length];
        note(soft?'tri':'sq',deg(root+tone)+12,t0b+i*step,step*(soft?1.9:.5),soft ? .07 : .035,.125);
      }
      // trống
      for (let i = 0; i < 16; i++) {
        const at=t0b+i*step;
        if(soft){if(i===0)kick(at,.18);if(i%8===4)noise(at,.08,.045,4500);continue;}
        if(song.drums==='pulse'){
          if(i%8===0)kick(at,.43);
          if(i%8===2)kick(at,.25);
          if(i%4===0)noise(at,.025,.045,13000);
          continue;
        }
        if(song.drums==='drive'){
          if(i===6||i===14)kick(at,.32);
          if(i%2)noise(at,.021,.033,15000);
          if(b%2&&i===15)noise(at,.08,.12,9000);
        }
        if(song.drums==='bounce'&&(i===3||i===11))noise(at,.052,.10,9900);
        if (i % 8 === 0 || (song.kick2 && i === 10)) kick(t0b + i * step, 0.45);
        if (i % 8 === 4) noise(t0b + i * step, 0.14, 0.18, 9000);
        if (i % 2 === 0) noise(t0b + i * step, 0.03, 0.05, 16000);
      }
    }
    for (let i = 0; i < n; i++) out[i] = Math.tanh(out[i] * 1.2) * 0.8;
    return out;
  };

  // ---------- âm thanh trên trình duyệt ----------
  let AC=null,voice=null,sfxBufs={},muted=false,gainM=null,gainS=null;
  let wanted=false,held=false,position=0;
  const scores=new Map(), prepared=new Map(), pending=new Set();
  let worker;
  // Dùng chính hàm soạn nhạc của game để dựng trước các vòng nhạc ở luồng phụ.
  // Trình duyệt chặn Worker vẫn phát được qua scoreBuffer.
  E.prepareMusic=function(stages){
    if(E.headless||!root.Worker)return;
    if(!worker){
      const code=[
        'const SR='+SR+', SCALES='+JSON.stringify(SCALES)+';',
        rng.toString(),osc.toString(),'const mtof='+mtof.toString()+';',
        'const compose='+E.compose.toString()+';',
        'self.onmessage=({data})=>{const pcm=compose(data);self.postMessage({mix:data.mix,pcm},[pcm.buffer]);};'
      ].join('\n');
      let url;
      try{
        url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
        worker=new Worker(url);
      }catch{return;}
      finally{if(url)URL.revokeObjectURL(url);}
      worker.onmessage=({data})=>{
        pending.delete(data.mix);
        if(!scores.has(data.mix))prepared.set(data.mix,data.pcm);
      };
      worker.onerror=()=>{worker.terminate();worker=null;pending.clear();};
    }
    for(const stage of stages){
      const score=E.arrange(E.game.song,stage,E.game.episode);
      if(!scores.has(score.mix)&&!prepared.has(score.mix)&&!pending.has(score.mix)){
        pending.add(score.mix);worker.postMessage(score);
      }
    }
  };
  function toBuffer(f32) { const b = AC.createBuffer(1, f32.length, SR); b.getChannelData(0).set(f32); return b; }
  E.audioInit = function () {
    if (E.headless || AC) return;
    try { AC = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SR }); } catch (e) { return; }
    gainM = AC.createGain(); gainM.gain.value = 0.45; gainM.connect(AC.destination);
    gainS = AC.createGain(); gainS.gain.value = 0.7; gainS.connect(AC.destination);
    for (const k in E.game.sfx) sfxBufs[k] = toBuffer(E.synth(E.game.sfx[k]));
    
  };
  function scoreBuffer(score){
    if(!scores.has(score.mix)){
      scores.set(score.mix,toBuffer(prepared.get(score.mix)||E.compose(score)));
      prepared.delete(score.mix);
    }
    return scores.get(score.mix);
  }
  // Hai bản phối chạy cùng tốc độ. Nối đúng vị trí đang phát và giảm âm ngắn
  // để chuyển cảnh, tạm dừng hoặc bật lại âm không gây tiếng tách.
  function syncMusic(){
    if(!AC)return;
    const play=wanted&&!held&&!muted&&E.scoreMusic;
    if(play&&voice?.mix===play.mix)return;
    const buf=play?scoreBuffer(play):null;
    const now=AC.currentTime, fade=play&&voice ? .12 : .025;
    if(voice){
      position=(now-voice.origin)%voice.src.buffer.duration;
      const gain=voice.bus.gain;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(gain.value,now);
      gain.linearRampToValueAtTime(0,now+fade);
      voice.src.stop(now+fade+.002);
      voice=null;
    }
    if(!buf)return;
    const bus=AC.createGain(),src=AC.createBufferSource();
    src.buffer=buf;src.loop=true;src.connect(bus);bus.connect(gainM);
    bus.gain.setValueAtTime(0,now);
    bus.gain.linearRampToValueAtTime(1,now+fade);
    src.start(now,position);
    voice={src,bus,mix:play.mix,origin:now-position};
  }
  E.stageMusic=function(stage){
    E.scoreMusic=E.arrange(E.game.song,stage,E.game.episode);
    E.music(true);
  };
  E.music=on=>{wanted=on;syncMusic();};
  E.holdAudio=on=>{
    held=on;
    if(AC)gainS.gain.value=held||muted?0:.7;
    syncMusic();
  };
  E.sfx = function (name) {
    if(E.headless) E.events.push({ f: E.frame, n: name });
    if (E.mode === 'title' || !AC || muted || !sfxBufs[name]) return;
    const s = AC.createBufferSource(); s.buffer = sfxBufs[name]; s.connect(gainS); s.start();
  };
  E.toggleMute=function(){muted=!muted;E.holdAudio(held);return muted;};

  E.mode = 'title'; E.deadT = 0; E.score = 0; E.best = 0;
  function loadBest() { try { E.best = +(localStorage.getItem('g16_' + E.game.id) || 0); } catch (e) { E.best = 0; } }
  function saveBest() { try { localStorage.setItem('g16_' + E.game.id, E.best); } catch (e) { } }
  E.over = function (score, won) {
    if (E.dead) return; E.dead = true; E.deadT = 0; E.won = !!won; E.score = score;
    if (E.mode === 'play' && score > E.best) { E.best = score; E.newBest = true; saveBest(); } else E.newBest = false;
  };
  E.reset = function (seed) {
    E.R = rng(seed === undefined ? (Date.now() & 0xffffff) : seed);
    E.parts = []; E.pops = []; E.dead = false; E.deadT = 0; E.frame = 0; E.events = []; E.shakeT = 0; E.flashT = 0; 
    E.shx=E.shy=0; E.won=false; E.game.init(E);
  };
  E.tick = function () {
    const g = E.game;
    const inp = E.input ? E.input() : (E.dead ? {} : g.bot(E));
    g.update(E, inp);
    E.updParts();
    for (const p of E.pops) { p.y -= 0.5; p.l--; }
    E.pops = E.pops.filter(p => p.l > 0);
    if (E.dead) E.deadT++;
    E.off(0, 0);
    let sx = 0, sy = 0;
    if (E.shakeT > 0) { E.shakeT--; sx = (E.R() * 2 - 1) * E.shakeA; sy = (E.R() * 2 - 1) * E.shakeA; if (!E.shakeT) E.shakeA = 0; }
    E.shx = sx; E.shy = sy;
    g.draw(E);
    E.off(0, 0);
    for (const p of E.pops) E.textC(p.s, p.x, p.y, p.c, p.k, '#000');
    if (E.flashT > 0) { E.flashT--; for (let i = 0; i < buf.length; i++) buf[i] = (buf[i] | 0xff8f8f8f) >>> 0; }
    E.frame++;
    if (E.deadT === 50 && E.results) E.results();
  };

  E.boot = function(game){ E.game=game; loadBest(); };
  E.loadBest = loadBest;
  E.theme = function(){
    if (!AC) E.audioInit();
    if (!AC) return;
    if (AC.state === 'suspended') AC.resume();
    E.music(false);position=0;E.holdAudio(false);
  };
  root.E=E;
})(typeof window !== 'undefined' ? window : globalThis);
