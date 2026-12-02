// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Institutions are paper solids on the floor: the two chambers as hemicycles of seats, the courts as a stepped
// pyramid, the branches as buildings joined by arrows of checks. Colour code: red is what the page is about (yea votes,
// the bills that become law, discretionary spending, the red party or the minority group, the president's own routes,
// the case, the struck-down act); blue the second thing (the blue party, mandatory spending, a dissent, flows back).
// Every moving thing runs on loops whose periods divide its scene's run (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { dot, rod, setRod } from '../kit.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { ch: 0, bill: 34, budget: 62, dist: 88, desk: 116, routes: 142, pulpit: 168, review: 194, courts: 220, tri: 248, rules: 274, checks: 302 };
export const HX = ST.ch - 4.6, SX = ST.ch + 6.0;          // the centres of the House and Senate hemicycles

const { smooth } = M;
const TAU = 2 * Math.PI;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V(), YUP = V(0, 1, 0);
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, u) => a + (b - a) * u;
const unit = box(1, 1, 1, 0.08), flat = box(1, 1, 1, 0.02);
const floor = (parent, w, d, x, z, name = "Lantai", pal = 'base') => part(parent, box(w, 0.08, d, 0.02), { pal, tone: 'faint', name, pos: [x, -0.04, z] });

// many copies of one small solid (seats, voters, blocks): put(x, y, z, s, q, sy) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, opacity = 1 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal, { opacity }), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s, sz = s) => {
    if (k >= n || s < 1e-3 || sy < 1e-3) return;
    P3.set(x, y, z); S3.set(s, sy, sz); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; m.computeBoundingBox?.(); m.computeBoundingSphere?.(); };
  return m;
}
// a tube along a fixed path, with the curve kept for things that travel it
function path(parent, pts, { r = 0.04, pal = 'ink', tone = 'lo', name = "Alur" } = {}) {
  const c = new THREE.CatmullRomCurve3(pts);
  const m = part(parent, new THREE.TubeGeometry(c, 48, r, 8), { pal, tone, name });
  m.curve = c; return m;
}
// a curved arrow on a quadratic bend from a to b, bowed sideways by `bow`; returns its curve
function bentArrow(parent, a, b, bow, { pal = 'ink', name, r = 0.05 }) {
  const mid = a.clone().add(b).multiplyScalar(0.5), side = V(-(b.z - a.z), 0, b.x - a.x).normalize().multiplyScalar(bow);
  const c = new THREE.QuadraticBezierCurve3(a, mid.clone().add(side), b);
  c.side = side.clone().normalize();
  part(parent, new THREE.TubeGeometry(c, 40, r, 8), { pal, tone: 'mid', name });
  const tip = c.getPoint(1), dir = c.getTangent(1);
  const cone = part(parent, new THREE.ConeGeometry(r * 3, r * 7, 20), { pal, tone: 'mid', name, pos: tip.toArray() });
  cone.quaternion.setFromUnitVectors(YUP, dir);
  return c;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 2.1 the House and the Senate: hemicycles of seats, a roll call, and the tally against the thresholds ----------
  {
    const seatGeo = unit;
    // rows of seats: each row's share in proportion to its radius
    const layout = (n, r0, r1, rows) => {
      const rs = Array.from({ length: rows }, (_, i) => r0 + (r1 - r0) * i / (rows - 1)), tot = rs.reduce((a, b) => a + b);
      const per = rs.map(r => Math.round(n * r / tot)); per[rows - 1] += n - per.reduce((a, b) => a + b);
      const out = [];
      rs.forEach((r, i) => { for (let j = 0; j < per[i]; j++) { const th = Math.PI * (0.03 + 0.94 * (j + 0.5) / per[i]); out.push({ x: r * Math.cos(th), z: -r * Math.sin(th), q: new THREE.Quaternion().setFromAxisAngle(YUP, Math.PI / 2 - th) }); } });
      return out;
    };
    const chamber = (key, title, sub, cx, n, r0, r1, rows) => {
      const g = asm(key, root, { title, sub });
      const half = new THREE.CylinderGeometry(r1 + 0.45, r1 + 0.45, 0.08, 64, 1, false, Math.PI / 2, Math.PI);
      part(g, half, { pal: 'base', tone: 'faint', name: `Dasar ${title}`, pos: [cx, -0.04, 0] });
      part(g, box(1.0, 0.42, 0.5, 0.04), { pal: 'paper', tone: 'mid', name: key === 'house' ? "Mimbar Ketua DPR" : "Meja pimpinan sidang", pos: [cx, 0.21, 0.35], ex: [0, 0, 1] });
      const seats = layout(n, r0, r1, rows).map(s => ({ ...s, x: s.x + cx }));
      return { seats, sw: { paper: swarm(g, seatGeo, n, { pal: 'paper', tone: 'faint', name: "Kursi, belum memberikan suara" }), red: swarm(g, seatGeo, n, { pal: 'red', tone: 'mid', name: "Setuju" }), dark: swarm(g, seatGeo, n, { pal: 'dark', tone: 'lo', name: "Tidak setuju" }) } };
    };
    const H = chamber('house', "Dewan Perwakilan Rakyat AS (House of Representatives)", `${M.HOUSE.seats} anggota, kursi menurut jumlah penduduk, masa jabatan dua tahun`, HX, M.HOUSE.seats, 1.9, 5.0, 9);
    const S = chamber('senate', "Senat", `${M.SENATE.seats} senator, dua per negara bagian, masa jabatan enam tahun`, SX, M.SENATE.seats, 1.05, 2.45, 4);
    // the tally boards: yeas (red) and nays (grey) rising against the lines a vote must reach
    const BH = 3.4;
    // each tally board stands behind its chamber
    const tallyBoard = (key, title, x, z, n, lineSets) => {
      const g = asm(key, root, { title, sub: "suara setuju dan tidak setuju dibandingkan dengan suara yang dibutuhkan" });
      part(g, box(1.7, BH + 0.4, 0.06, 0.02), { pal: 'board', tone: 'faint', name: "Papan penghitungan suara", pos: [x, BH / 2 + 0.1, z - 0.3] });
      const yea = part(g, unit, { pal: 'red', tone: 'mid', name: "Setuju" }), nay = part(g, unit, { pal: 'dark', tone: 'mid', name: "Tidak setuju" });
      yea.userData.home = nay.userData.home = null;
      const sets = lineSets.map(ls => ls.map(([v, name]) => { const l = part(g, flat, { pal: 'ink', tone: 'hi', name, pos: [x, 0.1 + BH * v / n, z] }); l.scale.set(1.5, 0.035, 0.42); l.userData.home = null; return l; }));
      return { x, z, n, yea, nay, sets };
    };
    const HT = tallyBoard('htally', "Hasil penghitungan suara House", HX, -5.9, M.HOUSE.seats, [[[M.majority(M.HOUSE.seats), "Mayoritas"]], [[M.OVR.house, 'Two-thirds']]]);
    const STl = tallyBoard('stally', "Hasil penghitungan suara Senat", SX, -3.4, M.SENATE.seats, [[[M.majority(M.SENATE.seats), "Mayoritas"], [M.SENATE.cloture, "Cloture: tiga perlima"]], [[M.OVR.senate, 'Two-thirds']]]);
    let mode = 0, u = 0, t = [{ yea: 0, nay: 0 }, { yea: 0, nay: 0 }];
    const line = (T, m, v, html, dy = 0) => ({ cls: 'board', html, at: () => mode === m ? V(T.x + 0.95, 0.1 + BH * v / T.n + dy, T.z) : null });
    labels.push(
      mark("House · 435", () => V(HX, 0, 1.15)), mark("Senat · 100", () => V(SX, 0, 1.15)),
      line(HT, 0, M.majority(M.HOUSE.seats), `${M.majority(M.HOUSE.seats)} majority`), line(HT, 1, M.OVR.house, `${M.OVR.house} two-thirds`),
      line(STl, 0, M.majority(M.SENATE.seats), `${M.majority(M.SENATE.seats)} majority`, -0.1), line(STl, 0, M.SENATE.cloture, `${M.SENATE.cloture} cloture`, 0.12), line(STl, 1, M.OVR.senate, `${M.OVR.senate} two-thirds`),
      live(() => V(HT.x - 1.25, 0.1 + BH * Math.max(t[0].yea, 1) / M.HOUSE.seats, HT.z + 0.2), () => `${t[0].yea}`, "vec red"),
      live(() => V(STl.x - 1.25, 0.1 + BH * Math.max(t[1].yea, 1) / M.SENATE.seats, STl.z + 0.2), () => `${t[1].yea}`, "vec red"),
      live(() => V(HX - 5.4, BH + 0.4, HT.z), () => mode ? "pemungutan suara untuk membatalkan veto" : "pemungutan suara atas sebuah RUU", 'board'));
    const pose = (C, k) => {
      const R = M.ROLL[k], n = C.seats.length, reach = n * M.called(u);
      for (const sw of Object.values(C.sw)) sw.begin();
      R.order.forEach((seat, pos) => {
        const s = C.seats[seat], a = Math.min(Math.max(reach - pos, 0) / (n * 0.04), 1);
        if (a <= 0) { C.sw.paper.put(s.x, 0.07, s.z, 0.17, s.q, 0.14); return; }
        const yea = R.yea[mode].has(seat), h = 0.14 + (yea ? 0.3 : 0.02) * a;
        (yea ? C.sw.red : C.sw.dark).put(s.x, h / 2, s.z, 0.17, s.q, h);
      });
      for (const sw of Object.values(C.sw)) sw.end();
    };
    const bars = (T, c) => {
      const hy = BH * c.yea / T.n, hn = BH * c.nay / T.n;
      T.yea.visible = hy > 0.01; T.nay.visible = hn > 0.01;
      T.yea.scale.set(0.5, Math.max(hy, 0.001), 0.34); T.yea.position.set(T.x - 0.35, 0.1 + hy / 2, T.z);
      T.nay.scale.set(0.5, Math.max(hn, 0.001), 0.34); T.nay.position.set(T.x + 0.35, 0.1 + hn / 2, T.z);
      T.sets.forEach((ls, k) => ls.forEach(l => { l.visible = k === mode; }));
    };
    ups.push((s, look) => {
      mode = (look.ovr || 0) > 0.5 ? 1 : 0; u = M.uOf(s, 'ch');
      t = [M.tally(0, mode, u), M.tally(1, mode, u)];
      pose(H, 0); pose(S, 1); bars(HT, t[0]); bars(STl, t[1]);
    });
  }

  // ---------- 2.2 the funnel: the bills of one Congress, a block per hundred, stage by stage ----------
  {
    const X = [ST.bill - 7.2, ST.bill - 2.0, ST.bill + 2.4, ST.bill + 6.4], STEP = 0.5, CUBE = 0.42, COLS = [6, 5, 5, 3], DEEP = 3;
    const keys = ['introduced', 'reported', 'passed', 'law'];
    const subs = ["setiap RUU yang dimasukkan ke dalam hopper", "dikembalikan ke sidang paripurna oleh sebuah komite", "disahkan oleh DPR atau Senat, tempat RUU itu bermula", "ditandatangani (atau lolos setelah veto dibatalkan): undang-undang publik"];
    const stages = M.BILLS.map((b, s) => {
      const g = asm(keys[s], root, { title: `${b.n.toLocaleString('en-US')} ${b.name}`, sub: subs[s] });
      const C = COLS[s];
      floor(g, C * STEP + 0.5, DEEP * STEP + 0.5, X[s], 0, "Palet", 'base');
      const slot = j => { const l = Math.floor(j / (C * DEEP)), k = j % (C * DEEP); return V(X[s] + ((k % C) - (C - 1) / 2) * STEP, CUBE / 2 + l * STEP, (Math.floor(k / C) - (DEEP - 1) / 2) * STEP); };
      return { n: M.BLOCKS[s], slot, sw: swarm(g, unit, M.BLOCKS[s], { pal: s === 3 ? 'red' : 'paper', tone: 'mid', name: `RUU ${b.name} (masing-masing 100)` }) };
    });
    // arrows on the floor between the pallets
    const ar = asm('path', root, { title: "Jalur sebuah RUU", sub: "komite, sidang paripurna, kamar lainnya, presiden" });
    for (let s = 0; s < 3; s++) { const a0 = X[s] + COLS[s] * STEP / 2 + 0.35, a1 = X[s + 1] - COLS[s + 1] * STEP / 2 - 0.35, a = arrow(ar, 'ink', { r: 0.03, head: 0.22, headR: 0.1, name: "Tahap berikutnya", tone: 'lo' }); setArrow(a, V(a0, 0.05, 0), V(a1 - a0, 0, 0)); }
    let u = 0;
    labels.push(...M.BILLS.map((b, s) => mark(`${b.short}<br>${b.n.toLocaleString('en-US')}`, () => V(X[s], 0, DEEP * STEP / 2 + 1.3))),
      mark("satu balok = 100 RUU", () => V(ST.bill - 7.2, 5.3, 0), 'board'),
      live(() => V(X[3], 1.4, 0), () => `${(100 * M.lawShare).toFixed(1)}%`, "vec red"));
    const tmp = V();
    ups.push(s => {
      u = M.uOf(s, 'bill');
      const sink = smooth(M.SINK[0], M.SINK[1], u);
      stages.forEach((st, k) => {
        const [a, b] = M.STAGE[k], fly = k ? 0.05 : 0.025;
        st.sw.begin();
        for (let j = 0; j < st.n; j++) {
          const t0 = a + (b - a - fly) * j / Math.max(st.n - 1, 1), v = smooth(t0, t0 + fly, u);
          if (u < t0) continue;
          const to = st.slot(j);
          if (k === 0) tmp.set(to.x, to.y + 3 * (1 - v), to.z);
          else { const from = stages[k - 1].slot(Math.min(j, stages[k - 1].n - 1)); tmp.lerpVectors(from, to, v); tmp.y += 2.2 * Math.sin(Math.PI * v); }
          st.sw.put(tmp.x, tmp.y - sink * (to.y + CUBE), tmp.z, CUBE * (1 - sink));
        }
        st.sw.end();
      });
    });
  }

  // ---------- 2.2 the power of the purse: federal outlays as plates of $100 billion; the discretionary stack rebuilt each year ----------
  {
    const PH = 0.1, PW = 1.7, X = { mandatory: ST.budget - 3.4, discretionary: ST.budget, interest: ST.budget + 3.4 };
    const info = { mandatory: ["Belanja wajib", "ditetapkan oleh undang-undang yang ada: Social Security, Medicare, Medicaid", 'blue'], discretionary: ["Belanja diskresioner", "ditetapkan setiap tahun dalam RUU alokasi anggaran", 'red'], interest: ["Bunga neto", "atas utang federal", 'dark'] };
    const keys = { mandatory: 'mand', discretionary: 'disc', interest: 'interest' };
    const towers = Object.fromEntries(Object.entries(X).map(([k, x]) => {
      const g = asm(keys[k], root, { title: info[k][0], sub: info[k][1] });
      floor(g, PW + 0.5, PW + 0.5, x, 0);
      return [k, { x, n: M.PLATES_N[k], sw: swarm(g, unit, M.PLATES_N[k], { pal: info[k][2], tone: 'lo', name: info[k][0] }) }];
    }));
    let u = 0, nd = 0;
    labels.push(...Object.entries(X).map(([k, x]) => mark(`${k === 'interest' ? "bunga neto" : k}<br>$${M.OUTLAYS[k].toFixed(k === 'interest' ? 2 : 1)} triliun · ${(100 * M.share(k)).toFixed(0)}%`, () => V(x, 0, PW / 2 + 1.15))),
      mark(`pengeluaran federal, tahun anggaran 2024: $${M.OUTLAYS.total} triliun`, () => V(ST.budget - 4.4, 5.3, 0), 'board'),
      mark("satu piring = $100 miliar", () => V(ST.budget - 4.4, 4.75, 0)),
      live(() => V(X.discretionary + 1.25, Math.max(nd, 1) * PH + 0.1, 0), () => nd ? `${nd} of ${M.PLATES_N.discretionary}` : '', "vec red"));
    ups.push(s => {
      u = M.uOf(s, 'budget');
      const lift = smooth(0.86, 0.97, u);
      for (const [k, T] of Object.entries(towers)) {
        T.sw.begin(); nd = 0;
        for (let j = 0; j < T.n; j++) {
          let y = PH / 2 + j * PH, sc = 1;
          if (k === 'discretionary') {
            const t0 = 0.05 + 0.6 * j / T.n, v = smooth(t0, t0 + 0.05, u);
            if (u < t0) continue;
            if (v > 0.99) nd = j + 1;
            y += 2.5 * (1 - v) + 3 * lift; sc = 1 - lift;
          }
          T.sw.put(T.x, y, 0, PW * sc, Q0, PH * 0.82 * sc, PW * sc);
        }
        T.sw.end();
      }
    });
  }

  // ---------- 2.3 the same 50 voters, different lines: cracking and packing; unequal, equal and racial districts ----------
  {
    const CS = 0.92, cx = c => ST.dist + (c - (M.GRID.cols - 1) / 2) * CS, cz = r => (r - (M.GRID.rows - 1) / 2) * CS;
    const vg = asm('voters', root, { title: "Para pemilih", sub: "50 pemilih, lima kursi (hipotetis)" });
    const body = new THREE.CapsuleGeometry(0.12, 0.26, 4, 10), head = new THREE.SphereGeometry(0.11, 14, 10);
    const VW = { red: [swarm(vg, body, 50, { pal: 'red', tone: 'mid', name: "Pemilih" }), swarm(vg, head, 50, { pal: 'red', tone: 'mid', name: "Pemilih" })],
      blue: [swarm(vg, body, 50, { pal: 'blue', tone: 'mid', name: "Pemilih" }), swarm(vg, head, 50, { pal: 'blue', tone: 'mid', name: "Pemilih" })],
      paper: [swarm(vg, body, 50, { pal: 'paper', tone: 'mid', name: "Pemilih" }), swarm(vg, head, 50, { pal: 'paper', tone: 'mid', name: "Pemilih" })] };
    const sg = asm('seats', root, { title: "Daerah pemilihan", sub: "dasar tiap distrik: siapa yang memenangkannya, atau berapa bobot tiap suara" });
    const TW = { red: swarm(sg, flat, 50, { pal: 'red', tone: 'faint', name: "Daerah pemilihan yang dimenangkan merah", opacity: 0.55 }), blue: swarm(sg, flat, 50, { pal: 'blue', tone: 'faint', name: "Daerah pemilihan yang dimenangkan biru", opacity: 0.55 }), base: swarm(sg, flat, 50, { pal: 'base', tone: 'lo', name: "Daerah pemilihan" }) };
    const lg = asm('lines', root, { title: "Batas daerah pemilihan", sub: "ditetapkan oleh negara bagian setelah setiap sensus" });
    // the outer border stands; each plan's inner walls rise and sink
    const W = M.GRID.cols * CS, D = M.GRID.rows * CS;
    for (const [x, z, w, d] of [[ST.dist, -D / 2, W + 0.08, 0.08], [ST.dist, D / 2, W + 0.08, 0.08], [ST.dist - W / 2, 0, 0.08, D], [ST.dist + W / 2, 0, 0.08, D]]) part(lg, box(w, 0.36, d, 0.02), { pal: 'dark', tone: 'mid', name: "Batas negara bagian", pos: [x, 0.18, z] });
    floor(lg, W + 0.8, D + 0.8, ST.dist, 0);
    const walls = M.PLANS.map(P => {
      const segs = [];
      M.CELLS.forEach(({ r, c }, i) => {
        if (c < M.GRID.cols - 1 && P.d[i] !== P.d[i + 1]) segs.push({ x: cx(c) + CS / 2, z: cz(r), along: 'z', a: i, b: i + 1 });
        if (r < M.GRID.rows - 1 && P.d[i] !== P.d[i + M.GRID.cols]) segs.push({ x: cx(c), z: cz(r) + CS / 2, along: 'x', a: i, b: i + M.GRID.cols });
      });
      return { segs, sw: swarm(lg, unit, segs.length, { pal: 'dark', tone: 'hi', name: "Batas daerah pemilihan" }) };
    });
    let at = M.distAt(0, 0), set = 0;
    const heightOf = (p, i) => set ? 0.06 + 0.2 * M.weight(p, M.PLANS[p].d[i]) : 0.1;
    const centre = (p, k) => { const ids = M.CELLS.map((_, i) => i).filter(i => M.PLANS[p].d[i] === k); const x = ids.reduce((a, i) => a + cx(M.CELLS[i].c), 0) / ids.length, z = ids.reduce((a, i) => a + cz(M.CELLS[i].r), 0) / ids.length; return V(x, 1.9, z); };
    const shown = () => at.v < 0.5 ? at.p : at.q;
    labels.push(live(() => V(ST.dist - W / 2, 1.6, -D / 2 - 0.4), () => M.PLANS[shown()].name, 'board'),
      ...[0, 1, 2, 3, 4].map(k => live(() => { const p = shown(); return centre(p, k).add(V(0, set ? 0.2 * M.weight(p, k) : 0, 0)); },
        () => { const p = shown(), g = M.DISTRICTS[p][k]; return set ? (p === 5 ? `${g.red} of ${g.size}` : `${g.size}`) : `${g.red}–${g.size - g.red}`; }, "vec grey")));
    ups.push((s, look) => {
      set = (look.legal || 0) > 0.5 ? 1 : 0;
      at = M.distAt(M.uOf(s, 'dist'), set);
      const { p, q, v } = at, now = v < 0.5 ? p : q, mk = set ? M.MINOR : M.RED;
      for (const T of Object.values(TW)) T.begin();
      for (const sw of Object.values(VW)) sw.forEach(m => m.begin());
      M.CELLS.forEach(({ r, c }, i) => {
        const h = lerp(heightOf(p, i), heightOf(q, i), v), x = cx(c), z = cz(r);
        const g = M.DISTRICTS[now][M.PLANS[now].d[i]], won = g.red * 2 > g.size;
        (set ? (won ? TW.red : TW.base) : (won ? TW.red : TW.blue)).put(x, h / 2, z, CS * 0.94, Q0, h, CS * 0.94);
        const pal = mk[i] ? 'red' : set ? 'paper' : 'blue';
        VW[pal][0].put(x, h + 0.25, z, 1); VW[pal][1].put(x, h + 0.55, z, 1);
      });
      for (const T of Object.values(TW)) T.end();
      for (const sw of Object.values(VW)) sw.forEach(m => m.end());
      walls.forEach((w, k) => {
        const a = k === p ? 1 - smooth(0, 0.5, v) : k === q ? smooth(0.5, 1, v) : 0;
        w.sw.begin();
        if (a > 0.001) for (const sg2 of w.segs) {
          const base = Math.max(lerp(heightOf(p, sg2.a), heightOf(q, sg2.a), v), lerp(heightOf(p, sg2.b), heightOf(q, sg2.b), v)), hh = (base + 0.32) * a;
          w.sw.put(sg2.x, hh / 2, sg2.z, sg2.along === 'x' ? CS + 0.05 : 0.06, Q0, hh, sg2.along === 'x' ? 0.06 : CS + 0.05);
        }
        w.sw.end();
      });
    });
  }

  // ---------- 2.4 the bill on the president's desk: sign, veto, ten days in session, a pocket veto ----------
  {
    const cg = asm('congress', root, { title: "Kongres", sub: "sedang bersidang, atau ditunda" });
    const capitol = new THREE.Group(); cg.add(capitol);
    part(capitol, box(2.6, 1.3, 1.6, 0.04), { pal: 'paper', tone: 'mid', name: "Kongres", pos: [0, 0.65, 0] });
    part(capitol, new THREE.SphereGeometry(0.6, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Kongres", pos: [0, 1.3, 0] });
    capitol.position.set(ST.desk - 6, 0, 0);
    floor(cg, 3.4, 2.4, ST.desk - 6, 0);
    const dg = asm('desk', root, { title: "Presiden", sub: "sepuluh hari (tidak termasuk hari Minggu) untuk menindaklanjuti sebuah RUU" });
    part(dg, box(2.4, 0.9, 1.3, 0.04), { pal: 'paper', tone: 'mid', name: "Meja Resolute", pos: [ST.desk, 0.45, 0] });
    floor(dg, 3.2, 2.2, ST.desk, 0);
    const cal = asm('calendar', root, { title: "Sepuluh hari", sub: "tidak termasuk hari Minggu, setelah RUU diserahkan" });
    part(cal, box(4.3, 0.75, 0.06, 0.02), { pal: 'board', tone: 'faint', name: "Kalender", pos: [ST.desk, 2.45, -0.9] });
    const days = Array.from({ length: M.DESK.days }, (_, i) => { const m = part(cal, box(0.34, 0.42, 0.08, 0.03), { pal: 'paper', tone: 'mid', name: `Hari ${i + 1}`, pos: [ST.desk - 1.89 + i * 0.42, 2.45, -0.84] }); m.userData.home = null; return m; });
    const lw = asm('lawpile', root, { title: "Undang-undang", sub: "diundangkan: dicetak sebagai undang-undang publik" });
    part(lw, box(1.5, 0.7, 1.1, 0.04), { pal: 'base', tone: 'mid', name: "Buku undang-undang", pos: [ST.desk + 6, 0.35, 0] });
    floor(lw, 2.2, 1.8, ST.desk + 6, 0);
    const bg = asm('dbill', root, { title: "RUU", sub: "disahkan oleh kedua kamar dengan kata-kata yang sama" });
    const bill = part(bg, box(0.8, 0.06, 1.0, 0.02), { pal: 'red', tone: 'hi', name: "RUU" }); bill.userData.home = null;
    const stamp = part(bg, cyl(0.16, 0.5, 24), { pal: 'ink', tone: 'hi', name: "Pena atau stempel veto" }); stamp.userData.home = null;
    const arrows = asm('returns', root, { title: "Ke mana RUU itu pergi", sub: "lanjut ke kumpulan undang-undang, atau kembali ke Kongres" });
    const toLaw = arrow(arrows, 'ink', { r: 0.025, head: 0.2, headR: 0.09, name: "Menjadi undang-undang", tone: 'lo' }); setArrow(toLaw, V(ST.desk + 1.5, 0.08, 1.0), V(3.6, 0, 0));
    const back = arrow(arrows, 'ink', { r: 0.025, head: 0.2, headR: 0.09, name: "Dikembalikan", tone: 'lo' }); setArrow(back, V(ST.desk - 1.5, 0.08, 1.0), V(-2.8, 0, 0));
    let d = M.deskAt(0), day = 0;
    const DESK = V(ST.desk, 0.95, 0), CON = V(ST.desk - 6 + 1.45, 0.9, 0.3), LAW = V(ST.desk + 6, 0.75, 0);
    labels.push(mark("Kongres", () => V(ST.desk - 6, 0, 1.55)), mark('president', () => V(ST.desk, 0, 1.4)), mark('law', () => V(ST.desk + 6, 0, 1.25)),
      live(() => V(ST.desk - 2.3, 3.4, -0.9), () => M.CASES[d.k].name, 'board'),
      live(() => V(ST.desk + 2.55, 2.45, -0.9), () => day ? `day ${day}` : '', "vec red"),
      live(() => d.k === 3 && d.v > 0.22 ? V(ST.desk - 6, 0.7, 1.4) : null, () => 'adjourned', "vec grey"),
      live(() => (d.k === 1 && d.v > 0.3 && d.v < 0.95) ? V(ST.desk - 0.2, 1.6, 0.6) : null, () => 'veto', "vec red"));
    ups.push(s => {
      d = M.deskAt(M.uOf(s, 'desk'));
      const { k, v } = d;
      // Congress sinks when it adjourns, and rises again
      capitol.position.y = k === 3 ? -1.0 * smooth(0.1, 0.22, v) * (1 - smooth(0.9, 1, v)) : 0;
      // the bill comes from Congress to the desk
      const arrive = smooth(0.02, 0.18, v), gone = smooth(0.94, 0.99, v);
      T1.lerpVectors(CON, DESK, arrive); T1.y += 1.6 * Math.sin(Math.PI * arrive);
      let sc = 1 - gone;
      if (k === 0 || k === 2) { const w = k === 0 ? smooth(0.42, 0.62, v) : smooth(0.74, 0.9, v); T2.lerpVectors(DESK, LAW, w); T2.y += 1.4 * Math.sin(Math.PI * w); T1.lerp(T2, w > 0 ? 1 : 0); }
      if (k === 1) { const w = smooth(0.42, 0.66, v); T2.lerpVectors(DESK, CON, w); T2.y += 1.4 * Math.sin(Math.PI * w); if (w > 0) T1.copy(T2); }
      if (k === 3) { const w = smooth(0.74, 0.9, v); T1.y -= 1.2 * w; sc *= 1 - w; }
      bill.position.copy(T1); bill.scale.setScalar(Math.max(sc, 0.001)); bill.visible = sc > 0.01;
      // the pen (sign) or the stamp (veto) comes down on the bill
      const st = (k === 0 || k === 1) ? smooth(0.2, 0.28, v) * (1 - smooth(0.32, 0.4, v)) : 0;
      stamp.visible = st > 0.01; stamp.position.set(DESK.x, DESK.y + 0.3 + 0.9 * (1 - st), DESK.z); stamp.material = shadeMat(k === 1 ? 'red' : 'ink');
      // the ten days run only when the president does nothing
      day = (k >= 2) ? Math.min(M.DESK.days, Math.floor(smooth(0.2, 0.7, v) * M.DESK.days + 1e-6)) : 0;
      if (gone > 0.5) day = 0;
      days.forEach((m, i) => { m.material = shadeMat(i < day ? (k === 3 ? 'dark' : 'red') : 'paper'); });
      toLaw.visible = k === 0 || k === 2; back.visible = k === 1;
    });
  }

  // ---------- 2.6 the president's routes: a treaty through the Senate's two-thirds, or straight to force ----------
  {
    const X0 = ST.routes - 6.4, X1 = ST.routes + 6.2, Z = [-2.2, 0, 2.2];
    const pg = asm('pres', root, { title: "Presiden", sub: "Pasal II: kekuasaan eksekutif" });
    part(pg, box(1.6, 1.0, 6.0, 0.05), { pal: 'paper', tone: 'mid', name: "Presiden", pos: [X0, 0.5, 0] });
    const tg = asm('treaty', root, { title: "Sebuah perjanjian", sub: `memerlukan dua pertiga Senat yang hadir: ${M.TREATY} dari 100` });
    path(tg, [V(X0 + 0.9, 0.06, Z[0]), V(X1 - 0.8, 0.06, Z[0])], { r: 0.04, name: "Jalur perjanjian" });
    for (const z of [Z[0] - 0.75, Z[0] + 0.75]) part(tg, box(0.24, 1.5, 0.24, 0.03), { pal: 'paper', tone: 'mid', name: "Tiang gerbang", pos: [ST.routes - 0.4, 0.75, z] });
    const arm = part(tg, box(0.18, 0.18, 1.7, 0.03), { pal: 'ink', tone: 'hi', name: "Gerbang Senat" }); arm.userData.home = null;
    const gauge = part(tg, unit, { pal: 'red', tone: 'mid', name: "Senator yang memberikan persetujuan" }); gauge.userData.home = null;
    part(tg, box(0.5, 2.2, 0.06, 0.02), { pal: 'board', tone: 'faint', name: "Hasil penghitungan suara Senat", pos: [ST.routes + 0.7, 1.1, Z[0] - 0.7] });
    const need = part(tg, flat, { pal: 'ink', tone: 'hi', name: "Dua pertiga", pos: [ST.routes + 0.7, 2.2 * M.TREATY / 100, Z[0] - 0.62] }); need.scale.set(0.6, 0.035, 0.1);
    const tok0 = dot(tg, { r: 0.24, pal: 'paper', name: "Perjanjian" }); tok0.userData.home = null;
    const dg = asm('direct', root, { title: "Perjanjian eksekutif dan perintah eksekutif", sub: "tanpa pemungutan suara Kongres" });
    for (const z of [Z[1], Z[2]]) path(dg, [V(X0 + 0.9, 0.06, z), V(X1 - 0.8, 0.06, z)], { r: 0.04, pal: 'red', tone: 'lo', name: z === Z[1] ? "Jalur perjanjian eksekutif" : "Jalur perintah eksekutif" });
    const toks = [0, 1, 2, 3].map(() => { const m = dot(dg, { r: 0.24, pal: 'red', name: "Perjanjian atau perintah" }); m.userData.home = null; return m; });
    const eg = asm('ends', root, { title: "Berlaku", sub: "mengikat di dalam maupun luar negeri" });
    for (const z of Z) part(eg, box(1.2, 1.0, 1.4, 0.04), { pal: 'base', tone: 'mid', name: "Berlaku", pos: [X1, 0.5, z] });
    floor(eg, 15.2, 7.4, ST.routes, 0);
    let u = 0, yeas = 0;
    labels.push(mark('treaty', () => V(X0 + 2.6, 0.0, Z[0] - 0.6)), mark("perjanjian eksekutif", () => V(X0 + 3.4, 0.0, Z[1] - 0.6)), mark("perintah eksekutif", () => V(X0 + 3.1, 0.0, Z[2] - 0.6)),
      mark("Senat: dua pertiga", () => V(ST.routes + 0.7, 2.75, Z[0] - 0.7)),
      live(() => V(ST.routes + 1.35, 0.15 + 2.2 * Math.max(yeas, 4) / 100, Z[0] - 0.7), () => yeas ? `${yeas}` : '', 'tick'),
      mark('president', () => V(X0, 0, 3.6)), mark("berlaku", () => V(X1, 0, 3.6)));
    ups.push(s => {
      u = M.uOf(s, 'routes');
      // the treaty waits at the gate while the senators' consent mounts, then goes through
      const reach = smooth(0.02, 0.16, u), vote = smooth(0.2, 0.6, u), open = smooth(0.6, 0.66, u) * (1 - smooth(0.92, 0.99, u)), on = smooth(0.66, 0.9, u);
      yeas = Math.round(M.TREATY * vote) * (u < 0.92 ? 1 : 0);
      tok0.position.set(lerp(lerp(X0 + 1.1, ST.routes - 1.0, reach), X1 - 0.9, on), 0.3, Z[0]); tok0.visible = u < 0.93;
      arm.position.set(ST.routes - 0.4, 0.5 + 0.8 * open, Z[0]); arm.rotation.x = -1.3 * open;
      const gh = Math.max(2.2 * yeas / 100, 0.001); gauge.scale.set(0.3, gh, 0.08); gauge.position.set(ST.routes + 0.7, gh / 2, Z[0] - 0.62); gauge.visible = yeas > 0;
      // agreements and orders go straight through, twice each run
      toks.forEach((m, i) => { const w = M.frac(u * 2 + (i % 2) * 0.5 + (i >> 1) * 0.25); const v = smooth(0, 0.42, w); m.position.set(lerp(X0 + 1.1, X1 - 0.9, v), 0.3, Z[1 + (i >> 1)]); m.visible = w < 0.46; });
    });
  }

  // ---------- 2.7 going public: the president's words spread through the public, which presses Congress ----------
  {
    const PX = ST.pulpit - 5.6, CXg = ST.pulpit + 6.0;
    const pg = asm('podium', root, { title: "Mimbar kepresidenan (bully pulpit)", sub: "presiden berbicara langsung kepada publik" });
    part(pg, box(1.0, 1.3, 0.8, 0.04), { pal: 'paper', tone: 'mid', name: "Podium", pos: [PX, 0.65, 0] });
    part(pg, new THREE.CapsuleGeometry(0.22, 0.5, 4, 12), { pal: 'ink', tone: 'mid', name: "Presiden", pos: [PX - 0.1, 1.75, -0.2] });
    const wg = asm('waves', root, { title: "Pesan", sub: "pidato, sambutan, unggahan" });
    const RN = 72, ring = liveTube(RN, 0.05, 6), ringM = part(wg, ring, { pal: 'red', tone: 'hi', name: "Pesan" }); ringM.userData.home = null;
    const pts = Array.from({ length: RN + 1 }, () => V());
    // the crowd: a fan of people between the podium and Congress, seeded
    let sd = 1912; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const crowd = Array.from({ length: M.PUBLIC.n }, () => { const a = (rnd() - 0.5) * 1.5, r = 2.6 + 6.4 * Math.sqrt(rnd()); return { x: PX + r * Math.cos(a), z: r * Math.sin(a) * 0.62, r }; }).filter(p => p.x < CXg - 1.4);
    const cg = asm('public', root, { title: "Publik", sub: "mendengar, lalu menekan wakil-wakilnya" });
    const capsule = new THREE.CapsuleGeometry(0.1, 0.22, 4, 10), head = new THREE.SphereGeometry(0.09, 14, 10);
    const CR = { paper: [swarm(cg, capsule, crowd.length, { pal: 'paper', tone: 'mid', name: "Warga" }), swarm(cg, head, crowd.length, { pal: 'paper', tone: 'mid', name: "Warga" })], red: [swarm(cg, capsule, crowd.length, { pal: 'red', tone: 'mid', name: "Warga yang sudah mendengar" }), swarm(cg, head, crowd.length, { pal: 'red', tone: 'mid', name: "Warga yang sudah mendengar" })] };
    floor(cg, 14.8, 7, ST.pulpit, 0);
    const kg = asm('congress2', root, { title: "Kongres", sub: "anggota Kongres mendengar dari konstituen mereka" });
    part(kg, box(1.6, 1.2, 3.2, 0.04), { pal: 'paper', tone: 'mid', name: "Kongres", pos: [CXg, 0.6, 0] });
    part(kg, new THREE.SphereGeometry(0.55, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Kongres", pos: [CXg, 1.2, 0] });
    const press = Array.from({ length: 10 }, () => { const m = dot(kg, { r: 0.1, pal: 'red', name: "Telepon dan surat" }); m.userData.home = null; return m; });
    let u = 0, heard = 0;
    labels.push(mark('president', () => V(PX, 0, 1.1)), mark("publik", () => V(ST.pulpit, 0, 3.0)), mark("Kongres", () => V(CXg, 0, 2.2)),
      live(() => V(PX + 0.6, 2.6, 0), () => heard ? `${heard} dari ${crowd.length} tercapai` : '', "vec red"));
    ups.push(s => {
      u = M.uOf(s, 'pulpit');
      const R = 0.7 + 9.0 * smooth(M.PUBLIC.ring[0], M.PUBLIC.ring[1], u), fade = 1 - smooth(0.88, 0.98, u);
      for (let i = 0; i <= RN; i++) { const a = -0.9 + 1.8 * i / RN; pts[i].set(PX + R * Math.cos(a), 0.12, R * Math.sin(a) * 0.62); }
      ring.update(pts); ringM.visible = u > M.PUBLIC.ring[0] && u < M.PUBLIC.ring[1] + 0.03;
      for (const w of [...CR.paper, ...CR.red]) w.begin(); heard = 0;
      crowd.forEach(p => { const on = u < M.PUBLIC.ring[1] + 0.5 && R > p.r && fade > 0.5; if (on) heard++; const y = 0.22 + (on ? 0.06 * Math.sin(TAU * (u * 5 + p.r)) ** 2 : 0), w = on ? CR.red : CR.paper; w[0].put(p.x, y, p.z, 1); w[1].put(p.x, y + 0.29, p.z, 1); });
      for (const w of [...CR.paper, ...CR.red]) w.end();
      if (fade < 0.5) heard = 0;
      press.forEach((m, i) => { const w = M.frac(u * 4 + i / 10); const src = crowd[(i * 7) % crowd.length]; const on = u > 0.5 && u < 0.88; m.visible = on; T1.set(src.x, 0.4, src.z); T2.set(CXg - 0.85, 0.7, src.z * 0.3); m.position.lerpVectors(T1, T2, w); m.position.y += 0.8 * Math.sin(Math.PI * w); });
    });
  }

  // ---------- 2.8 judicial review: each act measured against the Constitution; one does not fit ----------
  {
    const gg = asm('gauge', root, { title: "Konstitusi", sub: "hukum dasar yang harus dipenuhi setiap tindakan" });
    const GX = ST.review, OW = 1.7, OH = 1.75;
    part(gg, box(0.3, OH + 0.4, 1.6, 0.03), { pal: 'paper', tone: 'hi', name: "Konstitusi", pos: [GX, (OH + 0.4) / 2, -OW / 2 - 0.15] });
    part(gg, box(0.3, OH + 0.4, 1.6, 0.03), { pal: 'paper', tone: 'hi', name: "Konstitusi", pos: [GX, (OH + 0.4) / 2, OW / 2 + 0.15] });
    part(gg, box(0.5, 0.4, OW + 0.9, 0.03), { pal: 'paper', tone: 'hi', name: "Konstitusi", pos: [GX, OH + 0.2, 0] });
    const bg = asm('belt', root, { title: "Undang-undang", sub: "undang-undang Kongres, dan juga undang-undang negara bagian" });
    floor(bg, 13.5, 2.6, ST.review, 0);
    const lg = asm('laws', root, { title: "Tindakan yang ditinjau", sub: "satu melampaui batas Konstitusi: batal" });
    const blocks = M.LAWS.map(L => { const m = part(lg, box(1.3, L.fits ? 1.3 : 2.4, 1.1, 0.05), { pal: L.fits ? 'paper' : 'red', tone: 'mid', name: L.fits ? "Sebuah tindakan" : "Judiciary Act of 1789, §13" }); m.userData.home = null; return m; });
    let r = M.reviewAt(0);
    labels.push(mark("Konstitusi", () => V(GX, OH + 1.1, 0)),
      live(() => { const L = M.LAWS[r.k]; return L.fits ? null : blocks[r.k].position.clone().add(V(0, 1.6, 0)); }, () => r.v > 0.62 ? 'void' : '§13', "vec red"),
      mark("undang-undang masuk", () => V(ST.review - 5.5, 0, 1.6)), mark("berlaku", () => V(ST.review + 5.5, 0, 1.6)));
    ups.push(s => {
      r = M.reviewAt(M.uOf(s, 'review'));
      blocks.forEach((m, i) => {
        const L = M.LAWS[i], h = L.fits ? 1.3 : 2.4;
        m.visible = i === r.k; if (!m.visible) return;
        const v = r.v, come = smooth(0.04, 0.5, v);
        let x = lerp(ST.review - 6.2, GX - 1.0, come), y = h / 2, rot = 0, sc = 1;
        if (L.fits) { x = lerp(x, ST.review + 5.6, smooth(0.52, 0.9, v)); sc = 1 - smooth(0.9, 0.99, v); }
        else { const tip = smooth(0.6, 0.82, v); rot = tip * Math.PI / 2; x -= tip * (h / 2 - 0.65); y = lerp(h / 2, 0.65, tip); sc = 1 - smooth(0.9, 0.99, v); }
        m.position.set(x, y * sc, 0); m.rotation.set(0, 0, rot); m.scale.setScalar(Math.max(sc, 0.001));
      });
    });
  }

  // ---------- 2.9–2.10 the federal courts: 94 district courts, 13 courts of appeals, the Supreme Court; a case climbs ----------
  {
    const CX = ST.courts;
    const dg = asm('district', root, { title: `${M.COURTS.district} pengadilan distrik`, sub: "pengadilan tingkat pertama: yurisdiksi asli atas perkara federal" });
    part(dg, box(10.6, 0.3, 4.6, 0.03), { pal: 'base', tone: 'faint', name: "Tingkat distrik", pos: [CX, 0.15, 0] });
    const dpos = Array.from({ length: M.COURTS.district }, (_, i) => V(CX + ((i % 24) - 11.5) * 0.42, 0.3 + 0.15, 0.85 + Math.floor(i / 24) * 0.42));
    const dsw = swarm(dg, unit, M.COURTS.district, { pal: 'paper', tone: 'mid', name: "Pengadilan distrik" });
    dsw.begin(); dpos.forEach(p => dsw.put(p.x, p.y, p.z, 0.3)); dsw.end();
    const ag = asm('appeals', root, { title: `${M.COURTS.appeals} pengadilan banding`, sub: `${M.COURTS.regional} sirkuit regional dan Federal Circuit` });
    part(ag, box(7.2, 0.3, 2.4, 0.03), { pal: 'base', tone: 'faint', name: "Tingkat banding", pos: [CX, 0.45, -1.0] });
    const apos = Array.from({ length: M.COURTS.appeals }, (_, i) => V(CX + (i - 6) * 0.52, 0.6 + 0.2, -0.35));
    apos.forEach((p, i) => part(ag, box(0.4, 0.4, 0.4, 0.04), { pal: 'paper', tone: 'mid', name: i === 12 ? "Pengadilan Banding Federal" : `Sirkuit ${i + 1}`, pos: p.toArray() }));
    const jg = asm('justices', root, { title: "Mahkamah Agung", sub: "sembilan hakim agung; empat suara mengabulkan peninjauan; mayoritas memutuskan" });
    part(jg, box(3.8, 0.3, 1.4, 0.03), { pal: 'base', tone: 'faint', name: "Mahkamah Agung", pos: [CX, 0.75, -1.5] });
    const jpos = Array.from({ length: M.COURTS.justices }, (_, i) => { const a = Math.PI * (0.15 + 0.7 * i / 8); return V(CX - 1.5 * Math.cos(a), 0.9, -1.35 - 0.55 * Math.sin(a)); });
    const just = jpos.map((p, i) => { const m = part(jg, cyl(0.15, 0.55, 24), { pal: 'paper', tone: 'mid', name: i === 4 ? "Ketua Mahkamah Agung" : "Seorang hakim agung" }); m.position.copy(p).add(V(0, 0.275, 0)); m.userData.home = null; return m; });
    const cg = asm('case', root, { title: "Sebuah perkara", sub: "diadili, banding, lalu petisi certiorari" });
    const tok = dot(cg, { r: 0.2, pal: 'red', name: "Perkara" }); tok.userData.home = null;
    const D0 = dpos[58].clone().add(V(0, 0.35, 0)), A0 = apos[3].clone().add(V(0, 0.4, 0)), S0 = V(CX, 1.55, -1.0);
    let u = 0, phase = '';
    labels.push(mark(`${M.COURTS.district} pengadilan distrik`, () => V(CX, 0, 2.75)), mark(`${M.COURTS.appeals} pengadilan banding`, () => V(CX + 4.3, 0.75, -0.35)), mark("Mahkamah Agung", () => V(CX, 2.05, -1.9)),
      live(() => V(CX - 5.3, 2.4, -1.5), () => phase, 'board'));
    const ord = [4, 0, 8, 2, 6, 1, 7, 3, 5];       // the order the justices vote in, the chief first (an illustration)
    ups.push(s => {
      u = M.uOf(s, 'courts');
      const C = M.CASE, a = smooth(...C.rise1, u), b = smooth(...C.rise2, u), out = smooth(...C.reset, u);
      T1.lerpVectors(D0, A0, a); T1.y += 1.3 * Math.sin(Math.PI * a);
      if (b > 0) { T1.lerpVectors(A0, S0, b); T1.y += 1.2 * Math.sin(Math.PI * b); }
      tok.position.copy(T1); tok.scale.setScalar(Math.max(1 - out, 0.001));
      const cert = smooth(...C.cert, u) * M.COURTS.cert, vote = smooth(...C.vote, u) * M.COURTS.justices;
      phase = u < C.rise1[1] ? "persidangan di pengadilan distrik" : u < C.rise2[0] + 0.02 ? "banding ke pengadilan sirkuit" : u < C.cert[0] ? "permohonan certiorari" : u < C.vote[0] ? `cert: ${Math.min(Math.floor(cert + 1e-6), 4)} dari 4 suara untuk menyidangkannya` : u < C.reset[0] ? `putusan: ${Math.min(Math.floor(vote + 1e-6), 6)}–${Math.max(Math.floor(vote + 1e-6) - 6, 0)}` : '';
      just.forEach((m, i) => {
        const r = ord.indexOf(i);
        let pal = 'paper', lift = 0;
        if (u < C.vote[0] && r < Math.floor(cert + 1e-6)) { pal = 'red'; lift = 0.2; }
        if (u >= C.vote[0] && u < C.reset[0] && r < Math.floor(vote + 1e-6)) { pal = r < M.DECISION.majority ? 'red' : 'blue'; lift = 0.2; }
        m.material = shadeMat(pal); m.position.y = 0.9 + 0.275 + lift;
      });
    });
  }

  // ---------- 2.12 an iron triangle: committee, agency and interest group trading what each needs ----------
  {
    const P = { com: V(ST.tri, 0, -2.8), age: V(ST.tri - 4.0, 0, 2.0), grp: V(ST.tri + 4.0, 0, 2.0) };
    const cg = asm('committee', root, { title: "Sebuah komite Kongres", sub: "menulis undang-undang dan anggaran untuk bidang kebijakannya" });
    part(cg, box(2.4, 1.0, 1.4, 0.04), { pal: 'paper', tone: 'mid', name: "Komite", pos: [P.com.x, 0.5, P.com.z] });
    const ag = asm('agency', root, { title: "Sebuah lembaga birokrasi", sub: "melaksanakan dan mengatur" });
    part(ag, box(1.6, 1.8, 1.6, 0.04), { pal: 'paper', tone: 'mid', name: "Lembaga", pos: [P.age.x, 0.9, P.age.z] });
    const ig = asm('group', root, { title: "Sebuah kelompok kepentingan", sub: "industri atau anggota yang terkena dampak kebijakan" });
    part(ig, cyl(0.85, 1.3, 40), { pal: 'paper', tone: 'mid', name: "Kelompok kepentingan", pos: [P.grp.x, 0.65, P.grp.z] });
    const fg = asm('flows', root, { title: "Arus", sub: "tiap pihak memberi pihak lain sesuatu yang mereka butuhkan" });
    // each edge carries two lanes, one each way; red one way round the triangle, blue the other
    const FL = [['com', 'age', "pendanaan dan kewenangan"], ['age', 'com', "informasi, kesaksian"], ['age', 'grp', "aturan yang menguntungkan"], ['grp', 'age', "dukungan, keahlian"], ['grp', 'com', "dukungan kampanye"], ['com', 'grp', "undang-undang yang bersahabat"]];
    const lanes = FL.map(([a, b], i) => {
      const A = P[a].clone().setY(0.25), B = P[b].clone().setY(0.25), d = B.clone().sub(A), n = V(-d.z, 0, d.x).normalize().multiplyScalar(0.32);
      const pad = d.clone().normalize().multiplyScalar(1.35);
      const a2 = A.add(pad).add(n), b2 = B.sub(pad).add(n);
      const ar = arrow(fg, i % 2 ? 'blue' : 'red', { r: 0.03, head: 0.24, headR: 0.1, name: FL[i][2], tone: 'mid' }); setArrow(ar, a2, b2.clone().sub(a2));
      const toks = [0, 1].map(() => { const m = dot(fg, { r: 0.13, pal: i % 2 ? 'blue' : 'red', name: FL[i][2] }); m.userData.home = null; return m; });
      return { a2, b2, n, toks };
    });
    floor(fg, 11.5, 7.6, ST.tri, 0);
    const ng = asm('network', root, { title: "Sebuah jaringan isu", sub: "pakar, lembaga kajian, jurnalis, advokat: lebih longgar dan lebih luas" });
    const NN = 12, nodes = Array.from({ length: NN }, (_, i) => { const a = TAU * i / NN; return V(ST.tri + 6.2 * Math.cos(a), 0.2, 0.2 + 4.0 * Math.sin(a)); });
    nodes.forEach(p => part(ng, new THREE.SphereGeometry(0.17, 16, 10), { pal: 'dark', tone: 'lo', name: "Anggota jaringan", pos: p.toArray() }));
    lines(ng, nodes.flatMap((p, i) => [p.x, 0.2, p.z, nodes[(i + 1) % NN].x, 0.2, nodes[(i + 1) % NN].z]), COLOR.lo);
    labels.push(mark('committee', () => V(P.com.x, 1.5, P.com.z)), mark('agency', () => V(P.age.x, 2.25, P.age.z)), mark("kelompok kepentingan", () => V(P.grp.x, 1.75, P.grp.z)),
      ...lanes.map((L, i) => mark(FL[i][2], () => L.a2.clone().lerp(L.b2, 0.5).add(L.n.clone().multiplyScalar(1.5)).setY(0.3))));
    ups.push(s => {
      const u = M.uOf(s, 'tri');
      lanes.forEach((L, i) => L.toks.forEach((m, j) => { const w = M.frac(u * 2 + j * 0.5 + i / 12); m.position.lerpVectors(L.a2, L.b2, w).setY(0.42); m.scale.setScalar(Math.max(smooth(0, 0.1, w) * (1 - smooth(0.9, 1, w)), 0.001)); }));
    });
  }

  // ---------- 2.13 rule-making: a statute's broad words become a rule; comments pile in; a court checks it ----------
  {
    const N = 6, XS = Array.from({ length: N }, (_, i) => ST.rules - 7.5 + 3 * i);
    const info = [['statute', 'statute', "Kongres: undang-undang yang mendelegasikan wewenang"], ['draft', 'draft', "Lembaga menyusun rancangan"], ['register', "rancangan aturan", "Rancangan aturan di Federal Register"], ['comments', 'comments', "Siapa pun boleh memberi komentar"], ['final', "aturan final", "Aturan akhir, beserta jawaban lembaga"], ['court2', 'court', "Pengadilan: apakah sesuai dengan undang-undang?"]];
    const st = info.map(([key, short, title], i) => {
      const g = asm(key, root, { title, sub: short });
      part(g, box(1.6, i === 3 ? 0.35 : 1.0, 1.6, 0.04), { pal: i === 5 ? 'paper' : 'paper', tone: 'mid', name: title, pos: [XS[i], i === 3 ? 0.175 : 0.5, 0] });
      if (i === 3) for (const z of [-0.8, 0.8]) part(g, box(1.6, 0.6, 0.08, 0.02), { pal: 'paper', tone: 'mid', name: "Kotak komentar", pos: [XS[i], 0.3, z] });
      return g;
    });
    floor(st[0], 19.5, 3.2, ST.rules, 0);
    const doc = asm('doc', root, { title: "Aturan", sub: "dari kata-kata umum menjadi rincian yang mengikat" });
    const sheet = part(doc, box(0.9, 0.08, 1.1, 0.02), { pal: 'red', tone: 'hi', name: "Aturan" }); sheet.userData.home = null;
    const csw = swarm(st[3], box(1, 1, 1, 0.1), M.COMMENTS, { pal: 'blue', tone: 'mid', name: "Sebuah komentar" });
    const gavel = part(st[5], box(0.3, 0.3, 0.9, 0.04), { pal: 'ink', tone: 'hi', name: "Pengadilan" }); gavel.userData.home = null;
    let sd = 46; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const cpos = Array.from({ length: M.COMMENTS }, (_, i) => V(XS[3] + ((i % 4) - 1.5) * 0.32, 0.45 + Math.floor(i / 8) * 0.22, ((Math.floor(i / 4) % 2) - 0.5) * 0.5 + (rnd() - 0.5) * 0.1));
    const top = i => V(XS[i], i === 3 ? 0.4 + 0.22 * 3 : 1.06, 0);
    let u = 0, step = 0, nc = 0;
    labels.push(...info.map(([, short], i) => mark(short, () => V(XS[i], 0, 1.45))), live(() => step === 3 && nc ? V(XS[3], 2.3, 0) : null, () => `${nc} comments`, "vec blue"));
    ups.push(s => {
      u = M.uOf(s, 'rules');
      const R = M.RULE, out = smooth(0.93, 0.99, u);
      step = 0; for (let i = 0; i < N; i++) if (u >= R[i][0]) step = i;
      // the sheet travels to each station in its step
      const i = step, v = smooth(R[i][0], R[i][1], u);
      if (i === 0) sheet.position.copy(top(0)).add(V(0, 0.8 * (1 - v), 0));
      else { sheet.position.lerpVectors(top(i - 1), top(i), i === 3 ? Math.min(v * 4, 1) : v); sheet.position.y += 1.0 * Math.sin(Math.PI * (i === 3 ? Math.min(v * 4, 1) : v)); }
      sheet.scale.setScalar(Math.max(smooth(R[0][0], R[0][1], u) * (1 - out), 0.001));
      nc = Math.floor(smooth(R[3][0], R[3][1], u) * M.COMMENTS + 1e-6) * (out > 0.5 ? 0 : 1);
      csw.begin(); for (let k = 0; k < nc; k++) csw.put(cpos[k].x, cpos[k].y * (1 - out), cpos[k].z, 0.2); csw.end();
      const g = smooth(R[5][0] + 0.04, R[5][0] + 0.08, u) * (1 - smooth(R[5][0] + 0.1, R[5][1], u));
      gavel.position.set(XS[5] + 0.3, 1.25 + 0.5 * (1 - g), 0);
    });
  }

  // ---------- 2.11, 2.14, 2.15 the branches and their checks: arrows from each to each, tokens running along ----------
  {
    const B = { cong: V(ST.checks - 6.2, 0, 0.2), pres: V(ST.checks + 6.2, 0, 0.2), court: V(ST.checks, 0, -4.4), bur: V(ST.checks, 0, 4.2) };
    const cg = asm('congress3', root, { title: "Kongres", sub: "Pasal I: pembuatan undang-undang, anggaran, pengawasan" });
    part(cg, box(2.4, 1.1, 1.6, 0.04), { pal: 'paper', tone: 'mid', name: "Kongres", pos: [B.cong.x, 0.55, B.cong.z] });
    part(cg, new THREE.SphereGeometry(0.55, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Kongres", pos: [B.cong.x, 1.1, B.cong.z] });
    const pg = asm('president3', root, { title: "Presiden", sub: "Pasal II: melaksanakan undang-undang" });
    part(pg, box(2.0, 1.1, 1.4, 0.04), { pal: 'paper', tone: 'mid', name: "Presiden", pos: [B.pres.x, 0.55, B.pres.z] });
    const jg = asm('courts3', root, { title: "Pengadilan", sub: "Pasal III: memutus perkara" });
    part(jg, box(2.6, 0.25, 1.4, 0.03), { pal: 'paper', tone: 'mid', name: "Pengadilan", pos: [B.court.x, 0.125, B.court.z] });
    for (let i = 0; i < 5; i++) part(jg, cyl(0.1, 0.8, 16), { pal: 'paper', tone: 'mid', name: "Pengadilan", pos: [B.court.x - 1.0 + 0.5 * i, 0.65, B.court.z + 0.45] });
    part(jg, box(2.6, 0.22, 1.4, 0.03), { pal: 'paper', tone: 'mid', name: "Pengadilan", pos: [B.court.x, 1.16, B.court.z] });
    const bg = asm('bureau', root, { title: "Birokrasi", sub: `${M.DEPTS} departemen dan banyak lembaga` });
    for (let i = 0; i < 4; i++) part(bg, box(0.7, 0.7 + 0.25 * (i % 2), 0.9, 0.04), { pal: 'paper', tone: 'mid', name: "Sebuah lembaga", pos: [B.bur.x - 1.2 + 0.8 * i, (0.7 + 0.25 * (i % 2)) / 2, B.bur.z] });
    const A = [
      ['cong', 'pres', 'onpres', "membatalkan veto · memakzulkan · mengonfirmasi · mendanai"], ['pres', 'cong', 'oncong', "veto · agenda"],
      ['pres', 'court', 'oncourt', "menominasikan hakim"], ['cong', 'court', 'oncourt', "mengonfirmasi · memakzulkan · yurisdiksi · mengamendemen"],
      ['court', 'cong', 'oncong', "membatalkan undang-undang"], ['court', 'pres', 'onpres', "menyatakan tindakan aturan melanggar hukum"],
      ['cong', 'bur', 'onbureau', "pengawasan · pendanaan"], ['pres', 'bur', 'onbureau', "mengangkat · memberhentikan · mengarahkan"], ['court', 'bur', 'onbureau', "meninjau aturan"],
    ];
    const meta = { onpres: ["Pengawasan terhadap presiden", "dari Kongres dan pengadilan"], oncong: ["Pengawasan terhadap Kongres", "dari presiden dan pengadilan"], oncourt: ["Pengawasan terhadap pengadilan", "dari presiden dan Kongres"], onbureau: ["Meminta pertanggungjawaban birokrasi", "Kongres, presiden, dan pengadilan"] };
    const CHK = { onpres: 1, oncong: 2, oncourt: 3, onbureau: 4 };
    let chk = 0;
    const groups = Object.fromEntries(Object.entries(meta).map(([k, [title, sub]]) => [k, asm(k, root, { title, sub })]));
    const pad = { cong: 1.55, pres: 1.4, court: 1.5, bur: 1.75 };
    const runs = A.map(([a, b, g, name], i) => {
      const pa = B[a].clone().setY(0.35), pb = B[b].clone().setY(0.35), d = pb.clone().sub(pa).normalize();
      const pal = g === 'onbureau' ? 'blue' : 'red';
      const c = bentArrow(groups[g], pa.clone().addScaledVector(d, pad[a]), pb.clone().addScaledVector(d, -pad[b]), 0.11 * pa.distanceTo(pb), { pal, name, r: 0.04 });
      const tok = dot(groups[g], { r: 0.13, pal, name }); tok.userData.home = null;
      return { c, tok, i, name, g: CHK[g] };
    });
    floor(cg, 16.4, 11.6, ST.checks, 0, "Lantai");
    labels.push(mark("Kongres", () => V(B.cong.x, 0, B.cong.z + 1.25)), mark('president', () => V(B.pres.x, 0, B.pres.z + 1.15)), mark('courts', () => V(B.court.x, 1.65, B.court.z)), mark('bureaucracy', () => V(B.bur.x, 0, B.bur.z + 0.95)),
      ...runs.map(R => mark(R.name, () => R.g === chk ? R.c.getPoint(0.5).addScaledVector(R.c.side, 0.45).add(V(0, 0.3, 0)) : null)));
    ups.push((s, look) => {
      chk = Math.round(look.chk || 0);
      const u = M.uOf(s, 'checks');
      runs.forEach(R => { const w = M.frac(u * 2 + R.i / 9); R.c.getPoint(w, R.tok.position); R.tok.position.y += 0.1; R.tok.scale.setScalar(Math.max(smooth(0, 0.08, w) * (1 - smooth(0.9, 1, w)), 0.001)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
