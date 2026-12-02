// The figure: one scene per idea, spread along +x. The Mediterranean from Rome to Sinope with the places of the letters;
// Curtius Rufus before the towering figure of Africa and the four things she foretold; the haunted house at Athens in
// plan, the chained ghost leading Athenodorus to the courtyard where the bones lie; two sleepers whose hair is cut in
// the night; an aqueduct of arches from a spring, half fallen and rebuilt in brick; the steps of Harpocras's citizenship;
// and letters crossing between Pliny and Calpurnia.
// Colour code: red is what the page is about (Pliny's province, the prophecy fulfilled, Athenodorus, the cut hair,
// the brick rebuilding, Roman citizenship, Pliny's letters); blue the second thing (the apparition, the ghost, the
// water, Alexandrian citizenship, Calpurnia's letters). Every moving thing runs on loops that close on the scene's run.
import * as THREE from 'three';
import { part, box, cyl, V, shadeMat } from '../engine/parts.js';
import { pawn, pawns, swarm, mark, live, slab, block, place } from '../text.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { map: 0, africa: 50, house: 85, hair: 125, aqueduct: 160, ladder: 200, letters: 235 };
export const MAP = { key: 'islam', at: [ST.map, 0, 0], width: 90, crop: [8, 38, 29, 45] };
export function geoAt(lon, lat, y = 0.3) {
  const m = MAPS[MAP.key], cosR = Math.cos(m.ref * Math.PI / 180), k = MAP.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [MAP.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, y, MAP.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const { smooth } = M, TAU = 2 * Math.PI;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the places of the letters ----------
  {
    const map = hexMap(root, MAP.key, { at: MAP.at, width: MAP.width, crop: MAP.crop, graticule: 5, name: "Daratan" });
    const pv = asm('province', root, { title: "Bithynia-Pontus", sub: "Wilayah Pliny di Laut Hitam, 110-113 CE" });
    const prov = map.layer(pv, { where: t => t.lon > 28.5 && t.lon < 37.5 && t.lat > 40.2 && t.lat < 42.4, pal: 'red', name: "Bithynia-Pontus" });
    const pl = asm('places', root, { title: "Tempat-tempat dalam surat", sub: "Rom, Athens, Carthage, Alexandria, Nicomedia, Sinope" });
    M.PLACES.forEach(p => map.pin(pl, ...p.at, { pal: p.pliny ? 'red' : p.name === 'Rome' ? 'blue' : 'ink', name: `${p.name}: ${p.role}`, s: 2 }));
    const route = map.growRoute(pl, [[12.5, 41.9], [18, 40.5], [23.7, 38.5], [26.3, 40.2], [29.92, 40.77]], { pal: 'blue', r: 0.1, lift: 0.2, arc: 0.04, name: "Surat antara Pliny dan Trajan" });
    labels.push(...M.PLACES.map(p => mark(p.name, () => V(...geoAt(p.at[0], p.at[1], 1.4)), p.pliny ? "vec red" : 'tick')));
    ups.push(s => { const p = M.mapU(M.U(s, 'map')); prov.all(p.go > 0.1 ? 1 : 0); map.flush(); route.set(Math.max(p.go, 0.005)); route.visible = p.out > 0.3 && p.go > 0.01; });
  }

  // ---------- 3.1: Curtius Rufus and Africa (7.27.2-3) ----------
  {
    const X = ST.africa;
    const cr = asm('curtius', root, { title: "Curtius Rufus", sub: "“tenuis adhuc et obscurus”: masih miskin dan tidak dikenali, dalam kakitangan gabenor di Africa" });
    pawn(cr, { pal: 'paper', name: "Curtius Rufus", pos: [X - 4, 0, 1], s: 1.6 });
    const af = asm('africa', root, { title: "Sosok Africa", sub: "“mulieris figura humana grandior pulchriorque”: sosok seorang wanita, lebih besar dan lebih jelita daripada manusia" });
    const fig = pawn(af, { pal: 'blue', name: "Afrika", s: 5 }); fig.traverse(o => { if (o.userData) o.userData.home = null; });
    const pr = asm('prophecy', root, { title: "Ramalan", sub: "“Facta sunt omnia”: segala-galanya menjadi kenyataan (7.27.3)" });
    const steps = M.PROPHECY.map(t => block(pr, 'red', t));
    let p = M.africaU(0);
    labels.push(...M.PROPHECY.map((t, k) => live(() => p.told[k] > 0.5 ? V(X + 3 + 2.6 * k, 1.6 + 0.9 * k + 1, 0) : null, () => t, "vec red")));
    ups.push(s => {
      p = M.africaU(M.U(s, 'africa'));
      fig.position.set(X - 0.5, 0, -1); fig.scale.setScalar(5 * Math.max(p.appear * p.out, 1e-3)); fig.visible = p.appear * p.out > 0.02;
      steps.forEach((m, k) => { const g = p.told[k] * p.out; place(m, X + 2 + 2.6 * k, X + 4.2 + 2.6 * k, 0, (0.9 + 0.9 * k) * g, -0.8, 0.8); m.visible = g > 0.02; });
    });
  }

  // ---------- 3.1-3.2: the house at Athens (7.27.5-11), in plan ----------
  {
    const X = ST.house;
    const ho = asm('house', root, { title: "Rumah di Athens", sub: "“spatiosa et capax domus sed infamis et pestilens”: lapang, tetapi terkenal buruk dan membawa maut (7.27.5)" });
    // rooms around a courtyard (area): front, two sides, back
    for (const [x, z, w, d] of [[-6, 0, 3, 8], [0, -3.5, 9, 1.4], [0, 3.5, 9, 1.4], [6, 0, 3, 8]]) {
      slab(ho, w, 0.15, d, [X + x, 0.07, z], { pal: 'base', tone: 'lo', name: "Sebuah bilik" });
      slab(ho, w, 1.4, 0.15, [X + x, 0.7, z - d / 2], { pal: 'paper', tone: 'lo', name: "Dinding" });
    }
    const ar = asm('area', root, { title: "Halaman dalam", sub: "“postquam deflexit in aream domus, repente dilapsa”: ia membelok ke halaman dan tiba-tiba menghilang (7.27.10)" });
    slab(ar, 8.6, 0.08, 5.4, [X + 0.6, 0.04, 0], { pal: 'paper', tone: 'lo', name: "Halaman (area)" });
    const mk = part(ar, box(0.5, 0.2, 0.5, 0.05), { pal: 'blue', name: "“herbas et folia concerpta signum loco ponit”: dia menandakan tempat itu dengan rumput dan daun", pos: [X + 2.4, 0.2, 0.5] });
    const bones = part(ar, box(1.6, 0.25, 0.5, 0.08), { pal: 'paper', name: "“ossa inserta catenis”: tulang terikat dalam rantai", pos: [X + 2.4, 0.15, 0.5] }); bones.userData.home = null;
    const at = asm('athenodorus', root, { title: "Athenodorus", sub: "ahli falsafah yang menyewa rumah itu dan berjaga menulis (7.27.7)" });
    const ap = pawn(at, { pal: 'red', name: "Athenodorus", s: 1.4 }); ap.traverse(o => { if (o.userData) o.userData.home = null; });
    slab(at, 1, 0.6, 0.7, [X - 6, 0.3, 0.9], { pal: 'base', name: "“pugillares stilum lumen”: papan tulis, stilus dan pelita" });
    const gh = asm('ghost', root, { title: "Hantu (idolon)", sub: "“senex macie et squalore confectus … cruribus compedes, manibus catenas gerebat”: seorang lelaki tua berantai" });
    const mat = shadeMat('blue', { opacity: 0.55 });
    const gg = new THREE.Group(); gh.add(gg);
    part(gg, new THREE.CylinderGeometry(0.14, 0.24, 0.62, 14), { name: "Hantu", mat, pos: [0, 0.31, 0] });
    part(gg, new THREE.SphereGeometry(0.18, 16, 12), { name: "Hantu", mat, pos: [0, 0.8, 0] });
    part(gg, new THREE.TorusGeometry(0.22, 0.04, 8, 20), { pal: 'ink', name: "Rantai", pos: [0, 0.4, 0], rot: [Math.PI / 2, 0, 0] });
    gg.scale.setScalar(1.4); gg.traverse(o => { if (o.userData) o.userData.home = null; });
    let p = M.houseU(0);
    labels.push(live(() => p.clank > 0.5 && p.beckon < 0.5 ? V(X - 6, 2.6, -2) : null, () => "“concuti ferrum, vincula moveri”", "vec blue"),
      live(() => p.beckon > 0.3 && p.walk < 0.1 ? V(X - 4.5, 2.8, 0) : null, () => "“innuebatque digito similis vocanti”", "vec blue"),
      live(() => p.dig > 0.5 ? V(X + 2.4, 1.6, 0.5) : null, () => "“inveniuntur ossa inserta catenis”", "vec red"));
    ups.push(s => {
      p = M.houseU(M.U(s, 'house'));
      const gx = X - 4.6 + 7 * p.walk, show = (p.clank > 0.3 && p.vanish < 0.99) * p.out;
      gg.position.set(gx, 0.15, 0.5 * p.walk); gg.visible = show > 0.5;
      ap.position.set(X - 6 + (gx - (X - 4.6)) * smooth(0.02, 0.2, p.walk) - 0.8 * smooth(0.02, 0.2, p.walk), 0.15, 0.9 - 0.4 * p.walk); ap.visible = p.out > 0.2;
      mk.visible = p.vanish > 0.5 && p.dig < 0.5;
      bones.visible = p.dig > 0.5 && p.out > 0.2; bones.position.y = 0.15 + 0.3 * p.dig;
    });
  }

  // ---------- 3.2: the haircuts (7.27.12-13) ----------
  {
    const X = ST.hair;
    const bd = asm('sleepers', root, { title: "Orang yang tidur", sub: "Adik hamba Pliny yang dibebaskan, dan seorang budak hamba di tempat tinggal budak lelaki (7.27.12-13)" });
    for (const z of [-1.6, 1.6]) {
      slab(bd, 3, 0.5, 1.4, [X, 0.25, z], { pal: 'base', name: "Sebuah katil" });
      const g = new THREE.Group(); g.position.set(X - 0.4, 0.6, z); g.rotation.z = -Math.PI / 2; bd.add(g);
      part(g, new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), { name: "Seorang yang tidur", pos: [0, 0.22, 0] }); part(g, new THREE.SphereGeometry(0.13, 16, 12), { name: "Seorang yang tidur", pos: [0, 0.56, 0] });
    }
    const ha = asm('hair', root, { title: "Rambut yang dipotong", sub: "“capilli iacentes reperiuntur”: rambut itu didapati terbaring di situ (7.27.12)" });
    const tufts = swarm(ha, new THREE.BoxGeometry(0.08, 0.02, 0.26), 24, { pal: 'red', tone: 'mid', name: "Rambut yang dipotong", o: [X, 0.6, 0], r: 4 });
    const sc = asm('scrinium', root, { title: "Meja tulis Domitian", sub: "“in scrinio eius datus a Caro de me libellus inventus est”: tuduhan terhadap Pliny ditemui di dalamnya (7.27.14)" });
    slab(sc, 1.6, 1, 1, [X + 4.5, 0.5, 0], { pal: 'paper', name: "Scrinium (peti dokumen)" });
    part(sc, box(0.9, 0.08, 0.6, 0.02), { pal: 'red', name: "Libellus: tuduhan", pos: [X + 4.5, 1.08, 0] });
    ups.push(s => {
      const p = M.hairU(M.U(s, 'hair'));
      tufts.begin(); for (let i = 0; i < 24; i++) { const z = i < 12 ? -1.6 : 1.6, a = TAU * (i % 12) / 12; tufts.put(X - 2.1 + 0.35 * Math.cos(a) * p.cut, 0.55, z + 0.4 * Math.sin(a) * p.cut, p.cut * p.out, undefined); } tufts.end();
    });
  }

  // ---------- 3.4: an aqueduct (10.37, 10.90) ----------
  {
    const X = ST.aqueduct, span = 2, x0 = X - 9;
    const sp = asm('spring', root, { title: "Mata air", sub: "“ad fontem purissimum”: mata air yang sangat jernih, cukup tinggi supaya air sampai ke bahagian atas bandar (10.37.2)" });
    slab(sp, 3, 6, 4, [x0 - 1.6, 3, 0], { pal: 'base', name: "Bukit dan mata air" });
    const ar = asm('arches', root, { title: "“arcuato opere”", sub: "di atas gerbang, supaya air sampai ke bahagian tinggi bandar, bukan hanya yang rendah (10.37.2)" });
    const stone = [], brick = [];
    for (let i = 0; i < M.ARCHES; i++) {
      const x = x0 + span * (i + 0.5), standing = i < M.STANDING;
      const g = new THREE.Group(); g.position.set(x, 0, 0); ar.add(g);
      const pal = standing ? 'paper' : 'red';
      const legs = [-1, 1].map(sd => part(g, box(0.45, 4.2, 1, 0.04), { pal, name: standing ? "“lapide quadrato”: batu bersegi" : "“testaceo opere”: bata, lebih mudah dan lebih murah", pos: [sd * 0.78, 2.1, 0] }));
      const top = part(g, box(span, 0.5, 1, 0.04), { pal, name: "Gerbang", pos: [0, 4.45, 0] });
      (standing ? stone : brick).push({ g, legs, top });
    }
    const ch = asm('channel', root, { title: "Saluran", sub: "air dibawa di sepanjang bahagian atas gerbang" });
    const water = block(ch, 'blue', "Air");
    labels.push(mark("“manent adhuc paucissimi arcus”", () => V(x0 + span * M.STANDING / 2, 6, 0), 'vec'), live(() => V(x0 + span * (M.STANDING + 3), 6, 0), () => "dibina semula daripada bata", "vec red"));
    ups.push(s => {
      const p = M.aqueductU(M.U(s, 'aqueduct'));
      brick.forEach(({ g }, i) => { const b = smooth(i / brick.length, (i + 1) / brick.length, p.rebuild) * p.out; g.scale.y = Math.max(b, 1e-3); g.visible = b > 0.02; });
      const w = x0 + span * M.ARCHES * p.flow * p.out;
      place(water, x0 - 0.2, Math.max(w, x0 - 0.1), 4.7, 4.95, -0.3, 0.3); water.visible = p.flow * p.out > 0.02;
    });
  }

  // ---------- 3.5: Harpocras's citizenship (10.5-7) ----------
  {
    const X = ST.ladder;
    const st = asm('steps', root, { title: "Langkah menuju kewarganegaraan", sub: "seorang Mesir memerlukan kewarganegaraan Alexandria sebelum Rom (10.6.1)" });
    M.STEPS.forEach((t, k) => slab(st, 3, 1 + 1.1 * k, 2.4, [X - 3.2 + 3.2 * k, (1 + 1.1 * k) / 2, 0], { pal: k === 2 ? 'red' : k === 1 ? 'blue' : 'paper', name: t.name }));
    const hp = asm('harpocras', root, { title: "Harpocras", sub: "doktor Pliny (iatraliptes), seorang hamba yang dibebaskan, yang merawatnya dalam penyakit serius (10.5.1)" });
    const h = pawn(hp, { pal: 'paper', name: "Harpocras", s: 1.4 }); h.traverse(o => { if (o.userData) o.userData.home = null; });
    labels.push(...M.STEPS.map((t, k) => mark(t.name, () => V(X - 3.2 + 3.2 * k, 1 + 1.1 * k + 1.6, 1.3), k === 2 ? "vec red" : k === 1 ? "vec blue" : 'tick')));
    ups.push(s => {
      const p = M.ladderU(M.U(s, 'ladder')), k = Math.min(Math.floor(p.climb), 2), f = p.climb - k;
      const hop = k < 2 ? smooth(0.6, 1, f) : 0, x = X - 3.2 + 3.2 * (k + hop), y = 1 + 1.1 * (k + hop) + 0.6 * Math.sin(Math.PI * hop);
      h.position.set(x, y, 0); h.visible = p.out > 0.2;
    });
  }

  // ---------- 3.6: letters to Calpurnia (6.4, 6.7) ----------
  {
    const X = ST.letters;
    const pl = asm('pliny', root, { title: "Pliny", sub: "di Rom, ditahan oleh kerjanya: “occupationibus meis” (6.4.1)" });
    pawn(pl, { pal: 'red', name: "Pliny", pos: [X - 7, 0, 0], s: 1.8 });
    const ca = asm('calpurnia', root, { title: "Calpurnia", sub: "isterinya, di Campania demi kesihatannya (6.4.1)" });
    pawn(ca, { pal: 'blue', name: "Calpurnia", pos: [X + 7, 0, 0], s: 1.8 });
    const le = asm('epistulae', root, { title: "Surat-surat", sub: "“cottidie singulis vel etiam binis epistulis”: satu atau dua surat sehari (6.4.5)" });
    const out = [0, 1].map(() => block(le, 'red', "Surat daripada Pliny")), back = [0, 1].map(() => block(le, 'blue', "Surat daripada Calpurnia"));
    const bk = asm('libelli', root, { title: "Buku-bukunya", sub: "“pro me libellos meos teneas”: sebagai ganti saya anda memegang buku-buku saya (6.7.1)" });
    for (let i = 0; i < 3; i++) slab(bk, 0.6, 0.2, 0.8, [X + 8.2, 0.1 + 0.22 * i, 0.8], { pal: 'paper', name: "Buku-buku Pliny" });
    ups.push(s => {
      const c = M.clk(s, 'letters');
      [...out, ...back].forEach((m, i) => {
        const dir = i < 2 ? 1 : -1, t = M.frac((c + (i % 2) * M.LETTER_RUN * 2 + (i >= 2 ? M.LETTER_RUN : 0)) / (M.LETTER_RUN * 2)), x = X + dir * (-6 + 12 * t), y = 2 + 2.2 * Math.sin(Math.PI * t);
        place(m, x - 0.35, x + 0.35, y - 0.05, y + 0.05, -0.25, 0.25); m.visible = t > 0.03 && t < 0.97;
      });
    });
  }

  return { labels, update(s) { for (const f of ups) f(s); } };
}
