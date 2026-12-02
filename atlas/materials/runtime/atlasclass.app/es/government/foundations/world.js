// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Institutions are paper solids (towers, slabs, blocks), people are small paper pawns, and what moves between them
// (a check, consent, influence, money, a vote) travels as a token. Colour code: red is what the page is about (the
// check in motion, the ratifying states, the majority faction, national power, a law in question); blue the second
// thing (consent and influence coming from the people, the states' side, money, the later ratifiers).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { checks: 0, contract: 30, models: 60, fac: 92, articles: 122, compromise: 152, ratify: 184, amend: 216, levels: 248, grants: 280, implied: 310, commerce: 340, cake: 368 };

const TAU = 2 * Math.PI, { smooth } = M;
let seed = 1787;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V(), T3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;

// many copies of one small solid (pawns, tokens, cubes): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// people as pawns: a body and a head, standing on y
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function pawns(parent, n, { pal = 'paper', name = "Ciudadano", o, r } = {}) {
  const b = swarm(parent, BODY, n, { pal, tone: 'lo', name, o, r }), h = swarm(parent, HEAD, n, { pal, tone: 'lo', name, o, r });
  return { begin() { b.begin(); h.begin(); }, put(x, y, z, s = 1) { b.put(x, y + 0.22 * s, z, s); h.put(x, y + 0.56 * s, z, s); }, end() { b.end(); h.end(); } };
}
const TOKEN = new THREE.SphereGeometry(0.11, 14, 10);
// a block moved and sized every frame or once
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid', ex } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, ex, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a point along the arc from A to B, lifted by h at its middle and brought forward by fz
const arcAt = (A, B, h, fz, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t) + fz * 4 * t * (1 - t));
// a travelling check: a red trail along an arc with an arrowhead at its tip
function courier(parent, name, { r = 0.07, n = 48, pal = 'red' } = {}) {
  const geo = liveTube(n, r, 8), trail = part(parent, geo, { pal, tone: 'hi', name }); trail.userData.home = null;
  const head = arrow(parent, pal, { r: r * 0.9, head: 0.55, headR: 0.26, name });
  const pts = Array.from({ length: n + 1 }, () => V());
  return {
    trail, head,
    set(A, B, h, fz, u, show = 1) {
      trail.visible = show > 0.01 && u > 0.01;
      if (!trail.visible) { head.visible = false; return; }
      for (let i = 0; i <= n; i++) arcAt(A, B, h, fz, u * i / n, pts[i]);
      geo.update(pts);
      arcAt(A, B, h, fz, Math.max(u - 0.03, 0), T1); arcAt(A, B, h, fz, u, T2);
      setArrow(head, T2, T3.subVectors(T2, T1).normalize().multiplyScalar(0.55));
    },
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 1.6: three branches as towers; checks travel between them, one at a time ----------
  {
    const X = ST.checks;
    const ch = asm('charter', root, { title: "La Constitución", sub: "la base sobre la que se apoya cada poder" });
    slab(ch, 21, 0.5, 6.4, [X, -0.25, 0], { pal: 'base', tone: 'lo', name: "La Constitución" });
    slab(ch, 19.4, 0.3, 5.4, [X, 0.15, 0], { pal: 'paper', tone: 'lo', name: "La Constitución" });
    const cg = asm('congress', root, { title: "Congreso", sub: "Artículo I: hace las leyes" });
    const house = slab(cg, 2.6, 5.4, 3, [X - 7.8, 3.0, 0], { name: "Cámara de Representantes", ex: [-1.2, 0, 0] });
    const senate = slab(cg, 2.2, 4.6, 2.6, [X - 4.8, 2.6, 0], { name: "Senado", ex: [0.8, 0, 0] });
    slab(cg, 1.2, 0.5, 1.6, [X - 6.3, 3.9, 0], { pal: 'base', name: "Congreso: dos cámaras", ex: [0, 0.6, 0] });
    const pr = asm('pres', root, { title: "El presidente", sub: "Artículo II: ejecuta las leyes" });
    slab(pr, 2.6, 5.0, 2.6, [X, 2.8, 0], { name: "La presidencia" });
    slab(pr, 1.4, 0.6, 1.4, [X, 5.6, 0], { pal: 'base', name: "La presidencia", ex: [0, 0.8, 0] });
    const ct = asm('court', root, { title: "La Corte Suprema", sub: "Artículo III: resuelve casos conforme a las leyes" });
    slab(ct, 4.2, 0.4, 3, [X + 6.4, 0.5, 0], { pal: 'base', name: "Los tribunales" });
    for (let i = 0; i < 4; i++) part(ct, cyl(0.22, 3.4, 20), { name: "Los tribunales", pos: [X + 4.9 + i, 2.4, 1.1], ex: [0, 0, 1] });
    slab(ct, 3.6, 3.4, 1.6, [X + 6.4, 2.4, -0.4], { name: "La Corte Suprema" });
    slab(ct, 4.4, 0.6, 3, [X + 6.4, 4.4, 0], { pal: 'base', name: "La Corte Suprema", ex: [0, 0.8, 0] });
    const ck = asm('check', root, { title: "Un control", sub: "un poder que limita a otro" });
    const c = courier(ck, "Un control");
    const TOP = { house: V(X - 7.8, 5.9, 0.4), senate: V(X - 4.8, 5.1, 0.4), congress: V(X - 6.3, 5.9, 0.4), pres: V(X, 6.1, 0.4), court: V(X + 6.4, 4.9, 0.4) };
    let at = { k: 0, u: 0 };
    const mid = () => { const k = M.CHECKS[at.k], A = TOP[k.from], B = TOP[k.to]; return arcAt(A, B, 3.2, 1.2, 0.5, V()); };
    labels.push(mark("Congreso", () => V(X - 6.3, -0.2, 3.3)), mark("Presidente", () => V(X, -0.2, 3.3)), mark("Corte Suprema", () => V(X + 6.4, -0.2, 3.3)),
      mark("Cámara de Representantes", () => V(X - 7.8, 0.9, 1.6), 'tick'), mark("Senado", () => V(X - 4.8, 0.9, 1.4), 'tick'),
      live(() => mid().add(V(0, 0.9, 0)), () => `<b>${M.CHECKS[at.k].name}</b>`, "vec red"),
      live(() => mid().add(V(0, 0.35, 0)), () => M.CHECKS[at.k].vote, 'mark'));
    ups.push(s => {
      at = M.checkAt(s);
      const k = M.CHECKS[at.k], A = TOP[k.from], B = TOP[k.to];
      c.set(A, B, 3.2, 1.2, smooth(0.08, 0.62, at.u), ends(at.u, 0.08));
    });
  }

  // ---------- 1.1 the social contract: consent rises, government forms; abused, the people withdraw it ----------
  {
    const X = ST.contract, N = 30;
    const pp = asm('people', root, { title: "El pueblo", sub: "nace con derechos inalienables" });
    slab(pp, 13, 0.4, 5, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "El pueblo" });
    const crowd = pawns(pp, N, { name: "Ciudadano", o: [X, 0, 0] });
    const homes = Array.from({ length: N }, (_, i) => [X - 5.4 + (i % 10) * 1.2 + (rand() - 0.5) * 0.3, 0, -1.6 + Math.floor(i / 10) * 1.5 + (rand() - 0.5) * 0.3]);
    crowd.begin(); homes.forEach(h => crowd.put(...h)); crowd.end();
    const cs = asm('consent', root, { title: "Consentimiento de los gobernados", sub: "de dónde vienen los justos poderes del gobierno" });
    const toks = swarm(cs, TOKEN, N, { pal: 'blue', tone: 'hi', name: "Consentimiento", o: [X, 3, 0] });
    const gv = asm('gov', root, { title: "Gobierno", sub: "instituido para asegurar los derechos del pueblo" });
    const gslab = part(gv, box(9, 0.6, 3.6, 0.05), { name: "Gobierno", mat: fader('red') }); gslab.userData.home = null;
    const ar = [0, 1, 2].map(() => arrow(gv, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "Abuso de poder" }));
    let u = 0;
    labels.push(mark("la vida · la libertad · la búsqueda de la felicidad", () => V(X, -0.6, 3.0)),
      live(() => V(X, 6.9, 0), () => M.contractStep(u), 'board'),
      live(() => { const p = M.contractU(u); return p.give > 0.3 && p.withdraw < 0.7 ? V(X + 5.2, gslab.position.y + 0.8, 0) : null; }, () => 'government', "vec red"));
    ups.push(s => {
      u = M.U(s, 'contract');
      const p = M.contractU(u), up = p.give * (1 - p.withdraw), y = lerp(1.5, 5.2, up);
      // each token leaves its citizen in turn, and returns in turn
      toks.begin();
      homes.forEach((h, i) => {
        const g = smooth(i / N * 0.7, i / N * 0.7 + 0.3, p.give) * (1 - smooth(i / N * 0.7, i / N * 0.7 + 0.3, p.withdraw));
        const tx = lerp(h[0], X + (h[0] - X) * 0.6, g), tz = lerp(h[2], h[2] * 0.5, g);
        if (p.give > 0.01 && p.reset < 0.99) toks.put(tx, lerp(1.0, 4.6, g), tz, 1 - p.reset);
      });
      toks.end();
      setFade(gslab, up);
      gslab.position.set(X, y + 0.2 - 1.2 * p.withdraw, 0);
      gslab.rotation.z = 0.12 * p.abuse * (1 - p.withdraw) - 0.35 * p.withdraw;
      gslab.scale.set(lerp(0.3, 1, p.give), 1, 1);
      ar.forEach((a, i) => setArrow(a, V(X - 3 + 3 * i, y - 0.4, 0.6), V(0, -1.9, 0), p.abuse * (1 - p.withdraw)));
    });
  }

  // ---------- 1.2 participatory, pluralist and elite: who sends influence to policy ----------
  {
    const X = ST.models;
    M.MODELS.forEach((md, j) => {
      const ox = X - 8.6 + j * 8.6;
      const g = asm(md.key, root, { title: `Democracia ${md.name}`, sub: md.who });
      slab(g, 6.8, 0.3, 4.4, [ox, -0.15, 0], { pal: 'base', tone: 'lo', name: `Democracia ${md.name}` });
      const pol = slab(g, 2.6, 1.1, 1.0, [ox, 4.6, -1.2], { pal: 'blue', name: "Política pública", ex: [0, 0.8, 0] });
      const P = V(ox, 4.0, -1.0);
      // 20 citizens in a 5 × 4 grid; the elite four stand on a dais at the back
      const ppl = Array.from({ length: 20 }, (_, i) => [ox - 2.4 + (i % 5) * 1.2, 0, -1.3 + Math.floor(i / 5) * 0.95]);
      const src = [];
      if (md.key === 'elite') {
        slab(g, 4.4, 0.6, 0.9, [ox, 0.3, -1.5], { pal: 'paper', name: "Riqueza y educación", ex: [0, 0, -0.6] });
        ppl.forEach((p, i) => { if (i < 5 && i > 0) { p[1] = 0.6; p[2] = -1.5; p[0] = ox - 1.6 + (i - 1) * 1.07; src.push(i); } else if (i < 5) { p[0] = ox + 2.6; p[2] = -1.4; } });
      } else if (md.key === 'plur') {
        // four groups, each a box its members stand around
        ppl.forEach((p, i) => { const k = i % 4, m = Math.floor(i / 4); p[0] = ox - 2.4 + (k % 2) * 4.8 + (m - 2) * 0.48; p[2] = -0.9 + Math.floor(k / 2) * 2.0 + (m % 2) * 0.35; });
        for (let k = 0; k < 4; k++) slab(g, 1.0, 0.7, 0.6, [ox - 2.4 + (k % 2) * 4.8, 0.35, -1.45 + Math.floor(k / 2) * 2.0], { pal: 'paper', name: "Grupo de interés", ex: [0, 0.5, 0] });
        src.push(0, 1, 2, 3);
      } else ppl.forEach((_, i) => src.push(i));
      const pw = pawns(g, 20, { pal: 'paper', name: md.key === 'elite' ? "Ciudadano (los cuatro en el estrado: la élite)" : "Ciudadano", o: [ox, 0.5, 0], r: 5 });
      pw.begin(); ppl.forEach(p => pw.put(...p)); pw.end();
      const tk = swarm(g, TOKEN, 24, { pal: 'red', tone: 'hi', name: "Influencia", o: [ox, 2.5, 0], r: 5 });
      // a group's token starts from its box, everyone else's from a head
      const from = i => md.key === 'plur' ? V(ox - 2.4 + (i % 2) * 4.8, 0.9, -1.45 + Math.floor(i / 2) * 2.0) : V(ppl[i][0], ppl[i][1] + 0.8, ppl[i][2]);
      const ph = src.map(() => rand());
      labels.push(mark(md.name, () => V(ox, 6.5, -1.2), 'board'), mark('policy', () => V(ox, 5.5, -1.2), 'tick'));
      ups.push(s => {
        const c = M.clk(s, 'models');
        tk.begin();
        src.forEach((i, n) => {
          const t = M.frac(c / M.TOKEN_P + (md.key === 'plur' ? n / 4 : ph[n] * 0.5)), F = from(i);
          if (t < 0.85) { arcAt(F, P, 1.2, 0.5, t / 0.85, T1); tk.put(T1.x, T1.y, T1.z, smooth(0, 0.08, t) * (1 - smooth(0.75, 0.85, t))); }
        });
        tk.end();
        pol.scale.setScalar(1);
      });
    });
  }

  // ---------- 1.3 Federalist 10: extend the sphere, and the same faction becomes a small minority ----------
  {
    const X = ST.fac - 3, n = M.FAC.large.length;
    const rp = asm('republic', root, { title: "La república", sub: "su extensión: pequeña, luego grande" });
    const disc = part(rp, cyl(1, 0.3, 64), { pal: 'base', tone: 'lo', name: "La república" }); disc.userData.home = null;
    const fr = asm('faction', root, { title: "Una facción mayoritaria", sub: "22 personas unidas por una misma pasión o interés" });
    const red = pawns(fr, 22, { pal: 'red', name: "La facción", o: [X, 0, 0], r: 8 });
    const ot = asm('others', root, { title: "Otras facciones", sub: "otros intereses, otros partidos" });
    const grey = [pawns(ot, 120, { pal: 'paper', name: "Otra facción", o: [X, 0, 0], r: 8 }), pawns(ot, 120, { pal: 'dark', name: "Otra facción", o: [X, 0, 0], r: 8 })];
    // cluster centres: three in the small republic, twelve spread over the large
    const small = [[0, 0], [1.7, 1.0], [-1.0, 1.6]], large = Array.from({ length: n }, (_, i) => i === 0 ? [0, 0] : [4.8 * Math.cos(TAU * i / (n - 1) + 0.3) * (i % 2 ? 1 : 0.62), 2.4 * Math.sin(TAU * i / (n - 1) + 0.3) * (i % 2 ? 1 : 0.62)]);
    const sun = (k, sp = 0.42) => { const a = k * 2.39996, r = sp * Math.sqrt(k + 0.5); return [r * Math.cos(a), r * Math.sin(a) * 0.7]; };
    // the share bar, against a 50% line
    const B = graphBoard(root, { at: [ST.fac + 6.2, -0.2, 0], x: [0, 1], y: [0, 1], unit: [1.6, 5.4], grid: [0, 0.1], ticks: [2, 0.5] });
    const sh = asm('share', root, { title: "La proporción de la facción", sub: "de todos en la república" });
    const bar = block(sh, 'red', "La proporción de la facción");
    const half = rod(sh, { r: 0.04, pal: 'ink', name: "Una mayoría: 50%" }); setRod(half, B.P(-0.1, 0.5, 0.2), B.P(1.1, 0.5, 0.2));
    let w = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: 'share' }), mark('majority', () => B.P(1, 0.5).add(V(0.9, 0.2, 0)), 'tick'),
      live(() => B.P(0.5, M.facShare(w)).add(V(0, 0.4, 0)), () => `${Math.round(100 * M.facShare(w))}%`, "vec red"),
      live(() => V(X, 3.6, 0), () => w < 0.5 ? "una república pequeña" : "una república grande", 'board'));
    ups.push(s => {
      w = M.facW(M.U(s, 'fac'));
      const R = lerp(2.6, 6.2, w);
      disc.scale.set(R, 1, R * 0.55); disc.position.set(X, -0.15, 0);
      const sz = M.facSizes(w);
      red.begin(); grey.forEach(g => g.begin());
      sz.forEach((cnt, i) => {
        const a = small[i] || large[i], b = large[i], fade = i < 3 ? 1 : smooth(0, 0.6, w * 1.2 - i * 0.04);
        const cx = X + lerp(a[0], b[0], i < 3 ? w : 1), cz = lerp(a[1], b[1], i < 3 ? w : 1);
        for (let k = 0; k < cnt; k++) { const [dx, dz] = sun(k); (i === 0 ? red : grey[i % 2]).put(cx + dx, 0, cz + dz, i === 0 ? 1 : fade); }
      });
      red.end(); grey.forEach(g => g.end());
      const a = B.P(0.2, 0), b = B.P(0.8, M.facShare(w));
      place(bar, a.x, b.x, a.y, b.y, 0, 0.3);
    });
  }

  // ---------- 1.4 the Articles: a weak centre, thirteen strong states, and unanimity ----------
  {
    const X = ST.articles, ring = ['NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA'];
    const st = asm('states13', root, { title: "Trece estados soberanos", sub: "«Cada estado conserva su soberanía, libertad e independencia»" });
    const cong = asm('confed', root, { title: "El Congreso de la Confederación", sub: "una cámara, un voto por estado; sin poder ejecutivo ni tribunales nacionales" });
    slab(cong, 1.8, 0.5, 1.8, [X, 0.25, 0], { pal: 'dark', name: "Congreso de la Confederación" });
    const vt = asm('votes', root, { title: "Una enmienda", sub: "necesita las trece legislaturas (Artículo XIII)" });
    const pos = ring.map((_, i) => { const a = Math.PI / 2 + TAU * i / 13; return [X + 6.2 * Math.cos(a), 3.1 * Math.sin(a)]; });
    const caps = pos.map(([x, z], i) => {
      slab(st, 1.1, 2.6, 1.1, [x, 1.3, z], { name: ring[i] === 'RI' ? "Rhode Island" : "Un estado", ex: [(x - X) * 0.12, 0, z * 0.2] });
      const r = rod(st, { r: 0.03, pal: 'dark', name: "Un voto en el Congreso" }); r.userData.home = null; setRod(r, V(x, 0.3, z), V(X, 0.35, 0));
      return block(vt, ring[i] === 'RI' ? 'ink' : 'red', ring[i] === 'RI' ? "Rhode Island: no" : "Sí");
    });
    const tally = block(vt, 'red', "Votos a favor");
    // the voting order: everyone else first, Rhode Island last
    const order = ring.map((a, i) => i).filter(i => ring[i] !== 'RI').concat(ring.indexOf('RI'));
    let u = 0;
    labels.push(...pos.map(([x, z], i) => mark(ring[i], () => V(x, 3.0, z), 'tick')),
      mark("Congreso", () => V(X, 0.9, 0.8), 'tick'),
      live(() => V(X, 5.0, 0), () => { const v = M.artVoted(u); return v < 13 ? `enmienda: ${M.artYes(u)} de 13 están de acuerdo` : "12 de 13: la enmienda fracasa"; }, 'board'));
    ups.push(s => {
      u = M.U(s, 'articles');
      const v = M.artVoted(u), out = 1 - smooth(0.92, 1, u);
      caps.forEach((m, i) => { const k = order.indexOf(i), [x, z] = pos[i]; m.visible = k < v && out > 0.02; place(m, x - 0.56, x + 0.56, 2.62, 2.62 + 0.35 * out, z - 0.56, z + 0.56); });
      const h = 2.6 * M.artYes(u) / 13 * out; place(tally, X - 0.35, X + 0.35, 0.5, 0.5 + Math.max(h, 0.001), -0.35, 0.35); tally.visible = h > 0.01;
    });
  }

  // ---------- 1.5 the Great Compromise: the House by population, the Senate two per state ----------
  {
    const X = ST.compromise, geo = ['NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA'];
    const S = geo.map(a => M.STATES.find(s => s.ab === a)), dx = 1.25, x0 = X - 6 * dx, cube = 0.42;
    const hs = asm('house', root, { title: "La Cámara de Representantes", sub: "escaños por población: 65 en la primera Cámara" });
    const se = asm('senate', root, { title: "El Senado", sub: "dos senadores por estado, sin importar su tamaño" });
    const base = asm('row13', root, { title: "Los trece estados", sub: "de norte a sur" });
    slab(base, 13 * dx + 0.6, 0.3, 3.4, [X, -0.15, 0.2], { pal: 'base', tone: 'lo', name: "Los estados" });
    const hc = [], sc = [];
    S.forEach((s, i) => {
      for (let k = 0; k < s.seats; k++) hc.push({ m: block(hs, 'blue', `${s.name}: un escaño de la Cámara`, { ex: [0, 0, -1.4] }), x: x0 + i * dx, k, i });
      for (let k = 0; k < 2; k++) sc.push({ m: block(se, 'red', `${s.name}: un senador`, { ex: [0, 0, 1.4] }), x: x0 + i * dx, k, i });
    });
    labels.push(...S.map((s, i) => mark(s.ab, () => V(x0 + i * dx, -0.55, 1.9), 'tick')),
      mark(`Cámara: por población, ${M.HOUSE0} escaños`, () => V(X - 3.6, 5.6, -0.8), "vec blue"), mark(`Senado: dos por estado, ${M.SENATE0} escaños`, () => V(X + 2.5, -1.5, 2.2), "vec red"));
    ups.push(s => {
      const p = M.compU(M.U(s, 'compromise')), o = 1 - p.out;
      hc.forEach(({ m, x, k, i }) => { const g = smooth(i / 13 * 0.7, i / 13 * 0.7 + 0.3, p.house) * o, y = k * (cube + 0.04); m.visible = g > 0.01; place(m, x - cube / 2, x + cube / 2, y + 0.02, y + 0.02 + cube * g, -0.9, -0.9 + cube); });
      sc.forEach(({ m, x, k }) => { const g = p.senate * o, y = k * (cube + 0.04) + 3 * (1 - p.senate); m.visible = g > 0.01; place(m, x - cube / 2, x + cube / 2, y + 0.02, y + 0.02 + cube, 0.8, 0.8 + cube); });
    });
  }

  // ---------- 1.5 ratification, state by state on a timeline; nine put it in effect ----------
  {
    const B = graphBoard(root, { at: [ST.ratify - 8.2, -2.6, 0], x: [0, M.SPAN], y: [0, 13], unit: [0.55, 0.55], grid: [1, 1], ticks: [6, 3], axes: true });
    const rt = asm('ratified', root, { title: "Los estados que ratifican", sub: "el voto de cada convención, en orden" });
    const bl = M.STATES.map((s, i) => ({ s, i, x: M.monthsOf(s.date), m: block(rt, i < M.NEED ? 'red' : 'blue', `${s.name}, ${M.dateStr(s.date)}`) }));
    const th = asm('nine', root, { title: "Nueve estados", sub: "Artículo VII: suficiente para establecerla entre ellos" });
    const line = rod(th, { r: 0.05, pal: 'ink', name: "Nueve de trece" }); setRod(line, B.P(0, M.NEED, 0.1), B.P(M.SPAN, M.NEED, 0.1));
    const cur = rod(th, { r: 0.018, pal: 'dark', name: "La fecha" });
    let u = 0;
    const DT = ["dic. 1787", "jun. 1788", "dic. 1788", "jun. 1789", "dic. 1789", "jun. 1790"];
    labels.push(...DT.map((d, i) => ({ cls: 'tick', html: d, at: () => B.P(i * 6, 0).add(V(0.1, -0.3, 0)) })),
      ...[3, 6, 9, 12].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(0, y).add(V(-0.1, 0, 0)) })),
      { cls: 'axis', html: "estados que ratificaron", at: () => B.P(0, 13).add(V(0.25, 0.45, 0)) },
      mark("nueve: la Constitución queda establecida", () => B.P(17.5, M.NEED).add(V(0, 0.38, 0))),
      ...bl.map(({ s, i, x }) => ({ cls: 'tick', html: s.ab, at: () => M.ratCount(u) > i ? B.P(x, i + 0.5).add(V(i < 5 ? -0.42 : 0.55, 0, 0.3)) : null })),
      live(() => B.P(Math.min(M.ratMonth(u), 21), 13).add(V(0, 0.55, 0)), () => { const k = M.ratCount(u); return k ? `${k}: ${M.STATES[k - 1].name}` : ''; }, "vec red"));
    ups.push(s => {
      u = M.U(s, 'ratify');
      const t = M.ratMonth(u), out = 1 - smooth(0.93, 1, u);
      bl.forEach(({ m, x, i }) => {
        const g = smooth(x, x + 0.6, t) * out, a = B.P(x, i + 3 * (1 - g)), b = B.P(x, i + 1 + 3 * (1 - g));
        m.visible = g > 0.01; place(m, a.x - 0.15, a.x + 0.15, a.y + 0.02, b.y - 0.02, 0.02, 0.5);
      });
      setRod(cur, B.P(t, 0, 0.05), B.P(t, 13, 0.05)); cur.visible = out > 0.5;
    });
  }

  // ---------- 1.6 Article V: two ways to propose, two ways to ratify ----------
  {
    const X = ST.amend;
    const pp = asm('propose', root, { title: "Propuesta", sub: "dos tercios de ambas cámaras, o una convención convocada por dos tercios de los estados" });
    const cg = slab(pp, 3, 1.6, 1.4, [X - 8.4, 3.2, 0], { name: "El Congreso, dos tercios de ambas cámaras" });
    slab(pp, 3, 1.6, 1.4, [X - 8.4, 0.2, 0], { name: "Una convención nacional (nunca usada)", opacity: 0.35, pal: 'paper' });
    const fill = block(pp, 'red', "Dos tercios de cada cámara");
    const rf = asm('ratify3', root, { title: "Ratificación", sub: "tres cuartos de los estados, por legislaturas o por convenciones" });
    const leg = slab(rf, 3, 1.6, 1.4, [X - 3.2, 3.2, 0], { name: "Legislaturas estatales, tres cuartas partes" });
    slab(rf, 3, 1.6, 1.4, [X - 3.2, 0.2, 0], { name: "Convenciones estatales, tres cuartos (una vez: la Enmienda 21)", pal: 'paper' });
    // the four paths between them
    const paths = asm('paths', root, { title: "Cuatro vías", sub: "toda enmienda ratificada vino por el Congreso; todas menos una por legislaturas" });
    [[3.2, 3.2], [3.2, 0.2], [0.2, 3.2], [0.2, 0.2]].forEach(([a, b]) => { const r = rod(paths, { r: 0.04, pal: 'dark', name: "Una vía" }); setRod(r, V(X - 6.9, a, 0), V(X - 4.7, b, 0)); });
    const sts = asm('states50', root, { title: "Los cincuenta estados", sub: `${M.NEED_STATES} deben ratificar` });
    const cubes = Array.from({ length: M.AMEND.states }, (_, i) => {
      const x = X + 0.6 + (i % 10) * 0.95, y = 3.9 - Math.floor(i / 10) * 0.95;
      slab(sts, 0.72, 0.72, 0.5, [x, y, -0.1], { pal: 'paper', tone: 'lo', name: "Un estado" });
      const m = block(sts, 'red', "Ratificada"); place(m, x - 0.37, x + 0.37, y - 0.37, y + 0.37, 0.15, 0.3); return m;
    });
    const tk = dot(rf, { r: 0.26, pal: 'red', name: "La enmienda" }); tk.userData.home = null;
    let a = M.amendU(0);
    labels.push(mark('propose', () => V(X - 8.4, 5.4, 0), 'board'), mark('ratify', () => V(X - 3.2, 5.4, 0), 'board'),
      mark("Congreso<br>⅔ de ambas cámaras", () => V(X - 8.4, 3.2, 0.8)), mark("convención nacional<br>a petición de ⅔ de los estados", () => V(X - 8.4, 0.2, 0.8)),
      mark("legislaturas estatales<br>¾ de los estados", () => V(X - 3.2, 3.2, 0.8)), mark("convenciones estatales<br>¾ de los estados", () => V(X - 3.2, 0.2, 0.8)),
      live(() => V(X + 4.9, 5.2, 0), () => `${a.states} de ${M.NEED_STATES} necesarios`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'amend'); a = M.amendU(u);
      const out = 1 - smooth(0.92, 1, u);
      place(fill, X - 9.7, X - 9.4, 2.5, 2.5 + 1.4 * M.AMEND.propose * a.prop * out + 0.001, 0.72, 0.8);
      tk.visible = out > 0.05 && u > 0.04;
      if (a.path < 1) tk.position.set(lerp(X - 8.4, X - 3.2, a.path), 3.2 + 1.2 * Math.sin(Math.PI * a.path), 0.9);
      else tk.position.set(lerp(X - 3.2, X + 4.9, smooth(0.44, 0.5, u)), 3.2 + 0.9 * Math.sin(Math.PI * smooth(0.44, 0.5, u)), 0.9);
      cubes.forEach((m, i) => { m.visible = i < a.states && out > 0.05; });
    });
  }

  // ---------- 1.7 two levels of government, and where each power sits ----------
  {
    const X = ST.levels;
    const nat = asm('national', root, { title: "El gobierno nacional", sub: "poderes delegados (enumerados e implícitos)" });
    slab(nat, 15, 0.4, 4.2, [X, 4.6, 0], { name: "El gobierno nacional", ex: [0, 1.5, 0] });
    const sta = asm('statelvl', root, { title: "Los gobiernos estatales", sub: "poderes reservados (Décima Enmienda)" });
    slab(sta, 15, 0.4, 4.2, [X, 0, 0], { name: "Los gobiernos estatales", ex: [0, -1, 0] });
    const pw = asm('powers', root, { title: "Los poderes", sub: "exclusivos, concurrentes y reservados" });
    const P = M.POWERS, tiles = [];
    // exclusive tiles land on the top slab at the left; reserved on the bottom at the right; concurrent posts span both
    P.exclusive.forEach((n, i) => tiles.push({ n, kind: 'exclusive', m: block(pw, 'red', `Exclusive: ${n}`), to: [X - 6 + (i % 2) * 2.4, 5.0, -0.9 + Math.floor(i / 2) * 1.8], s: [2.0, 0.35, 1.2] }));
    P.reserved.forEach((n, i) => tiles.push({ n, kind: 'reserved', m: block(pw, 'blue', `Reserved: ${n}`), to: [X + 3.6 + (i % 2) * 2.4, 0.4, -0.9 + Math.floor(i / 2) * 1.8], s: [2.0, 0.35, 1.2] }));
    P.concurrent.forEach((n, i) => {
      const x = X - 1.8 + (i % 2) * 2.4, z = -0.9 + Math.floor(i / 2) * 1.8;
      tiles.push({ n, kind: 'concurrent', m: block(pw, 'red', `Concurrent: ${n}`), to: [x, 3.3, z], s: [0.5, 2.2, 0.5] });
      tiles.push({ n: null, kind: 'concurrent', m: block(pw, 'blue', `Concurrent: ${n}`), to: [x, 1.3, z], s: [0.5, 2.2, 0.5] });
    });
    const from = [X, 2.3, 3.4];
    let w = 0;
    labels.push(mark('national', () => V(X - 8.6, 4.6, 0), 'board'), mark('states', () => V(X - 8.6, 0, 0), 'board'),
      mark('exclusive', () => V(X - 4.8, 6.0, -1.2), "vec red"), mark('concurrent', () => V(X - 0.6, 6.0, -1.2), 'mark'), mark('reserved', () => V(X + 4.8, 1.4, -1.2), "vec blue"),
      ...tiles.filter(t => t.n).map(t => live(() => w > 0.9 ? V(t.to[0], t.to[1] + (t.kind === 'concurrent' ? -1.0 : 0.15), t.to[2] + 0.75) : null, () => t.n, 'tick')));
    ups.push(s => {
      w = M.levelsU(M.U(s, 'levels'));
      tiles.forEach((t, i) => {
        const g = smooth(i * 0.035, i * 0.035 + 0.55, w), x = lerp(from[0], t.to[0], g), y = lerp(from[1], t.to[1], g) + 1.5 * Math.sin(Math.PI * g), z = lerp(from[2], t.to[2], g);
        t.m.visible = w > 0.01;
        place(t.m, x - t.s[0] / 2, x + t.s[0] / 2, y - t.s[1] / 2, y + t.s[1] / 2, z - t.s[2] / 2, z + t.s[2] / 2);
      });
    });
  }

  // ---------- 1.7 grants and mandates: money down, with strings, or an order with none ----------
  {
    const X = ST.grants;
    const nat = asm('treasury', root, { title: "El gobierno nacional", sub: "recauda la mayor parte del dinero" });
    slab(nat, 5, 1.4, 2.4, [X, 6.2, 0], { name: "El gobierno nacional" });
    const sts = asm('three', root, { title: "Tres estados", sub: "recibir una subvención, una subvención en bloque, un mandato" });
    const SX = [-6, 0, 6].map(d => X + d);
    SX.forEach(x => slab(sts, 3.4, 1.4, 2.4, [x, 0.2, 0], { name: "Un estado" }));
    const mon = asm('money', root, { title: "El dinero", sub: "subvenciones federales" });
    const coins = Array.from({ length: 5 }, () => { const m = part(mon, cyl(0.42, 0.16, 28), { pal: 'blue', name: "Dinero de subvenciones categóricas" }); m.userData.home = null; return m; });
    const bigc = block(mon, 'blue', "Dinero de subvenciones en bloque");
    const st = asm('strings', root, { title: "Las condiciones", sub: "condiciones ligadas al dinero" });
    const strs = coins.map(() => rod(st, { r: 0.03, pal: 'red', name: "Una condición" }));
    const loose = rod(st, { r: 0.03, pal: 'red', name: "Una condición amplia" });
    const ord = arrow(st, 'red', { r: 0.09, head: 0.5, headR: 0.26, name: "Un mandato sin financiamiento" });
    const sheet = block(st, 'red', "El requisito");
    let at = { k: 0, u: 0 }, fade = 1;
    labels.push(...M.GRANTS.map((g, i) => mark(g.name, () => V(SX[i], -0.9, 1.6), 'mark')), mark("gobierno nacional", () => V(X, 7.2, 1.2), 'tick'), ...SX.map(x => mark("un estado", () => V(x, 0.2, 1.3), 'tick')),
      live(() => V(X, 8.2, 0), () => M.GRANTS[at.k].text, 'board'));
    ups.push(s => {
      at = M.grantAt(s);
      const u = at.u, all = M.U(s, 'grants');
      fade = 1 - smooth(0.94, 1, all);
      const drop = k => smooth(0.08, 0.6, k === at.k ? u : k < at.k ? 1 : 0) * (k <= at.k ? 1 : 0);
      // categorical: five coins, each on its own string, into the first state's narrow slot
      const d0 = drop(0);
      coins.forEach((m, i) => {
        const y = lerp(5.4, 1.05 + i * 0.18, smooth(i * 0.08, 0.6 + i * 0.08, d0)), x = SX[0] + (1 - d0) * (i - 2) * 0.3;
        m.position.set(x, y, 0.4); m.visible = at.k >= 0 && fade > 0.05 && (at.k > 0 || u > 0.06);
        setRod(strs[i], V(X - 1.6 + i * 0.3, 5.5, 0.6), V(x, y + 0.08, 0.4)); strs[i].visible = m.visible;
      });
      const d1 = drop(1), y1 = lerp(5.3, 1.5, d1);
      place(bigc, SX[1] - 1.1, SX[1] + 1.1, y1 - 0.15, y1 + 0.45, -0.6, 0.6); bigc.visible = at.k >= 1 && fade > 0.05;
      setRod(loose, V(X, 5.5, 0.6), V(SX[1], y1 + 0.45, 0)); loose.visible = bigc.visible;
      const d2 = drop(2), A = V(X + 1.6, 5.6, 0.6), B = V(SX[2], 1.1, 0.4);
      setArrow(ord, A, T3.subVectors(B, A).multiplyScalar(Math.max(d2, 0.02)), at.k >= 2 && fade > 0.05 ? 1 : 0);
      place(sheet, SX[2] - 1.2, SX[2] + 1.2, 0.92, 0.92 + 0.1 * smooth(0.6, 0.7, at.k === 2 ? u : 0) * fade, -0.8, 0.8); sheet.visible = at.k === 2 && u > 0.6 && fade > 0.05;
    });
  }

  // ---------- 1.8 McCulloch: the bank rests on the enumerated powers; Maryland's tax is turned back ----------
  {
    const X = ST.implied;
    const en = asm('enumerated', root, { title: "Poderes enumerados", sub: "Artículo I, Sección 8" });
    slab(en, 13, 0.4, 3.2, [X - 1.5, -0.2, 0], { pal: 'base', tone: 'lo', name: "Artículo I, Sección 8" });
    M.MCC.pillars.forEach((n, i) => part(en, cyl(0.38, 3.2, 28), { name: `Enumerados: ${n}`, pos: [X - 6 + i * 3, 1.6, 0], ex: [0, 0, 1.2] }));
    const bk = asm('bank', root, { title: "El Segundo Banco de los Estados Unidos", sub: "un poder implícito: necesario y apropiado" });
    const bank = part(bk, box(10.4, 0.7, 2.4, 0.05), { pal: 'red', name: "El banco nacional" }); bank.userData.home = null;
    const md = asm('maryland', root, { title: "Maryland", sub: "gravó los billetes del banco" });
    slab(md, 2.4, 2.4, 2.4, [X + 9.6, 1.2, 0], { pal: 'blue', name: "Maryland" });
    const tax = dot(md, { r: 0.3, pal: 'blue', name: "El impuesto de Maryland" }); tax.userData.home = null;
    const sp = asm('supremacy', root, { title: "La cláusula de supremacía", sub: "Artículo VI: la ley federal sobre la ley estatal" });
    slab(sp, 0.25, 5, 3.4, [X + 6.4, 2.5, 0], { pal: 'paper', name: "La cláusula de supremacía", opacity: 0.5 });
    let p = M.mccU(0);
    labels.push(...M.MCC.pillars.map((n, i) => mark(n, () => V(X - 6 + i * 3, i % 2 ? -1.15 : -0.7, 1.7), 'tick')),
      live(() => p.bank > 0.5 ? V(X - 1.5, bank.position.y + 0.85, 0) : null, () => "el banco: necesario y apropiado", "vec red"),
      mark("Maryland", () => V(X + 9.6, 2.9, 0), 'board'), mark("cláusula de supremacía", () => V(X + 6.4, 5.6, 0), 'mark'),
      live(() => p.tax > 0.02 && p.bounce < 0.98 ? tax.position.clone().add(V(0, 0.6, 0)) : null, () => 'tax', "vec blue"));
    ups.push(s => {
      p = M.mccU(M.U(s, 'implied'));
      const o = 1 - p.out;
      bank.position.set(X - 1.5, lerp(8.5, 3.55, p.bank), 0); bank.visible = p.bank > 0.01 && o > 0.02; bank.scale.setScalar(Math.max(o, 0.01));
      const x = p.bounce > 0 ? lerp(X + 6.75, X + 9.0, p.bounce) : lerp(X + 9.0, X + 6.75, p.tax);
      tax.position.set(x, 2.0 + 0.6 * Math.sin(Math.PI * (p.bounce > 0 ? p.bounce : p.tax)), 0.4);
      tax.visible = p.tax > 0.01 && p.bounce < 0.99;
    });
  }

  // ---------- 1.8 the commerce clause: one law rests on it, one falls ----------
  {
    const X = ST.commerce;
    const cc = asm('commerceclause', root, { title: "La cláusula de comercio", sub: "Artículo I, Sección 8, cláusula 3" });
    slab(cc, 9, 0.4, 3.6, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "La Constitución" });
    part(cc, cyl(0.7, 3.6, 32), { name: "La cláusula de comercio", pos: [X, 1.8, 0] });
    slab(cc, 2.0, 0.3, 2.0, [X, 3.75, 0], { pal: 'base', name: "Comercio interestatal" });
    const lw = asm('law', root, { title: "Una ley del Congreso", sub: "que se apoya en la cláusula de comercio, o no" });
    const law = part(lw, box(6.4, 0.6, 2.2, 0.05), { name: "Una ley", mat: fader('red') }); law.userData.home = null;
    const peg = part(lw, box(0.9, 0.6, 0.9, 0.04), { name: "Actividad económica", mat: fader('red') }); peg.userData.home = null;
    let at = { k: 0, u: 0 };
    labels.push(mark("cláusula de comercio", () => V(X, -0.75, 2.0), 'tick'),
      live(() => law.visible ? law.position.clone().add(V(0, 0.75, 0)) : null, () => `<i>${M.COM[at.k].case}</i> (${M.COM[at.k].year})`, "vec red"),
      live(() => law.visible ? law.position.clone().add(V(0, 1.3, 0)) : null, () => M.COM[at.k].name, 'mark'),
      live(() => at.u > 0.45 && at.u < 0.92 ? V(X, 7.2, 0) : null, () => M.COM[at.k].holds ? `upheld, ${M.COM[at.k].vote}` : `anulada, ${M.COM[at.k].vote}`, 'board'));
    ups.push(s => {
      at = M.comAt(s);
      const c = M.COM[at.k], u = at.u, d = smooth(0.05, 0.4, u), fall = c.holds ? 0 : smooth(0.48, 0.8, u), o = (1 - smooth(0.88, 1, u)) * smooth(0, 0.05, u);
      const y = lerp(8, 4.6, d) - 6 * fall * fall, x = X + (c.holds ? 0 : 1.0 + 3.0 * fall);
      law.position.set(x, y, 0); law.rotation.z = -1.1 * fall; setFade(law, o * (1 - fall * 0.8));
      // the peg ‘economic activity’ joins a law to the clause; the school-zones law has none
      peg.position.set(x, y - 0.6, 0); setFade(peg, c.holds ? o : 0);
    });
  }

  // ---------- 1.9 dual federalism (layer cake) mixing into cooperative federalism (marble cake) ----------
  {
    const X = ST.cake, sp = 0.46, R = 3.4, cells = [];
    for (let i = -8; i <= 8; i++) for (let j = 0; j < 8; j++) for (let k = -8; k <= 8; k++) {
      const x = i * sp, z = k * sp;
      if (x * x + z * z <= R * R) cells.push([x, j * sp + 0.25, z]);
    }
    // four layers, national on top of state on top of national on top of state
    const band = c => Math.floor(c[1] / sp / 2) % 2 === 1 ? 'red' : 'blue';
    const perm = cells.map((_, i) => i); for (let i = perm.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
    const cb = asm('cake', root, { title: "El federalismo como un pastel", sub: "capas separadas o mezcladas en marmoleado" });
    const CUBE = new THREE.BoxGeometry(sp * 0.9, sp * 0.9, sp * 0.9);
    const reds = swarm(cb, CUBE, cells.length, { pal: 'red', tone: 'lo', name: "Nacional", o: [X, 2, 0], r: 6 });
    const blues = swarm(cb, CUBE, cells.length, { pal: 'blue', tone: 'lo', name: "Estatal", o: [X, 2, 0], r: 6 });
    const plate = asm('plate', root, { title: "El plato", sub: "una Constitución sobre ambos" });
    part(plate, cyl(R + 0.8, 0.25, 64), { pal: 'base', tone: 'lo', name: "La Constitución", pos: [X, -0.12, 0] });
    let w = 0;
    labels.push(live(() => V(X, 5.2, 0), () => w < 0.5 ? "federalismo dual: un pastel de capas" : "federalismo cooperativo: un pastel marmoleado", 'board'),
      mark('national', () => V(X + R + 2.2, 3.0, 0), "vec red"), mark('state', () => V(X + R + 2.2, 2.1, 0), "vec blue"));
    ups.push(s => {
      w = M.cakeW(M.U(s, 'cake'));
      reds.begin(); blues.begin();
      cells.forEach((c, i) => {
        const d = cells[perm[i]], g = smooth(0, 1, w * 1.15 - (i % 7) * 0.02);
        const y = lerp(c[1], d[1], g) + 0.9 * Math.sin(Math.PI * g) * ((i % 3) - 1) * 0.3;
        (band(c) === 'red' ? reds : blues).put(X + lerp(c[0], d[0], g), y, lerp(c[2], d[2], g));
      });
      reds.end(); blues.end();
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
