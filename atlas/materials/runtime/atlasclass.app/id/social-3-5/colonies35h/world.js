// The figure: maps of paper relief (../maps.js) and a paper diorama and chart, the ground in the xz plane, north toward
// −z. Colour code: red is England and its colonies (the colonies founded, Jamestown, the English ship; on the region
// page, the region named; on the chart, the Black population, most of it enslaved); blue is France and the second
// thing (New France; Columbus's ship, the Middle Colonies; the whole colonial population); dark is Spain (New Spain,
// St. Augustine). Every date and number comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap, ship, house, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { cols: 0, voyage: 50, emp: 110, fort: 160, pop: 195 };
export const MAP = {
  cols: { key: 'east', width: 22, crop: [-86, -66, 29, 47.5] },
  voyage: { key: 'atlantic', width: 38, crop: [-100, 10, 0, 55] },
  emp: { key: 'na', width: 30, crop: [-118, -58, 20, 52] },
};
export function mapPt(which, lon, lat) {
  const { key, width } = MAP[which], m = MAPS[key], cosR = Math.cos(m.ref * Math.PI / 180), k = width / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const loose = m => { m.userData.home = null; return m; };
const REGION_PAL = { ne: 'red', mid: 'blue', south: 'dark' };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, reg = 0, year = M.FIRST;
  const mapOf = (which, g) => hexMap(g, MAP[which].key, { at: [ST[which], 0, 0], width: MAP[which].width, crop: MAP[which].crop });

  // ---------- cover and 4.4: the thirteen colonies founded one by one; then their three regions ----------
  {
    const g = asm('coast', root, { title: "Pantai Atlantik", sub: "ditampilkan dengan batas negara bagian masa kini" });
    const map = mapOf('cols', g);
    const cg = asm('colonies', root, { title: "Tiga belas koloni", sub: `didirikan ${M.FIRST}–${M.LAST}` });
    const ofT = t => t.country === 'USA' ? M.colonyOf(t.state) : null;
    const red = map.layer(cg, { where: ofT, pal: 'red', lift: 0.25, name: "Koloni Inggris" });
    const rg = asm('regions', root, { title: "Tiga wilayah koloni", sub: "New England, Tengah, dan Selatan" });
    const regs = M.REGIONS.map(r => map.layer(rg, { where: t => ofT(t)?.[3] === r.key, pal: REGION_PAL[r.key], lift: 0.25, grow: 0, name: r.name }));
    let lastK = -1;
    ups.push((c, look) => {
      reg = look.reg ?? 0;
      if (reg < 0.5) {
        year = M.coverYear(c);
        red.set(t => { const y0 = ofT(t)[2]; return M.smooth(y0, y0 + 3, year); });
        if (lastK !== -1) { regs.forEach(L => L.all(0)); lastK = -1; }
      } else {
        const k = M.regionAt(c);
        if (k !== lastK) { lastK = k; red.all(0); regs.forEach((L, i) => L.all(i === k ? 2.2 : 1)); }
      }
      map.flush();
    });
    const P = (lo, la, y = 0.8) => map.P(lo, la, y);
    labels.push(...M.COLONIES.map(([st, name, y0]) => { const t = map.tiles.filter(t => t.state === st); const lo = t.reduce((a, b) => a + b.lon, 0) / t.length, la = t.reduce((a, b) => a + b.lat, 0) / t.length;
      return mark(name, () => reg > 0.5 || year >= y0 ? P(st === 'NY' ? -75.2 : lo, st === 'NY' ? 42.6 : la, 0.6) : null, 'tick'); }),
      ...M.REGIONS.map(r => mark(r.name, () => reg > 0.5 ? P(r.at[0] + 3.5, r.at[1], 1) : null, 'board')),
      { cls: 'board', html: '', at: () => reg > 0.5 ? null : P(-70, 33, 0.3), text: () => `${Math.round(year)}` },
      mark("Samudra Atlantik", () => P(-71, 37.5, 0.1)), mark("Pegunungan Appalachia", () => P(-83.5, 37.2, 0.3)));
  }

  // ---------- 4.1 Columbus's first voyage, 1492 ----------
  {
    const g = asm('ocean', root, { title: "Samudra Atlantik", sub: "di antara Eropa dan benua Amerika" });
    const map = mapOf('voyage', g);
    const vg = asm('voyage', root, { title: "Pelayaran pertama Columbus", sub: `${M.SAIL.left} ke ${M.SAIL.landfall}` });
    const route = map.growRoute(vg, M.VOYAGE, { pal: 'blue', r: 0.1, lift: 0.1, name: "Rute tahun 1492" });
    const sh = ship(vg, { pal: 'paper', sail: 'blue', s: 2.4, masts: 3, name: "Santa María" }); sh.traverse(o => { if (o.isMesh) loose(o); });
    const T = V();
    ups.push(c => {
      const u = M.sail(c); route.set(Math.max(u, 0.004)); sh.position.copy(route.at(u));
      T.copy(route.at(Math.min(u + 0.01, 1))).sub(route.at(Math.max(u - 0.01, 0))); sh.rotation.y = Math.atan2(-T.z, T.x);
    });
    labels.push(mark('Spain', () => map.P(-4, 40, 0.4), 'board'), mark("Palos", () => map.P(-6.95, 37.2, 0.8), 'tick'), mark("Kepulauan Canary", () => map.P(-16, 27, 0.8), 'tick'),
      mark("San Salvador, Bahama", () => map.P(-74.5, 24.1, 1.2), "vec blue"), mark("Eropa", () => map.P(5, 49, 0.4), 'board'), mark("Afrika", () => map.P(0, 18, 0.4), 'board'),
      mark("Amerika Utara", () => map.P(-95, 42, 0.4), 'board'), mark("Amerika Selatan", () => map.P(-60, 5, 0.4), 'board'), mark("Samudra Atlantik", () => map.P(-40, 38, 0.2)));
  }

  // ---------- 4.2 three empires' first lasting settlements ----------
  let eY = 1550;
  {
    const g = asm('empmap', root, { title: "Amerika Utara", sub: "diklaim oleh Spanyol, Prancis, dan Inggris" });
    const map = mapOf('emp', g);
    const colOf = { Spain: 'dark', France: 'blue', England: 'red' };
    const claim = { Spain: t => t.country === 'Mexico' || t.state === 'FL' && t.lat < 30.8, France: t => t.country === 'Canada' && t.lon > -80 && t.lat < 50 && t.lat > 45.2, England: t => t.country === 'USA' && !!M.colonyOf(t.state) && t.lon > -80.5 };
    const groups = { Spain: asm('spain', root, { title: "Spanyol Baru", sub: "St. Augustine, 1565" }), France: asm('france', root, { title: "Prancis Baru", sub: "Quebec, 1608" }), England: asm('england', root, { title: "Virginia milik Inggris", sub: "Jamestown, 1607" }) };
    const Ls = M.SETTLE.map(([n, pw, y0, lo, la]) => {
      const L = map.layer(groups[pw], { where: claim[pw], pal: colOf[pw], lift: 0.3, name: pw === 'Spain' ? "Spanyol Baru" : pw === 'France' ? "Prancis Baru" : "Koloni Inggris" });
      const p = map.pin(groups[pw], lo, la, { pal: colOf[pw], s: 2.4, name: n }); p.children.forEach(loose); p.userData.y0 = p.position.y;
      return { L, p, y0, lo, la, d: t => Math.hypot(t.lon - lo, t.lat - la) };
    });
    ups.push(c => {
      eY = M.empYear(c);
      for (const s of Ls) { const k = M.smooth(s.y0, s.y0 + 4, eY); s.L.set(t => M.clamp01(k * 3 - s.d(t) / 8)); s.p.visible = k > 0.02; s.p.position.y = s.p.userData.y0 + 0.3 * k; }
      map.flush();
    });
    labels.push(...M.SETTLE.map(([n, pw, y0, lo, la]) => mark(`${n}, ${y0}`, () => eY >= y0 ? map.P(lo, la, 1.8) : null, pw === 'England' ? "vec red" : pw === 'France' ? "vec blue" : 'vec')),
      { cls: 'board', html: '', at: () => map.P(-66, 30, 0.3), text: () => `${Math.round(eY)}` });
  }

  // ---------- 4.3 Jamestown: a triangular fort on the James River, a ship arriving, tobacco growing ----------
  {
    const X = ST.fort, g = asm('fort', root, { title: "James Fort, 1607", sub: "sebuah segitiga dari tiang kayu di tepi sungai" });
    part(g, box(13, 0.12, 9, 0.03), { pal: 'board', tone: 'faint', name: "Tanah", pos: [X, -0.06, 0] });
    part(g, box(13, 0.05, 2.2, 0.02), { pal: 'blue', tone: 'lo', name: "Sungai James", pos: [X, 0.03, 3.3] });
    const tri = [[-2.6, 1.8], [2.6, 1.8], [0, -2.6]].map(([x, z]) => [X - 1.5 + x, z]);
    for (let s = 0; s < 3; s++) { const [a, b] = [tri[s], tri[(s + 1) % 3]], n = 26; for (let i = 0; i < n; i++) { const t = i / n; part(g, cyl(0.07, 0.7, 6), { pal: 'paper', tone: 'mid', name: "Pagar kayu", pos: [a[0] + (b[0] - a[0]) * t, 0.35, a[1] + (b[1] - a[1]) * t] }); } }
    for (const [x, z] of [[-0.8, 0.6], [-2.2, 0.8], [-1.5, -0.6]]) house(g, { w: 0.6, d: 0.45, h: 0.35, name: "Rumah" }).position.set(X + x, 0, z);
    const sg = asm('jship', root, { title: "Sebuah kapal Inggris", sub: `sekitar ${M.JAMESTOWN.colonists} penjajah, Mei 1607` });
    const sh = ship(sg, { pal: 'paper', sail: 'red', s: 2.2, masts: 3, name: "Susan Constant" }); sh.traverse(o => { if (o.isMesh) loose(o); });
    const tb = asm('tobacco', root, { title: "Ladang tembakau", sub: "tanaman yang membuat Virginia kaya" });
    const plants = [];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) plants.push(loose(part(tb, new THREE.ConeGeometry(0.16, 0.5, 8), { pal: 'red', tone: 'mid', name: "Tembakau", pos: [X + 2.6 + k * 0.5, 0.25, -2.6 + r * 0.7] })));
    const pw = asm('powhatan', root, { title: "Sebuah kota Powhatan", sub: "penduduk asli tanah itu, sudah ada jauh sebelumnya" });
    for (const [x, z] of [[4.8, 1.0], [5.6, 0.4]]) part(pw, new THREE.SphereGeometry(0.4, 16, 8, 0, 2 * Math.PI, 0, Math.PI / 2).scale(1.4, 0.9, 1), { pal: 'paper', tone: 'mid', name: "Rumah Powhatan (yehakins)", pos: [X + x, 0, z] });
    pawn(pw, { s: 2, name: "Suku Powhatan" }).position.set(X + 5.0, 0, 1.8);
    ups.push(c => {
      sh.position.set(X - 7 + 5.6 * M.arrive(c), 0, 3.3); sh.rotation.y = 0;
      const h = M.tobacco(c); plants.forEach(m => { m.scale.set(1, Math.max(h, 0.01), 1); m.position.y = 0.25 * h; m.visible = h > 0.02; });
    });
    labels.push(mark("James Fort", () => V(X - 1.5, 1.4, -0.2)), mark("Sungai James", () => V(X + 3, 0.3, 4.1), "vec blue"), mark('tobacco', () => M.tobacco(now) > 0.3 ? V(X + 4.1, 1.0, -2.9) : null, "vec red"), mark("Kota Powhatan", () => V(X + 5.2, 1.2, 0.6)));
  }

  // ---------- 4.5 people in the colonies, 1650–1750: bars standing on the paper ----------
  {
    const X = ST.pop, g = asm('chart', root, { title: "Penduduk tiga belas koloni", sub: "perkiraan US Census Bureau" });
    part(g, box(9, 0.08, 3, 0.02), { pal: 'board', tone: 'faint', name: "Kertas diagram", pos: [X, -0.04, 0] });
    const unit = 5 / 1.2e6;   // world height per person
    for (let k = 0; k <= 4; k++) part(g, box(8.6, 0.01, 0.01, 0.002), { pal: 'dark', tone: 'faint', name: "Garis kisi", pos: [X, k * 0.3e6 * unit, -1.0] });
    const all = asm('total', root, { title: "Semua orang", sub: "seluruh penduduk koloni" }), bl = asm('black', root, { title: "Orang kulit hitam", sub: "sebagian besar dari mereka diperbudak" });
    const bars = M.POP.map(([y, tot, b], i) => {
      const x = X - 3 + i * 3;
      return { t: loose(part(all, box(1.2, 1, 1.2, 0.03), { pal: 'blue', tone: 'mid', name: `Semua orang, ${y}`, pos: [x, 0, 0] })), b: loose(part(bl, box(1.22, 1, 1.22, 0.03), { pal: 'red', tone: 'hi', name: `Orang kulit hitam, ${y}`, pos: [x, 0, 0] })), tot, bk: b, x, y };
    });
    ups.push(c => { const f = M.rise(c); for (const r of bars) { const ht = Math.max(r.tot * unit * f, 0.01), hb = Math.max(r.bk * unit * f, 0.01); r.t.scale.y = ht; r.t.position.y = ht / 2; r.b.scale.y = hb; r.b.position.y = hb / 2; } });
    for (const r of bars) labels.push(mark(String(r.y), () => V(r.x, 0.1, 1.1), 'tick'), mark(r.tot.toLocaleString('en-US'), () => M.rise(now) > 0.95 ? V(r.x, r.tot * unit + 0.4, 0) : null, "vec blue"));
    labels.push(mark(`${M.POP[2][2].toLocaleString('en-US')} kulit hitam`, () => M.rise(now) > 0.95 ? V(bars[2].x + 1.6, M.POP[2][2] * unit, 0.7) : null, "vec red"));
    for (let k = 1; k <= 4; k++) labels.push(mark(`${(k * 0.3).toFixed(1)} million`, () => V(X - 4.9, k * 0.3e6 * unit, -1.0), 'tick'));
  }

  return { labels, update(s, look) { now = s.c; for (const u of ups) u(s.c, look); } };
}
