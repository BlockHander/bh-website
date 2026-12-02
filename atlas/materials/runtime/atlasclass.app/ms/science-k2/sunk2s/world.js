// The figure: one scene per idea along +x, the camera flying between them page by page. Thermometers in sunlight and in
// shade, sand, rock and water warming in the Sun, a shade sliding over a hot spot, the sky changing from sunny to snowy,
// a month's weather chart, and a storm rolling in over a house. Colour code: red is the Sun's warmth (the Sun, the
// red liquid rising in each thermometer, the lightning); blue is water and cool (water, rain, the chart's bars).
// Every number comes from model.js.
import * as THREE from 'three';
import { block, ground, slab, sun, cloud, swarm, DROP, thermometer, bar, board, mark, live, lines, pop, ghost, mover, V, COLOR } from '../k2s.js';
import { part, box, cyl } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, warm: 40, shade: 80, weather: 120, chart: 160, storm: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const T = 2.6;                                  // thermometer height
  // sun rays: flat dashed lines from a point toward ground points, ending at y = stop(x) (a roof can cut them short)
  const rays = (parent, from, xs, stopY = () => 0) => {
    const seg = [];
    for (const x of xs) { const to = V(x, stopY(x), 0), d = to.clone().sub(from), n = Math.floor(d.length() / 0.5); for (let k = 2; k < n; k++) { const a = from.clone().addScaledVector(d, k / n), b = from.clone().addScaledVector(d, Math.min((k + 0.6) / n, 1)); seg.push(a.x, a.y, -0.4, b.x, b.y, -0.4); } }
    return lines(parent, seg, COLOR.redLo);
  };
  // a thermometer standing on the ground, its reading live beside it
  const therm = (parent, x, name, read) => {
    const t = thermometer(parent, V(x, 0, 0.4), { h: T, name });
    labels.push(live(() => V(x + 0.75, 0.6 + M.level(read(now)) * (T - 0.4), 0.4), () => `${read(now)}°`, "num sm"));
    ups.push(c => t.set(M.level(read(c))));
    return t;
  };
  // a shade: a flat roof on two posts, its middle at x = 0 of the group
  const shadeOf = (parent, w, h, name) => {
    const g = new THREE.Group(); parent.add(g);
    for (const sx of [-1, 1]) part(g, cyl(0.07, h, 10), { pal: 'dark', tone: 'mid', name: `${name}, tiang`, pos: [sx * (w / 2 - 0.15), h / 2, -0.3] });
    part(g, box(w, 0.12, 1.6, 0.03), { pal: 'paper', tone: 'mid', name: `${name}, bumbung`, pos: [0, h, 0] });
    part(g, box(w * 0.95, 0.02, 1.4, 0.01), { pal: 'ink', tone: 'faint', name: "Bayang", pos: [0, 0.02, 0.1], mat: ghost('ink', 0.18) });
    return g;
  };

  // ---------- opener: two thermometers, one in sunlight and one under a shade ----------
  {
    const ox = ST.open;
    ground(root, ox - 5, ox + 5);
    const sg = asm('sun0', root, { title: "Matahari", sub: "cahayanya memanaskan benda yang disinarinya" });
    sun(sg, V(ox - 3.6, 5.4, -0.4), { r: 0.75 });
    const xs = ox - 1.4, xh = ox + 2.4, roofY = 3.4;
    rays(sg, V(ox - 3.6, 5.4, 0), [ox - 2.2, xs, ox + 0.2, xh - 0.9, xh, xh + 0.9], x => (x > xh - 1.3 ? roofY : 0));
    const ag = asm('inSun0', root, { title: "Di bawah cahaya matahari", sub: `${M.START0}° pada waktu pagi, ${M.SUN0}° pada tengah hari` });
    therm(ag, xs, "Termometer di bawah cahaya matahari", M.sun0);
    const hg = asm('inShade0', root, { title: "Di tempat teduh", sub: `${M.START0}° pada waktu pagi, ${M.SHADE0}° pada tengah hari` });
    shadeOf(hg, 2.8, roofY, "Shade").position.x = xh;
    therm(hg, xh, "Termometer di tempat teduh", M.shade0);
    labels.push(mark('sun', V(xs, -0.5, 0.6)), mark('shade', V(xh, -0.5, 0.6)));
    labels.push(live(() => V(ox + 0.4, 6.4, 0), () => M.warm0(now) > 0.95 ? 'noon' : M.warm0(now) < 0.05 ? 'morning' : "menjadi panas", 'num'));
  }

  // ---------- 2.1 sunlight warms sand, rock and water ----------
  {
    const ox = ST.warm, gap = 3.0;
    ground(root, ox - 5, ox + 5);
    const sg = asm('sun1', root, { title: "Matahari", sub: "ia menyinari ketiga-tiganya sama rata" });
    sun(sg, V(ox, 6.0, -0.6), { r: 0.75 });
    rays(sg, V(ox, 6.0, 0), [-gap - 0.6, -gap + 0.6, -0.6, 0.6, gap - 0.6, gap + 0.6].map(d => ox + d));
    const kinds = [
      ['sand1', "Pasir", 'base', (g, x) => { for (let i = 0; i < 9; i++) part(g, new THREE.SphereGeometry(1, 16, 10), { pal: 'base', tone: 'lo', name: "Pasir", pos: [x - 0.9 + (i % 5) * 0.45, 0.05, -0.3 + Math.floor(i / 5) * 0.5] }).scale.set(0.35, 0.16, 0.3); }],
      ['rock1', "Batuan", 'dark', (g, x) => { part(g, new THREE.DodecahedronGeometry(0.75, 0), { pal: 'dark', tone: 'mid', name: "Batuan", pos: [x - 0.1, 0.35, -0.3] }).scale.set(1.1, 0.6, 0.8); }],
      ['water1', "Air", 'blue', (g, x) => { part(g, cyl(1.0, 0.3, 32), { pal: 'blue', tone: 'mid', name: "Air", pos: [x, 0.12, -0.2], mat: ghost('blue', 0.6) }); }],
    ];
    kinds.forEach(([key, nm, , draw], i) => {
      const x = ox + (i - 1) * gap, g = asm(key, root, { title: nm, sub: `${M.START1}° pada waktu pagi, ${M.THINGS1[i][1]}° pada tengah hari` });
      draw(g, x); therm(g, x + 0.75, `Termometer dalam ${nm.toLowerCase()}`, c => M.temp1(i, c));
      labels.push(mark(nm.toLowerCase(), V(x, -0.55, 0.6)));
    });
  }

  // ---------- 2.2 a shade slides over a hot spot and keeps it cooler ----------
  {
    const ox = ST.shade, h = 3.2, spot = ox + 0.8;
    ground(root, ox - 5, ox + 5);
    const sg = asm('sun2', root, { title: "Matahari", sub: "tinggi di langit pada tengah hari" });
    sun(sg, V(ox - 2.2, 5.8, -0.6), { r: 0.7 });
    rays(sg, V(ox - 2.2, 5.8, 0), [ox - 3.2, ox - 1.6, spot - 0.6, spot + 0.6]);
    const hg = asm('shade2', root, { title: "Sebuah teduhan", sub: "ia menghalang cahaya matahari daripada tempat di bawahnya" });
    const sh = shadeOf(hg, 2.6, h, "Shade"); sh.children.forEach(m => { m.userData.home = null; });
    const tg = asm('spot2', root, { title: "Tempat di atas tanah", sub: `${M.OPEN2}° di bawah matahari, ${M.UNDER2}° di bawah teduhan` });
    part(tg, box(1.4, 0.04, 1.4, 0.01), { pal: 'paper', tone: 'mid', name: "Bintik", pos: [spot, 0.02, 0] });
    therm(tg, spot, "Termometer pada tempat itu", M.ground2);
    labels.push(live(() => V(ox + 0.4, 5.6, 0), () => M.cover2(now) > 0.9 ? "di tempat teduh" : M.cover2(now) < 0.1 ? "di bawah matahari" : "menggerakkan teduhan", 'num'));
    ups.push(c => { sh.position.x = spot + 0.2 - (1 - M.cover2(c)) * 5.2; });
  }

  // ---------- 2.3 the sky changes: sunny, cloudy, rainy, snowy ----------
  {
    const ox = ST.weather, N = 60;
    ground(root, ox - 5, ox + 5);
    const sg = asm('sky3', root, { title: "Langit", sub: M.KINDS3.join(', ') });
    const s = sun(sg, V(ox - 1.2, 5.0, -0.6), { r: 0.7 }); s.children.forEach(m => { m.userData.home = null; });
    const cl = cloud(sg, V(ox - 0.4, 4.6, 0), { s: 1.3, pal: 'paper', name: "Awan" });
    const dk = cloud(sg, V(ox - 0.4, 4.6, 0.05), { s: 1.3, pal: 'dark', name: "Awan hujan" });
    for (const g of [cl, dk]) g.children.forEach(m => { m.userData.home = null; });
    const rain = swarm(sg, DROP, N, { pal: 'blue', name: "Hujan" }), snow = swarm(sg, new THREE.OctahedronGeometry(0.1, 0), N, { pal: 'paper', name: "Salji" });
    const seeds = Array.from({ length: N }, (_, i) => [((i * 37) % 60) / 60, ((i * 23) % 60) / 60, ((i * 11) % 7) / 7]);
    const tg = asm('therm3', root, { title: "Sebuah termometer", sub: "hangat pada hari cerah, sejuk pada hari bersalji" });
    therm(tg, ox + 3.6, "Termometer", c => M.TEMP3[M.KINDS3[M.kind3(c)]]);
    labels.push(live(() => V(ox - 0.4, 6.6, 0), () => M.KINDS3[M.kind3(now)], "num big"));
    ups.push(c => {
      const k = M.KINDS3[M.kind3(c)], w = M.within3(c), f = M.smooth(0, 0.12, w) * (1 - M.smooth(0.88, 1, w));
      pop(s, k === 'sunny' ? f : 0); pop(cl, k === 'cloudy' ? f : 0); pop(dk, k === 'rainy' || k === 'snowy' ? f : 0);
      for (const [sw, on, fall] of [[rain, k === 'rainy', 8], [snow, k === 'snowy', 2]]) {
        sw.visible = on && f > 0.3;
        seeds.forEach(([a, b, z], i) => { const y = 3.9 - frac(b + c * fall / M.RUN * 4) * 3.9; sw.place(i, ox - 2.6 + a * 4.4 + (fall < 4 ? Math.sin(c * 2 + i) * 0.1 : 0), y, -0.6 + z * 1.2, 1); });
        sw.done();
      }
    });
  }

  // ---------- 2.4 a class's weather chart for one month ----------
  {
    const ox = ST.chart, x0 = ox - 2.7, step = 1.8, k = 0.3;
    const bg = asm('chart4', root, { title: `Cuaca kita pada bulan ${M.MONTH4}`, sub: `${M.DAYS4} hari, satu tanda sehari` });
    board(bg, V(ox, 2.2, -0.3), 8.4, 6.2, "Carta");
    part(bg, box(7.6, 0.05, 0.1, 0.01), { pal: 'ink', tone: 'mid', name: "Garis dasar", pos: [ox, -0.3, 0] });
    labels.push(mark(`${M.MONTH4}: ${M.DAYS4} hari`, V(ox, 5.0, 0), 'num'));
    M.TALLY4.forEach(([nm, n], i) => {
      const x = x0 + i * step, top = nm === M.most4;
      const g = top ? asm('most4', root, { title: `${nm[0].toUpperCase() + nm.slice(1)} hari`, sub: `paling banyak: ${n} daripada ${M.DAYS4}` }) : bg;
      const b = bar(g, x, -0.3, { w: 0.9, d: 0.5, pal: top ? 'red' : 'blue', name: `${nm} hari` });
      ups.push(c => b.set(n * k * M.grow4(c)));
      labels.push(mark(nm, V(x, -0.75, 0.4), 'mark'));
      labels.push(live(() => V(x, -0.1 + n * k * M.grow4(now) + 0.35, 0.4), () => M.grow4(now) > 0.97 ? String(n) : '', "num sm"));
    });
  }

  // ---------- 2.5 a storm is coming: the forecast warns, the family goes inside ----------
  {
    const ox = ST.storm, hx = ox + 1.6;
    ground(root, ox - 5.5, ox + 5.5);
    const hg = asm('house5', root, { title: "Sebuah rumah", sub: "tempat selamat untuk menunggu ribut berlalu" });
    block(hg, [2.6, 1.8, 1.6], { pal: 'paper', name: "Dewan Perwakilan", pos: [hx, 0.9, 0] });
    slab(hg, [[-1.6, 0], [1.6, 0], [0, 1.2]], { depth: 1.8, pal: 'dark', name: "Bumbung", z: -0.9 }).position.set(hx, 1.8, 0);
    part(hg, box(0.55, 1.0, 0.05, 0.02), { pal: 'dark', tone: 'mid', name: "Pintu", pos: [hx - 0.6, 0.5, 0.82] });
    const fg = asm('family5', root, { title: "Satu keluarga", sub: "mereka mendengar ramalan dan masuk ke dalam" });
    const folk = [0, 1].map(i => mover(fg, cyl(0.16, 0.8 - i * 0.2, 14), { pal: 'base', tone: 'mid', name: "Orang" }));
    const cg = asm('storm5', root, { title: "Sebuah ribut", sub: "awan gelap, hujan lebat dan kilat" });
    const cl = cloud(cg, V(0, 0, 0), { s: 1.5, pal: 'dark', name: "Awan ribut" }); cl.children.forEach(m => { m.userData.home = null; });
    const bolt = slab(cg, [[0, 0], [0.5, 0.9], [0.25, 0.95], [0.6, 1.8], [0.1, 1.0], [0.35, 0.95]], { depth: 0.1, pal: 'red', tone: 'hi', name: "Kilat" }); bolt.userData.home = null;
    const N = 40, rain = swarm(cg, DROP, N, { pal: 'blue', name: "Hujan" });
    const wg = asm('forecast5', root, { title: "Ramalan cuaca", sub: "ia memberitahu kita ribut akan datang, supaya kita boleh bersedia" });
    board(wg, V(ox - 3.4, 4.6, 0), 3.4, 1.3, "Papan tanda ramalan");
    labels.push(live(() => V(ox - 3.4, 4.6, 0.1), () => M.stage5(now), 'mark'));
    ups.push(c => {
      const k = M.near5(c), cx = ox - 7 + (hx + 0.5 - (ox - 7)) * k;
      cl.position.set(cx, 4.4, 0); cl.visible = k > 0.02;
      bolt.visible = M.flash5(c); bolt.position.set(cx - 0.6, 1.9, 0.6);
      rain.visible = k > 0.6;
      for (let i = 0; i < N; i++) rain.place(i, cx - 1.6 + (i * 37 % 40) / 40 * 3.2, 3.6 - frac((i * 13 % 40) / 40 + c * 2) * 3.6, -0.5 + (i % 5) * 0.25);
      rain.done();
      const g = M.inside5(c);
      folk.forEach((m, i) => { const x = hx - 3.6 - i * 0.6 + (hx - 0.6 - (hx - 3.6 - i * 0.6)) * g; m.position.set(x, (0.8 - i * 0.2) / 2, 1.1); m.visible = g < 0.97; });
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
const frac = x => x - Math.floor(x);
