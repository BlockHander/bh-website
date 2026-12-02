// The figure for Mirrors and reflection: one scene per idea, spread along +x. Mirrors are paper solids on graph paper
// ruled in cm. Colour code: red is the object and the light arriving, blue the image and the light leaving; a
// virtual image is a pale blue, and a ray traced back to it is dashed.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, V } from '../kit.js';
import { part, box, lines } from '../engine/parts.js';
import { ray, dashed, arc, standing, clip, mark, live, fmt } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { plane: 0, caustic: 32, concave: 64, convex: 96, corner: 128 };
export const UNIT = 0.25;            // world metres per cm on the image boards

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);
  // graph paper in cm with the principal axis, ticks every 10 cm
  const rayBoard = (X, [x0, x1], y = M.BOARD_Y, unit = UNIT, step = 10) => {
    const B = graphBoard(root, { at: [X, 0, 0], x: [x0, x1], y: [-y, y], unit, grid: [step / 2, step / 2], axes: false });
    lines(root, [...B.P(x0, 0, 0.01).toArray(), ...B.P(x1, 0, 0.01).toArray()], COLOR.axis);
    for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) if (x) labels.push({ cls: 'tick', html: fmt(x, 0), at: () => B.P(x, -y).add(V(0.15, -0.3, 0)) });
    labels.push(mark('cm', () => B.P(x1, -y).add(V(0.5, -0.3, 0))));
    return B;
  };

  // ---------- 2.1 a full-length mirror: half your height, wherever you stand ----------
  {
    const X = ST.plane, U = 0.03, P = M.PERSON;
    const B = graphBoard(root, { at: [X, -3, 0], x: [-180, 180], y: [0, 200], unit: U, grid: [20, 20], axes: false });
    lines(root, [...B.P(-180, 0, 0.01).toArray(), ...B.P(180, 0, 0.01).toArray()], COLOR.axis);
    const wg = asm('wall', root, { title: "Dinding cermin", sub: "sebuah cermin datar tergantung di sana pada x = 0" });
    part(wg, box(0.12, 200 * U, 1.2, 0.02), { pal: 'base', tone: 'lo', name: "Dinding", pos: [X + 0.06, B.P(0, 100).y, -0.2] });
    const mg = asm('need', root, { title: "Cermin yang kamu perlukan", sub: `dari ${M.FOOT_HIT} sampai ${M.TOP_HIT} cm: ${M.MIRROR_NEED} cm, setengah tinggi badanmu` });
    part(mg, box(0.16, M.MIRROR_NEED * U, 1.4, 0.02), { pal: 'base', tone: 'mid', name: "Cermin", pos: [X + 0.08, B.P(0, (M.TOP_HIT + M.FOOT_HIT) / 2).y, 0] });
    const og = asm('person', root, { title: "Kamu", sub: `setinggi ${P.h} cm, mata pada ${P.eye} cm` });
    const body = standing(og, 'red', "Kamu"), eye = dot(og, { name: "Mata", pal: 'ink', r: 0.12 }); eye.userData.home = null;
    const ig = asm('mirrorImage', root, { title: "Bayanganmu", sub: "sejauh di belakang cermin seperti kamu berdiri di depannya" });
    const im = standing(ig, 'blue', "Bayangan", 0.5);
    const rg = asm('sightRays', root, { title: "Dua sinar ke matamu", sub: "dari kepala dan kakimu, masing-masing dipantulkan di tengah-tengah" });
    const top = ray(rg, "Sinar dari puncak kepala", { pal: 'red' }), foot = ray(rg, "Sinar dari kaki", { pal: 'red' });
    const bt = dashed(rg, "Ditelusuri mundur ke bayangan", 18), bf = dashed(rg, "Ditelusuri mundur ke bayangan", 18);
    let d = 0;
    labels.push(mark(`${M.TOP_HIT} cm`, () => B.P(6, M.TOP_HIT + 4)), mark(`${M.FOOT_HIT} cm`, () => B.P(6, M.FOOT_HIT - 10)),
      live(() => B.P(-d - 30, P.h + 14), () => 'you'), live(() => B.P(d - 20, P.h + 14), () => 'image'),
      live(() => B.P(-d / 2 - 20, -18), () => `${d.toFixed(0)} cm`), mark('mirror', () => B.P(10, 120), 'board'));
    ups.push(s => {
      d = M.planeD(t(s, 'plane'));
      body.set(B.P(-d, 0, 0.1), P.h * U); im.set(B.P(d, 0, 0.1), P.h * U); const E0 = B.P(-d, P.eye, 0.3); eye.position.copy(E0).setZ(0.45);
      top([B.P(-d, P.h, 0.3), B.P(0, M.TOP_HIT, 0.3), E0]);
      foot([B.P(-d, 0, 0.3), B.P(0, M.FOOT_HIT, 0.3), E0]);
      bt(B.P(0, M.TOP_HIT, 0.2), B.P(d, P.h, 0.2)); bf(B.P(0, M.FOOT_HIT, 0.2), B.P(d, 0, 0.2));
    });
  }

  // ---------- 2.2 spherical aberration: parallel rays on a concave sphere don't all meet at F ----------
  {
    const X = ST.caustic, R = M.R, ap = 10.5, B = rayBoard(X, [-24, 4], M.BOARD_Y, 0.45, 5);
    // the mirror: the sphere's arc x = −R + √(R² − y²), facing left, its center C at x = −R
    const xs = y => -R + Math.sqrt(R * R - y * y);
    const mg = asm('sphere', root, { title: "Cermin bola cekung", sub: `R = ${M.R} cm: fokus paraksial pada R/2 = ${M.F} cm` });
    const sh = new THREE.Shape(), n = 40, th = 0.6;
    for (let i = 0; i <= n; i++) { const y = -ap + 2 * ap * i / n; sh[i ? 'lineTo' : 'moveTo'](xs(y) * 0.45, y * 0.45); }
    for (let i = n; i >= 0; i--) { const y = -ap + 2 * ap * i / n; sh.lineTo((xs(y) + th) * 0.45, y * 0.45); }
    part(mg, new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false, curveSegments: 1 }).translate(X, 0, -0.8), { pal: 'base', tone: 'mid', name: "Cermin cekung" });
    const fg = asm('focus', root, { title: "Fokus paraksial F", sub: "tempat sinar yang dekat sumbu bertemu" });
    const fd = dot(fg, { name: "Fokus paraksial", r: 0.1 }); fd.position.copy(B.P(-M.F, 0, 0.1));
    const cd = dot(fg, { name: "Pusat kelengkungan", r: 0.08, pal: 'dark' }); cd.position.copy(B.P(-R, 0, 0.1));
    const NR = 8, rg = asm('parallel', root, { title: "Sinar-sinar sejajar sumbu", sub: "pada ketinggian yang tersebar di seluruh bukaan" });
    const rays = Array.from({ length: NR }, (_, i) => ray(rg, "Sinar sejajar", { pal: i % 4 === 3 ? 'red' : 'ink', r: 0.03 }));
    const eg = asm('edge', root, { title: "Sinar tepi", sub: "yang terjauh dari sumbu memotongnya sebelum F" });
    const ex = dot(eg, { name: "Tempat sinar tepi berpotongan", pal: 'red', r: 0.09 }); ex.userData.home = null;
    let a = 0;
    labels.push(mark("<i>F</i>", () => B.P(-M.F - 0.4, 1.4)), mark("<i>C</i>", () => B.P(-R - 0.4, 1.4)), live(() => B.P(M.crossAt(a) * -1 - 1.5, -1.6), () => `${fmt(M.crossAt(a), 2)} cm`, "vec red"));
    ups.push(s => {
      a = M.capOf(t(s, 'caustic'));
      rays.forEach((set, i) => {
        const k = (i % 4 + 1) / 4, sg = i < 4 ? 1 : -1, y = sg * a * k, x = xs(y);
        // reflect (1, 0) about the normal, which points from the hit toward C
        const nx = -R - x, ny = -y, L = Math.hypot(nx, ny), ux = nx / L, uy = ny / L, dn = ux, dx = 1 - 2 * dn * ux, dy = -2 * dn * uy;
        const e = clip(B, { x, y }, { x: dx, y: dy });
        set([B.P(-24, y, 0.3), B.P(x, y, 0.3), B.P(e.x, e.y, 0.3)]);
      });
      ex.position.copy(B.P(-M.crossAt(a), 0, 0.35));
    });
  }

  // ---------- 2.3 and 2.4: a concave or convex mirror, the object sliding through every case ----------
  const PRE = { concave: 'cv', convex: 'cx' };
  const OPTIC = { concave: ["Cermin cekung", `konvergen: R = ${M.R} cm, f = R/2 = +${M.F} cm`], convex: ["Cermin cembung", `divergen: R = ${M.R} cm, f = −${M.F} cm`] };
  const RAYS = [["Sinar sejajar", "masuk sejajar sumbu, keluar melalui F (atau seolah-olah dari F)"], ["Sinar fokus", "masuk melalui F (atau menuju F), keluar sejajar sumbu"], ["Sinar puncak", "ke titik puncak, keluar pada sudut yang sama di sisi lain sumbu"]];
  for (const kind of ['concave', 'convex']) {
    const X = ST[kind], O = M.optic[kind], B = rayBoard(X, O.x), p = PRE[kind];
    const R = M.R, sg = kind === 'concave' ? -1 : 1;
    const xs = y => sg * (R - Math.sqrt(R * R - y * y));
    const og = asm(`${p}Optic`, root, { title: OPTIC[kind][0], sub: OPTIC[kind][1] });
    const sh = new THREE.Shape(), n = 40, th = 0.7;
    for (let i = 0; i <= n; i++) { const y = -O.ap + 2 * O.ap * i / n; sh[i ? 'lineTo' : 'moveTo'](xs(y) * UNIT, y * UNIT); }
    for (let i = n; i >= 0; i--) { const y = -O.ap + 2 * O.ap * i / n; sh.lineTo((xs(y) + th) * UNIT, y * UNIT); }
    part(og, new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false, curveSegments: 1 }).translate(X, 0, -0.8), { pal: 'base', tone: 'mid', name: OPTIC[kind][0] });
    const fx = -O.f;
    for (const [nm, x] of [['F', fx], ['C', 2 * fx]]) if (x >= O.x[0] && x <= O.x[1]) { const m = dot(og, { r: 0.08, pal: 'ink', name: nm === 'F' ? "Titik fokus" : "Pusat kelengkungan" }); m.position.copy(B.P(x, 0, 0.06)); labels.push(mark(`<i>${nm}</i>`, () => B.P(x, 1.6))); }
    const obg = asm(`${p}Object`, root, { title: "Objek", sub: `anak panah merah setinggi ${O.h} cm, bergeser di sepanjang sumbu` });
    const ob = standing(obg, 'red', "Object");
    const ig = asm(`${p}Image`, root, { title: "Citra", sub: "tempat sinar-sinar dari ujung bertemu, atau tampak bertemu" });
    const im = standing(ig, 'blue', "Bayangan");
    const rays = RAYS.map(([title, sub], i) => { const g = asm(`${p}Ray${i + 1}`, root, { title, sub }); return { set: ray(g, title), back: dashed(g, `${title}, ditelusuri ke belakang`, 22) }; });
    let so = 0, si = 0;
    const Ix = () => -si, hi = () => -O.h * si / so, onBoard = () => Number.isFinite(si) && Ix() > O.x[0] && Ix() < O.x[1] && Math.abs(hi()) < M.BOARD_Y;
    labels.push(live(() => B.P(-so, O.h + 1.8), () => 'object'),
      live(() => onBoard() ? B.P(Ix(), hi() + Math.sign(hi()) * 1.9) : null, () => si > 0 ? "bayangan nyata" : "bayangan maya"));
    const meet = (ax, ay, bx, by) => { let y = ay + (0 - ax) * (by - ay) / (bx - ax); for (let k = 0; k < 4; k++) y = ay + (xs(y) - ax) * (by - ay) / (bx - ax); return { x: xs(y), y }; };
    ups.push(s => {
      so = M.soOf(kind, t(s, kind)); si = M.imageAt(O.f, so);
      const sic = Number.isFinite(si) ? Math.max(Math.min(si, 1e5), -1e5) : 1e5, I = { x: -sic, y: -O.h * sic / so }, real = sic > 0;
      ob.set(B.P(-so, 0, 0.05), O.h * UNIT);
      im.visible = onBoard(); if (im.visible) { im.set(B.P(Ix(), 0, 0.05), hi() * UNIT); im.fade(real ? 1 : 0.5); }
      const hits = [{ x: xs(O.h), y: O.h }, Math.abs(fx + so) > 0.3 ? meet(-so, O.h, fx, 0) : null, { x: 0, y: 0 }];
      rays.forEach(({ set, back }, i) => {
        const h = hits[i];
        if (!h || Math.abs(h.y) > O.ap) { set([]); back(null); return; }
        const d = real ? { x: I.x - h.x, y: I.y - h.y } : { x: h.x - I.x, y: h.y - I.y }, L = Math.hypot(d.x, d.y);
        const e = clip(B, h, { x: d.x / L, y: d.y / L });
        set([B.P(-so, O.h, 0.06), B.P(h.x, h.y, 0.06), B.P(e.x, e.y, 0.06)]);
        if (!real && onBoard()) back(B.P(h.x, h.y, 0.04), B.P(I.x, I.y, 0.04)); else back(null);
      });
    });
  }

  // ---------- 2.5 two mirrors at an angle: two reflections turn a ray through 2α ----------
  {
    const X = ST.corner, U = 0.62, L = M.CO.len, B = graphBoard(root, { at: [X, -2.6, 0], x: [-4, 11], y: [-1, 11], unit: U, grid: [1, 1], axes: false });
    const ag = asm('mirrorA', root, { title: "Cermin A", sub: "di sepanjang dasar papan" });
    part(ag, box(L * U, 0.16, 1.4, 0.02), { pal: 'base', tone: 'mid', name: "Cermin A", pos: [B.P(L / 2, 0).x, B.P(0, 0).y - 0.08, 0] });
    const bg = asm('mirrorB', root, { title: "Cermin B", sub: "berengsel pada A di titik puncak, pada sudut α" });
    const mb = part(bg, box(L * U, 0.16, 1.4, 0.02), { pal: 'base', tone: 'mid', name: "Cermin B" }); mb.userData.home = null;
    const rg = asm('cornerRay', root, { title: "Sinar", sub: "masuk berwarna merah, keluar berwarna biru setelah dua pemantulan" });
    const rin = ray(rg, "Sinar yang masuk", { legs: 1, pal: 'red' }), rmid = ray(rg, "Sinar di antara kedua cermin", { legs: 3 }), rout = ray(rg, "Sinar yang keluar", { legs: 1, pal: 'blue' });
    const ng = asm('cornerAngle', root, { title: "Sudut di antara kedua cermin", sub: "α; sinar dibelokkan sebesar 360° − 2α" });
    const aa = arc(ng, 'ink', "Sudut α");
    let a = 0;
    labels.push(live(() => B.P(1.6 * Math.cos(a / 2 * Math.PI / 180) + 0.3, 1.6 * Math.sin(a / 2 * Math.PI / 180)), () => `<i>α</i> ${a.toFixed(0)}°`, 'vec'),
      mark('A', () => B.P(L + 0.3, -0.6), 'board'), live(() => B.P((L + 0.4) * Math.cos(a * Math.PI / 180), (L + 0.4) * Math.sin(a * Math.PI / 180)), () => 'B', 'board'));
    ups.push(s => {
      a = M.cornerAngle(t(s, 'corner'));
      const r = a * Math.PI / 180, o = B.P(0, 0, 0);
      mb.position.copy(o).add(V(Math.cos(r), Math.sin(r), 0).multiplyScalar(L * U / 2)).add(V(-Math.sin(r), Math.cos(r), 0).multiplyScalar(0.08)); mb.rotation.z = r;
      aa.set(B.P(0, 0, 0.2), 1.0, 0, a);
      const { pts } = M.cornerPath(a), W = pts.map(([x, y]) => B.P(x, y, 0.3));
      rin([W[0], W[1]]); rmid(W.slice(1, -1)); rout([W[W.length - 2], W[W.length - 1]]);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
