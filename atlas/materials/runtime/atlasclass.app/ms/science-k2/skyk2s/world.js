// The figure: one scene per idea along +x, the camera flying between them page by page. The Sun's path across one
// day from east to west, a post's shadow through the day, the Earth turning a place into day and night, the Moon's
// eight shapes, stars that show once the Sun's light is gone, and a year of daylight in bars. We face south, so east
// is on the left. Colour code: red is the Sun (and the place on the Earth, the month shown); blue the other months'
// bars. Every number comes from model.js.
import * as THREE from 'three';
import { ball, ground, tree, sun, swarm, mark, live, mover, pop, rng, fadeMat, bar, litBall, V, TAU } from '../k2s.js';
import { part, box, cyl, zAxis, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, shadow: 40, spin: 80, moon: 120, stars: 160, year: 200 };
const D2R = Math.PI / 180;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  // where the Sun is on its arc: east (left) at sunrise, high at noon, west (right) at sunset
  const sunAt = (c, ox, R, y0 = 0) => { const a = M.sunU(c) * Math.PI; return V(ox - R * Math.cos(a), y0 + R * 0.8 * Math.sin(a) * (M.night(c) ? -1 : 1), -1); };

  // ---------- opener: the Sun's path across one day ----------
  {
    const ox = ST.open, R = 6;
    const gg = asm('land0', root, { title: "Latar", sub: "kita menghadap selatan: timur di sebelah kiri, barat di sebelah kanan" });
    ground(gg, ox - 7, ox + 7, { d: 3 }); tree(gg, { h: 2.6, r: 0.9 }).position.set(ox, 0, 0);
    const pts = []; for (let k = 0; k <= 48; k++) { const a = k / 48 * Math.PI; pts.push(ox - R * Math.cos(a), R * 0.8 * Math.sin(a), -1.05, ox - R * Math.cos((k + 0.5) / 48 * Math.PI), R * 0.8 * Math.sin((k + 0.5) / 48 * Math.PI), -1.05); }
    lines(root, pts, COLOR.lo);
    const sg = asm('sun0', root, { title: "Matahari", sub: "ia terbit di timur, tinggi pada tengah hari, dan terbenam di barat" });
    const s = sun(sg, V(), { r: 0.6 }); s.children.forEach(m => { m.userData.home = null; });
    labels.push(mark('east', V(ox - R - 0.6, -0.6, 0)), mark('west', V(ox + R + 0.6, -0.6, 0)));
    labels.push(live(() => V(ox, R * 0.8 + 1.4, 0), () => M.night(now) ? "malam: Matahari sudah terbenam" : `${M.clockText(now)}: ${M.part(now)}`, 'num'));
    ups.push(t => { s.position.copy(sunAt(t, ox, R)); s.visible = !M.night(t); });
  }

  // ---------- 6.1 a post's shadow: long in the morning, short at midday, long in the evening ----------
  {
    const ox = ST.shadow, R = 5.5;
    ground(root, ox - 7, ox + 7, { d: 3 });
    const pg = asm('post1', root, { title: "Siaran", sub: `setinggi ${M.POST} m` });
    part(pg, cyl(0.12, M.POST, 16), { pal: 'paper', tone: 'mid', name: "Tiang", pos: [ox, M.POST / 2, 0] });
    const sg = asm('sun1', root, { title: "Matahari", sub: `paling tinggi pada tengah hari: kira-kira ${M.NOON_ALT}° ke atas` });
    const s = sun(sg, V(), { r: 0.5 }); s.children.forEach(m => { m.userData.home = null; });
    const hg = asm('shadow1', root, { title: "Bayang", sub: "ia menghala menjauhi Matahari" });
    const sh = mover(hg, new THREE.BoxGeometry(1, 0.02, 0.3), { pal: 'ink', tone: 'hi', name: "Bayang", mat: fadeMat('ink', 0.75) });
    labels.push(mark('east', V(ox - 6.4, -0.6, 0)), mark('west', V(ox + 6.4, -0.6, 0)));
    labels.push(live(() => V(ox, 6.2, 0), () => M.night(now) ? 'night' : `${M.clockText(now)}: bayang-bayang ${M.shadow(now) > 3 ? 'long' : M.shadow(now) > 2 ? 'medium' : 'short'}`, 'num'));
    ups.push(t => {
      const p = sunAt(t, ox, R); s.position.copy(p); s.visible = !M.night(t);
      const L = Math.min(M.shadow(t), 6), dir = p.x < ox ? 1 : -1;
      sh.visible = !M.night(t) && isFinite(M.shadow(t)); sh.scale.set(L, 1, 1); sh.position.set(ox + dir * L / 2, 0.01, 0.2);
    });
  }

  // ---------- 6.2 the Earth turns: a place faces the Sun (day), then turns away (night) ----------
  {
    const ox = ST.spin, er = 1.8;
    const sg = asm('sun2', root, { title: "Matahari", sub: "ia menerangi sisi Bumi yang menghadapnya" });
    sun(sg, V(ox - 6, 0.6, 0), { r: 1.0 });
    const eg = asm('earth2', root, { title: "Bumi", sub: `ia berputar sekali setiap hari: ${M.HOURS} jam` });
    const earth = litBall(eg, er, { name: "Bumi", pos: [ox + 1.2, 0.6, 0] }); earth.face(V(-1, 0, 0));
    const axis = part(eg, cyl(0.04, er * 2.6, 8), { pal: 'dark', tone: 'mid', name: "Garisan yang Bumi berputar mengelilinginya", pos: [ox + 1.2, 0.6, 0] });
    axis.userData.home = null;
    const yg = asm('you2', root, { title: "Anda", sub: "sebuah tempat di Bumi, berputar bersamanya" });
    const you = mover(yg, new THREE.ConeGeometry(0.2, 0.55, 16), { pal: 'red', tone: 'hi', name: "Anda" });
    labels.push(mark("sisi siang", V(ox - 0.9, 3.0, 0)), mark("sisi malam", V(ox + 3.4, 3.0, 0)));
    labels.push(live(() => V(ox + 1.2, -2.0, 0), () => M.facing2(now) ? "anda berada dalam waktu siang" : "anda berada dalam waktu malam", 'num'));
    const n = V();
    ups.push(t => {
      const a = M.spin2(t); n.set(-Math.cos(a), 0, Math.sin(a));
      you.position.set(ox + 1.2, 0.6, 0).addScaledVector(n, er + 0.2); you.quaternion.setFromUnitVectors(V(0, 1, 0), n);
    });
  }

  // ---------- 6.3 the Moon's eight shapes over about a month ----------
  {
    const ox = ST.moon, r = 0.45, gap = 1.25;
    const rg = asm('row3', root, { title: "Bentuk Bulan", sub: `${M.PHASES.length} bentuk dalam kira-kira ${M.MONTH} hari, kemudian berulang` });
    M.PHASES.forEach((_, k) => { const a = k * TAU / 8, m = litBall(rg, r, { name: `Bulan: ${M.PHASES[k]}`, pos: [ox + (k - 3.5) * gap, -0.4, 0] }); m.face(V(Math.sin(a), 0, -Math.cos(a))); });
    const bg = asm('moon3', root, { title: "Bulan malam ini", sub: "separuh daripadanya sentiasa diterangi Matahari; kita melihat separuh itu lebih banyak atau lebih sedikit" });
    const big = litBall(bg, 1.4, { name: "Bulan", pos: [ox, 2.6, 0] });
    const ring = mover(rg, new THREE.TorusGeometry(r + 0.18, 0.04, 8, 40), { pal: 'red', tone: 'hi', name: "Malam ini" });
    M.PHASES.forEach((p, k) => labels.push(mark(String(Math.round(k * M.MONTH / 8)), V(ox + (k - 3.5) * gap, -1.3, 0), 'tick k2')));
    labels.push(mark('days', V(ox - 3.5 * gap - 1.0, -1.3, 0), 'tick k2'));
    labels.push(live(() => V(ox, 4.6, 0), () => M.PHASES[M.phase3(now)], 'num'));
    ups.push(t => { const k = M.phase3(t), a = k * TAU / 8; big.face(V(Math.sin(a), 0, -Math.cos(a))); ring.position.set(ox + (k - 3.5) * gap, -0.4, 0); });

  }

  // ---------- 6.4 stars are always there; we see them when the Sun's light is gone ----------
  {
    const ox = ST.stars, W = 11, H = 6;
    const kg = asm('sky4', root, { title: "Langit", sub: "terang pada waktu siang, gelap pada waktu malam" });
    part(kg, box(W, H, 0.1, 0.04), { pal: 'board', tone: 'faint', name: "Langit siang", pos: [ox, H / 2, -1.2] });
    const dark = mover(kg, box(W, H, 0.1, 0.04), { pal: 'ink', tone: 'faint', name: "Langit malam", mat: fadeMat('ink', 0) }); dark.position.set(ox, H / 2, -1.1);
    ground(root, ox - W / 2, ox + W / 2, { d: 2.6 });
    const tg = asm('stars4', root, { title: "Bintang", sub: "ia bersinar siang dan malam; Matahari juga sebuah bintang, yang paling dekat" });
    const r = rng(9), spots = Array.from({ length: M.STARS }, () => [ox - W / 2 + 0.4 + r() * (W - 0.8), 1.2 + r() * (H - 1.6), 0.6 + r() * 0.8]);
    const st = swarm(tg, new THREE.OctahedronGeometry(0.1, 0), M.STARS, { pal: 'paper', name: "Bintang" });
    const sg = asm('sun4', root, { title: "Matahari", sub: "cahayanya yang terang menyembunyikan bintang lain" });
    const s = sun(sg, V(), { r: 0.6 }); s.children.forEach(m => { m.userData.home = null; });
    labels.push(live(() => V(ox, H + 0.8, 0), () => M.dark4(now) > 0.6 ? `malam: ${M.STARS} bintang kelihatan` : "siang: tiada bintang kelihatan", 'num'));
    ups.push(t => {
      const k = M.dark4(t); dark.material.uniforms.uOpacity.value = 0.9 * k;
      spots.forEach(([x, y, sz], i) => st.place(i, x, y, -1.0, sz * k)); st.done();
      s.position.set(ox + 3, 4.6 - 5.5 * k, -1.0); s.visible = k < 0.9;
    });
  }

  // ---------- 6.5 hours of daylight on the 21st of each month in Chicago ----------
  {
    const ox = ST.year, step = 0.85, k = 0.32, x0 = ox - 5.5 * step;
    const cg = asm('chart5', root, { title: "Jam cahaya siang", sub: `Chicago, pada hari ke-21 setiap bulan: kira-kira ${M.HOURS5[11]} jam pada bulan Disember, ${M.HOURS5[5]} pada bulan Jun` });
    part(cg, box(12 * step + 0.8, 0.06, 0.6, 0.02), { pal: 'ink', tone: 'mid', name: "Garis dasar", pos: [ox, -0.03, 0] });
    const seg = []; for (let h = 2; h <= 16; h += 2) seg.push(x0 - 0.6, h * k, -0.3, x0 + 11 * step + 0.6, h * k, -0.3);
    lines(cg, seg, COLOR.grid);
    for (let h = 4; h <= 16; h += 4) labels.push(mark(String(h), V(x0 - 0.9, h * k, 0), 'tick k2'));
    labels.push(mark('hours', V(x0 - 0.9, 17.3 * k, 0), 'tick k2'));
    const bars = M.MONTHS.map((m, i) => { labels.push(mark(m, V(x0 + i * step, -0.35, 0.3), 'tick k2')); return bar(cg, x0 + i * step, 0, { w: 0.6, d: 0.4, name: `${m}: ${M.HOURS5[i]} jam` }); });
    const red = M.MONTHS.map((m, i) => { const b = bar(cg, x0 + i * step, 0, { w: 0.62, d: 0.42, pal: 'red', tone: 'hi', name: `${m}: ${M.HOURS5[i]} jam` }); b.position.z = -0.01; return b; });
    labels.push(live(() => V(ox, 17 * k + 0.6, 0), () => { const i = M.month5(now); return `${M.MONTHS[i]}: kira-kira ${M.HOURS5[i]} jam cahaya siang`; }, 'num'));
    ups.push(t => { const n = M.month5(t); bars.forEach((b, i) => b.set(i <= n ? M.DAYLIGHT[i] * k : 0)); red.forEach((b, i) => b.set(i === n ? M.DAYLIGHT[i] * k : 0)); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
