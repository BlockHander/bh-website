// The figure: the United States as paper relief of hex tiles (../maps.js), one map per idea along +x, north toward −z.
// Colour code: red is the thing being read (the region named, the ranges, nonrenewable resources, the capital); blue is
// water and the second thing (the Mississippi, renewable resources, the largest city); the other regions are told
// apart by greys (paper, base, dark). Every number and place comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { regions: 0, land: 50, res: 100, caps: 150 };
const W = 30, CROP = [-126, -66, 24, 50];
export function mapPt(which, lon, lat) {
  const m = MAPS.na, cosR = Math.cos(m.ref * Math.PI / 180), k = W / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const loose = m => { m.userData.home = null; return m; };
const usa = t => t.country === 'USA';
// each region's grey, so neighbours differ: West, Southwest, Midwest, Southeast, Northeast
const GREY = ['base', 'paper', 'dark', 'base', 'paper'];
const CENTRE = [[-114, 41], [-103, 33], [-93.5, 43], [-85.5, 33.5], [-75, 42.3]];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mapAt = (which, g) => hexMap(g, 'na', { at: [ST[which], 0, 0], width: W, crop: CROP });

  // ---------- cover: the five regions, one lit at a time ----------
  {
    const g = asm('regmap', root, { title: "Amerika Syarikat", sub: `${M.STATES} negeri dalam lima wilayah` });
    const map = mapAt('regions', g);
    const rg = asm('region', root, { title: "Sebuah wilayah", sub: "negeri yang berkongsi sebahagian daripada negara" });
    const Ls = M.REGIONS.map((r, i) => ({ grey: map.layer(g, { where: t => usa(t) && r.states.includes(t.state), pal: GREY[i], lift: 0.1, grow: 0, name: r.name }),
      red: map.layer(rg, { where: t => usa(t) && r.states.includes(t.state), pal: 'red', lift: 0.5, grow: 0, name: r.name }) }));
    let last = -1;
    ups.push(c => { const k = M.regionAt(c); if (k !== last) { last = k; Ls.forEach((L, i) => { L.grey.all(i === k ? 0 : 1); L.red.all(i === k ? 1 : 0); }); } map.flush(); });
    M.REGIONS.forEach((r, i) => labels.push(mark(r.name, () => map.P(...CENTRE[i], i === M.regionAt(now) ? 0.9 : 0.4), 'board')));
    labels.push(mark('Canada', () => map.P(-100, 50.5, 0.2)), mark('Mexico', () => map.P(-104, 26, 0.2)));
  }

  // ---------- 2.1 and 2.2 landforms and water: the ranges raised, the Mississippi flowing south ----------
  {
    const g = asm('landmap', root, { title: "Bentuk muka bumi Amerika Syarikat", sub: "gunung, dataran dan pantai" });
    const map = mapAt('land', g);
    const mt = asm('mountains', root, { title: "Banjaran gunung", sub: "Banjaran Rocky di barat, Banjaran Appalachian di timur" });
    const H = new Map(map.tiles.map(t => [t.i, usa(t) || t.country === 'Canada' || t.country === 'Mexico' ? M.elev(t.lon, t.lat) : 0]));
    map.layer(mt, { where: t => H.get(t.i) > 0.12, pal: 'paper', lift: 1.1, grow: 0, name: "Gunung-ganang" }).set(t => H.get(t.i));
    map.flush();
    const rv = asm('river', root, { title: "Sungai Mississippi", sub: "dari Minnesota ke selatan sehingga Teluk Mexico" });
    const river = map.growRoute(rv, M.MISSISSIPPI, { pal: 'blue', r: 0.09, lift: 0.05, name: "Sungai Mississippi" });
    const head = part(rv, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'blue', tone: 'hi', name: "Sungai Mississippi" }); loose(head);
    ups.push(c => { const u = M.flow(c); river.set(Math.max(u, 0.005)); head.position.copy(river.at(u)); head.visible = u > 0.01; });
    labels.push(mark("Banjaran Rocky", () => map.P(-110, 45.5, 1.6)), mark("Banjaran Appalachian", () => map.P(-80, 39.5, 1.0)), mark("Dataran Besar", () => map.P(-100.5, 40, 0.3), 'board'),
      mark("Dataran Pantai", () => map.P(-80.5, 33, 0.3)), mark("Sungai Mississippi", () => map.P(-92.2, 36.5, 0.4), 'vec blue'),
      mark("Lautan Pasifik", () => map.P(-124, 33, 0.1)), mark("Lautan Atlantik", () => map.P(-70, 36, 0.1)), mark("Teluk Mexico", () => map.P(-90.5, 26.5, 0.1)),
      ...M.LAKES.map(([n, lo, la]) => mark(`Tasik ${n}`, () => map.P(lo, la, 0.2), 'tick')));
    // the state the river is passing through, beside its head
    const along = () => { const p = M.MISSISSIPPI, i = Math.min(p.length - 1, Math.round(M.flow(now) * (p.length - 1))); return M.NAMES[map.near(...p[i]).state] ?? ''; };
    labels.push({ cls: 'vec blue', html: '', at: () => { const u = M.flow(now); return u > 0.02 && u < 0.98 ? river.at(u).add(V(0.9, 0.3, 0)) : null; }, text: along });
  }

  // ---------- 2.3 natural resources: a token for each where it comes from ----------
  {
    const g = asm('resmap', root, { title: "Sumber asli", sub: "apa yang diberikan oleh tanah dan air" });
    const map = mapAt('res', g);
    map.layer(g, { where: usa, pal: 'paper', lift: 0.08, grow: 0, name: "Amerika Syarikat" }).all(1); map.flush();
    const nr = asm('nonrenew', root, { title: "Sumber tidak boleh diperbaharui", sub: "setelah digunakan, hilang selama berjuta-juta tahun" });
    const rn = asm('renew', root, { title: "Sumber boleh diperbaharui", sub: "tumbuh semula atau diganti" });
    const anim = [];
    for (const [what, kind, , lon, lat] of M.RESOURCES) {
      const p = map.P(lon, lat), t = new THREE.Group(); t.position.copy(p); t.scale.setScalar(1.9); (kind === 'renewable' ? rn : nr).add(t);
      const pal = kind === 'renewable' ? 'blue' : 'red';
      if (what === 'Oil') {        // a pump jack: a post, and a beam that nods
        part(t, box(0.9, 0.12, 0.5, 0.02), { pal: 'dark', tone: 'mid', name: what, pos: [0, 0.06, 0] });
        part(t, box(0.12, 0.9, 0.12, 0.02), { pal, tone: 'mid', name: what, pos: [0, 0.5, 0] });
        const beam = new THREE.Group(); beam.position.set(0, 0.95, 0); t.add(beam);
        loose(part(beam, box(1.4, 0.12, 0.14, 0.02), { pal, tone: 'hi', name: what, pos: [0.15, 0, 0] }));
        loose(part(beam, box(0.16, 0.36, 0.2, 0.02), { pal, tone: 'hi', name: what, pos: [-0.6, -0.12, 0] }));
        anim.push(c => { beam.rotation.z = 0.25 * M.pump(c); });
      } else if (what === 'Coal') {  // a heap of coal and a mine cart
        part(t, new THREE.ConeGeometry(0.6, 0.6, 7), { pal, tone: 'mid', name: what, pos: [0, 0.3, 0] });
        part(t, box(0.5, 0.3, 0.32, 0.03), { pal: 'dark', tone: 'mid', name: what, pos: [0.7, 0.2, 0.2] });
      } else if (what === 'Corn') {  // rows of stalks
        for (let i = 0; i < 9; i++) { const s = loose(part(t, cyl(0.04, 0.8, 6), { pal, tone: 'mid', name: what, pos: [(i % 3 - 1) * 0.35, 0.4, (Math.floor(i / 3) - 1) * 0.35] })); anim.push(c => { s.rotation.z = 0.08 * M.sway(c); }); }
      } else if (what === 'Apples') { // an apple tree
        part(t, cyl(0.06, 0.5, 8), { pal: 'dark', tone: 'mid', name: what, pos: [0, 0.25, 0] });
        part(t, new THREE.SphereGeometry(0.45, 16, 12), { pal, tone: 'mid', name: what, pos: [0, 0.8, 0] });
      } else if (what === 'Forests') { // three firs
        for (const [dx, dz, s] of [[0, 0, 1], [0.5, 0.3, 0.8], [-0.45, 0.35, 0.85]]) { const f = loose(part(t, new THREE.ConeGeometry(0.3 * s, 1.1 * s, 12), { pal, tone: 'mid', name: what, pos: [dx, 0.6 * s, dz] })); anim.push(c => { f.rotation.z = 0.05 * M.sway(c + dx); }); }
      } else {                         // a lobster boat bobbing offshore
        const b = new THREE.Group(); t.add(b);
        loose(part(b, box(0.9, 0.2, 0.36, 0.06), { pal, tone: 'mid', name: what, pos: [0, 0.12, 0] }));
        loose(part(b, box(0.3, 0.26, 0.26, 0.03), { pal: 'paper', tone: 'mid', name: what, pos: [-0.1, 0.35, 0] }));
        anim.push(c => { b.position.y = 0.06 * M.sway(c); b.rotation.x = 0.08 * M.sway(c + 1); });
      }
      labels.push(mark(what, () => map.P(lon, lat, 3.0), kind === 'renewable' ? 'vec blue' : "vec red"));
    }
    ups.push(c => anim.forEach(f => f(c)));
  }

  // ---------- 2.4 states and capitals: one state at a time, its capital and its largest city ----------
  {
    const g = asm('capmap', root, { title: "Lima puluh negeri", sub: "masing-masing dengan ibu negerinya" });
    const map = mapAt('caps', g);
    const sg = asm('state', root, { title: "Sebuah negeri", sub: "ibu negerinya, tempat kerajaannya bersidang" });
    const L = map.layer(sg, { where: usa, pal: 'red', lift: 0.45, grow: 0, name: "Negeri" });
    const caps = M.CAPITALS.map(([, cap, lo, la]) => { const p = map.pin(sg, lo, la, { pal: 'ink', s: 2.2, name: `${cap} (kepala tiang)` }); p.children.forEach(loose); return p; });
    const cg = asm('city', root, { title: "Bandar raya terbesar", sub: "selalunya bukan ibu negeri" });
    const big = M.CAPITALS.map(([, , , , cy, lo, la]) => { const p = map.pin(cg, lo, la, { pal: 'blue', s: 2.2, name: cy }); p.children.forEach(loose); return p; });
    let last = -1;
    ups.push(c => {
      const k = M.capAt(c);
      if (k !== last) { last = k; L.set(t => t.state === M.CAPITALS[k][0] ? 1 : 0); }
      caps.forEach((p, i) => { p.visible = i === k; });
      big.forEach((p, i) => { p.visible = i === k && M.CAPITALS[k][4] !== M.CAPITALS[k][1]; });
      map.flush();
    });
    for (const p of [...caps, ...big]) p.position.y += 0.45;
    labels.push({ cls: 'vec', html: '', at: () => { const r = M.CAPITALS[M.capAt(now)]; return map.P(r[2], r[3], 1.6); }, text: () => `★ ${M.CAPITALS[M.capAt(now)][1]}` },
      { cls: 'vec blue', html: '', at: () => { const r = M.CAPITALS[M.capAt(now)]; return r[4] === r[1] ? null : map.P(r[5], r[6], 1.0); }, text: () => M.CAPITALS[M.capAt(now)][4] },
      { cls: 'board', html: '', at: () => map.P(-96, 49.5, 0.3), text: () => M.NAMES[M.CAPITALS[M.capAt(now)][0]] });
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
