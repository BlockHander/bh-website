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
    const map = hexMap(root, MAP.key, { at: MAP.at, width: MAP.width, crop: MAP.crop, graticule: 5, name: "陸地" });
    const pv = asm('province', root, { title: "比提尼亞-本都", sub: "普林尼在黑海的行省，西元 110-113 年" });
    const prov = map.layer(pv, { where: t => t.lon > 28.5 && t.lon < 37.5 && t.lat > 40.2 && t.lat < 42.4, pal: 'red', name: "比提尼亞-本都" });
    const pl = asm('places', root, { title: "書信中的地點", sub: "羅馬、雅典、迦太基、亞歷山大城、尼科米底亞、錫諾普" });
    M.PLACES.forEach(p => map.pin(pl, ...p.at, { pal: p.pliny ? 'red' : p.name === 'Rome' ? 'blue' : 'ink', name: `${p.name}: ${p.role}`, s: 2 }));
    const route = map.growRoute(pl, [[12.5, 41.9], [18, 40.5], [23.7, 38.5], [26.3, 40.2], [29.92, 40.77]], { pal: 'blue', r: 0.1, lift: 0.2, arc: 0.04, name: "普林尼與圖拉真之間的書信" });
    labels.push(...M.PLACES.map(p => mark(p.name, () => V(...geoAt(p.at[0], p.at[1], 1.4)), p.pliny ? "vec red" : 'tick')));
    ups.push(s => { const p = M.mapU(M.U(s, 'map')); prov.all(p.go > 0.1 ? 1 : 0); map.flush(); route.set(Math.max(p.go, 0.005)); route.visible = p.out > 0.3 && p.go > 0.01; });
  }

  // ---------- 3.1: Curtius Rufus and Africa (7.27.2-3) ----------
  {
    const X = ST.africa;
    const cr = asm('curtius', root, { title: "庫爾提烏斯·魯弗斯", sub: "「tenuis adhuc et obscurus」：仍然貧窮無名，在非洲擔任總督的隨從" });
    pawn(cr, { pal: 'paper', name: "庫爾提烏斯·魯弗斯", pos: [X - 4, 0, 1], s: 1.6 });
    const af = asm('africa', root, { title: "非洲的身影", sub: "「mulieris figura humana grandior pulchriorque」：一個女人的身影，比人類更高大、更美麗" });
    const fig = pawn(af, { pal: 'blue', name: "非洲", s: 5 }); fig.traverse(o => { if (o.userData) o.userData.home = null; });
    const pr = asm('prophecy', root, { title: "預言", sub: "「Facta sunt omnia」：一切都應驗了（7.27.3）" });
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
    const ho = asm('house', root, { title: "雅典的房子", sub: "「spatiosa et capax domus sed infamis et pestilens」：寬敞，但名聲不好而且致命（7.27.5）" });
    // rooms around a courtyard (area): front, two sides, back
    for (const [x, z, w, d] of [[-6, 0, 3, 8], [0, -3.5, 9, 1.4], [0, 3.5, 9, 1.4], [6, 0, 3, 8]]) {
      slab(ho, w, 0.15, d, [X + x, 0.07, z], { pal: 'base', tone: 'lo', name: "一個房間" });
      slab(ho, w, 1.4, 0.15, [X + x, 0.7, z - d / 2], { pal: 'paper', tone: 'lo', name: "一面壁" });
    }
    const ar = asm('area', root, { title: "庭院", sub: "「postquam deflexit in aream domus, repente dilapsa」：它轉進庭院，突然消失（7.27.10）" });
    slab(ar, 8.6, 0.08, 5.4, [X + 0.6, 0.04, 0], { pal: 'paper', tone: 'lo', name: "庭院（area）" });
    const mk = part(ar, box(0.5, 0.2, 0.5, 0.05), { pal: 'blue', name: "「herbas et folia concerpta signum loco ponit」：他用草和葉子標出那個地方", pos: [X + 2.4, 0.2, 0.5] });
    const bones = part(ar, box(1.6, 0.25, 0.5, 0.08), { pal: 'paper', name: "「ossa inserta catenis」：被鎖鏈纏住的骸骨", pos: [X + 2.4, 0.15, 0.5] }); bones.userData.home = null;
    const at = asm('athenodorus', root, { title: "雅典諾多羅斯", sub: "租下房子、熬夜寫作的哲學家（7.27.7）" });
    const ap = pawn(at, { pal: 'red', name: "雅典諾多羅斯", s: 1.4 }); ap.traverse(o => { if (o.userData) o.userData.home = null; });
    slab(at, 1, 0.6, 0.7, [X - 6, 0.3, 0.9], { pal: 'base', name: "「pugillares stilum lumen」：書寫板、鐵筆和燈" });
    const gh = asm('ghost', root, { title: "鬼魂（idolon）", sub: "「senex macie et squalore confectus … cruribus compedes, manibus catenas gerebat」：一個戴著鎖鏈的老人" });
    const mat = shadeMat('blue', { opacity: 0.55 });
    const gg = new THREE.Group(); gh.add(gg);
    part(gg, new THREE.CylinderGeometry(0.14, 0.24, 0.62, 14), { name: "鬼魂", mat, pos: [0, 0.31, 0] });
    part(gg, new THREE.SphereGeometry(0.18, 16, 12), { name: "鬼魂", mat, pos: [0, 0.8, 0] });
    part(gg, new THREE.TorusGeometry(0.22, 0.04, 8, 20), { pal: 'ink', name: "鎖鏈", pos: [0, 0.4, 0], rot: [Math.PI / 2, 0, 0] });
    gg.scale.setScalar(1.4); gg.traverse(o => { if (o.userData) o.userData.home = null; });
    let p = M.houseU(0);
    labels.push(live(() => p.clank > 0.5 && p.beckon < 0.5 ? V(X - 6, 2.6, -2) : null, () => "「concuti ferrum, vincula moveri」", "vec blue"),
      live(() => p.beckon > 0.3 && p.walk < 0.1 ? V(X - 4.5, 2.8, 0) : null, () => "「innuebatque digito similis vocanti」", "vec blue"),
      live(() => p.dig > 0.5 ? V(X + 2.4, 1.6, 0.5) : null, () => "「inveniuntur ossa inserta catenis」", "vec red"));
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
    const bd = asm('sleepers', root, { title: "睡著的人", sub: "普林尼的被釋奴的弟弟，以及侍童房間裡的一個奴隸男孩（7.27.12-13）" });
    for (const z of [-1.6, 1.6]) {
      slab(bd, 3, 0.5, 1.4, [X, 0.25, z], { pal: 'base', name: "一張床" });
      const g = new THREE.Group(); g.position.set(X - 0.4, 0.6, z); g.rotation.z = -Math.PI / 2; bd.add(g);
      part(g, new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), { name: "一個睡著的人", pos: [0, 0.22, 0] }); part(g, new THREE.SphereGeometry(0.13, 16, 12), { name: "一個睡著的人", pos: [0, 0.56, 0] });
    }
    const ha = asm('hair', root, { title: "被剪下的頭髮", sub: "「capilli iacentes reperiuntur」：頭髮散落在那裡被人發現（7.27.12）" });
    const tufts = swarm(ha, new THREE.BoxGeometry(0.08, 0.02, 0.26), 24, { pal: 'red', tone: 'mid', name: "被剪下的頭髮", o: [X, 0.6, 0], r: 4 });
    const sc = asm('scrinium', root, { title: "圖密善的書桌", sub: "「in scrinio eius datus a Caro de me libellus inventus est」：人們在裡面發現了一份對普林尼的指控（7.27.14）" });
    slab(sc, 1.6, 1, 1, [X + 4.5, 0.5, 0], { pal: 'paper', name: "scrinium（文件箱）" });
    part(sc, box(0.9, 0.08, 0.6, 0.02), { pal: 'red', name: "libellus：那份指控", pos: [X + 4.5, 1.08, 0] });
    ups.push(s => {
      const p = M.hairU(M.U(s, 'hair'));
      tufts.begin(); for (let i = 0; i < 24; i++) { const z = i < 12 ? -1.6 : 1.6, a = TAU * (i % 12) / 12; tufts.put(X - 2.1 + 0.35 * Math.cos(a) * p.cut, 0.55, z + 0.4 * Math.sin(a) * p.cut, p.cut * p.out, undefined); } tufts.end();
    });
  }

  // ---------- 3.4: an aqueduct (10.37, 10.90) ----------
  {
    const X = ST.aqueduct, span = 2, x0 = X - 9;
    const sp = asm('spring', root, { title: "泉水", sub: "「ad fontem purissimum」：一處非常純淨的泉源，高度足以讓水送到上城（10.37.2）" });
    slab(sp, 3, 6, 4, [x0 - 1.6, 3, 0], { pal: 'base', name: "山丘與泉源" });
    const ar = asm('arches', root, { title: "「arcuato opere」", sub: "用拱形結構，讓水送到城裡較高的地方，而不只是低處（10.37.2）" });
    const stone = [], brick = [];
    for (let i = 0; i < M.ARCHES; i++) {
      const x = x0 + span * (i + 0.5), standing = i < M.STANDING;
      const g = new THREE.Group(); g.position.set(x, 0, 0); ar.add(g);
      const pal = standing ? 'paper' : 'red';
      const legs = [-1, 1].map(sd => part(g, box(0.45, 4.2, 1, 0.04), { pal, name: standing ? "「lapide quadrato」：方石" : "「testaceo opere」：磚，更容易也更便宜", pos: [sd * 0.78, 2.1, 0] }));
      const top = part(g, box(span, 0.5, 1, 0.04), { pal, name: "拱門", pos: [0, 4.45, 0] });
      (standing ? stone : brick).push({ g, legs, top });
    }
    const ch = asm('channel', root, { title: "通道", sub: "水沿著拱門頂部輸送" });
    const water = block(ch, 'blue', "水");
    labels.push(mark("「manent adhuc paucissimi arcus」", () => V(x0 + span * M.STANDING / 2, 6, 0), 'vec'), live(() => V(x0 + span * (M.STANDING + 3), 6, 0), () => "用磚重建", "vec red"));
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
    const st = asm('steps', root, { title: "通往公民權的台階", sub: "埃及人必須先取得亞歷山大城公民權，才能取得羅馬公民權（10.6.1）" });
    M.STEPS.forEach((t, k) => slab(st, 3, 1 + 1.1 * k, 2.4, [X - 3.2 + 3.2 * k, (1 + 1.1 * k) / 2, 0], { pal: k === 2 ? 'red' : k === 1 ? 'blue' : 'paper', name: t.name }));
    const hp = asm('harpocras', root, { title: "哈波克拉斯", sub: "普林尼的醫生（iatraliptes），一位被釋奴，在普林尼重病時治療過他（10.5.1）" });
    const h = pawn(hp, { pal: 'paper', name: "哈波克拉斯", s: 1.4 }); h.traverse(o => { if (o.userData) o.userData.home = null; });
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
    const pl = asm('pliny', root, { title: "普林尼", sub: "在羅馬，因公務留下：「occupationibus meis」（6.4.1）" });
    pawn(pl, { pal: 'red', name: "普林尼", pos: [X - 7, 0, 0], s: 1.8 });
    const ca = asm('calpurnia', root, { title: "卡爾普尼婭", sub: "他的妻子，為了健康在坎帕尼亞（6.4.1）" });
    pawn(ca, { pal: 'blue', name: "卡爾普尼婭", pos: [X + 7, 0, 0], s: 1.8 });
    const le = asm('epistulae', root, { title: "書信", sub: "「cottidie singulis vel etiam binis epistulis」：每天一封，甚至兩封信（6.4.5）" });
    const out = [0, 1].map(() => block(le, 'red', "普林尼的一封信")), back = [0, 1].map(() => block(le, 'blue', "卡爾普尼婭的一封信"));
    const bk = asm('libelli', root, { title: "他的書", sub: "「pro me libellos meos teneas」：你用我的書來代替我（6.7.1）" });
    for (let i = 0; i < 3; i++) slab(bk, 0.6, 0.2, 0.8, [X + 8.2, 0.1 + 0.22 * i, 0.8], { pal: 'paper', name: "普林尼的書" });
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
