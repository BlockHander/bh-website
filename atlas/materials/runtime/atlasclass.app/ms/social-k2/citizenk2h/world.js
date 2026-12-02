// The figure: a flag raised at school, a child helping a classmate, a class vote, the leaders of a town, a state and
// the country, the flag built stripe by stripe and star by star, and a timeline from 1776 to now, one scene per idea
// along +x. Colour code: red is the page's subject (the flag, the helper, the winning choice, the leader named now,
// the year now) and blue the second thing (the other choice, the flag's field of stars, the leaders). The flag's own
// red and blue are the palette's two hues. Every count and year comes from model.js.
import * as THREE from 'three';
import { person, child, building, ground, flagpole, counter, crate, pop, V } from '../town.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, help: 40, vote: 80, leaders: 120, flag: 160, july: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'num') => labels.push({ cls, html: '', at, text });
  const still = g => { g.traverse(o => { if (o.isMesh) o.userData.home = null; }); return g; };
  // the US flag, hoist h tall, facing +z, its top left corner at the origin of the group: 13 stripes and a field of
  // 50 stars, in the proportions of Executive Order 10834 (fly 1.9 × hoist; the field 0.76 × hoist wide, 7 stripes tall)
  function usFlag(parent, h, { name = "Bendera" } = {}) {
    const g = new THREE.Group(); parent.add(g);
    const w = 1.9 * h, s = h / M.STRIPES4, cw = 0.76 * h, ch = 7 * s;
    const stripes = Array.from({ length: M.STRIPES4 }, (_, i) => part(g, box(w, s, 0.04, 0.005), { pal: i % 2 ? 'paper' : 'red', tone: 'lo', name: i % 2 ? "Jalur putih" : "Jalur merah", pos: [w / 2, -s * (i + 0.5), 0] }));
    const field = part(g, box(cw, ch, 0.05, 0.005), { pal: 'blue', tone: 'mid', name: "Latar biru", pos: [cw / 2, -ch / 2, 0.02] });
    const stars = [], geo = new THREE.OctahedronGeometry(s * 0.27, 0).scale(1, 1, 0.3);
    M.ROWS4.forEach((n, r) => { for (let k = 0; k < n; k++) { const x = (n === 6 ? 2 * k + 1 : 2 * k + 2) * cw / 12, y = -(r + 1) * ch / 10; stars.push(part(g, geo, { pal: 'paper', tone: 'lo', name: "Bintang", pos: [x, y, 0.06] })); } });
    [...stripes, field, ...stars].forEach(m => { m.userData.home = null; });
    return { group: g, stripes, field, stars, w, h };
  }

  // ---------- opener: raising the flag at school ----------
  {
    const ox = ST.open;
    const sg = asm('school0', root, { title: "The school", sub: "tempat bendera berkibar setiap hari" });
    ground(sg, 10, 6, [ox, 0], { name: "Halaman sekolah" });
    building(sg, { w: 5, d: 1.6, h: 2, rows: 2, cols: 6, name: "The school" }).position.set(ox - 1.2, 0, -1.8);
    const pg = asm('pole0', root, { title: "Tiang bendera", sub: "bendera dinaikkan pada waktu pagi" });
    const P = flagpole(pg, { h: 5, name: "Tiang bendera" }); P.position.set(ox + 3, 0, 0.4); P.remove(P.cloth); P.cloth.geometry.dispose();
    const fg = asm('flag0', root, { title: "Bendera Amerika Syarikat", sub: `${M.STRIPES4} jalur dan ${M.STARS4} bintang` });
    const F = usFlag(fg, 1.0); F.group.position.set(ox + 3.05, 0, 0.4);
    [-1.6, -0.9, -0.2, 0.5].forEach(x => child(sg, { name: "Seorang pelajar" }).position.set(ox + x, 0, 1.6));
    ups.push(c => { F.group.position.y = 1.5 + 3.4 * M.raise0(c); F.group.rotation.y = Math.sin(M.U(c) * Math.PI * 8) * 0.08; });
  }

  // ---------- D2.Civ.7.K-2 helping: dropped books picked up ----------
  {
    const ox = ST.help, A = V(ox - 1.2, 0, 0);
    const ag = asm('friend1', root, { title: "Seorang rakan sekelas", sub: "menjatuhkan beberapa buah buku" });
    ground(ag, 9, 5, [ox, 0], { name: "Koridor" });
    person(ag, { s: 0.9, name: "Seorang rakan sekelas" }).position.copy(A);
    const bg = asm('books1', root, { title: "Buku akaun", sub: `${M.BOOKS1} buah buku` });
    const books = Array.from({ length: M.BOOKS1 }, (_, i) => { const b = crate(bg, 0.36, { name: "Sebuah buku", pal: 'paper' }); b.scale.set(1.2, 0.35, 1); b.userData.home = null; return b; });
    const hg = asm('helper1', root, { title: "Seorang pembantu", sub: "warganegara yang baik membantu orang lain" });
    const hp = still(person(hg, { s: 0.9, pal: 'red', name: "Pembantu" }));
    const floor = [V(-0.4, 0.07, 0.9), V(0.5, 0.07, 1.2), V(0.1, 0.07, 1.7)];
    ups.push(c => { const d = M.drop1(c) * (1 - M.give1(c));
      books.forEach((b, i) => { const hold = V(A.x + 0.35, 0.55 + i * 0.13, A.z + 0.3), fl = floor[i].clone().add(V(A.x, 0, A.z)); b.position.lerpVectors(hold, fl, d); b.rotation.y = d * (i - 1) * 0.6; });
      hp.position.set(ox + 3.5 - 3.6 * M.walk1(c), 0, 1.1); });
  }

  // ---------- D2.Civ.11.K-2 a class vote ----------
  {
    const ox = ST.vote, jx = [ox - 1.6, ox + 1.6];
    const vg = asm('votes2', root, { title: "Undian", sub: `${M.VOTERS2} orang kanak-kanak, seorang satu undi` });
    ground(vg, 9, 6, [ox, 0], { name: "Bilik darjah" });
    part(vg, box(6, 0.8, 1.6, 0.03), { pal: 'base', tone: 'lo', name: "Meja", pos: [ox, 0.4, -0.4] });
    const keys = ['fish2', 'hamster2'];
    const stacks = M.CHOICES2.map((ch, k) => {
      const g = asm(keys[k], root, { title: `Undi untuk ${ch}`, sub: k === M.WINNER2 ? "undi paling banyak: pemenang" : "undi lebih sedikit" });
      part(g, cyl(0.7, 2.6, 36), { pal: 'paper', tone: 'mid', name: "Balang", pos: [jx[k], 0.8 + 1.3, -0.4], mat: shadeMat('paper', { opacity: 0.28 }) });
      mark(ch, V(jx[k], 0.2, 0.7), 'num');
      return Array.from({ length: Math.max(...M.VOTES2) }, () => { const m = counter(g, { r: 0.42, pal: k === M.WINNER2 ? 'red' : 'blue', name: `Satu undi untuk ${ch}` }); m.rotation.x = Math.PI / 2; m.userData.home = null; return m; });
    });
    child(vg, { name: "Seorang pengundi" }).position.set(ox, 0, 1.6);
    M.CHOICES2.forEach((ch, k) => live(() => V(jx[k], 3.7, -0.4), () => String(M.tally2(M.cast2(now))[k]), k === M.WINNER2 ? "num big red" : "num big blue"));
    ups.push(c => { const t = M.tally2(M.cast2(c)); stacks.forEach((st, k) => st.forEach((m, i) => { m.position.set(jx[k], 0.86 + i * 0.12, -0.4); m.visible = i < t[k]; })); });
  }

  // ---------- D2.Civ.5.K-2 leaders: town, state, country ----------
  {
    const ox = ST.leaders, xs = [-4.4, 0, 4.6], keys = ['town3', 'state3', 'country3'];
    ground(root, 14, 6, [ox, 0], { name: "Tanah" });
    M.LEVELS3.forEach(([lvl, who, where], i) => {
      const g = asm(keys[i], root, { title: `${who}`, sub: `mengetuai ${lvl}; bekerja di ${where}` });
      const b = building(g, { w: 1.6 + i * 0.7, d: 1.2 + i * 0.3, h: 1.0 + i * 0.25, cols: 3 + i, name: where[0].toUpperCase() + where.slice(1), pal: 'paper' }); b.position.set(ox + xs[i], 0, -1.2);
      if (i === 1) part(g, new THREE.SphereGeometry(0.75, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'base', tone: 'mid', name: "Kubah", pos: [ox + xs[i], 1.25, -1.2] });
      if (i === 2) for (let k = 0; k < 6; k++) part(g, cyl(0.07, 1.4, 12), { pal: 'paper', tone: 'mid', name: "Satu lajur", pos: [ox + xs[i] - 0.9 + k * 0.36, 0.7, -1.2 + 0.85] });
      person(g, { pal: 'blue', name: `${who}` }).position.set(ox + xs[i], 0, 0.9);
      mark(`${who}`, V(ox + xs[i], -0.2, 1.7), "num sm"); mark(lvl, V(ox + xs[i], 0, 2.3));
    });
    const pg = asm('pin3', root, { title: "Pemimpin ini", sub: "pemimpin yang disebut sekarang" });
    const pin = still(new THREE.Group()); pg.add(pin);
    part(pin, cyl(0.04, 0.5, 10), { pal: 'dark', tone: 'mid', name: "Pin", pos: [0, 0.25, 0] });
    part(pin, new THREE.SphereGeometry(0.17, 16, 12), { pal: 'red', tone: 'hi', name: "Pin", pos: [0, 0.6, 0] }); still(pin);
    ups.push(c => { const i = M.level3(c), j = (i + 1) % 3, m = M.smooth(0.8, 1, M.hop3(c)); pin.position.set(ox + xs[i] + (xs[j] - xs[i]) * m, 1.1 + Math.sin(Math.PI * m) * 1.2, 0.9); });
  }

  // ---------- symbols: the flag, stripe by stripe and star by star ----------
  {
    const ox = ST.flag, h = 3.4;
    const fg = asm('flag4', root, { title: "Bendera", sub: `${M.RED4} jalur merah dan ${M.WHITE4} jalur putih; ${M.STARS4} bintang putih pada latar biru` });
    const F = usFlag(fg, h); F.group.position.set(ox - F.w / 2, h / 2 + 1.0, 0);
    part(fg, cyl(0.05, h + 2.6, 12), { pal: 'dark', tone: 'mid', name: "Tiang bendera", pos: [ox - F.w / 2 - 0.1, (h + 2.6) / 2 - 0.4, 0] });
    live(() => V(ox + F.w / 2 + 0.9, h / 2 + 1.0 - h * 0.2, 0), () => `${M.stripes4(now)}`, "num big red");
    live(() => V(ox + F.w / 2 + 0.9, h / 2 + 1.0 + 0.3 - h * 0.6, 0), () => `${M.stars4(now)}`, "num big blue");
    mark('stripes', V(ox + F.w / 2 + 0.9, h / 2 + 1.0 - h * 0.2 - 0.55, 0), 'tick k2'); mark('stars', V(ox + F.w / 2 + 0.9, h / 2 + 1.0 + 0.3 - h * 0.6 - 0.55, 0), 'tick k2');
    ups.push(c => { const n = M.stripes4(c), s = M.stars4(c), fieldOn = s > 0 || M.smooth(0.46, 0.5, M.U(c)) > 0 && M.U(c) < 0.94;
      F.stripes.forEach((m, i) => { m.visible = i < n; }); F.field.visible = fieldOn; F.stars.forEach((m, i) => { m.visible = i < s; }); });
  }

  // ---------- D2.His.1.K-2 Independence Day: 1776 to now ----------
  {
    const ox = ST.july, L = 11, X = y => ox - L / 2 + (y - M.Y0) / M.YEARS5 * L;
    const tg = asm('line5', root, { title: "Garis masa", sub: `daripada ${M.Y0} kepada ${M.Y1}` });
    part(tg, box(L + 0.4, 0.22, 0.2, 0.05), { pal: 'board', tone: 'mid', name: "Garis masa", pos: [ox, 0, 0] });
    for (const y of [M.Y0, 1800, 1850, 1900, 1950, 2000, M.Y1]) { part(tg, box(0.04, 0.4, 0.22, 0.01), { pal: 'dark', tone: 'lo', name: String(y), pos: [X(y), 0, 0.02] }); mark(String(y), V(X(y), -0.6, 0.1), 'tick k2'); }
    const dg = asm('declaration5', root, { title: "Perisytiharan Kemerdekaan", sub: `diterima pakai pada 4 Julai ${M.Y0}` });
    part(dg, box(1.2, 1.5, 0.05, 0.02), { pal: 'paper', tone: 'mid', name: "Perisytiharan Kemerdekaan", pos: [X(M.Y0), 1.6, 0], rot: [0, 0, 0.05] });
    for (let k = 0; k < 6; k++) part(dg, box(0.9, 0.03, 0.02, 0.005), { pal: 'dark', tone: 'faint', name: "Perisytiharan Kemerdekaan", pos: [X(M.Y0) + 0.02 - k * 0.012, 2.05 - k * 0.17, 0.04], rot: [0, 0, 0.05] });
    mark(`4 Julai ${M.Y0}`, V(X(M.Y0), 0.55, 0.1));
    const ng = asm('now5', root, { title: "Tahun berlalu", sub: `${M.YEARS5} tahun dari ${M.Y0} hingga ${M.Y1}` });
    const mk = part(ng, new THREE.ConeGeometry(0.22, 0.5, 24).rotateZ(Math.PI), { pal: 'red', tone: 'hi', name: "Sekarang" }); mk.userData.home = null;
    live(() => V(ox + 1.5, 2.4, 0), () => `${M.year5(now) - M.Y0} years`, "num big red");
    ups.push(c => { mk.position.set(X(M.year5(c)), 0.55, 0.1); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
