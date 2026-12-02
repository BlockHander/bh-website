// The figure: one scene per idea, spread along +x, the camera flying between them page by page. People are paper
// figures seen from the side (../dt.js), posed by their joints and scaled to a percentile; graphs stand on graph paper.
// Colour code: red is what the page is about (the 5th–95th range, the reach, the seat that adjusts, the line of sight,
// the knob being turned, the answers, the persona, the token going round, the ramp, pleasure); blue the second thing
// (a dimension being read, a link from knob to burner, the running mean, a reference line).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, putAt, region, bars } from '../kit.js';
import { V, smooth, ends, mark, live, slab, stick, setStick, fader, fade, cut, person, dim, HIP_STAND } from '../dt.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { crowd: 0, measure: 40, curve: 80, seat: 120, posture: 160, mapping: 200, survey: 240, empathy: 280, ucd: 320, ramp: 360, pleasure: 400 };
const MM = 0.0035;                    // world units per mm for standing people
const SEATED = { trunk: -0.06, hip: Math.PI / 2, knee: Math.PI / 2, sh: 0.35, el: 0.75 };
const TAU = 2 * Math.PI, deg = Math.PI / 180;

// a kettle: body, lid, spout and a handle as thick as t (one per thickness, built once)
function kettle(parent, at, { s = 1, pal = 'paper', handles = [0.11], name = "Cerek" } = {}) {
  const g = new THREE.Group(); g.position.set(...at); g.scale.setScalar(s); parent.add(g);
  part(g, cyl(1.15, 2.2, 40, 0.95), { pal, tone: 'mid', pos: [0, 1.1, 0], name: `${name}: badan` });
  part(g, cyl(1.25, 0.25, 40), { pal: 'base', tone: 'mid', pos: [0, 0.12, 0], name: `${name}: tapak` });
  part(g, cyl(0.55, 0.18, 32, 0.35), { pal, tone: 'mid', pos: [0, 2.3, 0], name: `${name}: penutup` });
  stick(g, V(0.9, 1.1, 0), V(1.75, 2.15, 0), 0.22, { r2: 0.12, pal, name: `${name}: muncung` });
  const hs = handles.map(t => { const m = part(g, new THREE.TorusGeometry(0.85, t, 14, 32, Math.PI), { pal, tone: 'mid', name: `${name}: pemegang` }); m.rotation.z = Math.PI / 2; m.position.set(-1.0, 1.2, 0); m.userData.home = null; return m; });
  return { g, hs };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };   // the state of the last frame, for the live labels

  // ---------- opener: a row of people from the 1st to the 99th percentile; the 5th–95th band in red ----------
  {
    const x0 = ST.crowd - 7.2, gap = 2.4;
    const rg = asm('row', root, { title: "Tujuh lelaki", sub: "ketinggian badan pada persentil ke-1, ke-5, ke-25, ke-50, ke-75, ke-95 dan ke-99" });
    const bg = asm('range', root, { title: "Julat ke-5–ke-95", sub: "jalur yang kebanyakan reka bentuk dibuat untuk dimuatkan" });
    slab(rg, 18, 0.12, 3, [ST.crowd, -0.06, 0], { pal: 'base', tone: 'lo', name: "Lantai" });
    const folk = M.ROW.map((p, i) => {
      const H = M.pct(p, M.STAT) * MM, edge = p < 5 || p > 95;
      const who = person(rg, { pal: 'paper', tone: edge ? 'faint' : 'mid', name: `persentil ke-${p}`, mat: edge ? shadeMat('paper', { opacity: 0.45 }) : undefined });
      who.set({ sh: 0.06 }, V(x0 + i * gap, HIP_STAND * H, 0), H);
      labels.push(mark(`${p}<sup>${p === 1 ? 'st' : 'th'}</sup>`, () => V(x0 + i * gap, -0.6, 0), 'tick'));
      return { H, x: x0 + i * gap, p };
    });
    for (const p of [5, 95]) {
      const y = M.pct(p, M.STAT) * MM, r = rod(bg, { r: 0.03, pal: 'red', name: `ketinggian badan persentil ke-${p}` });
      setRod(r, V(x0 - 1.3, y, -0.4), V(x0 + 6 * gap + 1.3, y, -0.4));
      labels.push(mark(`ke-${p}<sup></sup>: ${M.r0(M.pct(p, M.STAT))} mm`, () => V(x0 + 0.5 * gap, y + 0.4, -0.4)));
    }
    const dg = asm('stature', root, { title: "Ketinggian badan", sub: "lantai ke puncak kepala, berdiri, diukur tanpa kasut" });
    const d = dim(dg, { pal: 'blue', name: "Ketinggian badan" });
    labels.push(live(() => d.mid.clone().add(V(-0.25, 0, 0)), () => `${M.r0(M.pct(folk[M.cycle(now, 'crowd', 7).k].p, M.STAT))}`, "vec blue"));
    ups.push(s => {
      const { k, u } = M.cycle(s, 'crowd', folk.length), w = folk[k], h = w.H * smooth(0.05, 0.4, u) * (1 - smooth(0.9, 1, u)) + 1e-3;
      d.set(V(w.x - 0.35, 0, 0.5), V(w.x - 0.35, h, 0.5), V(-0.55, 0, 0));
    });
  }

  // ---------- A1.1 static and dynamic data: dimensions of a still body; the reach of a moving arm ----------
  {
    const H = M.P50 * MM, x0 = ST.measure + 1;
    const pg = asm('body', root, { title: "Lelaki persentil ke-50", sub: `ketinggian badan ${M.r0(M.P50)} mm` });
    slab(pg, 12, 0.12, 3, [ST.measure, -0.06, 0], { pal: 'base', tone: 'lo', name: "Lantai" });
    const who = person(pg, { name: "Lelaki berdiri" });
    const sg = asm('static', root, { title: "Data statik (struktur)", sub: "diukur pada badan yang diam dalam postur piawai" });
    const rows = [['stature', M.BODYMM.stature], ["ketinggian mata", M.BODYMM.eye], ["ketinggian bahu", M.BODYMM.shoulder], ["ketinggian siku", M.BODYMM.elbow]];
    rows.forEach(([n, mm], i) => {
      const d = dim(sg, { pal: 'blue', name: n[0].toUpperCase() + n.slice(1) }), x = x0 - 0.9 - 0.75 * i;
      d.set(V(x0 - 0.3, 0, 0), V(x0 - 0.3, mm * MM, 0), V(x - x0 + 0.3, 0, 0));
      labels.push(mark(`${n} ${M.r0(mm)}`, () => V(x - 0.2, mm * MM + 0.28, 0), 'tick'));
    });
    const dg = asm('reach', root, { title: "Data dinamik (fungsi)", sub: "diukur semasa badan bergerak: di sini capaian lengan lurus" });
    const S = V(x0, M.BODYMM.shoulder * MM, 0.4), R = M.BODYMM.arm * MM;
    const arc = Array.from({ length: 61 }, (_, i) => { const a = Math.PI * (0.05 + 0.95 * i / 60); return S.clone().add(V(Math.sin(a) * R, -Math.cos(a) * R, 0)); });
    part(dg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc), 120, 0.03, 8), { pal: 'red', tone: 'mid', name: "Sampul jangkauan", mat: shadeMat('red', { opacity: 0.5 }) });
    const g = dot(dg, { r: 0.13, pal: 'red', name: "Cengkaman" }); g.userData.home = null;
    const gd = dim(dg, { pal: 'red', name: "Ketinggian genggaman" });
    labels.push(live(() => gd.mid.clone().add(V(0.35, 0, 0)), () => `${M.r0(M.gripAt(M.armAngle(M.U(now, 'measure'))))} mm`, "vec red"));
    ups.push(s => {
      const a = M.armAngle(M.U(s, 'measure'));
      who.set({ sh: a }, V(x0, HIP_STAND * H, 0), H);
      const p = S.clone().add(V(Math.sin(a) * R, -Math.cos(a) * R, 0)); g.position.copy(p);
      gd.set(V(p.x, 0, 0.4), V(p.x, p.y, 0.4), V(2.6 - (p.x - x0), 0, 0));
    });
  }

  // ---------- A1.1 percentiles: the normal curve of stature, the 5th–95th shaded; a man as tall as the marker ----------
  {
    const B = graphBoard(root, { at: [ST.curve - 10 - 1500 * 0.028, -3, 0], x: [1500, 2010], y: [0, 6], unit: [0.028, 1.15], grid: [50, 1], ticks: [100, 2] });
    const cg = asm('normal', root, { title: "Ketinggian badan lelaki dewasa (andaian)", sub: `normal, min ${M.STAT.mu} mm, sisihan piawai ${M.STAT.sd} mm` });
    const fn = x => M.pdf(x, M.STAT.mu, M.STAT.sd) * 1000;
    curve(B, cg, fn, 1500, 2010, { r: 0.04, pal: 'ink', name: "Lengkung normal" });
    const bg = asm('band', root, { title: "persentil ke-5 hingga ke-95", sub: `μ ± ${M.f(M.Z95, 3)}σ: 90% pertengahan` });
    region(B, bg, { pal: 'red', opacity: 0.3, name: "persentil ke-5–ke-95" }).set(() => 0, fn, M.P5, M.P95);
    for (const x of [M.P5, M.P95]) setRod(rod(bg, { r: 0.022, pal: 'red', name: "Garisan persentil" }), B.P(x, 0, 0.03), B.P(x, fn(x), 0.03));
    const mg = asm('marker', root, { title: "Satu persentil", sub: "ketinggian badan yang peratusan lelaki ini lebih pendek daripadanya" });
    const ln = rod(mg, { r: 0.03, pal: 'blue', name: "Persentil ini" }), pt = dot(mg, { r: 0.13, pal: 'blue', name: "Persentil ini" }); pt.userData.home = null;
    labels.push(...B.tickLabels({ xName: "ketinggian badan (mm)", yName: "% bagi setiap 10 mm" }),
      mark("ke-5<sup></sup>", () => B.P(M.P5, 0.7).add(V(-0.5, 0, 0)), "vec red"), mark("ke-95<sup></sup>", () => B.P(M.P95, 0.7).add(V(0.55, 0, 0)), "vec red"),
      mark('90%', () => B.P(M.STAT.mu, 2.2), "vec red"));
    // the man beside, drawn at the marker's stature, between the 5th and 95th lines
    const xm = ST.curve + 6.6, hg = asm('man', root, { title: "Seorang lelaki dengan ketinggian itu", sub: "dilukis pada skala yang sama dengan jirannya pada lengkung" });
    const who = person(hg, { name: "Lelaki pada persentil ini" });
    slab(hg, 4, 0.12, 2, [xm, -0.06, 0], { pal: 'base', tone: 'lo', name: "Lantai" });
    for (const p of [5, 95]) setRod(rod(bg, { r: 0.025, pal: 'red', name: `ketinggian badan persentil ke-${p}` }), V(xm - 1.6, M.pct(p, M.STAT) * MM, -0.3), V(xm + 1.6, M.pct(p, M.STAT) * MM, -0.3));
    const p0 = s => M.sweep(M.U(s, 'curve'), 1.5, 98.5);
    labels.push(live(() => pt.position.clone().add(V(0, 0.5, 0)), () => { const p = p0(now); return `ke-${M.r0(p)}<sup></sup>`; }, "vec blue"));
    ups.push(s => {
      const x = M.pct(p0(s), M.STAT); setRod(ln, B.P(x, 0, 0.05), B.P(x, fn(x), 0.05)); putAt(B, pt, x, fn(x), 0.08);
      const H = x * MM; who.set({ sh: 0.06 }, V(xm, HIP_STAND * H, 0), H);
    });
  }

  // ---------- A1.1 designing for a range: an office chair whose seat rises to fit the 5th to the 95th percentile ----------
  {
    const k = 0.006, x0 = ST.seat;
    const cg = asm('chair', root, { title: "Tapak kerusi", sub: "lima kaki beroda, satu lajur gas" });
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + 0.3, m = part(cg, box(1.9, 0.14, 0.22, 0.05), { pal: 'dark', tone: 'mid', name: "Kaki tapak", pos: [x0 + Math.cos(a) * 0.95, 0.35, Math.sin(a) * 0.95] }); m.rotation.y = -a; part(cg, new THREE.SphereGeometry(0.2, 16, 10), { pal: 'ink', tone: 'mid', name: "Roda kecil", pos: [x0 + Math.cos(a) * 1.8, 0.2, Math.sin(a) * 1.8] }); }
    part(cg, cyl(0.2, 1.3, 24), { pal: 'dark', tone: 'mid', pos: [x0, 0.95, 0], name: "Lajur gas (luar)" });
    const sg = asm('seatpan', root, { title: "Tempat duduk boleh laras", sub: `${M.r0(M.SEAT_LO)} hingga ${M.r0(M.SEAT_HI)} mm, ketinggian popliteal ditambah elaun kasut ${M.SHOE} mm` });
    const inner = part(sg, cyl(0.13, 1, 20), { pal: 'red', tone: 'mid', name: "Lajur gas (dalam)" }); inner.userData.home = null;
    const pan = part(sg, box(2.7, 0.3, 2.6, 0.12), { pal: 'red', tone: 'mid', name: "Pelapik tempat duduk" }); pan.userData.home = null;
    const back = part(sg, box(0.25, 3.0, 2.4, 0.1), { pal: 'red', tone: 'mid', name: "Penyandar" }); back.userData.home = null;
    const ug = asm('user', root, { title: "Pengguna", sub: "daripada orang dewasa persentil ke-5 kepada ke-95" });
    const who = person(ug, { name: "Pengguna yang duduk" });
    slab(cg, 9, 0.12, 4, [x0 + 1, -0.06, 0], { pal: 'base', tone: 'lo', name: "Lantai" });
    const rg = asm('limits', root, { title: "Kedua-dua hujung julat", sub: "ketinggian popliteal persentil ke-5 dan ke-95" });
    for (const [p, mm] of [[5, M.POP5], [95, M.POP95]]) { setRod(rod(rg, { r: 0.02, pal: 'blue', name: `ketinggian popliteal persentil ke-${p}` }), V(x0 - 3.6, mm * k, -1.4), V(x0 + 3.2, mm * k, -1.4)); labels.push(mark(`ke-${p}<sup></sup> ${M.r0(mm)} mm`, () => V(x0 - 5, mm * k, -1.4), 'tick')); }
    const d = dim(rg, { pal: 'blue', name: "Ketinggian popliteal" });
    labels.push(live(() => d.mid.clone().add(V(0.3, 0, 0)), () => `${M.r0(M.pct(M.seatP(M.U(now, 'seat')), M.POP))} mm`, "vec blue"));
    ups.push(s => {
      const p = M.seatP(M.U(s, 'seat')), mm = M.pct(p, M.POP), y = mm * k, H = mm / M.POPL_H * k;
      setStick(inner, V(x0, 1.2, 0), V(x0, y - 0.15, 0)); pan.position.set(x0 - 0.1, y - 0.15, 0); back.position.set(x0 - 1.35, y + 1.3, 0);
      const hip = V(x0 - 1.0, y + 0.03 * H, 0); who.set(SEATED, hip, H);
      const kn = who.at('knee'); d.set(V(kn.x, 0, 0.6), V(kn.x, y, 0.6), V(0.5 + (x0 + 2.2 - kn.x), 0, 0));
    });
  }

  // ---------- A1.1 physiological factors: the head bows to a low screen; raise the screen and it need not ----------
  {
    const k = 0.006, x0 = ST.posture, H = M.P50 * k;
    const fg = asm('workstation', root, { title: "Stesen kerja", sub: `tempat duduk ${M.DESK.seat} mm, meja ${M.DESK.desk} mm` });
    slab(fg, 14, 0.12, 5, [x0 + 2, -0.06, 0], { pal: 'base', tone: 'lo', name: "Lantai" });
    part(fg, box(2.6, 0.25, 2.6, 0.1), { pal: 'paper', tone: 'mid', pos: [x0 - 1.2, M.DESK.seat * k - 0.13, 0], name: "Tempat duduk" });
    part(fg, cyl(0.15, M.DESK.seat * k - 0.25, 20), { pal: 'dark', tone: 'mid', pos: [x0 - 1.2, (M.DESK.seat * k - 0.25) / 2, 0], name: "Lajur kerusi" });
    const dx = x0 + 0.6;   // the desk's front edge just past the user's knees; one panel leg at the back keeps them clear
    part(fg, box(5.4, 0.22, 4.2, 0.06), { pal: 'paper', tone: 'mid', pos: [dx + 1.2, M.DESK.desk * k - 0.11, 0], name: "Permukaan meja" });
    part(fg, box(0.2, M.DESK.desk * k - 0.22, 3.6, 0.05), { pal: 'base', tone: 'lo', pos: [dx + 3.7, (M.DESK.desk * k - 0.22) / 2, 0], name: "Kaki meja" });
    const who = person(asm('sitter', root, { title: "Pengguna", sub: "lelaki persentil ke-50, duduk" }), { name: "Pengguna yang duduk" });
    const scg = asm('screen', root, { title: "Skrin", sub: "komputer riba di atas meja, kemudian dinaikkan pada lengan" });
    const scr = part(scg, box(0.12, 1.4, 2.2, 0.04), { pal: 'ink', tone: 'mid', name: "Skrin" }); scr.userData.home = null;
    const base = part(scg, box(1.6, 0.08, 2.2, 0.03), { pal: 'dark', tone: 'mid', name: "Papan kekunci komputer riba", mat: fader('dark') }); base.userData.home = null;
    const arm = part(scg, cyl(0.07, 1, 12), { pal: 'dark', tone: 'mid', name: "Lengan monitor", mat: fader('dark') }); arm.userData.home = null;
    const lg = asm('sight', root, { title: "Garis pandangan", sub: `terbaik kira-kira ${M.EYE_ROLL}° di bawah mengufuk: mata melakukan sebanyak itu, leher selebihnya` });
    const sight = rod(lg, { r: 0.035, pal: 'red', name: "Garis penglihatan" }), hor = rod(lg, { r: 0.018, pal: 'blue', name: "Mendatar" });
    const at = u => { const w = M.sweep(u, 0, 1), [a, b] = M.SCREENS; return { c: a.c + (b.c - a.c) * w, d: a.d + (b.d - a.d) * w, w }; };
    labels.push(live(() => who.at('head').add(V(0.9, 0.85, 0)), () => `${M.f(M.gaze(at(M.U(now, 'posture'))), 0)}° di bawah`, "vec red"));
    ups.push(s => {
      const sc = at(M.U(s, 'posture')), g = M.gaze(sc), n = M.bow(g) * deg;
      who.set({ ...SEATED, sh: 0.55, el: 1.25, neck: n }, V(x0 - 1.6, M.DESK.seat * k + 0.03 * H, 0), H);
      const eye = who.at('head'), cx = eye.x + sc.d * k, cy = sc.c * k;
      scr.position.set(cx, cy, 0); scr.rotation.z = 0.25 * (1 - sc.w);
      base.position.set(cx - 0.75, M.DESK.desk * k + 0.04, 0); fade(base, 1 - smooth(0.15, 0.5, sc.w));
      setStick(arm, V(dx + 3.4, M.DESK.desk * k, 0), V(cx + 0.15, cy, 0)); fade(arm, smooth(0.5, 0.85, sc.w));
      setRod(sight, eye, V(cx - 0.06, cy, 0)); setRod(hor, eye, V(cx + 0.3, eye.y, 0));
    });
  }

  // ---------- A1.1 psychological factors and human factors: a hob's knobs, first in a row, then mapped to the burners ----------
  {
    const x0 = ST.mapping;
    const hg = asm('hob', root, { title: "Hob", sub: "empat penunu: belakang kiri, belakang kanan, depan kiri, depan kanan" });
    slab(hg, 8, 0.4, 6.6, [x0, -0.2, 0], { pal: 'paper', tone: 'mid', name: "Hob" });
    const BURN = [[-2, -1.6], [2, -1.6], [-2, 1.2], [2, 1.2]];
    const glow = BURN.map(([bx, bz], i) => {
      const r = part(hg, new THREE.TorusGeometry(1.0, 0.12, 10, 40), { pal: 'dark', tone: 'mid', name: "Pembakar", pos: [x0 + bx, 0.05, bz] }); r.rotation.x = Math.PI / 2;
      const gm = part(hg, new THREE.TorusGeometry(1.0, 0.16, 10, 40), { pal: 'red', tone: 'hi', name: "Pembakar, hidup", mat: fader('red', 0), pos: [x0 + bx, 0.08, bz] }); gm.rotation.x = Math.PI / 2; gm.userData.home = null;
      return gm;
    });
    // the row (arbitrary: left to right → back left, back right, front left, front right) and the mapped square
    const ROWX = [-2.7, -0.9, 0.9, 2.7], ROWZ = 2.75, MAP = [[-0.45, 2.3], [0.45, 2.3], [-0.45, 3.0], [0.45, 3.0]];
    const kg = asm('knobs', root, { title: "Kawalan", sub: "tombol manakah yang menyalakan pembakar manakah?" });
    const knobs = BURN.map((_, i) => {
      const g = new THREE.Group(); kg.add(g);
      part(g, cyl(0.28, 0.25, 28), { pal: 'paper', tone: 'hi', name: "Tombol", pos: [0, 0.12, 0] });
      part(g, box(0.07, 0.08, 0.3, 0.02), { pal: 'red', tone: 'hi', name: "Penunjuk tombol", pos: [0, 0.27, -0.12] });
      return g;
    });
    const link = rod(asm('link', root, { title: "Kawalan kepada pembakar", sub: "pemetaan yang mesti dipelajari pengguna, atau boleh dilihatnya" }), { r: 0.04, pal: 'blue', name: "Pembakar yang mana" });
    const ROW_ORDER = [0, 2, 1, 3];   // in the row, knob i (left to right) works burner ROW_ORDER[i]: not what the layout suggests
    const turnK = u => Math.min(3, Math.floor(u / 0.1));
    labels.push(live(() => V(x0, 1.2, -3.8), () => { const u = M.U(now, 'mapping'); return u < 0.46 || u > 0.96 ? "tombol dalam satu baris" : "tombol disusun seperti pembakar"; }, 'board'));
    ups.push(s => {
      const u = M.U(s, 'mapping'), m = smooth(0.42, 0.5, u) * (1 - smooth(0.92, 1, u)), ph = u < 0.46 ? u - 0.02 : u - 0.52, on = ph >= 0 && ph < 0.4;
      const kk = on ? turnK(ph) : -1, kp = on ? (ph % 0.1) / 0.1 : 0;
      knobs.forEach((g, i) => {
        // knob i in the row works ROW_ORDER[i]; in the square, knob j sits where burner j is
        const b = ROW_ORDER[i], x = ROWX[i] + (MAP[b][0] - ROWX[i]) * m, z = ROWZ + (MAP[b][1] - ROWZ) * m;
        g.position.set(x0 + x, 0, z);
        g.rotation.y = b === kk ? -Math.PI * 0.75 * Math.sin(Math.PI * kp) : 0;
      });
      glow.forEach((gm, j) => fade(gm, j === kk ? Math.sin(Math.PI * kp) : 0));
      if (kk >= 0) { const i = ROW_ORDER.indexOf(kk), p = knobs[i].position; setRod(link, V(p.x, 0.3, p.z), V(x0 + BURN[kk][0], 0.3, BURN[kk][1])); link.visible = kp > 0.08 && kp < 0.92; }
      else link.visible = false;
    });
  }

  // ---------- A2.1 a survey: forty answers on a five-point scale arrive; the bars grow, the mean settles ----------
  {
    const B = graphBoard(root, { at: [ST.survey - 6 - 0.5 * 2.4, -3, 0], x: [0.5, 5.5], y: [0, 16], unit: [2.4, 0.42], grid: [0, 2], ticks: [1, 4], axes: true });
    const ag = asm('answers', root, { title: "Jawapan", sub: `${M.N} pengguna menilai “Cerek mudah dituang”, 1 hingga 5` });
    const bs = bars(B, ag, 5, { pal: 'red', name: "Jawapan", depth: 0.3, opacity: 0.9 });
    const mg = asm('mean', root, { title: "Penilaian min", sub: `${M.f(M.MEAN, 2)} apabila kesemua ${M.N} masuk` });
    const mean = rod(mg, { r: 0.04, pal: 'blue', name: "Min setakat ini" });
    labels.push(...B.tickLabels({ xName: 'rating', yName: 'answers', xTicks: false }), ...M.LIKERT.map((n, i) => mark(`${i + 1}<br>${n}`, () => B.P(i + 1, 0).add(V(0, -0.55, 0)), 'tick')),
      mark("“Cerek ini mudah dituang.”", () => B.P(3, 16).add(V(0, 0.8, 0)), 'board'),
      live(() => { const n = M.arrived(M.U(now, 'survey')); return n ? B.P(meanAt(n), 15).add(V(0, 0.4, 0)) : null; }, () => `mean ${M.f(meanAt(M.arrived(M.U(now, 'survey'))), 2)}`, "vec blue"));
    function meanAt(n) { const c = M.countsAt(n); return n ? c.reduce((a, x, i) => a + x * (i + 1), 0) / n : 0; }
    ups.push(s => {
      const u = M.U(s, 'survey'), n = M.arrived(u), c = M.countsAt(n), o = 1 - smooth(0.93, 1, u);
      bs.set(c.map((h, i) => [i + 0.62, i + 1.38, h * o]));
      mean.visible = n > 0 && o > 0.5; if (mean.visible) setRod(mean, B.P(meanAt(n), 0, 0.2), B.P(meanAt(n), 15, 0.2));
    });
  }

  // ---------- A2.1 a persona and an empathy map: notes from the research fly into says, thinks, does and feels ----------
  {
    const x0 = ST.empathy, W = 13, Hh = 8.4;
    const bg = asm('map', root, { title: "Peta empati", sub: "empat kuadran di sekeliling pengguna" });
    slab(bg, W, Hh, 0.2, [x0, 0, -0.1], { pal: 'board', tone: 'lo', name: "Papan peta empati" });
    setRod(rod(bg, { r: 0.035, pal: 'ink', name: "Pembahagi" }), V(x0 - W / 2 + 0.3, 0, 0.05), V(x0 + W / 2 - 0.3, 0, 0.05));
    setRod(rod(bg, { r: 0.035, pal: 'ink', name: "Pembahagi" }), V(x0, -Hh / 2 + 0.3, 0.05), V(x0, Hh / 2 - 0.3, 0.05));
    const Q = { says: [-1, 1], thinks: [1, 1], does: [-1, -1], feels: [1, -1] };
    for (const [q, [sx, sy]] of Object.entries(Q)) labels.push(mark(q.toUpperCase(), () => V(x0 + sx * (W / 2 - 1.1), sy * (Hh / 2 - 0.55), 0.1), 'board'));
    const pg = asm('persona', root, { title: `Persona: ${M.PERSONA.name}, ${M.PERSONA.age}`, sub: M.PERSONA.about });
    part(pg, cyl(1.35, 0.15, 48), { pal: 'paper', tone: 'mid', pos: [x0, 0, 0.1], name: "Cakera persona", rot: [Math.PI / 2, 0, 0] });
    part(pg, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', tone: 'mid', pos: [x0, 0.3, 0.45], name: `${M.PERSONA.name}: kepala` });
    part(pg, box(1.1, 0.55, 0.4, 0.2), { pal: 'red', tone: 'mid', pos: [x0, -0.45, 0.4], name: `${M.PERSONA.name}: bahu` });
    labels.push(mark(`<b>${M.PERSONA.name}, ${M.PERSONA.age}</b>`, () => V(x0, -1.65, 0.3)));
    const ng = asm('notes', root, { title: "Penyelidikan, sebagai nota", sub: "petikan, pemerhatian dan perasaan daripada temu bual dan pemerhatian" });
    const slots = { says: 0, thinks: 0, does: 0, feels: 0 };
    const notes = M.NOTES.map(([q, text], i) => {
      const [sx, sy] = Q[q], k = slots[q]++, to = V(x0 + sx * (k ? 3.9 : 3.3), sy * (k ? 1.25 : 2.75), 0.15);
      const m = part(ng, box(3.2, 0.95, 0.08, 0.03), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', name: `Nota: ${q}`, mat: fader(i % 2 ? 'base' : 'paper', 0) }); m.userData.home = null;
      labels.push(live(() => (m.visible && m.material.uniforms.uOpacity.value > 0.6 ? m.position.clone().add(V(0, 0, 0.1)) : null), () => text));
      return { m, to, from: V(x0 - W / 2 - 3, 4 - i, 1.5) };
    });
    ups.push(s => {
      const u = M.U(s, 'empathy'), e = 1 - smooth(0.94, 1, u);
      notes.forEach(({ m, to, from }, i) => { const a = smooth(0.03 + 0.1 * i, 0.11 + 0.1 * i, u); m.position.lerpVectors(from, to, a); m.position.z += Math.sin(Math.PI * a) * 1.2; fade(m, Math.min(smooth(0.03 + 0.1 * i, 0.06 + 0.1 * i, u), e)); });
    });
  }

  // ---------- B1.1 user-centred design: the four activities as a loop, three laps, the kettle's handle refined each time ----------
  {
    const x0 = ST.ucd, R = 6;
    const lg = asm('loop', root, { title: "Kitar reka bentuk berpusatkan pengguna", sub: "empat aktiviti, diulang sehingga reka bentuk memenuhi keperluan pengguna" });
    part(lg, new THREE.TorusGeometry(R, 0.06, 10, 120), { pal: 'dark', tone: 'lo', name: "Gelung", pos: [x0, 0, -0.3] });
    const at = a => V(x0 + R * Math.sin(a), R * Math.cos(a), 0);
    M.UCD.forEach(([t], i) => {
      const p = at(i / 4 * TAU); part(lg, box(4.4, 1.3, 0.25, 0.08), { pal: 'paper', tone: 'mid', name: t, pos: [p.x, p.y, 0] });
      labels.push(mark(t, () => p.clone().add(V(0, 0, 0.2))));
      const h = at((i + 0.5) / 4 * TAU), cone = part(lg, new THREE.ConeGeometry(0.22, 0.5, 20), { pal: 'dark', tone: 'mid', name: "Arah", pos: [h.x, h.y, -0.3] });
      cone.rotation.z = -((i + 0.5) / 4 * TAU) - Math.PI / 2;
    });
    const tg = asm('token', root, { title: "Tempat pasukan berada", sub: "mengelilingi gelung, dengan pengguna terlibat pada setiap langkah" });
    const tok = dot(tg, { r: 0.32, pal: 'red', name: "Pasukan, sekarang" }); tok.userData.home = null;
    const kg = asm('product', root, { title: "Cerek yang sedang direka bentuk", sub: "pemegangnya menebal setiap pusingan, seperti yang diminta pengguna yang genggamannya lemah" });
    const K = kettle(kg, [x0 - 0.3, -1.4, 0], { s: 1.1, handles: M.HANDLE });
    const laps = s => M.cycle(s, 'ucd', M.LAPS);
    labels.push(live(() => V(x0, 2.5, 0), () => `iteration ${laps(now).k + 1}`, 'board'));
    ups.push(s => {
      const { k, u } = laps(s), a = u * TAU; tok.position.copy(at(a)).add(V(0, 0, 0.35));
      // the handle changes as the token passes "produce design solutions", halfway round
      const shown = u < 0.5 ? (k + M.LAPS - 1) % M.LAPS : k;
      K.hs.forEach((m, i) => { m.visible = i === shown; });
    });
  }

  // ---------- C1.2 inclusive design: a 1 : 12 ramp beside three steps; a wheelchair user goes up and back ----------
  {
    const k = 0.002, x0 = ST.ramp - 8, run = M.RAMP.run * k, rise = M.RAMP.rise * k;
    const gg = asm('ground', root, { title: "Tanah dan pelantar", sub: `pelantar ${M.RAMP.rise} mm tinggi` });
    slab(gg, run + 9, 0.12, 9, [x0 + run / 2 + 1.5, -0.06, 0], { pal: 'base', tone: 'lo', name: "Tanah" });
    slab(gg, 4, rise, 9, [x0 + run + 2, rise / 2, 0], { pal: 'paper', tone: 'mid', name: "Pendaratan" });
    const rg = asm('ramp', root, { title: "Satah condong", sub: `1 : ${M.RAMP.slope}, ${M.f(M.RAMP.angle, 2)}°: ${M.RAMP.run} mm panjang bagi kenaikan ${M.RAMP.rise} mm` });
    part(rg, cut([[0, 0], [run, 0], [run, rise], [0, 0.0001]], 2.6, 0), { pal: 'red', tone: 'mid', name: "Landasan", pos: [x0, 0, 1.2] });
    const sg = asm('steps', root, { title: "Langkah-langkah", sub: `${M.RAMP.steps} tegak setinggi ${M.RAMP.step} mm` });
    for (let i = 0; i < M.RAMP.steps; i++) slab(sg, 0.56 * (M.RAMP.steps - i), M.RAMP.step * k, 3, [x0 + run - 0.28 * (M.RAMP.steps - i), M.RAMP.step * k * (i + 0.5), -2.6], { pal: 'paper', tone: 'mid', name: "Langkah" });
    const ug = asm('wheelchair', root, { title: "Seorang pengguna kerusi roda", sub: "anak tangga tidak berguna; tanjakan melayan semua orang, kereta sorong bayi dan troli juga" });
    const ch = new THREE.Group(); ug.add(ch);
    for (const z of [-0.45, 0.45]) { part(ch, new THREE.TorusGeometry(0.6, 0.045, 10, 40), { pal: 'ink', tone: 'mid', name: "Roda", pos: [0, 0.6, z] }); part(ch, new THREE.TorusGeometry(0.16, 0.04, 8, 20), { pal: 'ink', tone: 'mid', name: "Roda kecil", pos: [0.75, 0.16, z] }); }
    part(ch, box(0.9, 0.1, 0.95, 0.03), { pal: 'dark', tone: 'mid', name: "Tempat duduk", pos: [0.1, 0.96, 0] });
    part(ch, box(0.08, 0.9, 0.95, 0.03), { pal: 'dark', tone: 'mid', name: "Sandaran belakang", pos: [-0.35, 1.4, 0] });
    const who = person(ch, { name: "Pengguna kerusi roda" }), H = M.P50 * k;
    who.set({ trunk: -0.05, hip: Math.PI / 2, knee: Math.PI / 2 + 0.25, sh: 0.25, el: 0.4 }, V(-0.15, 1.04 + 0.03 * H, 0), H);
    const dr = dim(gg, { pal: 'blue', name: "Naik" }), dl = dim(gg, { pal: 'blue', name: "Larian" });
    dr.set(V(x0 + run + 0.1, 0, 2.6), V(x0 + run + 0.1, rise, 2.6), V(0.6, 0, 0)); dl.set(V(x0, 0, 2.6), V(x0 + run, 0, 2.6), V(0, -0.5, 0));
    labels.push(mark(`kenaikan ${M.RAMP.rise} mm`, () => dr.mid.clone().add(V(1.7, 0, 0)), "vec blue"), mark(`larian ${M.RAMP.run} mm`, () => dl.mid.clone().add(V(0, -0.45, 0)), "vec blue"),
      mark(`1 : ${M.RAMP.slope}`, () => V(x0 + run * 0.55, rise * 0.55 + 0.5, 2.6), "vec red"));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'ramp'), 0.06, 0.88), a = Math.atan2(rise, run);
      ch.position.set(x0 + run * w, rise * w, 1.2); ch.rotation.z = a;
    });
  }

  // ---------- C1.3 beyond usability: Jordan's hierarchy of needs, and the four pleasures in turn ----------
  {
    const x0 = ST.pleasure;
    const tiers = [[4.6, 3.4, "Kefungsian", 'paper'], [3.4, 2.2, "Kebolehgunaan", 'paper'], [2.2, 1.0, "Keseronokan", 'red']];
    let y = 0, pg;
    tiers.forEach(([r1, r2, t, pal], i) => {
      const g = pg = asm(i < 2 ? `need${i}` : 'pleasure', root, { title: t, sub: ["ia berfungsi: produk melaksanakan tugasnya", "ia mudah digunakan: berkesan, cekap, memuaskan", "ia menyeronokkan: manfaat emosi, hedonik dan praktikal"][i] });
      const m = part(g, new THREE.CylinderGeometry(r2, r1, 1.7, 4), { pal, tone: 'mid', name: t, pos: [x0, y + 0.85, 0] }); m.rotation.y = Math.PI / 4;
      const yy = y + 0.85; labels.push(mark(t.toLowerCase(), () => V(x0, yy, (r1 + r2) / 2 * 0.72 + 0.3), 'board'));
      y += 1.7;
    });
    const top = y;
    kettle(pg, [x0, top, 0], { s: 0.55, pal: 'paper' });
    const fg = asm('four', root, { title: "Empat keseronokan Jordan", sub: "fisio, sosio, psiko, ideo" });
    const tiles = M.PLEASURES.map(([n], i) => {
      const a = i / 4 * TAU + Math.PI / 4, m = part(fg, box(2.2, 0.9, 0.18, 0.06), { pal: 'paper', tone: 'mid', name: `kenikmatan ${n}` }); m.userData.home = null;
      m.position.set(x0 + 5.6 * Math.cos(a), top - 0.6, 5.6 * Math.sin(a)); m.lookAt(V(x0, top - 0.6, 0)); m.rotateY(Math.PI);
      labels.push(mark(n.toLowerCase(), () => m.position.clone()));
      return { m, a };
    });
    const lit = rod(fg, { r: 0.04, pal: 'red', name: "Keseronokan ini" });
    ups.push(s => {
      const { k, u } = M.cycle(s, 'pleasure', 4), up = Math.sin(Math.PI * smooth(0.0, 1, u));
      tiles.forEach(({ m, a }, i) => { m.position.y = top - 0.6 + (i === k ? 1.0 * up : 0); });
      const p = tiles[k].m.position; setRod(lit, V(x0, top + 0.6, 0), p.clone()); lit.visible = up > 0.15;
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
