// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Paper solids on paper: states as slabs of electors, voters as small pawns, money as coins, news as small cards.
// Colour code: red is what the page is about (the winning stack of electors, the newest voters, midterm turnout,
// people's demands going up, the voters who switch parties, the third party, the interest group, super PAC money,
// the stories that get through); blue the second thing (the losing stack, information coming down, independents,
// the second party, limited "hard" money, age groups). Every moving thing runs on its scene's run.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { ec: 0, steps: 32, models: 64, turnout: 96, link: 128, realign: 160, smd: 192, groups: 224, house: 256, money: 288, media: 320 };

const { smooth, frac } = M;
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const pc = v => `${v.toFixed(1)}%`;
// a block moved and sized every frame, or once
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { tone = 'mid', opacity = 1 } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a voter: a paper pawn (body and head), its feet at the group's origin
const bodyGeo = cyl(0.15, 0.42, 20, 0.1).translate(0, 0.21, 0), headGeo = new THREE.SphereGeometry(0.12, 18, 12).translate(0, 0.56, 0);
function pawn(parent, pal = 'dark', name = "Pemilih", s = 1) {
  const g = new THREE.Group(); parent.add(g);
  const b = part(g, bodyGeo, { pal, name }), h = part(g, headGeo, { pal, name });
  g.scale.setScalar(s);
  g.paint = p => { b.material = h.material = shadeMat(p); };
  return g;
}
// a coin, its face to the camera
const coinGeo = cyl(0.17, 0.05, 24).rotateX(Math.PI / 2);
// a point along a polyline at u ∈ [0, 1] (by length)
function along(pts, u, out = V()) {
  const L = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const l = pts[i].distanceTo(pts[i - 1]); L.push(l); tot += l; }
  let d = u * tot;
  for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) return out.lerpVectors(pts[i], pts[i + 1], Math.min(d / L[i], 1)); d -= L[i]; }
  return out.copy(pts.at(-1));
}
// a flat label-less floor under a scene
const floor = (parent, x, y, w, d, name = "Lantai") => part(parent, box(w, 0.08, d, 0.02), { pal: 'board', tone: 'faint', name, pos: [x, y - 0.04, 0] });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 5.8 (and the opener) the Electoral College: 2024's 53 units falling onto two stacks ----------
  {
    const X = ST.ec, H = 0.02, W = 2.6, D = 1.6, xs = { R: X - 1.8, D: X + 1.8 };
    floor(root, X, 0, 9, 3.6);
    const sR = asm('stackR', root, { title: "Elektor sang pemenang", sub: `${M.EV_R} suara elektoral pada 2024` });
    const sD = asm('stackD', root, { title: "Elektor peringkat kedua", sub: `${M.EV_D} suara elektoral pada 2024` });
    const tops = { R: 0, D: 0 };
    const slabs = M.UNITS.map(u => {
      const y0 = tops[u.w]; tops[u.w] += u.n * H;
      const m = block(u.w === 'R' ? sR : sD, u.w === 'R' ? 'red' : 'blue', `${u.s}: ${u.n} elektor${u.n > 1 ? 's' : ''}`);
      return { u, y0, h: u.n * H - 0.03, x: xs[u.w], m };
    });
    const rule = asm('rule', root, { title: "270 untuk menang", sub: `mayoritas dari ${M.EV_TOTAL}` });
    part(rule, box(8.2, 0.035, 0.035, 0.01), { pal: 'ink', tone: 'hi', name: "garis 270", pos: [X, M.EV_WIN * H, D / 2 + 0.06] });
    let c = 0, tally = { R: 0, D: 0 };
    const shown = i => M.ecFall(c, i) > 0.98 && frac(c, M.EC.run) * M.EC.run < M.EC.run - 1;
    labels.push(
      mark(`${M.EV_WIN} untuk menang`, () => V(X + 4.3, M.EV_WIN * H, D / 2), 'board'),
      live(() => V(xs.R, tops.R * Math.max(tally.R / M.EV_R, 0.04) + 0.45, 0), () => `${tally.R}`, "vec red"),
      live(() => V(xs.D, tops.D * Math.max(tally.D / M.EV_D, 0.06) + 0.45, 0), () => `${tally.D}`, "vec blue"),
      mark("Trump (R)", () => V(xs.R, -0.4, D / 2)), mark("Harris (D)", () => V(xs.D, -0.4, D / 2)),
      ...slabs.map((s, i) => s.u.n >= 15 ? { cls: 'tick', html: `${s.u.s} ${s.u.n}`, at: () => shown(i) ? V(s.x + (s.u.w === 'R' ? -W / 2 - 0.6 : W / 2 + 0.75), s.y0 + s.h / 2, D / 2) : null } : null).filter(Boolean));
    ups.push(s => {
      c = M.clk(s, 'ec'); tally = M.ecTally(c);
      const t = c % M.EC.run, out = smooth(M.EC.run - 1, M.EC.run - 0.05, t);   // the stacks sink away at the end of the run
      slabs.forEach((sl, i) => {
        const f = M.ecFall(c, i), y = sl.y0 + (1 - f) * 3.5;
        sl.m.visible = f > 0 && out < 0.999;
        const k = 1 - out;
        place(sl.m, sl.x - W / 2, sl.x + W / 2, y * k, (y + sl.h) * k, -D / 2, D / 2);
      });
    });
  }

  // ---------- 5.1 the electorate widened: a staircase of amendments, voters stepping up ----------
  {
    const X = ST.steps - 6.0, w = 1.7, rise = 0.42, D = 2.2, n = M.STEPS.length;
    floor(root, ST.steps, 0, 13, 3.4);
    const st = asm('stairs', root, { title: "Siapa yang boleh memilih", sub: "setiap langkah adalah amendemen atau undang-undang yang memperluas pemilih" });
    const steps = M.STEPS.map((p, i) => part(st, box(w - 0.06, rise * (i + 1), D, 0.03), { pal: 'base', tone: 'mid', name: `${p.k} (${p.yr})`, pos: [X + i * w + w / 2, rise * (i + 1) / 2, 0] }));
    const vg = asm('newvoters', root, { title: "Pemilih yang ditambahkan tiap langkah", sub: "merah: yang terbaru; tidak sesuai skala" });
    const crowd = M.STEPS.map((_, i) => [-0.45, 0, 0.45].map(dz => { const p = pawn(vg, 'dark', "Pemilih"); p.position.set(X + i * w + w / 2 + dz * 0.9, rise * (i + 1), dz * 1.6); return p; }));
    let k = 0;
    labels.push(...M.STEPS.map((p, i) => mark(`<b>${p.k}</b> ${p.yr}`, () => V(X + i * w + w / 2, rise * (i + 1) / 2, D / 2 + 0.05))),
      ...M.STEPS.map((p, i) => ({ cls: 'tick', html: p.who, at: () => k > i + 0.3 ? V(X + i * w + w / 2, rise * (i + 1) + 1.15, 0) : null })));
    ups.push(s => {
      k = M.stepAt(M.clk(s, 'steps'));
      const t = M.clk(s, 'steps') % M.STEP.run, out = smooth(M.STEP.run - 1, M.STEP.run - 0.05, t);
      crowd.forEach((row, i) => row.forEach((p, j) => {
        const g = smooth(0, 0.35, k - i - j * 0.08) * (1 - out);
        p.scale.setScalar(Math.max(g, 1e-3)); p.visible = g > 0.01;
        p.paint(i === Math.min(Math.floor(k), n - 1) && k < n + 0.01 ? 'red' : 'dark');
      }));
      steps.forEach((m, i) => { m.material = shadeMat(k > i && Math.floor(Math.min(k, n - 0.01)) === i ? 'paper' : 'base'); });
    });
  }

  // ---------- 5.1 models of voting behavior: a ballot from the voter, through one reason, into the box ----------
  {
    const X = ST.models, vx = X - 5.2, bx = X + 5.2;
    floor(root, X, -3.2, 13, 3);
    const vo = asm('voter', root, { title: "Seorang pemilih", sub: "memutuskan cara memilih" });
    pawn(vo, 'dark', "Pemilih", 2.2).position.set(vx, -3.2, 0);
    const bb = asm('ballotbox', root, { title: "Kotak suara", sub: "satu suara, apa pun alasannya" });
    part(bb, box(1.6, 1.6, 1.4, 0.05), { pal: 'paper', name: "Kotak suara", pos: [bx, -2.4, 0] });
    part(bb, box(0.8, 0.06, 0.14, 0.01), { pal: 'ink', name: "Celah", pos: [bx, -1.58, 0] });
    const cd = asm('reasons', root, { title: "Empat model pemilihan", sub: "mengapa pemilih memilih seperti itu" });
    const ys = [2.6, 1.0, -0.6, -2.2];
    const cards = M.MODELS.map((m, i) => part(cd, box(3.4, 1.2, 0.12, 0.04), { pal: 'board', name: m.k, pos: [X, ys[i], 0] }));
    const bl = asm('ballot', root, { title: "Surat suara", sub: "dibawa satu alasan pada satu waktu" });
    const ballot = part(bl, box(0.5, 0.36, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "Surat suara" }); ballot.userData.home = null;
    let a = { k: 0, u: 0 };
    labels.push(...M.MODELS.map((m, i) => mark(`<b>${m.k}</b><br>${m.how}`, () => V(X, ys[i], 0.1))),
      mark('voter', () => V(vx, -3.6, 0.6)), mark("kotak suara", () => V(bx, -3.6, 0.8)));
    const tmp = V();
    ups.push(s => {
      a = M.modAt(M.clk(s, 'models'));
      const c = V(X - 1.9, ys[a.k], 0.25), from = V(vx + 0.3, -1.5, 0.3), to = V(bx, -1.4, 0.1), u = a.u;
      if (u < 0.35) tmp.lerpVectors(from, c, smooth(0, 0.35, u));
      else if (u < 0.55) tmp.copy(c).add(V(3.8 * smooth(0.35, 0.55, u), 0, 0));
      else tmp.lerpVectors(V(c.x + 3.8, c.y, c.z), to, smooth(0.55, 0.9, u));
      ballot.position.copy(tmp); ballot.visible = u < 0.92;
      cards.forEach((m, i) => { m.material = shadeMat(i === a.k ? 'paper' : 'board'); });
    });
  }

  // ---------- 5.2 turnout: presidential and midterm years, and by age ----------
  {
    const X0 = 1978, X1 = 2026, B = graphBoard(root, { at: [ST.turnout - 6.8 - X0 * 0.24, -3, 0], x: [X0, X1], y: [0, 80], unit: [0.24, 0.07], grid: [2, 10], ticks: [8, 20] });
    const tb = asm('turnbars', root, { title: "Tingkat partisipasi pemilih, 1980–2024", sub: "persentase penduduk yang memenuhi syarat memilih dan menggunakan hak pilihnya" });
    const bars = M.VEP.map(e => block(tb, e.pres ? 'dark' : 'red', `${e.y}: ${pc(e.v)}`));
    const av = asm('averages', root, { title: "Kedua rata-rata", sub: "tahun pemilu presiden dibandingkan pemilu paruh waktu" });
    for (const [v, col] of [[M.VEP_PRES, COLOR.ink], [M.VEP_MID, COLOR.red]]) lines(av, [B.P(X0, v).x, B.P(X0, v).y, 0.3, B.P(X1, v).x, B.P(X1, v).y, 0.3], col);
    // by age, 2024 (Census CPS)
    const A = graphBoard(root, { at: [ST.turnout + 9.0, -3, 0], x: [0, 7], y: [0, 80], unit: [0.62, 0.07], grid: [0, 10], ticks: [20, 20] });
    const ag = asm('agebars', root, { title: "Partisipasi pemilih menurut usia, 2024", sub: "warga yang melaporkan telah memilih (survei Sensus)" });
    M.AGE.forEach(([g, v], i) => { const p = A.P(i + 0.15, 0), q = A.P(i + 0.85, v); place(block(ag, i === 0 ? 'red' : 'blue', `${g}: ${pc(v)}`), p.x, q.x, p.y, q.y, 0, 0.4); });
    let k = 0;
    labels.push(...B.tickLabels({ xName: '', yName: "partisipasi (%)", skipY: [80] }),
      mark(`— rata-rata pemilu presiden ${pc(M.VEP_PRES)}`, () => B.P(1987, 76).add(V(0, 0, 0.3))),
      mark(`— rata-rata pemilu sela ${pc(M.VEP_MID)}`, () => B.P(1987, 70).add(V(0, 0, 0.3)), "vec red"),
      live(() => { const i = Math.min(Math.floor(k), M.VEP.length - 1); return k < 0.6 ? null : B.P(M.VEP[i].y, M.VEP[i].v).add(V(0, 0.32, 0.4)); },
        () => { const e = M.VEP[Math.min(Math.floor(k), M.VEP.length - 1)]; return `${e.y}: ${pc(e.v)}`; }, "vec red"),
      ...A.tickLabels({ xTicks: false, xName: '', yName: "memilih (%)", skipY: [80] }),
      ...M.AGE.map(([g, v], i) => ({ cls: 'tick', html: `${g}<br>${v.toFixed(0)}%`, at: () => A.P(i + 0.5, 0).add(V(0, -0.45, 0.2)) })),
      mark("usia, 2024", () => A.P(3.5, 80).add(V(0, 0.2, 0)), 'board'));
    ups.push(s => {
      const c = M.clk(s, 'turnout'), t = c % M.TURN.run, out = smooth(M.TURN.run - 1, M.TURN.run - 0.05, t);
      k = M.turnK(c);
      M.VEP.forEach((e, i) => {
        const g = smooth(0, 1, k - i) * (1 - out), p = B.P(e.y - 0.6, 0), q = B.P(e.y + 0.6, e.v * g);
        bars[i].visible = g > 0.005; place(bars[i], p.x, q.x, p.y, q.y, 0.02, 0.35);
      });
    });
  }

  // ---------- 5.3 linkage institutions: four channels between the people and the government ----------
  {
    const X = ST.link, xs = [-4.5, -1.5, 1.5, 4.5].map(x => X + x), y0 = -2.6, y1 = 2.6;
    const pp = asm('people', root, { title: "Rakyat", sub: "pemilih, anggota, pembaca, donor" });
    part(pp, box(12.4, 0.5, 3, 0.05), { pal: 'base', name: "Rakyat", pos: [X, y0 - 0.25, 0] });
    for (let i = 0; i < 13; i++) pawn(pp, 'dark', "Warga").position.set(X - 5.7 + i * 0.95, y0, 0.95);
    const gv = asm('gov', root, { title: "Pemerintahan", sub: "para pembuat kebijakan: Kongres, presiden, lembaga, pengadilan" });
    part(gv, box(12.4, 0.5, 3, 0.05), { pal: 'base', name: "Pemerintahan", pos: [X, y1 + 0.25, 0] });
    part(gv, box(12.8, 0.28, 3.3, 0.05), { pal: 'paper', name: "Pemerintahan", pos: [X, y1 + 0.64, 0] });
    const KEYS = ['elections', 'parties', 'igroups', 'media'], SUB = ["warga memilih siapa yang memerintah", "menata kandidat, pemilih, dan pemerintah", "menekan para pembuat kebijakan demi kepentingan tertentu", "membawa informasi dua arah"];
    const toks = [];
    KEYS.forEach((key, j) => {
      const g = asm(key, root, { title: M.LINKS[j][0].toUpperCase() + M.LINKS[j].slice(1), sub: SUB[j] });
      part(g, cyl(0.42, y1 - y0, 28), { pal: 'paper', name: M.LINKS[j], pos: [xs[j], 0, -0.3] });
      for (let i = 0; i < M.LINK.n; i++) { const up = i % 5 !== 4; const m = dot(g, { r: 0.13, pal: up ? 'red' : 'blue', name: up ? "Tuntutan dan suara" : "Informasi dan kebijakan" }); m.userData.home = null; toks.push({ m, x: xs[j], ph: i / M.LINK.n + j * 0.13, up }); }
    });
    labels.push(...M.LINKS.map((l, j) => mark(l, () => V(xs[j], y1 - 0.35, 0.6))),
      mark("rakyat", () => V(X, y0 - 0.6, 1.6), 'board'), mark('government', () => V(X, y1 + 1.15, 1.6), 'board'),
      mark("tuntutan, suara ↑", () => V(X - 6.9, 0.4, 0), "vec red"), mark("informasi ↓", () => V(X - 6.9, -0.3, 0), "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'link');
      for (const t of toks) { const u = frac(c / M.LINK.run + t.ph, 1), y = t.up ? y0 + 0.3 + u * (y1 - y0 - 0.6) : y1 - 0.3 - u * (y1 - y0 - 0.6); t.m.position.set(t.x + (t.up ? 0.55 : -0.55), y, 0.1); t.m.scale.setScalar(Math.max(smooth(0, 0.12, u) * (1 - smooth(0.88, 1, u)), 1e-3)); }
    });
  }

  // ---------- 5.4 critical elections: voters re-sorting between the parties, then leaving both ----------
  {
    const X = ST.realign, px = { 0: X - 3.6, 1: X + 3.6, 2: X };
    const pl = asm('platforms', root, { title: "Kedua partai", sub: "setiap pemilih berpihak pada salah satu, atau tidak keduanya" });
    for (const [x, w, nm] of [[px[0], 3.0, "Partai kiri"], [px[1], 3.0, "Partai kanan"], [px[2], 2.2, "Independen"]]) part(pl, box(w, 0.3, 3.0, 0.04), { pal: 'base', name: nm, pos: [x, -0.15, 0] });
    const vg = asm('switchers', root, { title: "Pemilih", sub: "merah: berpindah partai dalam realignment ini; biru: independen" });
    const P = Array.from({ length: M.REAL.n }, () => pawn(vg, 'dark', "Pemilih"));
    // where voter i stands in era e: its rank among those on the same side
    const slot = (e, i) => { const side = M.SIDES[e][i], j = M.SIDES[e].slice(0, i).filter(v => v === side).length, cols = side === 2 ? 3 : 4;
      return V(px[side] + ((j % cols) - (cols - 1) / 2) * 0.62, 0, 1.0 - Math.floor(j / cols) * 0.62); };
    const S = M.ERAS.map((_, e) => P.map((_, i) => slot(e, i)));
    // the timeline in front, its critical elections as posts
    const tl = asm('timeline', root, { title: "Pemilu kritis", sub: "masing-masing membuka sistem partai baru" });
    const yr = y => X - 5 + (y - 1790) / (1990 - 1790) * 10;
    part(tl, cyl(0.04, 10.4, 10).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'lo', name: "Lini masa", pos: [X, -2.2, 1.6] });
    const posts = M.ERAS.map(e => part(tl, box(0.14, 0.5, 0.14, 0.02), { pal: 'dark', name: `${e.yr}`, pos: [yr(e.yr), -2.0, 1.6] }));
    const ptr = asm('now', root, { title: "Pemilu ini", sub: "penanda pada lini masa" });
    const mk = dot(ptr, { r: 0.2, pal: 'red', name: "Sekarang" }); mk.userData.home = null;
    let a = { e: 0, u: 1 };
    const tmp = V();
    labels.push(...M.ERAS.map(e => ({ cls: 'tick', html: `${e.yr}`, at: () => V(yr(e.yr), -2.55, 1.6) })),
      live(() => V(px[0], -0.6, 2.0), () => M.ERAS[a.e].a), live(() => V(px[1], -0.6, 2.0), () => M.ERAS[a.e].b),
      live(() => a.e === M.ERAS.length - 1 ? V(px[2], -0.6, 2.0) : null, () => 'independents', "vec blue"),
      live(() => V(X, 2.4, 0), () => `Sistem partai ke-${M.ERAS[a.e].sys}, sejak ${M.ERAS[a.e].yr}`, 'board'));
    ups.push(s => {
      a = M.realAt(M.clk(s, 'realign'));
      const prev = a.e === 0 ? M.ERAS.length - 1 : a.e - 1;
      P.forEach((p, i) => {
        const A = S[prev][i], B = S[a.e][i], moved = M.SIDES[a.e][i] !== M.SIDES[prev][i];
        tmp.lerpVectors(A, B, a.u); tmp.y += moved ? Math.sin(Math.PI * a.u) * 1.6 : 0;
        p.position.copy(tmp);
        p.paint(M.SIDES[a.e][i] === 2 ? 'blue' : moved && a.e > 0 ? 'red' : 'dark');
      });
      mk.position.set(yr(M.ERAS[prev].yr) + (yr(M.ERAS[a.e].yr) - yr(M.ERAS[prev].yr)) * a.u, -1.55, 1.6);
      posts.forEach((m, i) => { m.material = shadeMat(i === a.e ? 'red' : 'dark'); });
    });
  }

  // ---------- 5.5 single-member plurality districts: the third party's votes win no seat ----------
  {
    const X = ST.smd, dx = 2.7, x0 = X - 2 * dx, PAL = ['dark', 'blue', 'red'], H = 0.055, n = M.SMD.votes.length;
    const dv = asm('districts', root, { title: "Lima distrik", sub: "satu kursi untuk masing-masing, bagi pemilik suara terbanyak (hipotetis)" });
    const barsD = M.SMD.votes.map((d, i) => { part(dv, box(2.3, 0.2, 1.4, 0.03), { pal: 'base', name: `Distrik ${i + 1}`, pos: [x0 + i * dx, -0.1, 0] }); return d.map((v, j) => block(dv, PAL[j], `Distrik ${i + 1}, partai ${M.SMD.parties[j]}: ${v}%`)); });
    const sm = asm('smdseats', root, { title: "Kursi menurut distrik", sub: "pemenang mengambil semua, distrik demi distrik" });
    const pr = asm('prseats', root, { title: "Kursi menurut proporsi", sub: "suara yang sama dibagi secara proporsional" });
    const rowY = { smd: -2.0, pr: -3.4 }, sx = i => X - 2.4 + i * 1.2;
    const seatS = M.SMD_WIN.map((w, i) => block(sm, PAL[w], `Kursi ${i + 1}: partai ${M.SMD.parties[w]}`, { tone: 'hi' }));
    const order = M.PR_SEATS.flatMap((c, j) => Array(c).fill(j));
    const seatP = order.map((w, i) => block(pr, PAL[w], `Kursi ${i + 1}: partai ${M.SMD.parties[w]}`, { tone: 'hi' }));
    part(sm, box(6.6, 0.12, 1.2, 0.02), { pal: 'board', tone: 'faint', name: "Kursi menurut distrik", pos: [X, rowY.smd - 0.06, 1.5] });
    part(pr, box(6.6, 0.12, 1.2, 0.02), { pal: 'board', tone: 'faint', name: "Kursi menurut proporsi", pos: [X, rowY.pr - 0.06, 1.5] });
    let a = M.smdAt(0);
    const seatsTxt = s => s.map((v, j) => `${M.SMD.parties[j]} ${v}`).join(' · ');
    labels.push(...M.SMD.votes.map((_, i) => ({ cls: 'tick', html: `district ${i + 1}`, at: () => V(x0 + i * dx, -0.45, 0.8) })),
      ...M.SMD.votes.flatMap((d, i) => d.map((v, j) => ({ cls: 'tick', html: `${v}`, at: () => a.count > 0.95 ? V(x0 + i * dx + (j - 1) * 0.62, v * H + 0.25, 0) : null }))),
      live(() => a.seat > 0.9 ? V(X - 5.4, rowY.smd + 0.2, 1.5) : null, () => `menurut distrik: ${seatsTxt(M.SMD_SEATS)}`),
      live(() => a.pr > 0.9 ? V(X - 5.4, rowY.pr + 0.2, 1.5) : null, () => `secara proporsional: ${seatsTxt(M.PR_SEATS)}`),
      mark("partai A", () => V(X - 3.0, 3.6, 0), "vec grey"), mark("partai B", () => V(X - 0.6, 3.6, 0), "vec blue"), mark("partai C, partai ketiga", () => V(X + 2.6, 3.6, 0), "vec red"));
    ups.push(s => {
      a = M.smdAt(M.clk(s, 'smd'));
      const out = 1 - smooth(0.93, 0.995, a.u);
      M.SMD.votes.forEach((d, i) => d.forEach((v, j) => { const cx = x0 + i * dx + (j - 1) * 0.62; barsD[i][j].visible = a.count * out > 0.005; place(barsD[i][j], cx - 0.26, cx + 0.26, 0, Math.max(v * H * a.count * out, 1e-3), -0.3, 0.3); }));
      // each district's seat drops from the top of its winning bar into the row below, one after another
      seatS.forEach((m, i) => {
        const g = smooth(i * 0.15, i * 0.15 + 0.4, a.seat), top = V(x0 + i * dx + (M.SMD_WIN[i] - 1) * 0.62, M.SMD.votes[i][M.SMD_WIN[i]] * H + 0.4, 0), dst = V(sx(i), rowY.smd + 0.3, 1.5);
        const p = top.lerp(dst, g); m.visible = a.seat > i * 0.15 && out > 0.01;
        place(m, p.x - 0.4 * out, p.x + 0.4 * out, p.y - 0.3 * out, p.y + 0.3 * out, p.z - 0.3, p.z + 0.3);
      });
      seatP.forEach((m, i) => { const g = smooth(i * 0.12, i * 0.12 + 0.4, a.pr) * out; m.visible = g > 0.01; place(m, sx(i) - 0.4 * g, sx(i) + 0.4 * g, rowY.pr, rowY.pr + 0.6 * g, 1.2, 1.8); });
    });
  }

  // ---------- 5.6–5.7 interest groups: the iron triangle, and an issue network ----------
  {
    const X = ST.groups - 4.6, vtx = [V(X - 2.9, 2.2, 0), V(X + 2.9, 2.2, 0), V(X, -2.4, 0)];   // committee, agency, group
    const it = asm('triangle', root, { title: "Segitiga besi", sub: "komite, lembaga, dan kelompok kepentingan, saling melayani satu sama lain" });
    const KEYS = ['committee', 'agency', 'group'], PAL = ['paper', 'paper', 'red'];
    M.TRI.forEach((t, i) => { const g = asm(KEYS[i], root, { title: t[0].toUpperCase() + t.slice(1), sub: ["membuat dan mendanai undang-undang", "melaksanakan undang-undang", "menginginkan sebuah kebijakan"][i] }); part(g, box(2.8, 1.0, 1.0, 0.06), { pal: PAL[i], name: t, pos: vtx[i].toArray() }); });
    for (let i = 0; i < 3; i++) setRod(rod(it, { r: 0.03, pal: 'dark', tone: 'lo', name: "Hubungan" }), vtx[i], vtx[(i + 1) % 3]);
    const tok = M.TRI_EDGES.map(([f, t]) => { const m = dot(it, { r: 0.13, pal: f === 2 ? 'red' : 'blue', name: "Yang mengalir" }); m.userData.home = null; return { m, f, t }; });
    // an issue network: many players around one policy, linked loosely
    const NX = ST.groups + 5.2, R = 2.9, net = asm('network', root, { title: "Sebuah jaringan isu", sub: "banyak pelaku di sekitar satu kebijakan, datang dan pergi" });
    const hub = V(NX, 0, 0), nodes = M.NET.map((_, i) => V(NX + R * Math.cos(TAU * i / M.NET.length + 0.4), R * Math.sin(TAU * i / M.NET.length + 0.4) * 0.92, 0));
    part(net, new THREE.SphereGeometry(0.5, 28, 18), { pal: 'paper', tone: 'hi', name: "Kebijakan", pos: hub.toArray() });
    nodes.forEach((p, i) => { part(net, new THREE.SphereGeometry(0.3, 24, 16), { pal: i === 0 ? 'red' : 'base', name: M.NET[i], pos: p.toArray() }); setRod(rod(net, { r: 0.02, pal: 'base', tone: 'faint', name: "Tautan" }), p, hub); setRod(rod(net, { r: 0.015, pal: 'base', tone: 'faint', name: "Tautan" }), p, nodes[(i + 2) % nodes.length]); });
    const ntok = nodes.map((p, i) => { const m = dot(net, { r: 0.1, pal: i === 0 ? 'red' : 'blue', name: "Informasi" }); m.userData.home = null; return m; });
    const mid = (i, j, off) => { const a = vtx[i], b = vtx[j], d = V().subVectors(b, a), n = V(-d.y, d.x, 0).normalize().multiplyScalar(off); return [a.clone().add(n), b.clone().add(n)]; };
    labels.push(...M.TRI.map((t, i) => mark(t, () => vtx[i].clone().add(V(0, i === 2 ? -0.95 : 0.85, 0.5)))),
      ...M.TRI_SIDES.map(([f, t, w], k) => { const c = vtx[f].clone().lerp(vtx[t], 0.5).add([V(0, 0.45, 0), V(1.7, 0, 0), V(-1.7, 0, 0)][k]); return { cls: 'tick', html: w, at: () => c }; }),
      ...M.NET.map((n, i) => mark(n, () => nodes[i].clone().add(V(0, nodes[i].y > hub.y - 0.1 ? 0.55 : -0.55, 0.3)))),
      mark("sebuah kebijakan", () => hub.clone().add(V(0, -0.8, 0.5)), 'board'));
    ups.push(s => {
      const c = M.clk(s, 'groups');
      tok.forEach((t, k) => { const [a, b] = mid(t.f, t.t, 0.25), u = frac(c / M.GRP.run * 2 + k / 6, 1); t.m.position.lerpVectors(a, b, u); t.m.scale.setScalar(Math.max(smooth(0, 0.1, u) * (1 - smooth(0.9, 1, u)), 1e-3)); });
      ntok.forEach((m, i) => { const u = frac(c / M.GRP.run * 3 + i / nodes.length, 1), w = Math.sin(Math.PI * u); m.position.lerpVectors(nodes[i], hub, u < 0.5 ? u * 2 : 2 - u * 2); m.scale.setScalar(Math.max(w > 0 ? 1 : 0, 1e-3)); });
    });
  }

  // ---------- 5.9 the incumbency advantage: House members re-elected ----------
  {
    const X0 = 1978, X1 = 2024, B = graphBoard(root, { at: [ST.house - 6.2 - X0 * 0.27, -3, 0], x: [X0, X1], y: [0, 100], unit: [0.27, 0.058], grid: [2, 10], ticks: [8, 20] });
    const hb = asm('incbars', root, { title: "Petahana DPR yang terpilih kembali", sub: "% dari mereka yang mencalonkan diri kembali, 1980–2022" });
    const bars = M.INC.map(e => block(hb, e.y === M.INC_MIN.y ? 'red' : 'dark', `${e.y}: ${pc(e.v)}`));
    let k = 0;
    lines(hb, [B.P(X0, M.INC_AVG).x, B.P(0, M.INC_AVG).y, 0.4, B.P(X1, M.INC_AVG).x, B.P(0, M.INC_AVG).y, 0.4], COLOR.ink);
    labels.push(...B.tickLabels({ xName: '', yName: "terpilih kembali (%)", skipY: [100] }),
      mark(`average ${pc(M.INC_AVG)}`, () => B.P(X1, M.INC_AVG).add(V(-0.9, 0.3, 0.4))),
      live(() => k > M.INC.indexOf(M.INC_MIN) + 0.9 ? B.P(M.INC_MIN.y, 100).add(V(0, 0.45, 0.4)) : null, () => `${M.INC_MIN.y}: ${pc(M.INC_MIN.v)}`, "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'house'), t = c % M.HOUSE_R.run, out = smooth(M.HOUSE_R.run - 1, M.HOUSE_R.run - 0.05, t);
      k = M.incK(c);
      M.INC.forEach((e, i) => { const g = smooth(0, 1, k - i) * (1 - out), p = B.P(e.y - 0.6, 0), q = B.P(e.y + 0.6, e.v * g); bars[i].visible = g > 0.005; place(bars[i], p.x, q.x, p.y, q.y, 0.02, 0.35); });
    });
  }

  // ---------- 5.10–5.11 campaign money: limited contributions, and unlimited independent spending ----------
  {
    const X = ST.money, top = 1.9, bot = -2.1;
    const dn = asm('donors', root, { title: "Donor", sub: "perorangan; korporasi dan serikat pekerja tidak boleh menyumbang kepada kandidat" });
    [-0.7, 0, 0.7].forEach(dx => pawn(dn, 'dark', "Donor perorangan", 1.3).position.set(X - 6.2 + dx, top - 0.5, 0));
    part(dn, box(1.2, 1.0, 0.8, 0.04), { pal: 'paper', name: "Korporasi", pos: [X - 6.6, bot, 0] });
    part(dn, box(1.0, 0.8, 0.8, 0.04), { pal: 'paper', name: "Serikat pekerja", pos: [X - 5.3, bot - 0.1, 0] });
    const pac = asm('pac', root, { title: "Sebuah PAC", sub: `menerima hingga $${M.LIM.toPAC.toLocaleString()} per tahun dari setiap orang; memberi hingga $${M.LIM.pacToCand.toLocaleString()} per pemilu kepada kandidat` });
    part(pac, box(1.6, 1.0, 1.0, 0.05), { pal: 'blue', name: "PAC", pos: [X - 1.2, top + 0.1, 0] });
    const sp = asm('superpac', root, { title: "Sebuah super PAC", sub: "hanya untuk pengeluaran independen: uang masuk tanpa batas, pengeluaran tanpa batas, tanpa koordinasi" });
    part(sp, box(2.0, 1.3, 1.2, 0.05), { pal: 'red', name: "Super PAC", pos: [X - 1.2, bot, 0] });
    const cp = asm('campaign', root, { title: "Kampanye sang kandidat", sub: "membelanjakan sumbangan terbatasnya sendiri sesuka hati" });
    part(cp, box(2.2, 1.3, 1.2, 0.05), { pal: 'paper', name: "Kampanye", pos: [X + 4.4, top + 0.1, 0] });
    pawn(cp, 'ink', "Kandidat", 1.5).position.set(X + 4.4, top + 0.75, 0);
    const ads = asm('ads', root, { title: "Iklan independen", sub: "mendukung atau menyerang kandidat, dibayar oleh super PAC" });
    part(ads, box(2.4, 1.5, 0.2, 0.04), { pal: 'paper', name: "Iklan", pos: [X + 4.4, bot, 0] });
    part(ads, box(2.0, 1.1, 0.05, 0.02), { pal: 'red', name: "Iklan", pos: [X + 4.4, bot, 0.12] });
    const wall = asm('wall', root, { title: "Tanpa koordinasi", sub: "super PAC tidak boleh mengoordinasikan pengeluarannya dengan kampanye" });
    part(wall, box(8.6, 0.08, 1.8, 0.02), { pal: 'dark', name: "Firewall", mat: shadeMat('dark', { opacity: 0.35 }), pos: [X + 1.4, -0.15, 0] });
    const coins = asm('coins', root, { title: "Uang", sub: "biru: sumbangan terbatas; merah: uang tanpa batas" });
    const P = (x, y) => V(X + x, y, 0.55);
    const paths = [
      { pts: [P(-5.6, top - 0.1), P(-3.2, top + 1.3), P(3.2, top + 1.3), P(4.1, top + 0.4)], n: 3, pal: 'blue' },     // individual → candidate
      { pts: [P(-5.6, top - 0.2), P(-2.0, top + 0.1)], n: 2, pal: 'blue' },                                     // individual → PAC
      { pts: [P(-0.4, top + 0.1), P(3.3, top + 0.1)], n: 3, pal: 'blue' },                                      // PAC → candidate
      { pts: [P(-5.6, top - 0.4), P(-3.6, bot + 0.5), P(-2.2, bot + 0.3)], n: 3, pal: 'red' },                     // individuals → super PAC
      { pts: [P(-6.0, bot), P(-2.2, bot)], n: 4, pal: 'red' },                                                    // corporation, union → super PAC
      { pts: [P(-0.2, bot), P(3.2, bot)], n: 6, pal: 'red' },                                                     // super PAC → ads
    ];
    const cs = paths.flatMap((p, j) => Array.from({ length: p.n }, (_, i) => { const m = part(coins, coinGeo, { pal: p.pal, tone: 'hi', name: p.pal === 'red' ? "Uang tak terbatas" : "Sumbangan terbatas" }); m.userData.home = null; return { m, j, ph: i / p.n }; }));
    labels.push(mark(`≤ $${M.LIM.toCand.toLocaleString()} per pemilu`, () => P(0, top + 1.65), 'tick'),
      mark(`≤ $${M.LIM.toPAC.toLocaleString()} per tahun`, () => P(-3.7, top - 0.65), 'tick'), mark(`≤ $${M.LIM.pacToCand.toLocaleString()} per pemilu`, () => P(1.6, top - 0.75), 'tick'),
      mark('unlimited', () => P(-3.9, bot - 0.85), "vec red"), mark("tak terbatas, independen", () => P(1.5, bot - 0.85), "vec red"),
      mark('donors', () => V(X - 6.0, top + 0.95, 0), 'board'), mark('PAC', () => V(X - 1.2, top + 0.85, 0.5)), mark("super PAC", () => V(X - 1.2, bot + 1.1, 0.8)),
      mark('campaign', () => V(X + 4.4, top - 0.8, 0.6)), mark('ads', () => V(X + 4.4, bot - 1.0, 0.2)),
      mark("korporasi · serikat pekerja", () => V(X - 5.5, bot - 0.85, 0.4), 'tick'), mark("tanpa koordinasi", () => V(X + 2.6, 0.35, 1.0), 'tick'));
    const tmp = V();
    ups.push(s => {
      const c = M.clk(s, 'money');
      for (const k of cs) { const u = frac(c / M.MONEY.run + k.ph, 1); along(paths[k.j].pts, u, tmp); k.m.position.copy(tmp); k.m.scale.setScalar(Math.max(smooth(0, 0.08, u) * (1 - smooth(0.92, 1, u)), 1e-3) * (paths[k.j].pal === 'red' ? 1.25 : 1)); }
    });
  }

  // ---------- 5.12–5.13 the media: a gate that lets a few stories through; then many channels and echo chambers ----------
  {
    const GX = ST.media - 5.0, n = M.MEDIA.events;
    const gt = asm('gate', root, { title: "Penjaga gerbang", sub: "editor dan produser menentukan peristiwa mana yang menjadi berita" });
    const fun = part(gt, new THREE.CylinderGeometry(2.4, 0.4, 2.4, 40, 1, true), { pal: 'base', name: "Penjaga gerbang", mat: (() => { const m = shadeMat('base', { opacity: 0.55 }).clone(); m.side = THREE.DoubleSide; return m; })(), pos: [GX, 0.6, 0] });
    fun.userData.home = null;
    const nb = asm('agenda', root, { title: "Agenda pemberitaan", sub: "sedikit berita yang diliput: apa yang dipikirkan publik" });
    part(nb, box(4.4, 0.2, 2.0, 0.03), { pal: 'paper', name: "Berita", pos: [GX, -2.9, 0] });
    const ev = asm('events', root, { title: "Peristiwa", sub: "jauh lebih banyak daripada yang bisa diliput media mana pun" });
    const card = new THREE.BoxGeometry(0.34, 0.24, 0.04);
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const evs = Array.from({ length: n }, (_, i) => { const pass = i % (n / M.MEDIA.through) === 0; const m = part(pass ? nb : ev, card, { pal: pass ? 'red' : 'dark', tone: 'mid', name: pass ? "Sebuah berita yang diliput" : "Sebuah peristiwa" }); m.userData.home = null; return { m, pass, ph: i / n, x: (rand() * 2 - 1) * 2.0, z: (rand() * 2 - 1) * 0.6, sx: (rand() * 2 - 1) * 1.6 }; });
    // the changing media: many sources, straight to users, who sort into two clusters
    const NX = ST.media + 5.0, src = asm('sources', root, { title: "Banyak sumber", sub: "televisi kabel, situs web, podcast, influencer, masing-masing dengan audiens" });
    const SX = [-3, -2.15, -1.3, -0.45, 0.45, 1.3, 2.15, 3].map(x => NX + x);
    SX.forEach((x, i) => part(src, box(0.6, 0.6, 0.6, 0.04), { pal: i < 4 ? 'red' : 'blue', name: "Sebuah sumber", pos: [x, 2.4, 0] }));
    const us = asm('users', root, { title: "Pengguna", sub: "masing-masing sebagian besar hanya melihat sumber yang sependapat dengannya: ruang gema" });
    const UC = [V(NX - 1.9, -2.5, 0), V(NX + 1.9, -2.5, 0)];
    const users = Array.from({ length: M.MEDIA.users }, (_, i) => { const c = UC[i % 2], a = rand() * TAU, r = Math.sqrt(rand()) * 1.25; const p = pawn(us, 'dark', "Pengguna"); p.position.set(c.x + r * Math.cos(a), c.y, r * Math.sin(a) * 0.8); return p; });
    const ftok = Array.from({ length: 16 }, (_, i) => { const m = dot(src, { r: 0.09, pal: i % 2 ? 'blue' : 'red', name: "Sebuah unggahan" }); m.userData.home = null; return { m, s: (i % 2 ? 4 : 0) + (i >> 1) % 4, u: users[(i * 2 + (i % 2)) % users.length], ph: i / 16 }; });
    labels.push(mark('events', () => V(GX, 3.6, 0), 'board'), mark('gatekeepers', () => V(GX + 2.9, 1.0, 0)), mark("berita", () => V(GX, -3.45, 1.1), 'board'),
      mark("banyak sumber", () => V(NX, 3.3, 0), 'board'), mark("ruang gema", () => V(NX, -3.6, 1.4), 'board'));
    const tmp = V(), q = V();
    ups.push(s => {
      const c = M.clk(s, 'media');
      for (const e of evs) {
        const u = frac(c / M.MEDIA.run + e.ph, 1);
        // fall to the gate's mouth; the few go through the neck to the news; the rest slide off and fade
        if (u < 0.45) tmp.set(GX + e.x, 3.2 - 1.4 * (u / 0.45), e.z);
        else if (e.pass) { const w = smooth(0.45, 0.85, u); tmp.set(GX + e.x * (1 - w) + e.sx * w * 0.8, 1.8 - w * 4.45, e.z * (1 - w)); }
        else { const w = smooth(0.45, 0.8, u); tmp.set(GX + e.x + Math.sign(e.x || 1) * w * 0.9, 1.8 - w * 0.5, e.z); }
        e.m.position.copy(tmp);
        const sc = smooth(0, 0.06, u) * (e.pass ? 1 - smooth(0.9, 1, u) : 1 - smooth(0.6, 0.8, u));
        e.m.scale.setScalar(Math.max(sc, 1e-3)); e.m.visible = sc > 0.01;
      }
      for (const t of ftok) { const u = frac(c / M.MEDIA.run * 2 + t.ph, 1); q.set(SX[t.s], 2.1, 0.3); tmp.copy(t.u.position).add(V(0, 0.7, 0)); t.m.position.lerpVectors(q, tmp, smooth(0, 1, u)); t.m.scale.setScalar(Math.max(smooth(0, 0.08, u) * (1 - smooth(0.9, 1, u)), 1e-3)); }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
