// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Aeneas's voyage on the
// Mediterranean; the proem as a leaf of its eleven lines; hexameter as rows of syllable blocks (a long one twice as wide
// as a short, so every foot is as wide as every other); line 1.4 as word tiles whose agreeing pairs arch over the row;
// the storm as a ship under four winds and a mountain of water; the Diana simile as two groups of pawns; Laocoon's
// spear in the horse, and the horse rolled through the breached wall.
// Colour code: red is what the page is about (the route, a long syllable, the first agreeing pair, the wave, Dido, the
// spear, the horse's halts); blue the second thing (the reader's beat, the second pair, the winds, Diana, the Greeks
// hidden inside). Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { leaf, pawn, pawns, mark, live, slab, block, place } from '../text.js';
import { meterRow, tileRow } from '../latin.js';
import { hexMap, ship } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { voyage: 0, proem: 50, meter: 90, order: 130, storm: 165, simile: 200, horse: 240, walls: 280 };
// the voyage map: the Mediterranean from Sardinia to Troy
export const MAP = { key: 'europe', at: [ST.voyage, 0, 0], width: 40, crop: [7, 30, 33, 46] };
export function geoAt(lon, lat, y = 0.3) {
  const m = MAPS[MAP.key], cosR = Math.cos(m.ref * Math.PI / 180), k = MAP.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [MAP.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, y, MAP.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
export const ROW_Y = [4.2, 2.1, 0];   // the meter scene's three rows, top to bottom

const { smooth } = M, TAU = 2 * Math.PI;
const T1 = V(), T2 = V();
// an arch that grows from A to B (an agreement, a simile's "qualis … talis"): set(u) draws it to u
function growArch(parent, { pal = 'red', r = 0.05, name = "Kesesuaian", n = 40 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null; m.visible = false;
  const pts = Array.from({ length: n + 1 }, () => V());
  let c = null;
  m.between = (A, B, h) => { const top = Math.max(A.y, B.y) + h; c = new THREE.CubicBezierCurve3(A.clone(), V(A.x, top, A.z), V(B.x, top, B.z), B.clone()); };
  m.set = u => { m.visible = !!c && u > 0.02; if (!m.visible) return; for (let i = 0; i <= n; i++) c.getPoint(u * i / n, pts[i]); geo.update(pts); };
  return m;
}
// the wooden horse on its wheeled base, facing +x; returns { g, body, greeks }
function horse(parent, { name = "Kuda kayu", s = 1 } = {}) {
  const g = new THREE.Group(); g.scale.setScalar(s); parent.add(g);
  const bodyMat = shadeMat('paper', { opacity: 0.55 });
  const body = part(g, box(3.2, 1.3, 1.2, 0.2), { pal: 'paper', name, pos: [0, 2.6, 0], mat: bodyMat });
  part(g, box(0.6, 1.5, 0.6, 0.12), { name, pos: [1.55, 3.55, 0], rot: [0, 0, -0.45], ex: [0.4, 0.4, 0] });
  part(g, box(1.1, 0.5, 0.55, 0.12), { name, pos: [2.15, 4.25, 0], ex: [0.7, 0.6, 0] });
  for (const [x, z] of [[-1.2, -0.4], [-1.2, 0.4], [1.2, -0.4], [1.2, 0.4]]) part(g, box(0.3, 1.5, 0.3, 0.06), { name, pos: [x, 1.25, z], ex: [x * 0.2, -0.3, z] });
  part(g, box(3.6, 0.3, 1.6, 0.06), { pal: 'base', name: "Alas", pos: [0, 0.35, 0], ex: [0, -0.5, 0] });
  for (const x of [-1.4, 1.4]) for (const z of [-0.86, 0.86]) { const w = part(g, cyl(0.28, 0.12, 20), { pal: 'dark', name: "Sebuah roda", pos: [x, 0.28, z] }); w.rotation.x = Math.PI / 2; }
  const greeks = pawns(g, 6, { pal: 'blue', name: "Bangsa Yunani yang bersembunyi di dalam" });
  greeks.begin(); for (let i = 0; i < 6; i++) greeks.put(-1 + 0.42 * i, 2.02, (i % 2 ? 0.22 : -0.22), 0.9); greeks.end();
  return { g, body };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let look = {};

  // ---------- opener: the voyage from Troy to Latium ----------
  {
    const map = hexMap(root, MAP.key, { at: MAP.at, width: MAP.width, crop: MAP.crop, graticule: 5, name: "Daratan" });
    const vg = asm('voyage', root, { title: "Pelayaran", sub: "Troya ke Latium, menurut kisah Aeneas dan sang penyair" });
    const route = map.growRoute(vg, M.ROUTE, { pal: 'red', r: 0.07, lift: 0.16, name: "Rute Aeneas" });
    const st = asm('stops', root, { title: "Tanda berhenti", sub: "tempat bangsa Troya mendarat, Buku 1 sampai 7" });
    M.STOPS.forEach((p, i) => map.pin(i === M.CARTHAGE ? vg : st, ...p.at, { pal: i === M.CARTHAGE ? 'red' : i === M.TROY ? 'blue' : 'ink', name: p.name, s: 1.6 }));
    const fl = asm('fleet', root, { title: "Armada", sub: "dua puluh kapal meninggalkan Troya; tujuh sampai di Carthage (1.381-383; 1.170)" });
    const sh = ship(fl, { name: "Kapal Aeneas", s: 1.1, masts: 1, sail: 'red' }); sh.traverse(o => { if (o.userData) o.userData.home = null; });
    let go = 0;
    labels.push(...M.STOPS.map((p, i) => mark(p.name, () => V(...geoAt(p.at[0], p.at[1], 1.0)), i === M.CARTHAGE ? "vec red" : i === M.TROY ? "vec blue" : 'tick')),
      mark("Italia", () => V(...geoAt(15.5, 41.6, 0.6)), 'board'), mark("Afrika", () => V(...geoAt(10.2, 34.2, 0.6)), 'board'), mark("Yunani", () => V(...geoAt(22.2, 39.2, 0.6)), 'board'));
    ups.push(s => {
      const p = M.voyageU(M.U(s, 'voyage'));
      go = p.go; route.set(Math.max(p.go, 0.005)); route.visible = p.out > 0.3 && p.go > 0.01;
      const at = route.at(p.go), ah = route.at(Math.min(p.go + 0.01, 1));
      sh.position.copy(at); sh.rotation.y = -Math.atan2(ah.z - at.z, ah.x - at.x); sh.visible = p.out > 0.3;
    });
  }

  // ---------- 4.4: the proem, 1.1-11, as a leaf ----------
  {
    const X = ST.proem;
    const pr = asm('proem', root, { title: "Proem", sub: "Aeneid 1.1-11: subjek, seruan, pertanyaan" });
    const L = leaf(pr, M.PROEM.map(l => l.text.length), { pos: [X, 0, 0], width: 9, gap: 0.5, name: "Aeneid 1.1-11", lineName: i => `${i + 1}: ${M.PROEM[i].text}` });
    const po = asm('poet', root, { title: "Penyair", sub: "“cano”: aku menyanyikan" });
    pawn(po, { pal: 'red', name: "Penyair", pos: [X - 7.2, 0, 1], s: 2.2 });
    const mu = asm('muse', root, { title: "Sang Muse", sub: "“Musa, mihi causas memora”: Muse, ingatkan aku akan sebab-sebabnya" });
    pawn(mu, { pal: 'blue', name: "Sang Muse", pos: [X + 7.4, 0, 1], s: 2.2 });
    let st = [0, 0, 0];
    const side = (i, dx) => { const p = L.at(i); p.x = X + dx; return p; };
    labels.push(...M.PROEM.map((l, i) => mark(`${l.n}`, () => side(i, -5.4), 'tick')),
      live(() => st[0] > 0.5 ? side(0, 7.6) : null, () => "arma virumque: subjeknya", "vec red"),
      live(() => st[1] > 0.5 ? side(7, 7.6) : null, () => "Musa: seruannya", "vec blue"),
      live(() => st[2] > 0.5 ? side(10, 7.6) : null, () => "Tantaene … irae? pertanyaannya", "vec red"));
    const marked = [false, false, false], rows = [M.PROEM_MARK.subject, M.PROEM_MARK.muse, M.PROEM_MARK.question], pals = ['red', 'blue', 'red'];
    ups.push(s => {
      const p = M.proemU(M.U(s, 'proem'));
      st = p.mark.map(m => m * p.out);
      st.forEach((v, k) => { if ((v > 0.5) !== marked[k]) { marked[k] = v > 0.5; rows[k].forEach(i => L.mark(i, marked[k] ? pals[k] : 'paper')); } });
    });
  }

  // ---------- 4.4: dactylic hexameter, three lines scanned ----------
  {
    const X = ST.meter;
    const hx = asm('hexameter', root, { title: "Heksameter daktilik", sub: "enam kaki: suku kata panjang dua kali yang pendek, sehingga setiap kaki sama panjangnya" });
    const rows = M.ROWS.map((r, k) => ({ r, R: meterRow(hx, M.SCAN[r.k], { at: [X - 7.2, ROW_Y[k], 0], unit: 0.6, h: 0.6, d: 0.8, gap: 0.3, name: `Aeneid ${r.k}` }) }));
    const el = asm('elision', root, { title: "Elisi", sub: "vokal akhir (atau vokal + m) meluncur ke vokal pertama kata berikutnya" });
    rows.forEach(({ R }) => R.ghosts.forEach(m => el.attach(m)));
    const cs = asm('caesura', root, { title: "Sesura", sub: "akhir kata di dalam sebuah kaki, biasanya kaki ketiga: napas sang baris" });
    const posts = rows.map(({ R }, k) => { if (R.cut === null) return null; const m = part(cs, cyl(0.05, 1.4, 10), { pal: 'red', tone: 'hi', name: "Sesura", pos: [X - 7.2 + R.cut, ROW_Y[k] + 0.5, 0.5] }); return m; });
    const bt = asm('beat', root, { title: "Ketukan", sub: "membaca baris dengan lantang: satu panjang, dua pendek atau dua panjang per kaki" });
    const dot = part(bt, new THREE.SphereGeometry(0.2, 16, 12), { pal: 'blue', tone: 'hi', name: "Ketukan pembaca" }); dot.userData.home = null;
    let p = M.meterU(0);
    for (const [k, { r, R }] of rows.entries()) {
      const S = M.SCAN[r.k];
      labels.push(...S.syl.map((sy, i) => mark(sy.t, () => R.top(i, 0.35), 'tick')),
        ...S.feet.map((f, j) => mark(`${j + 1}`, () => R.at((R.foot(j)[0] + R.foot(j)[1]) / 2, -0.35, 0.6), 'tick')),
        mark(`${r.k}`, () => R.at(-1.4, 0.3, 0), 'board'),
        ...M.SCAN[r.k].elided.map((e, j) => mark(`<s>${e.t}</s>`, () => { const g = R.ghosts[j]; return g.parent.localToWorld(g.position.clone().add(V(0, 0.5, 0))); }, 'tick')));
    }
    ups.push(s => {
      p = M.meterU(M.U(s, 'meter'));
      rows.forEach(({ r, R }, k) => {
        const n = R.blocks.length;
        R.blocks.forEach((b, i) => { const g = smooth(i / n * 0.8, i / n * 0.8 + 0.2, p.build) * p.out; b.scale.y = Math.max(g, 1e-3); b.visible = g > 0.01; });
        R.ghosts.forEach(g => { g.visible = p.build > 0.6 && p.out > 0.3; });
        if (posts[k]) posts[k].visible = p.build > 0.9 && p.out > 0.3;
      });
      // the beat runs along the top row, then the second, then the third
      const b = p.beat * 3, k = Math.min(Math.floor(b), 2), R = rows[k].R, i = M.beatAt(rows[k].r.k, b - k);
      dot.visible = p.beat > 0.01 && p.beat < 0.999 && p.out > 0.3;
      dot.position.copy(R.top(i, 0.45));
    });
  }

  // ---------- 4.4, STYL-2: word order in 1.4, interlocked ----------
  {
    const X = ST.order;
    const ln = asm('line14', root, { title: "Aeneid 1.4", sub: "“vi superum saevae memorem Iunonis ob iram”" });
    const pal = i => M.ORDER[i].pair === 'a' ? 'red' : M.ORDER[i].pair === 'b' ? 'blue' : 'paper';
    const R = tileRow(ln, M.ORDER.map(o => o.w), { at: [X - 6.4, 0, 0], cw: 0.3, min: 1.0, h: 0.3, d: 1.2, gap: 0.3, pal, name: (w, i) => `${w}: ${M.ORDER[i].g}` });
    const pa = asm('pairA', root, { title: "saevae … Iunonis", sub: "genitif tunggal feminin: milik Juno yang buas" });
    const pb = asm('pairB', root, { title: "memorem … iram", sub: "akusatif tunggal feminin: amarah yang tak pernah lupa" });
    const ia = M.ORDER.map((o, i) => o.pair === 'a' ? i : -1).filter(i => i >= 0), ib = M.ORDER.map((o, i) => o.pair === 'b' ? i : -1).filter(i => i >= 0);
    const A = growArch(pa, { pal: 'red', name: "saevae sepadan dengan Iunonis" }), B = growArch(pb, { pal: 'blue', name: "memorem sepadan dengan iram" });
    A.between(R.at(ia[0], 0.05), R.at(ia[1], 0.05), 1.6); B.between(R.at(ib[0], 0.05), R.at(ib[1], 0.05), 2.6);
    let p = M.orderU(0);
    labels.push(...M.ORDER.map((o, i) => mark(o.w, () => R.at(i, 0.45), o.pair === 'a' ? "vec red" : o.pair === 'b' ? "vec blue" : 'mark')),
      ...M.ORDER.map((o, i) => mark(o.pair ? o.pair.toUpperCase() : '', () => R.at(i, -0.5).add(V(0, 0, 1.0)), 'tick')).filter((_, i) => M.ORDER[i].pair),
      live(() => p.b > 0.9 ? V(X, 3.9, 0) : null, () => "A B A B: susunan kata saling bertaut (synchysis)", 'board'));
    ups.push(s => { p = M.orderU(M.U(s, 'order')); A.set(p.a); B.set(p.b); });
  }

  // ---------- 4.5: the storm, 1.88-107 ----------
  {
    const X = ST.storm;
    const sea = asm('sea', root, { title: "Laut", sub: "“ponto nox incubat atra”: malam hitam menimpa laut (1.89)" });
    slab(sea, 16, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Laut" });
    const fl = asm('ship', root, { title: "Kapal Aeneas", sub: "“velum adversa ferit … dat latus”: ia menghantam layar, menyerahkan sisinya pada ombak (1.103-105)" });
    const holder = new THREE.Group(); holder.position.set(X - 1.5, 0, 0); fl.add(holder);
    const sh = ship(holder, { name: "Kapal Aeneas", s: 4.5, masts: 1 }); sh.traverse(o => { if (o.userData) o.userData.home = null; });
    const wv = asm('wave', root, { title: "“praeruptus aquae mons”", sub: "gunung air yang menjulang (1.105), baris berakhir pada satu suku kata yang berat: mons" });
    const wave = block(wv, 'red', "Gunung air");
    const wd = asm('winds', root, { title: "Angin", sub: "Eurus, Notus, Africus (1.85-86); Aquilo menghantam layar (1.102)" });
    const dirs = [[0, -1], [0.9, -0.4], [-0.95, -0.3], [-0.2, 1]], winds = dirs.map((d, i) => arrow(wd, 'blue', { r: 0.08, head: 0.5, headR: 0.24, name: M.WINDS[i] }));
    labels.push(...M.WINDS.map((w, i) => mark(w, () => V(X - 1.5 + dirs[i][0] * 6.2, 3.2, dirs[i][1] * 4.4), "vec blue")));
    ups.push(s => {
      const c = M.clk(s, 'storm'), u = M.U(s, 'storm'), roll = Math.sin(TAU * c / M.SHIP_ROLL);
      holder.rotation.x = 0.28 * roll; holder.position.y = 0.25 + 0.3 * Math.sin(TAU * c / M.SHIP_ROLL * 2) ** 2;
      const h = 0.3 + 2.6 * smooth(0.2, 0.55, u) * (1 - smooth(0.75, 0.95, u));
      place(wave, X + 3.4, X + 5.2, 0, h, -2, 2);
      winds.forEach((a, i) => { const d = dirs[i], g = 0.8 + 0.2 * Math.sin(TAU * (c / M.SHIP_ROLL + i / 4)); setArrow(a, V(X - 1.5 + d[0] * 5.6, 2.4, d[1] * 4), V(-d[0] * 2.6 * g, 0, -d[1] * 1.9 * g)); });
    });
  }

  // ---------- 4.5: the simile, 1.498-504: qualis … Diana … talis erat Dido ----------
  {
    const X = ST.simile;
    const di = asm('diana', root, { title: "Diana", sub: "“qualis … exercet Diana choros”: seperti Diana memimpin tariannya" });
    pawn(di, { pal: 'blue', name: "Diana", pos: [X - 5, 0, 0], s: 2.4 });
    const ny = asm('nymphs', root, { title: "Para Oread", sub: "“quam mille secutae … glomerantur oreades”: seribu nimfa gunung berkerumun di belakangnya" });
    const crowd = pawns(ny, M.NYMPHS, { pal: 'paper', name: "Oread" });
    const dd = asm('dido', root, { title: "Dido", sub: "“talis erat Dido”: demikianlah Dido" });
    pawn(dd, { pal: 'red', name: "Dido", pos: [X + 5, 0, 0], s: 2.4 });
    const ty = asm('tyrians', root, { title: "Rakyatnya", sub: "“magna iuvenum stipante caterva”: kerumunan besar pemuda mengerumuninya" });
    const crowd2 = pawns(ty, M.NYMPHS, { pal: 'paper', name: "Pemuda-pemuda Tirus" });
    const sm = asm('simile', root, { title: "Perumpamaan", sub: "qualis … talis: seperti … demikian" });
    const link = growArch(sm, { pal: 'red', r: 0.07, name: "qualis … talis" });
    link.between(V(X - 5, 2.0, 0), V(X + 5, 2.0, 0), 2.6);
    let p = M.simileU(0);
    labels.push(live(() => p.diana > 0.5 ? V(X - 5, 2.4, 0) : null, () => "qualis … Diana", "vec blue"), live(() => p.dido > 0.5 ? V(X + 5, 2.4, 0) : null, () => "talis erat Dido", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'simile');
      p = M.simileU(M.U(s, 'simile'));
      crowd.begin(); crowd2.begin();
      for (let i = 0; i < M.NYMPHS; i++) {
        const a = TAU * (i / M.NYMPHS + c / M.RUN.simile), r = 2.2 + 0.5 * (i % 3);
        crowd.put(X - 5 + r * Math.cos(a), 0, r * Math.sin(a), p.diana * p.out);
        const b = TAU * (i / M.NYMPHS - c / M.RUN.simile);
        crowd2.put(X + 5 + r * Math.cos(b), 0, r * Math.sin(b), p.dido * p.out);
      }
      crowd.end(); crowd2.end();
      link.set(p.link * p.out);
    });
  }

  // ---------- 4.6: Laocoon's spear, 2.40-56 ----------
  {
    const X = ST.horse;
    const hs = asm('horse', root, { title: "Kuda", sub: "“equo ne credite, Teucri”: jangan percaya kuda itu, hai bangsa Troya (2.48)" });
    const H = horse(hs, { name: "Kuda kayu" }); H.g.position.set(X, 0, 0);
    const ar = asm('arx', root, { title: "Benteng", sub: "“summa decurrit ab arce”: ia berlari turun dari puncak benteng (2.41)" });
    slab(ar, 4, 3, 3, [X - 9, 1.5, -1], { pal: 'base', name: "Benteng" });
    const lc = asm('laocoon', root, { title: "Laocoon", sub: "imam Neptunus: “timeo Danaos et dona ferentis”" });
    const lp = pawn(lc, { pal: 'paper', name: "Laocoon", s: 1.6 }); lp.traverse(o => { if (o.userData) o.userData.home = null; });
    const sp = asm('spear', root, { title: "Tombak", sub: "“in latus inque feri curvam compagibus alvum contorsit”: ia melemparkannya ke sisi dan ke perut yang melengkung (2.51-52)" });
    const spear = part(sp, cyl(0.05, 3, 10), { pal: 'red', tone: 'hi', name: "Tombak Laocoon" }); spear.userData.home = null;
    let p = M.horseU(0);
    labels.push(live(() => p.shake > 0.1 ? V(X, 5.6, 0) : null, () => "“stetit illa tremens”: ia berdiri bergetar", "vec red"),
      live(() => p.shake > 0.1 ? V(X + 1, 1.6, 1.2) : null, () => "“insonuere cavae … cavernae”: rongga-rongga itu bergema", "vec blue"));
    const A = V(X - 9, 3, 0), B = V(X - 4.2, 0, 0.6);
    ups.push(s => {
      p = M.horseU(M.U(s, 'horse'));
      lp.position.lerpVectors(A, B, p.run); lp.position.y = 3 * (1 - smooth(0.3, 0.9, p.run)) * (1 - p.run) + 0;
      lp.visible = p.out > 0.2;
      const from = V(X - 3.6, 1.6, 0.6), to = V(X - 1.3, 2.6, 0.2);
      T1.lerpVectors(from, to, p.throw); spear.position.copy(T1);
      T2.subVectors(to, from).normalize(); spear.quaternion.setFromUnitVectors(V(0, 1, 0), T2);
      spear.visible = p.throw > 0.01 && p.out > 0.2;
      H.g.rotation.z = 0.025 * p.shake * Math.sin(TAU * M.clk(s, 'horse') * 2);
    });
  }

  // ---------- 4.6: into the city, 2.234-245 ----------
  {
    const X = ST.walls;
    const wl = asm('walls', root, { title: "Dinding", sub: "“dividimus muros et moenia pandimus urbis”: kami membelah tembok (2.234)" });
    for (const z of [-6, -3.5, 3.5, 6]) slab(wl, 1.4, 3.4, 2.4, [X, 1.7, z], { pal: 'base', name: "Tembok Troya" });
    const hs = asm('horse2', root, { title: "“scandit fatalis machina muros”", sub: "mesin maut itu memanjat tembok (2.237), sarat dengan senjata" });
    const H = horse(hs, { name: "Kuda kayu", s: 0.8 }); H.g.traverse(o => { if (o.userData?.home) o.userData.home = null; });
    const ha = asm('halts', root, { title: "“quater … substitit”", sub: "empat kali ia berhenti di gerbang, empat kali senjata-senjata berdentang di dalam (2.242-243)" });
    const rings = Array.from({ length: M.HALTS }, (_, i) => { const r = part(ha, new THREE.TorusGeometry(0.5 + 0.1 * i, 0.05, 8, 40), { pal: 'red', tone: 'hi', name: `Perhentian ${i + 1}` }); r.userData.home = null; r.rotation.y = Math.PI / 2; return r; });
    const kids = asm('children', root, { title: "Bangsa Troya", sub: "“pueri circum innuptaeque puellae sacra canunt”: anak laki-laki dan gadis-gadis menyanyikan puji-pujian di sekelilingnya (2.238-239)" });
    const ch = pawns(kids, 12, { pal: 'paper', name: "Bangsa Troya menarik tali" });
    let h = { halt: -1 };
    labels.push(live(() => h.halt >= 0 && h.halt < M.HALTS ? V(X, 6.2, 0) : null, () => `berhenti ke-${h.halt + 1} dari ${M.HALTS}: “utero sonitum quater arma dedere”`, "vec red"));
    ups.push(s => {
      const p = M.wallsU(M.U(s, 'walls'));
      h = M.horseAt(p.roll);
      const x = X - 12 + 24 * h.x;
      H.g.position.set(x, 0, 0); H.g.visible = p.out > 0.2;
      rings.forEach((r, i) => { r.visible = h.halt === i && p.out > 0.2; r.position.set(x + 1.2, 2.4, 0); r.scale.setScalar(1 + 1.5 * (h.clang ?? 0)); });
      ch.begin(); for (let i = 0; i < 12; i++) ch.put(x + 3.2 + 0.55 * (i >> 1), 0, i % 2 ? 1.2 : -1.2, p.out); ch.end();
    });
  }

  return { labels, update(s, lk) { look = lk || {}; for (const f of ups) f(s); } };
}
