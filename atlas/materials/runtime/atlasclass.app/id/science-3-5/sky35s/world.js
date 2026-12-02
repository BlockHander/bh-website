// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a post
// and its shadow as the Sun crosses a model day's sky; Earth with people on four sides dropping balls; the Sun and a
// far star the same size; Earth turning in sunlight; and Earth going around the Sun between two constellations.
// Colour code: red for what the page is about (the Sun, the dropped balls and gravity's pull, the person carried
// around, the constellation in the night sky); blue for a second thing (the far star, Earth's equator, the other
// constellation). Night sides and shadows are ink.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { V, D2R, mark, mover, ends, ring, litBall, rays, ghost, pawn, ground, ball } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { shadow: 0, gravity: 34, stars: 66, spin: 100, orbit: 134 };

// stand a group on a sphere: its +y along the outward direction n
const UP = V(0, 1, 0);
const standOn = (g, c, R, n) => { g.position.copy(c).addScaledVector(n, R); g.quaternion.setFromUnitVectors(UP, n); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 11.3: a post's shadow through a model day ----------
  {
    const x0 = ST.shadow, k = 2, R = 7;            // k: world units per meter of post; R: the sky's radius
    const gd = asm('ground3', root, { title: "Tanah datar", sub: "utara di bagian belakang, selatan di bagian depan" });
    part(gd, cyl(5.5, 0.2, 64), { pal: 'base', tone: 'lo', pos: [x0, -0.1, 0], name: "Tanah" });
    const pg = asm('post3', root, { title: `Sebuah tiang setinggi ${M.POST} m`, sub: "berdiri tegak lurus" });
    part(pg, cyl(0.1, M.POST * k, 16), { pal: 'paper', tone: 'mid', pos: [x0, M.POST * k / 2, 0], name: "Tiang" });
    const sg = asm('shadow3', root, { title: "Bayangan", sub: "menunjuk menjauhi Matahari; paling pendek pada tengah hari" });
    const piv = new THREE.Group(); piv.position.set(x0, 0.02, 0); sg.add(piv);
    const sh = part(piv, box(1, 0.02, 0.2, 0.005), { pal: 'ink', tone: 'mid', name: "Bayangan" }); sh.userData.home = null;
    const sun = asm('sun3', root, { title: "Matahari", sub: "terbit di timur, paling tinggi pada tengah hari, terbenam di barat" });
    const sb = mover(sun, ball, { pal: 'red', tone: 'hi', name: "Matahari" });
    const pathPts = []; for (let h = M.RISE; h <= M.SET + 1e-9; h += 0.25) pathPts.push(h);
    const sky = asm('path3', root, { title: "Lintasan Matahari", sub: "sebuah busur melintasi langit setiap hari, saat Bumi berputar" });
    const at = h => { const a = M.sunAlt(h) * D2R, z = M.sunAz(h) * D2R; return V(x0 + R * Math.cos(a) * Math.sin(z), R * Math.sin(a), -R * Math.cos(a) * Math.cos(z)); };
    for (let i = 1; i < pathPts.length; i += 2) { const p = at(pathPts[i]); part(sky, ball, { pal: 'dark', tone: 'faint', pos: p.toArray(), name: "Lintasan Matahari" }).scale.setScalar(0.06); }
    const ray = arrow(sun, 'dark', { r: 0.025, head: 0.22, headR: 0.08, name: "Sinar matahari" });
    let len = 0;
    ups.push(c => {
      const h = M.hourOf(c), p = at(h), show = ends(M.U(c), 0.06);
      sb.position.copy(p); sb.scale.setScalar(0.55 * show + 0.001);
      len = Math.min(M.shadowLen(h), M.SHOW_MAX) * k; const az = M.sunAz(h) * D2R;
      // the shadow runs from the foot of the post away from the Sun
      piv.rotation.y = -(az + Math.PI) + Math.PI / 2; sh.scale.set(len, 1, 1); sh.position.set(len / 2, 0, 0); sh.visible = M.sunAlt(h) > 3;
      const top = V(x0, M.POST * k, 0); setArrow(ray, p, top.clone().sub(p).multiplyScalar(0.92), show);
    });
    labels.push(mark('N', () => V(x0, 0.1, -5.9), 'tick'), mark('S', () => V(x0, 0.1, 5.9), 'tick'), mark('E', () => V(x0 + 5.9, 0.1, 0), 'tick'), mark('W', () => V(x0 - 5.9, 0.1, 0), 'tick'),
      { cls: 'vec red', html: '', at: () => at(M.hourOf(now)).add(V(0, 0.9, 0)), text: () => M.clock(M.hourOf(now)) });
  }

  // ---------- 11.1 gravity: people on four sides of Earth drop balls; each falls toward the center ----------
  {
    const x0 = ST.gravity, R = 3.4, c = V(x0, 0, 0);
    const eg = asm('earth1', root, { title: "Bumi", sub: "sebuah bola; gravitasinya menarik segala sesuatu ke arah pusatnya" });
    part(eg, new THREE.SphereGeometry(R, 48, 32), { pal: 'paper', tone: 'mid', pos: [x0, 0, 0], name: "Bumi" });
    ring(eg, c, R * 1.01, { pal: 'blue', tone: 'lo', name: "Khatulistiwa" });
    part(eg, new THREE.SphereGeometry(0.12, 16, 10), { pal: 'ink', tone: 'hi', pos: [x0, 0, 0], name: "Pusat Bumi" });
    const pg = asm('people1', root, { title: "Orang-orang di setiap sisi", sub: "masing-masing merasakan “bawah” sebagai arah menuju pusat Bumi" });
    const bg = asm('balls1', root, { title: "Bola-bola yang dijatuhkan", sub: "setiap bola jatuh ke arah pusat" });
    const fg = asm('pull1', root, { title: "Tarikan gravitasi", sub: "selalu menuju pusat Bumi" });
    const drops = M.PEOPLE.map(([side, deg]) => {
      const n = V(Math.cos(deg * D2R), Math.sin(deg * D2R), 0);
      const p = new THREE.Group(); pg.add(p); pawn(p, { pal: 'paper', h: 1.4, name: `Orang di sisi ${side}` }).position.set(-0.3, 0, 0); standOn(p, c, R, n);
      const b = mover(bg, ball, { pal: 'red', tone: 'hi', name: "Bola" });
      const a = arrow(fg, 'red', { r: 0.05, head: 0.26, headR: 0.12, name: "Tarikan gravitasi" });
      return { n, b, a, side: n.clone().applyAxisAngle(V(0, 0, 1), Math.PI / 2).multiplyScalar(0.35) };
    });
    ups.push(cl => { const t = M.fallU(cl), f = M.smooth(0.1, 0.7, t), show = ends(t, 0.08);
      for (const d of drops) { const r = R + 1.3 - 1.15 * f * f; d.b.position.copy(c).addScaledVector(d.n, r).add(d.side); d.b.scale.setScalar(0.18 * show + 0.001);
        setArrow(d.a, c.clone().addScaledVector(d.n, R + 2.6).add(d.side), d.n.clone().multiplyScalar(-1.1)); } });
    labels.push(mark('center', () => V(x0 + 0.5, -0.5, 0.5), 'tick'), mark('down', () => V(x0 + 0.6, R + 3.1, 0), 'vec red'), mark('down', () => V(x0 + 0.6, -R - 3.1, 0), 'vec red'));
  }

  // ---------- 11.2 the Sun is a star: the same size, near and far ----------
  {
    const x0 = ST.stars, r = 1.2;
    const eg = asm('earth2', root, { title: "Bumi", sub: "tempat kita memandang" });
    const earth = litBall(eg, 0.6, { name: "Bumi", pos: [x0 - 8, 0, 0] }); earth.face(V(1, 0, 0));
    const sg = asm('sun2', root, { title: "Matahari", sub: `sebuah bintang yang berjarak sekitar ${M.SUN_MKM} juta km` });
    part(sg, new THREE.SphereGeometry(r, 40, 24), { pal: 'red', tone: 'hi', pos: [x0 - 3, 0, 0], name: "Matahari" });
    const tg = asm('star2', root, { title: "Bintang lain", sub: "sama besarnya, tetapi begitu jauh sehingga tampak seperti titik" });
    part(tg, new THREE.SphereGeometry(r, 40, 24), { pal: 'blue', tone: 'mid', pos: [x0 + 9, 0, 0], name: "Bintang jauh" });
    const lg = asm('light2', root, { title: "Cahaya dalam perjalanannya", sub: `dari Matahari memerlukan sekitar ${M.SUN_LIGHT[0]} menit ${M.SUN_LIGHT[1]} detik` });
    const dot = mover(lg, ball, { pal: 'red', tone: 'hi', name: "Sinar matahari" }), dot2 = mover(lg, ball, { pal: 'blue', tone: 'hi', name: "Cahaya bintang" });
    rays(root, x0 - 7.2, x0 - 4.3, [-0.6, 0, 0.6], 0);
    // as seen from Earth: each disk's size is the star's size over its distance from Earth
    const vg = asm('view2', root, { title: "Seperti terlihat dari Bumi", sub: "bintang yang lebih dekat tampak lebih besar dan lebih terang" });
    const seen = (d, pal, x, name) => part(vg, new THREE.CylinderGeometry(1, 1, 0.06, 40).rotateX(Math.PI / 2), { pal, tone: 'hi', pos: [x, 4, 0], name }).scale.set(4 * r / d, 4 * r / d, 1);
    seen(5, 'red', x0 - 1.5, "Matahari, seperti terlihat"); seen(17, 'blue', x0 + 2.5, "Bintang jauh, seperti terlihat");
    part(vg, box(8, 3.4, 0.04, 0.01), { pal: 'board', tone: 'faint', pos: [x0 + 0.5, 4, -0.08], name: "Seperti terlihat dari Bumi" });
    ups.push(c => { const u = M.U(c), t1 = M.frac(4 * u), t2 = u;   // the far star's light is much slower to arrive (not to scale)
      dot.position.set(x0 - 3 - r - (5 - r - 0.6) * t1, 0, 0.01); dot.scale.setScalar(0.12 * ends(t1, 0.1));
      dot2.position.set(x0 + 9 - r - (17 - r - 0.6) * t2, 0.25, 0.01); dot2.scale.setScalar(0.12 * ends(t2, 0.05)); });
    labels.push(mark("dekat: tampak besar dan terang", () => V(x0 - 3, r + 0.8, 0), 'tick'), mark("jauh: tampak kecil dan redup", () => V(x0 + 9, r + 0.8, 0), 'tick'),
      mark("Bumi", () => V(x0 - 8, -1.1, 0), 'tick'), mark("jarak tidak sesuai skala", () => V(x0 + 3, -2.2, 0), 'tick'), mark("seperti terlihat dari Bumi", () => V(x0 + 0.5, 6.1, 0), 'board'));
  }

  // ---------- 11.4 day and night: Earth turns in the sunlight, carrying a person around ----------
  {
    const x0 = ST.spin, R = 3, c = V(x0, 0, 0);
    rays(root, x0 - 11, x0 - 3.6, [-2, -1, 0, 1, 2], 0);
    const eg = asm('earth4', root, { title: "Bumi", sub: "separuh terkena sinar matahari (siang), separuh dalam bayangannya sendiri (malam)" });
    const earth = litBall(eg, R, { name: "Bumi", pos: [x0, 0, 0] }); earth.face(V(-1, 0, 0));
    const ax = asm('axis4', root, { title: "Sumbu Bumi", sub: "garis tempat Bumi berputar, sekali setiap 24 jam" });
    part(ax, cyl(0.06, 2 * R + 2.2), { pal: 'ink', tone: 'hi', pos: [x0, 0, 0], name: "Sumbu" });
    const eq = asm('equator4', root, { title: "Khatulistiwa", sub: `berputar ${M.DEG_PER_H}° setiap jam` });
    const spin = new THREE.Group(); spin.position.copy(c); eq.add(spin);
    ring(spin, V(0, 0, 0), R * 1.01, { pal: 'blue', tone: 'mid', name: "Khatulistiwa" }).userData.home = null;
    const pg = asm('person4', root, { title: "Seseorang di Bumi", sub: "terbawa dari siang ke malam dan kembali lagi setiap hari" });
    const carry = new THREE.Group(); carry.position.copy(c); pg.add(carry);
    const who = new THREE.Group(); carry.add(who); pawn(who, { pal: 'red', h: 1.0, name: "Orang" }); standOn(who, V(0, 0, 0), R, V(-1, 0, 0));
    ups.push(cl => { spin.rotation.y = carry.rotation.y = M.spinAngle(cl); });
    labels.push(mark('sunlight', () => V(x0 - 7, 2.5, 0), 'tick'), mark('day', () => V(x0 - R - 0.2, -R - 0.6, 0), 'board'), mark('night', () => V(x0 + R + 0.2, -R - 0.6, 0), 'board'),
      { cls: 'vec red', html: '', at: () => V(-R - 1.0, -0.7, 0).applyAxisAngle(UP, M.spinAngle(now)).add(c), text: () => M.clock(M.hourAt(now)) },
      { cls: 'tick', html: 'person', at: () => V(-R - 0.9, 0.9, 0).applyAxisAngle(UP, M.spinAngle(now)).add(c) });
  }

  // ---------- 11.5 Earth around the Sun: the night side faces different stars through the year ----------
  {
    const x0 = ST.orbit, R = 5.5, c = V(x0, 0, 0);
    const sg = asm('sun5', root, { title: "Matahari", sub: "ukuran dan jarak tidak sesuai skala" });
    part(sg, new THREE.SphereGeometry(1.3, 40, 24), { pal: 'paper', tone: 'mid', pos: [x0, 0, 0], name: "Matahari" });
    const og = asm('orbit5', root, { title: "Orbit Bumi", sub: `satu perjalanan mengelilingi Matahari memakan waktu setahun, sekitar ${M.YEAR_D} hari` });
    ring(og, c, R, { n: 128, pal: 'dark', tone: 'lo', name: "Orbit" });
    const eg = asm('earth5', root, { title: "Bumi", sub: "sisi malamnya memandang keluar, menjauhi Matahari" });
    const earth = litBall(eg, 0.55, { name: "Bumi" });
    const look = arrow(eg, 'ink', { r: 0.035, head: 0.2, headR: 0.09, name: "Sisi malam menghadap ke arah ini" });
    // two constellations far out on either side (positions only suggest their shapes)
    const ORION = [[0, 1.4], [1, 1.2], [0.3, 0], [0.5, 0.05], [0.7, 0.1], [0, -1.2], [1, -1.1]];
    const SCORP = [[-1.2, 1], [-0.8, 0.6], [-0.3, 0.2], [0.2, 0], [0.6, -0.4], [0.8, -1], [0.5, -1.4], [0.1, -1.3]];
    const cons = M.SKY.map(([name, season], i) => {
      const g = asm(`stars${i}5`, root, { title: name, sub: `terlihat di langit malam di Belahan Bumi Utara pada ${season}` });
      const sx = i ? -1 : 1, pts = i ? SCORP : ORION;
      const ms = pts.map(([a, b]) => mover(g, ball, { pal: i ? 'blue' : 'red', tone: 'hi', name: `Sebuah bintang dari ${name}` }));
      ms.forEach((m, j) => { m.position.set(x0 + sx * (R + 3.4) + pts[j][0] * 1.2, pts[j][1] * 1.2, 0); m.scale.setScalar(0.12); });
      labels.push(mark(name, () => V(x0 + sx * (R + 3.4), 2.6, 0), 'mark'));
      return ms;
    });
    ups.push(cl => {
      const a = M.orbitAngle(cl), p = V(x0 + R * Math.cos(a), 0, -R * Math.sin(a)), out = p.clone().sub(c).normalize();
      earth.position.copy(p); earth.face(out.clone().multiplyScalar(-1));
      setArrow(look, p.clone().addScaledVector(out, 0.7), out.clone().multiplyScalar(1.6));
      const f = M.facing(cl); cons.forEach((ms, i) => ms.forEach(m => m.scale.setScalar(i === f ? 0.16 : 0.08)));
    });
    labels.push(mark("Matahari", () => V(x0, 1.9, 0), 'tick'));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
