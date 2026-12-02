// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The Bay of Naples as a
// paper relief cut to its coast, with the Elder's crossing and the nephew's flight; letter 6.16 as a leaf of its 22
// sections; Vesuvius and its cloud rising like an umbrella pine beside a dial of the twelve Roman hours; the house at
// Stabiae filling with ash; the flight from Misenum under the black cloud; and 6.16.11 as word tiles.
// Colour code: red is the eruption and the Elder (his route, the cloud, the ash, the seventh hour, the participle that
// is his); blue the nephew and the sea (his flight, his mother, the sea drawing back, the helmsman's dative pair).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, V } from '../engine/parts.js';
import { leaf, pawn, pawns, mark, live, slab, block, place, swarm, fader, setFade } from '../text.js';
import { tileRow, plate } from '../latin.js';
import { ship } from '../maps.js';
import * as M from './model.js';

export const ST = { bay: 0, letter: 50, cloud: 90, court: 130, flight: 175, grammar: 220 };
const COS = Math.cos(M.BAY0[1] * Math.PI / 180);
// the world point of (lon, lat) on the bay relief (y above the land's top)
export const bayAt = (lon, lat, y = 0.4) => [ST.bay + (lon - M.BAY0[0]) * COS * M.KM, y, -(lat - M.BAY0[1]) * M.KM];

const { smooth } = M, TAU = 2 * Math.PI;
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
// a tube along [lon, lat] points over the bay, drawn to u by set(u)
function trail(parent, pts, { pal = 'red', r = 0.09, name = "Rute", n = 80, lift = 0.5 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(([lo, la]) => V(...bayAt(lo, la, lift))), false, 'centripetal');
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null; m.visible = false;
  const q = Array.from({ length: n + 1 }, () => V());
  m.at = u => c.getPointAt(Math.min(Math.max(u, 0), 1));
  m.set = u => { m.visible = u > 0.01; if (!m.visible) return; for (let i = 0; i <= n; i++) c.getPointAt(Math.min(u * i / n, 1), q[i]); geo.update(q); };
  return m;
}
// a growing arch between two points (an agreement)
function growArch(parent, { pal = 'red', r = 0.05, name = "Kesesuaian", n = 40 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null; m.visible = false;
  const pts = Array.from({ length: n + 1 }, () => V());
  let c = null;
  m.between = (A, B, h) => { const top = Math.max(A.y, B.y) + h; c = new THREE.CubicBezierCurve3(A.clone(), V(A.x, top, A.z), V(B.x, top, B.z), B.clone()); };
  m.set = u => { m.visible = !!c && u > 0.02; if (!m.visible) return; for (let i = 0; i <= n; i++) c.getPoint(u * i / n, pts[i]); geo.update(pts); };
  return m;
}
const FLAKE = new THREE.IcosahedronGeometry(0.12, 0);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let look = {};

  // ---------- opener and 2.1-2.3: the Bay of Naples ----------
  {
    const proj = ([lo, la]) => { const p = bayAt(lo, la); return [p[0], p[2]]; };
    const sea = asm('bay', root, { title: "Teluk Napoli", sub: "sinus: Misenum di tanjung utaranya, Stabiae di seberangnya ke selatan" });
    slab(sea, 27, 0.2, 15, [ST.bay, -0.1, 1.2], { pal: 'base', tone: 'lo', name: "Teluk" });
    const ld = asm('land', root, { title: "Campania", sub: "pantai seperti sekarang, disederhanakan" });
    plate(ld, M.COAST.map(proj), { y: 0, depth: 0.4, name: "Campania" });
    plate(ld, M.CAPRI.map(proj), { y: 0, depth: 0.4, name: "Capreae (Capri)" });
    const vs = asm('vesuvius', root, { title: 'Vesuvius', sub: "tingginya sekitar 1,280 m sekarang, digambar jauh lebih tinggi daripada skala peta" });
    const vp = bayAt(...M.PLACES.Vesuvius, 0.4);
    part(vs, new THREE.ConeGeometry(1.3, 2, 40), { pal: 'paper', name: 'Vesuvius', pos: [vp[0], 0.4 + 1, vp[2]] });
    const plume = part(vs, cyl(0.25, 1, 16, 0.25), { pal: 'red', tone: 'hi', name: "Kolom" }); plume.userData.home = null;
    const top = part(vs, new THREE.SphereGeometry(1, 24, 12), { pal: 'red', name: "Awan yang melebar" }); top.userData.home = null;
    const pl = asm('places', root, { title: "Kota-kota", sub: "Misenum, Puteoli, Neapolis, Herculaneum, Pompeii, Stabiae" });
    for (const [n, p] of Object.entries(M.PLACES)) if (n !== 'Vesuvius') {
      const q = bayAt(...p, 0.4), g = new THREE.Group(); g.position.set(...q); pl.add(g);
      part(g, cyl(0.04, 0.6, 8), { pal: 'dark', name: n, pos: [0, 0.3, 0] });
      part(g, new THREE.SphereGeometry(0.16, 14, 10), { pal: n === 'Stabiae' ? 'red' : n === 'Misenum' ? 'blue' : 'ink', tone: 'hi', name: n, pos: [0, 0.65, 0] });
    }
    const el = asm('elder', root, { title: "Penyeberangan Pliny Tua", sub: "“properat illuc unde alii fugiunt”: ia bergegas ke tempat orang lain melarikan diri (6.16.10)" });
    const R = trail(el, M.ELDER, { pal: 'red', name: "Rute Pliny Tua" });
    const boat = ship(el, { name: "Quadrireme", s: 1.2, masts: 1 }); boat.traverse(o => { if (o.userData) o.userData.home = null; });
    const ne = asm('nephew', root, { title: "Pelarian sang keponakan", sub: "“excedere oppido visum”: kami memutuskan meninggalkan kota (6.20.7)" });
    const N = trail(ne, M.NEPHEW, { pal: 'blue', r: 0.11, name: "Pelarian sang keponakan" });
    labels.push(...Object.entries(M.PLACES).map(([n, p]) => mark(n === 'Capreae' ? "Capreae (Capri)" : n, () => V(...bayAt(...p, n === 'Vesuvius' ? 3.2 : 1.5)), n === 'Stabiae' || n === 'Vesuvius' ? "vec red" : n === 'Misenum' ? "vec blue" : 'tick')),
      mark("sinus: teluk", () => V(...bayAt(14.27, 40.72, 0.2)), 'board'));
    ups.push(s => {
      const u = M.U(s, 'bay'), p = M.bayU(u), c = smooth(0, 0.3, u) * p.out;
      plume.scale.set(1, 0.1 + 3.6 * c, 1); plume.position.set(vp[0], 2.4 + 1.8 * c, vp[2]); plume.visible = c > 0.02;
      top.scale.set(0.2 + 1.6 * c, 0.15 + 0.4 * c, 0.2 + 1.6 * c); top.position.set(vp[0] + 0.5 * c, 2.4 + 3.6 * c, vp[2] + 0.5 * c); top.visible = c > 0.02;
      R.set(p.elder * p.out); N.set(p.nephew * p.out);
      const a = R.at(p.elder), b = R.at(Math.min(p.elder + 0.01, 1));
      boat.position.copy(a).add(V(0, -0.35, 0)); boat.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); boat.visible = p.out > 0.3;
    });
  }

  // ---------- 2.1: letter 6.16 as a leaf of its sections ----------
  {
    const X = ST.letter;
    const lt = asm('letter', root, { title: "Surat 6.16", sub: "C. PLINIUS TACITO SUO S.: Pliny kepada temannya Tacitus, salam" });
    const L = leaf(lt, M.WORDS16, { pos: [X, 0, 0], width: 8, gap: 0.42, name: "Surat 6.16", lineName: i => `Bagian ${i + 1}: ${M.WORDS16[i]} kata` });
    const fr = asm('frame', root, { title: "Bingkai", sub: "bagian 1-3 dan 21-22: kepada Tacitus, tentang menulis" });
    const na = asm('narrative', root, { title: "Narasinya", sub: "bagian 4-20: dua hari terakhir Pliny Tua" });
    pawn(fr, { pal: 'blue', name: "Pliny Muda, yang menulis", pos: [X - 7, 0, 1], s: 2 });
    pawn(fr, { pal: 'paper', name: "Tacitus, sejarawan yang meminta", pos: [X + 7, 0, 1], s: 2 });
    let st = [0, 0, 0];
    const marked = [false, false, false], pals = ['blue', 'red', 'blue'];
    const side = (i, dx) => { const p = L.at(i); p.x = X + dx; return p; };
    labels.push(...M.WORDS16.map((w, i) => mark(`${i + 1}`, () => side(i, -4.8), 'tick')),
      live(() => st[0] > 0.5 ? side(1, 6.4) : null, () => "1-3: kamu meminta, maka aku menulis", "vec blue"),
      live(() => st[1] > 0.5 ? side(11, 6.4) : null, () => "4-20: narasinya", "vec red"),
      live(() => st[2] > 0.5 ? side(21, 6.4) : null, () => "21-22: sebuah surat, bukan sejarah", "vec blue"));
    ups.push(s => {
      const p = M.letterU(M.U(s, 'letter'));
      st = p.mark.map(m => m * p.out);
      st.forEach((v, k) => { if ((v > 0.5) !== marked[k]) { marked[k] = v > 0.5; const P = M.PARTS16[k]; for (let n = P.from; n <= P.to; n++) L.mark(n - 1, marked[k] ? pals[k] : 'paper'); } });
    });
  }

  // ---------- 2.1: the cloud like a pine (6.16.4-6), and the seventh hour ----------
  {
    const X = ST.cloud;
    const mt = asm('mountain', root, { title: 'Vesuvius', sub: "“incertum procul intuentibus ex quo monte”: dari jauh, tak seorang pun bisa mengatakan gunung yang mana" });
    part(mt, new THREE.ConeGeometry(5, 4, 48), { pal: 'paper', name: 'Vesuvius', pos: [X, 2, 0] });
    const cl = asm('cloud', root, { title: "Awan", sub: "“non alia magis arbor quam pinus expresserit”: tak ada pohon selain pinus yang bisa mengungkapkan bentuknya (6.16.5)" });
    const trunk = part(cl, cyl(0.6, 1, 24, 0.9), { pal: 'red', name: "“longissimo velut trunco”: seakan di atas batang yang sangat panjang" }); trunk.userData.home = null;
    const crown = part(cl, new THREE.SphereGeometry(1, 32, 16), { pal: 'red', name: "“quibusdam ramis diffundebatur”: ia melebar menjadi cabang-cabang" }); crown.userData.home = null;
    const as = asm('ash', root, { title: "Abu dan batu apung", sub: "“prout terram cineremve sustulerat”: sesuai apakah ia membawa tanah atau abu (6.16.6)" });
    const flakes = swarm(as, FLAKE, M.ASH, { pal: 'dark', name: "Abu", o: [X, 8, 0], r: 14 });
    const fl = Array.from({ length: M.ASH }, () => ({ x: (rand() - 0.5) * 12, z: (rand() - 0.5) * 6, ph: rand() }));
    const hr = asm('hours', root, { title: "Hari Romawi", sub: "dua belas jam dari matahari terbit sampai terbenam; “hora fere septima”, sekitar jam ketujuh (6.16.4)" });
    const DX = X + 14;
    for (let h = 1; h <= 12; h++) {
      const a = Math.PI * (1 - (h - 0.5) / 12), r = 4.4;
      part(hr, box(1.0, 0.3, 0.6, 0.05), { pal: h === M.SEVENTH ? 'red' : 'paper', tone: h === M.SEVENTH ? 'hi' : 'mid', name: `Jam ${h}`, pos: [DX + r * Math.cos(a), 0.15 + r * Math.sin(a), 0], rot: [0, 0, a - Math.PI / 2] });
    }
    slab(hr, 10, 0.2, 1, [DX, -0.1, 0], { pal: 'base', tone: 'lo', name: "Horizon" });
    let p = M.cloudU(0);
    labels.push(mark("matahari terbit: jam 1 dimulai", () => V(DX - 5.6, 0.5, 0), 'tick'), mark("matahari terbenam: jam 12 berakhir", () => V(DX + 5.6, 0.5, 0), 'tick'),
      mark("hora septima", () => V(DX + 4.4 * Math.cos(Math.PI * (1 - 6.5 / 12)), 5.2, 0), "vec red"), mark('noon', () => V(DX, 5.6, 0), 'tick'),
      live(() => p.crown > 0.5 ? V(X + 8, 15.2, 0) : null, () => "“in latitudinem vanescebat”: ia menipis ke samping", "vec red"),
      live(() => p.trunk > 0.5 ? V(X - 3.4, 9, 0) : null, () => "“velut trunco”", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'cloud'), u = M.U(s, 'cloud');
      p = M.cloudU(u);
      const H = 8 * p.trunk * p.out;
      trunk.scale.set(1, Math.max(H, 1e-3), 1); trunk.position.set(X, 4 + H / 2, 0); trunk.visible = H > 0.05;
      const w = (1 + 6 * p.crown) * p.out;
      crown.scale.set(w, 0.6 + 1.2 * p.crown, w * 0.8); crown.position.set(X + 0.8 * p.crown, 4 + H + 0.6, 0); crown.visible = p.crown > 0.01 && p.out > 0.05;
      flakes.begin();
      for (const f of fl) { const t = M.frac(c / M.ASH_FALL + f.ph); flakes.put(X + f.x * (0.4 + p.crown), 14 - 13 * t, f.z, p.ash * p.out); }
      flakes.end();
    });
  }

  // ---------- 2.2: Stabiae, the house filling (6.16.13-19) ----------
  {
    const X = ST.court;
    const vi = asm('villa', root, { title: "Rumah Pomponianus", sub: "Stabiae: kamar tidur (cubiculum) yang terbuka ke sebuah halaman (area)" });
    slab(vi, 16, 0.2, 10, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "Lantai" });
    const wallM = shadeMat('paper', { opacity: 0.5 });
    for (const [x, z, w, d] of [[-4, -2, 6, 0.3], [-4, 2, 6, 0.3], [-7, 0, 0.3, 4.3]]) part(vi, box(w, 2.6, d, 0.04), { name: "Dinding-dinding kamar tidur", pos: [X + x, 1.3, z], mat: wallM });
    part(vi, box(0.3, 2.6, 1.2, 0.04), { name: "Dinding kamar tidur", pos: [X - 1, 1.3, -1.45], mat: wallM });
    part(vi, box(0.3, 2.6, 1.2, 0.04), { name: "Dinding kamar tidur", pos: [X - 1, 1.3, 1.45], mat: wallM });
    const sl = asm('sleeper', root, { title: "Pliny Tua tidur", sub: "“quievit verissimo quidem somno”: ia tidur dengan tidur yang sesungguhnya, napasnya terdengar di pintu (6.16.13)" });
    const me = pawn(sl, { pal: 'red', name: "Pliny Tua", s: 1.6 }); me.traverse(o => { if (o.userData) o.userData.home = null; });
    const ar = asm('area', root, { title: "Halaman yang terisi", sub: "“cinere mixtisque pumicibus oppleta surrexerat”: halaman itu telah meninggi, dipenuhi abu dan batu apung (6.16.14)" });
    const fill = block(ar, 'red', "Abu dan batu apung di halaman");
    const ot = asm('others', root, { title: "Di tempat terbuka", sub: "“cervicalia capitibus imposita linteis constringunt”: mereka mengikat bantal di kepala dengan kain (6.16.16)" });
    const ppl = pawns(ot, 6, { pal: 'paper', name: "Pomponianus dan para penghuni rumah" });
    const pil = swarm(ot, new THREE.BoxGeometry(0.42, 0.14, 0.36), 6, { pal: 'blue', tone: 'mid', name: "Bantal terikat", o: [X, 1, 0], r: 12 });
    const pum = swarm(ar, FLAKE, 40, { pal: 'dark', name: "Batu apung berjatuhan", o: [X, 4, 0], r: 12 });
    const pf = Array.from({ length: 40 }, () => ({ x: (rand() - 0.2) * 12, z: (rand() - 0.5) * 8, ph: rand() }));
    const sh = asm('shore', root, { title: "Di pantai", sub: "“super abiectum linteum recubans”: berbaring di atas seprai yang dibentangkan (6.16.18)" });
    slab(sh, 2.4, 0.06, 1, [X + 5.5, 0.03, 3.4], { pal: 'paper', name: "Lembaran" });
    const fl = asm('sulfur', root, { title: "Nyala api dan belerang", sub: "“flammae flammarumque praenuntius odor sulpuris”: nyala api, dan bau belerang yang mendahuluinya (6.16.18)" });
    const glow = block(fl, 'red', "Nyala api di cakrawala");
    let p = M.courtU(0);
    labels.push(mark('cubiculum', () => V(X - 4, 3.1, 0), 'mark'), mark('area', () => V(X + 3.5, 3.1, 0), 'mark'),
      live(() => p.fill > 0.1 && p.wake < 0.5 ? V(X - 0.5, 2.6, 2.4) : null, () => p.fill * M.FILL_MAX > M.DOOR * 0.8 ? "“exitus negaretur”: jalan keluar akan tertutup" : "“si longior in cubiculo mora”: jika ia tinggal lebih lama", "vec red"),
      live(() => p.shore > 0.5 ? V(X + 5.5, 2, 3.4) : null, () => "“semel atque iterum frigidam aquam poposcit”", "vec red"));
    const bed = V(X - 4, 0.25, 0), door = V(X - 1, 0, 0), open = V(X + 3, 0, 0), shore = V(X + 5.5, 0.1, 3.4);
    ups.push(s => {
      const c = M.clk(s, 'court'), u = M.U(s, 'court');
      p = M.courtU(u);
      const f = M.FILL_MAX * p.fill * p.out;
      place(fill, X - 0.85, X + 7.5, 0, Math.max(f, 1e-3), -4.5, 4.5); fill.visible = f > 0.02;
      // asleep, then woken and out through the door, then out to the shore
      if (p.wake < 0.5) { me.position.copy(bed); me.rotation.z = Math.PI / 2; }
      else { me.rotation.z = 0; if (p.shore < 0.01) me.position.lerpVectors(door, open, p.out_); else me.position.lerpVectors(open, shore, p.shore); me.position.y = p.shore > 0.5 ? 0.15 : f; if (p.shore > 0.9) { me.rotation.z = Math.PI / 2; me.position.y = 0.25; } }
      me.visible = p.out > 0.2;
      ppl.begin(); pil.begin();
      for (let i = 0; i < 6; i++) { const x = X + 2 + 0.9 * (i % 3), z = (i < 3 ? -1 : 1) * 1.4, sc = p.out_ * p.out; ppl.put(x, f, z, sc); pil.put(x, f + 0.78, z, sc); }
      ppl.end(); pil.end();
      pum.begin(); for (const q of pf) { const t = M.frac(c / 3 + q.ph); pum.put(X + q.x, 6 - 6 * t, q.z, smooth(0.04, 0.12, u) * p.out); } pum.end();
      place(glow, X + 7.6, X + 7.9, 0, 0.1 + 2 * p.shore * p.out, -3, 3); glow.visible = p.shore > 0.02;
    });
  }

  // ---------- 2.3-2.4: Misenum, and the flight under the black cloud ----------
  {
    const X = ST.flight;
    const rd = asm('road', root, { title: "Jalan keluar dari Misenum", sub: "“egressi tecta consistimus”: setelah melewati bangunan-bangunan kami berhenti (6.20.8)" });
    slab(rd, 22, 0.2, 3, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "Jalan" });
    for (let i = 0; i < 4; i++) part(rd, box(1.6, 1.4 + 0.3 * (i % 2), 1.6, 0.05), { pal: 'paper', name: "Rumah-rumah di Misenum", pos: [X - 9 + 1.9 * (i % 2), 0.7, -3 + 6 * (i >> 1) - 0 ] });
    const sea = asm('sea', root, { title: "Laut yang menyurut", sub: "“mare in se resorberi … videbamus”: kami melihat laut terisap kembali ke dalam dirinya (6.20.9)" });
    const water = block(sea, 'blue', "Laut");
    const beached = swarm(sea, new THREE.SphereGeometry(0.12, 10, 8), 10, { pal: 'paper', name: "“multa animalia maris siccis harenis”: makhluk laut di atas pasir kering", o: [X, 0, -5], r: 12 });
    const fam = asm('family', root, { title: "Pliny dan ibunya", sub: "“manum eius amplexus addere gradum cogo”: menggandeng tangannya, aku memaksanya mempercepat langkah (6.20.12)" });
    const son = pawn(fam, { pal: 'blue', name: "Pliny, 17", s: 1.3 }), mom = pawn(fam, { pal: 'blue', name: "Ibunya", s: 1.2 });
    for (const g of [son, mom]) g.traverse(o => { if (o.userData) o.userData.home = null; });
    const cr = asm('crowd', root, { title: "Kerumunan", sub: "“ingentique agmine abeuntes premit et impellit”: barisan besar mendesak dan mendorong kami (6.20.7)" });
    const crowd = pawns(cr, M.CROWD, { pal: 'paper', name: "Penduduk kota" });
    const ca = asm('carts', root, { title: "Kereta-kereta", sub: "“in contrarias partes agebantur”: kereta-kereta digerakkan ke arah berlawanan, di tanah datar (6.20.8)" });
    const carts = [0, 1].map(i => { const g = new THREE.Group(); ca.add(g); part(g, box(1.4, 0.5, 0.9, 0.05), { name: "Sebuah kereta", pos: [0, 0.55, 0] }); for (const x of [-0.45, 0.45]) { const w = part(g, cyl(0.26, 0.1, 16), { pal: 'dark', name: "Sebuah roda", pos: [x, 0.26, 0.5] }); w.rotation.x = Math.PI / 2; } g.traverse(o => { if (o.userData) o.userData.home = null; }); return g; });
    const nb = asm('blackcloud', root, { title: "Awan hitam", sub: "“nubes atra et horrenda”; “torrentis modo infusa terrae”: tercurah di atas daratan seperti arus deras (6.20.9, 6.20.13)" });
    const cloud = part(nb, box(1, 1, 1, 0.3), { name: "Awan hitam", mat: fader('ink', 0.6) }); cloud.userData.home = null;
    let p = M.flightU(0);
    labels.push(live(() => p.sea > 0.5 && p.out > 0.3 ? V(X - 2, 0.8, -6) : null, () => "“processerat litus”: pantai telah maju", "vec blue"),
      live(() => p.dark > 0.5 ? V(X + 3, 4.6, 0) : null, () => "“nox … qualis in locis clausis lumine exstincto”", "vec red"),
      live(() => p.light > 0.5 ? V(X + 7, 3, 0) : null, () => "“tandem illa caligo tenuata”: akhirnya kegelapan itu menipis", 'tick'));
    ups.push(s => {
      const c = M.clk(s, 'flight'), u = M.U(s, 'flight');
      p = M.flightU(u);
      const sea = 1 - 0.6 * p.sea;
      place(water, X - 11, X + 11, -0.05, 0.2, -8.5, -8.5 + 3.6 * sea);
      beached.begin(); for (let i = 0; i < 10; i++) beached.put(X - 8 + 1.7 * i, 0.1, -5 + (i % 3) * 0.5 - 0.4, p.sea * p.out); beached.end();
      carts.forEach((g, i) => { g.position.set(X - 3 + 4 * i + 0.8 * Math.sin(TAU * c / M.CART_SWAY + i * Math.PI) * smooth(0.04, 0.2, u) * (1 - p.walk), 0, 2.6); g.visible = p.out > 0.2; });
      const x = X - 7 + 15 * p.walk;
      son.position.set(x + 0.5, 0, 0.3); mom.position.set(x, 0, -0.3); son.visible = mom.visible = p.out > 0.2;
      crowd.begin(); for (let i = 0; i < M.CROWD; i++) crowd.put(x - 1.5 - 0.7 * (i >> 1) + 0.2 * Math.sin(TAU * (c / 4 + i / 7)), 0, (i % 2 ? 0.9 : -0.9) * 1.1, p.walk > 0.01 ? p.out : 0); crowd.end();
      // the cloud rolls in from behind (the sea side and the town) and covers them, then thins
      const cx = X - 14 + 18 * p.dark, cover = p.dark * (1 - p.light) * p.out;
      cloud.scale.set(8 + 10 * p.dark, 5, 10); cloud.position.set(cx, 2.5, 0); setFade(cloud, 0.55 * cover);
    });
  }

  // ---------- grammar: 6.16.11 as tiles ----------
  {
    const X = ST.grammar;
    const ln = asm('line11', root, { title: "Surat 6.16.11", sub: "“Fortes fortuna iuvat: Pomponianum pete.”" });
    const pal = i => M.G11[i].k === 'a' ? 'red' : M.G11[i].k === 'b' ? 'blue' : 'paper';
    const R = tileRow(ln, M.G11.map(o => o.w), { at: [X - 12, 0, 0], cw: 0.22, min: 0.9, h: 0.3, d: 1.1, gap: 0.22, pal, name: (w, i) => `${w}: ${M.G11[i].g}` });
    const pa = asm('subject', root, { title: "Cunctatus … inquit", sub: "partisip yang menggambarkan subjek kata kerja utama" });
    const pb = asm('dative', root, { title: "gubernatori … monenti", sub: "kata benda datif dan partisip, membungkus klausa ut" });
    const iA = M.G11.map((o, i) => o.k === 'a' ? i : -1).filter(i => i >= 0), iB = M.G11.map((o, i) => o.k === 'b' ? i : -1).filter(i => i >= 0);
    const A = growArch(pa, { pal: 'red', name: "Cunctatus menggambarkan orang yang berbicara" }), B = growArch(pb, { pal: 'blue', name: "monenti sepadan dengan gubernatori" });
    A.between(R.at(iA[0], 0.05), R.at(iA[1], 0.05), 3.4); B.between(R.at(iB[0], 0.05), R.at(iB[1], 0.05), 1.8);
    let p = M.grammarU(0);
    labels.push(...M.G11.map((o, i) => mark(o.w, () => R.at(i, 0.45), o.k === 'a' ? "vec red" : o.k === 'b' ? "vec blue" : 'mark')),
      live(() => p.b > 0.9 ? V(R.x(8) + X - 12, 0.6, 1.4) : null, () => "ut … faceret: perintah tak langsung", 'tick'),
      live(() => p.b > 0.9 ? V(R.x(3) + X - 12, 0.6, 1.4) : null, () => "an … flecteret: pertanyaan tak langsung", 'tick'));
    ups.push(s => { p = M.grammarU(M.U(s, 'grammar')); A.set(p.a * p.out); B.set(p.b * p.out); });
  }

  return { labels, update(s, lk) { look = lk || {}; for (const f of ups) f(s); } };
}
