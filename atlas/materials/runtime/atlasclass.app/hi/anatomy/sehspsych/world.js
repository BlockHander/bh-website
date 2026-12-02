// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Psychology drawn as moving graphs and paper diagrams: a trait map with behavior shifting by situation, a shot being
// imitated, performance curves that a performer slides along (pressure, task difficulty, arousal, cognitive anxiety,
// goal difficulty), a seesaw of demands and resources, zones of optimal functioning, a season of races (../kit.js,
// ../body.js). Color code: red is what the page is about (the behavior, the observer, the tough performer, the
// performer's position on a curve, the cause named, the goal pace); blue the second thing (the trait, the model, the
// less tough athlete, the somatic curve, the zones, the commitment). Every moving thing loops on its scene's run.
import * as THREE from 'three';
import { part, cyl, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, person } from '../body.js';
import * as M from './model.js';

export const ST = { traits: 0, social: 40, tough: 80, prophecy: 120, attrib: 160, achieve: 200, orient: 240, sdt: 284, mini: 324, climate: 364, anxiety: 404, arousal: 448, catastrophe: 496, izof: 536, coping: 576, match: 616, goals: 656, paradox: 700, imagery: 740 };

const TAU = 2 * Math.PI, f = M.f;
const free = m => { m.userData.home = null; return m; };
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const FLAT = { P: (x, y, l = 0) => V(x, y, l), y0: -1e9, y1: 1e9 };   // a "board" in world units, for free-standing live curves

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- C.1.1 personality: the trait stays put; behavior moves with the situation ----------
  {
    const X = ST.traits, C = [X - 3, 5.2, 0], R = 4.2;
    const B = graphBoard(root, { at: C, x: [-1, 1], y: [-1, 1], unit: R, grid: [0.5, 0.5], ticks: [1, 1] });
    const ez = asm('eysenck', root, { title: "आइज़ेंक के दो आयाम", sub: "अंतर्मुखी–बहिर्मुखी आड़े में, स्थिर–विक्षिप्त ऊपर की ओर" });
    tube(ez, Array.from({ length: 64 }, (_, i) => B.P(0.92 * Math.cos(TAU * i / 64), 0.92 * Math.sin(TAU * i / 64), 0.02)), 0.04, { closed: true, pal: 'ink', tone: 'lo', name: "व्यक्तित्व मानचित्र" });
    const tz = asm('trait', root, { title: "लक्षण", sub: "खिलाड़ी की स्थिर, विशिष्ट स्थिति" });
    const td = dot(tz, { r: 0.32, pal: 'blue', name: "लक्षण" }); putAt(B, td, ...M.TRAIT, 0.1);
    const bz = asm('behavior', root, { title: "व्यवहार", sub: "B = f(P, E): परिस्थिति से खिसका हुआ गुण" });
    const bd = free(dot(bz, { r: 0.36, pal: 'red', name: "व्यवहार", mat: RED })), link = free(rod(bz, { r: 0.05, pal: 'red', name: "परिस्थिति का प्रभाव" }));
    const lists = M.SITUATIONS.map((st, i) => { const g = asm(`sit${i}`, root, { title: st.name, sub: "वह परिवेश (E) जिसमें खिलाड़ी है" }); slab(g, 4.4, 1.6, 0.5, [X + 7.2, 8 - 2.6 * i, 0], { name: st.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let k = 0, pos = M.behaviorAt(0);
    labels.push(...M.QUADS.map(q => mark(q.name, () => B.P(0.55 * q.at[0], 0.55 * q.at[1]), 'tick')),
      mark('introvert', () => B.P(-1, 0).add(V(-1.3, 0, 0)), 'axis'), mark('extrovert', () => B.P(1, 0).add(V(1.3, 0, 0)), 'axis'),
      mark("विक्षुब्ध (अस्थिर)", () => B.P(0, 1).add(V(0, 0.6, 0)), 'axis'), mark('stable', () => B.P(0, -1).add(V(0, -0.6, 0)), 'axis'),
      mark('trait', () => B.P(...M.TRAIT).add(V(-0.3, -0.9, 0)), "vec blue"), live(() => B.P(...pos).add(V(0, 0.8, 0)), () => 'behavior', "vec red"),
      ...M.SITUATIONS.map((st, i) => mark(st.name, () => V(X + 7.2, 8 - 2.6 * i + 1.2, 0.3), 'tick')));
    ups.push(s => {
      const c = M.cycle(s, 'traits', 3); k = c.k; light(k);
      const a = M.behaviorAt((k + 2) % 3), b = M.behaviorAt(k), q = smooth(0, 0.3, c.u);
      pos = [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];
      putAt(B, bd, ...pos, 0.14); setRod(link, B.P(...M.TRAIT, 0.1), B.P(...pos, 0.1));
      link.visible = Math.hypot(pos[0] - M.TRAIT[0], pos[1] - M.TRAIT[1]) > 0.05;
    });
  }

  // ---------- C.1.1 HL social learning: the model's shot, the observer's attempts closing in ----------
  {
    const X = ST.social, L = V(X - 8, 3.2, 0), H = V(X + 6, 8.4, 0), arc = (T, t) => V(lerp(L.x, T.x, t), lerp(L.y, T.y, t) + 16 * t * (1 - t), 0);
    const hz = asm('hoop', root, { title: "घेरा", sub: "वह निशाना जिस पर दोनों लक्ष्य साध रहे हैं" });
    tube(hz, Array.from({ length: 40 }, (_, i) => V(H.x + 0.7 * Math.cos(TAU * i / 40), H.y, 0.7 * Math.sin(TAU * i / 40))), 0.07, { closed: true, pal: 'ink', name: "रिम" });
    slab(hz, 0.2, 2.6, 2.4, [H.x + 0.9, H.y + 1, 0], { name: "बैकबोर्ड" });
    stick(hz, V(H.x + 1.1, -0.2, 0), V(H.x + 1.1, H.y + 0.2, 0), 0.12, { pal: 'dark', name: "खंभा" });
    const mz = asm('model', root, { title: "मॉडल", sub: "एक कुशल, उच्च स्थिति वाला खिलाड़ी: नक़ल करने योग्य शॉट" });
    tube(mz, Array.from({ length: 41 }, (_, i) => arc(H, i / 40)), 0.06, { pal: 'blue', name: "आदर्श का शॉट" });
    const mb = free(ball(mz, 0.4, [0, 0, 0], { pal: 'blue', name: "आदर्श की गेंद" }));
    const oz = asm('observer', root, { title: "प्रेक्षक", sub: "हर प्रयास आदर्श के शॉट के और पास" });
    const oc = free(liveCurve(FLAT, oz, { r: 0.07, pal: 'red', name: "पर्यवेक्षक का प्रयास" }));
    const ob = free(ball(oz, 0.4, [0, 0, 0], { pal: 'red', name: "पर्यवेक्षक की गेंद", mat: RED }));
    const bx = i => X - 7.5 + 5 * i, lists = M.BANDURA.map((b, i) => { const g = asm(b.key, root, { title: b.name, sub: b.is }); slab(g, 4.4, 1.5, 0.5, [bx(i), -2.4, 0], { name: b.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.BANDURA.map((b, i) => mark(b.name, () => V(bx(i), -1.2, 0.3), 'tick')), mark('model', () => arc(H, 0.5).add(V(0, 0.9, 0)), "vec blue"),
      live(() => V(X - 3, 12.5, 0), () => `प्रयास ${k + 1}: त्रुटि पहले की ${f(100 * M.miss(k) / M.MISS0)}%`, "vec red"));
    ups.push(s => {
      const c = M.cycle(s, 'social', 4); k = c.k; light(k);
      const T = H.clone().add(V(-M.miss(k), 0, 0));
      const q = smooth(0.05, 0.85, c.u), p = smooth(0.05, 0.6, c.u);
      oc.set(x => { const t = (x - L.x) / (T.x - L.x); return lerp(L.y, T.y, t) + 16 * t * (1 - t); }, L.x, L.x + (T.x - L.x) * Math.max(q, 0.002));
      ob.position.copy(arc(T, q)).add(V(0, q >= 1 ? -2.5 * smooth(0.85, 1, c.u) : 0, 0.1));
      mb.position.copy(arc(H, p)).add(V(0, 0, -0.1)); mb.visible = c.u < 0.62;
    });
  }

  // ---------- C.1.2 mental toughness: performance as pressure rises ----------
  {
    const X = ST.tough;
    const B = graphBoard(root, { at: [X - 8, -0.6, 0], x: [0, 1], y: [0, 1], unit: [16, 8.4], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const tz = asm('toughcurve', root, { title: "मानसिक रूप से दृढ़ खिलाड़ी", sub: "दबाव बढ़ने पर प्रदर्शन टिका रहता है (उदाहरण)" });
    curve(B, tz, x => M.toughPerf(M.TOUGH.hi, x), 0, 1, { pal: 'red', r: 0.06, name: "दृढ़" });
    const td = free(dot(tz, { r: 0.22, pal: 'red', name: "अब दृढ़ खिलाड़ी" }));
    const lz = asm('lesscurve', root, { title: "कम दृढ़ खिलाड़ी", sub: "दबाव में प्रदर्शन गिर जाता है (उदाहरण)" });
    curve(B, lz, x => M.toughPerf(M.TOUGH.lo, x), 0, 1, { pal: 'blue', r: 0.06, name: "कम दृढ़" });
    const ld = free(dot(lz, { r: 0.22, pal: 'blue', name: "अब कम दृढ़ खिलाड़ी" }));
    const lists = M.FOURC.map((c, i) => { const g = asm(`c${i}`, root, { title: c.name, sub: c.is }); slab(g, 3.6, 1.3, 0.5, [X - 6 + 4 * i, 10.4, 0], { name: c.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let x = 0;
    labels.push(...B.tickLabels({ xName: 'pressure', yName: 'performance' }), ...M.FOURC.map((c, i) => mark(c.name, () => V(X - 6 + 4 * i, 10.4, 0.4), 'tick')),
      live(() => B.P(x, M.toughPerf(M.TOUGH.hi, x)).add(V(0, 0.8, 0)), () => 'tough', "vec red"), live(() => B.P(x, M.toughPerf(M.TOUGH.lo, x)).add(V(0, -0.8, 0)), () => "कम दृढ़", "vec blue"));
    ups.push(s => { const u = M.U(s, 'tough'); x = 0.03 + 0.94 * M.pingpong(u); light(M.cycle(s, 'tough', 4).k); putAt(B, td, x, M.toughPerf(M.TOUGH.hi, x), 0.1); putAt(B, ld, x, M.toughPerf(M.TOUGH.lo, x), 0.1); });
  }

  // ---------- C.1.2 HL self-fulfilling prophecy: round the loop, two athletes drift apart ----------
  {
    const X = ST.prophecy, C = V(X - 4.5, 5, 0), R = 3.8, at = i => C.clone().add(V(R * Math.sin(TAU * i / 4), R * Math.cos(TAU * i / 4), 0));
    const lists = M.PROPHECY.map((p, i) => { const g = asm(p.key, root, { title: p.name, sub: p.is }); slab(g, 3.8, 1.4, 0.5, at(i).toArray(), { name: p.name }); return meshes(g); });
    const light = lighter(lists, RED);
    const lz = asm('loop', root, { title: "चक्र", sub: "हर चक्कर अपेक्षा को मज़बूत करता है" });
    tube(lz, Array.from({ length: 64 }, (_, i) => C.clone().add(V(R * Math.sin(TAU * i / 64), R * Math.cos(TAU * i / 64), -0.3))), 0.06, { closed: true, pal: 'dark', tone: 'lo', name: "लूप" });
    const tk = free(ball(lz, 0.36, [0, 0, 0], { pal: 'red', name: "अपेक्षा", mat: RED }));
    const sz = asm('scores', root, { title: "दो खिलाड़ी", sub: "एक-सी शुरुआत; एक से अच्छे प्रदर्शन की अपेक्षा, एक से संघर्ष की (उदाहरण)" });
    const hb = free(slab(sz, 1.6, 1, 0.6, [0, 0, 0], { pal: 'red', name: "उच्च अपेक्षा", mat: RED })), lb = free(slab(sz, 1.6, 1, 0.6, [0, 0, 0], { pal: 'blue', name: "निम्न अपेक्षा" }));
    stick(sz, V(X + 2.6, 0, 0), V(X + 9, 0, 0), 0.05, { pal: 'ink', name: "आधार रेखा" });
    const H = v => 8 * v / 100;
    let n = 0;
    labels.push(...M.PROPHECY.map((p, i) => mark(p.name, () => at(i).add(V(0, 0, 0.4)), 'tick')),
      live(() => V(X + 4.4, H(M.prophHi(n)) + 0.7, 0), () => `${f(M.prophHi(n))}`, "vec red"), live(() => V(X + 7.2, H(M.prophLo(n)) + 0.7, 0), () => `${f(M.prophLo(n))}`, "vec blue"),
      mark("उच्च अपेक्षा", () => V(X + 4.4, -0.7, 0), 'tick'), mark("निम्न अपेक्षा", () => V(X + 7.2, -0.7, 0), 'tick'),
      live(() => V(C.x, 11.2, 0), () => `चक्र का लैप ${Math.min(Math.floor(n) + 1, M.PROPH.laps)}`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'prophecy'), w = u * M.PROPH.laps, a = frac(w);
      n = Math.floor(w) + smooth(0.6, 0.85, a); if (u > 0.97) n = M.PROPH.laps * (1 - smooth(0.97, 1, u)) + 0;
      const ang = TAU * a; tk.position.copy(C).add(V(R * Math.sin(ang), R * Math.cos(ang), 0.2));
      light(Math.floor(a * 4 + 0.5) % 4);
      const hh = H(M.prophHi(n)), lh = H(M.prophLo(n));
      hb.scale.y = hh; hb.position.set(X + 4.4, hh / 2, 0); lb.scale.y = lh; lb.position.set(X + 7.2, lh / 2, 0);
    });
  }

  // ---------- C.1.2 HL attribution: each explanation lands in Weiner's grid ----------
  {
    const X = ST.attrib, cx = l => X + (l === 'internal' ? -3.4 : 3.4), cy = st => st === 'stable' ? 7 : 2.6;
    const lists = M.CAUSES.map(c => { const g = asm(c.key, root, { title: c.name, sub: `${c.locus}, ${c.stab}, ${c.ctrl}` }); slab(g, 6.4, 4, 0.4, [cx(c.locus), cy(c.stab), -0.3], { pal: 'base', name: c.name }); return meshes(g); });
    const light = lighter(lists, shadeMat('paper'));
    const ez = asm('event', root, { title: "एक व्याख्या", sub: "जीत या हार के लिए खिलाड़ी का कारण" });
    const tk = free(ball(ez, 0.45, [0, 0, 0], { pal: 'red', name: "व्याख्या", mat: RED }));
    let k = 0;
    labels.push(...M.CAUSES.map(c => mark(c.name, () => V(cx(c.locus), cy(c.stab) + 1.3, 0.3), 'mark')),
      mark('internal', () => V(X - 3.4, 9.6, 0), 'axis'), mark('external', () => V(X + 3.4, 9.6, 0), 'axis'), mark('stable', () => V(X - 8.2, 7, 0), 'axis'), mark('unstable', () => V(X - 8.2, 2.6, 0), 'axis'),
      live(() => V(X, 12, 0), () => `${M.EVENTS[k].win ? "जीत" : "हानि"}: ${M.EVENTS[k].said}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'attrib', M.EVENTS.length); k = c.k; const cs = M.CAUSES[M.EVENTS[k].cause];
      light(c.u > 0.45 ? M.EVENTS[k].cause : -1);
      const q = smooth(0.1, 0.45, c.u); tk.position.set(lerp(X, cx(cs.locus), q), lerp(11, cy(cs.stab), q), 0.4); tk.scale.setScalar(0.45 * Math.max(ends(c.u, 0.08), 0.001));
    });
  }

  // ---------- C.3.1 achievement motivation: tendency against the chance of success ----------
  {
    const X = ST.achieve;
    const B = graphBoard(root, { at: [X - 8, 5, 0], x: [0, 1], y: [-0.25, 0.25], unit: [16, 22], grid: [0.1, 0.05], ticks: [0.5, 0.25] });
    const hz = asm('nach', root, { title: "उपलब्धि की उच्च आवश्यकता", sub: `Ms ${M.NACH.ms}, Maf ${M.NACH.maf}: 50:50 के पास के कार्यों की ओर खिंचता है` });
    curve(B, hz, P => M.tend(M.NACH, P), 0, 1, { pal: 'red', r: 0.06, name: "उच्च NAch" });
    const hd = free(dot(hz, { r: 0.22, pal: 'red', name: "अभी" }));
    const az = asm('naf', root, { title: "असफलता से बचने की उच्च आवश्यकता", sub: `Ms ${M.NAF.ms}, Maf ${M.NAF.maf}: 50:50 से बचता है, बहुत आसान या बहुत कठिन कार्य चुनता है` });
    curve(B, az, P => M.tend(M.NAF, P), 0, 1, { pal: 'blue', r: 0.06, name: "उच्च NAF" });
    const ad = free(dot(az, { r: 0.22, pal: 'blue', name: "अभी" }));
    let P = 0.5;
    labels.push(...B.tickLabels({ xName: "सफलता की संभावना Ps", yName: "आगे बढ़ने की प्रवृत्ति" }),
      live(() => B.P(P, M.tend(M.NACH, P)).add(V(0, 0.8, 0)), () => `उच्च NAch ${f(M.tend(M.NACH, P), 3)}`, "vec red"),
      live(() => B.P(P, M.tend(M.NAF, P)).add(V(0, -0.8, 0)), () => `उच्च NAF ${f(M.tend(M.NAF, P), 3)}`, "vec blue"),
      mark("कठिन कार्य", () => B.P(0.06, 0.25).add(V(0, 0.6, 0)), 'tick'), mark("आसान कार्य", () => B.P(0.94, 0.25).add(V(0, 0.6, 0)), 'tick'));
    ups.push(s => { P = M.psAt(M.pingpong(M.U(s, 'achieve'))); putAt(B, hd, P, M.tend(M.NACH, P), 0.1); putAt(B, ad, P, M.tend(M.NAF, P), 0.1); });
  }

  // ---------- C.3.1 HL task and ego orientation: the same season read two ways ----------
  {
    const X = ST.orient, n = M.RACES.length, uy = 0.2;
    const A = graphBoard(root, { at: [X - 12, 1 - 920 * uy, 0], x: [0, 9], y: [920, 965], unit: [1.1, uy], grid: [1, 5], ticks: [1, 10] });
    const Bb = graphBoard(root, { at: [X + 1.6, 1, 0], x: [0, 9], y: [0, 9], unit: [1.1, 1], grid: [1, 1], ticks: [1, 1] });
    const tz = asm('times', root, { title: "कार्य अभिविन्यास", sub: "सफलता स्वयं के विरुद्ध आँकी गई: उसका समय" });
    const td = M.RACES.map((r, i) => free(dot(tz, { r: 0.24, pal: 'red', name: `दौड़ ${i + 1}: ${M.mmss(r.t)}` })));
    M.RACES.forEach((r, i) => putAt(A, td[i], i + 1, r.t, 0.1));
    const pz = asm('places', root, { title: "अहं अभिविन्यास", sub: "सफलता दूसरों के विरुद्ध आँकी गई: उसका स्थान" });
    const pd = M.RACES.map((r, i) => free(dot(pz, { r: 0.24, pal: 'blue', name: `दौड़ ${i + 1}: स्थान ${r.place}` })));
    M.RACES.forEach((r, i) => putAt(Bb, pd[i], i + 1, 9 - r.place, 0.1));
    let m = 1;
    labels.push(...A.tickLabels({ xName: 'race', yName: "समय (s), जितना कम उतना अच्छा" }), ...Bb.tickLabels({ xName: 'race', yName: "9 − स्थान, जितना अधिक उतना अच्छा" }),
      live(() => A.P(m, M.RACES[m - 1].t).add(V(0.4, 0.8, 0)), () => M.mmss(M.RACES[m - 1].t), "vec red"),
      live(() => Bb.P(m, 9 - M.RACES[m - 1].place).add(V(0.4, 0.8, 0)), () => `place ${M.RACES[m - 1].place}`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'orient'); m = Math.min(1 + Math.floor(u * 1.12 * n), n);
      td.forEach((d, i) => { d.visible = i < m; }); pd.forEach((d, i) => { d.visible = i < m; });
    });
  }

  // ---------- C.3.2 self-determination: the needs fill, motivation slides toward intrinsic ----------
  {
    const X = ST.sdt, sx = i => X - 10 + 4 * i;
    const lists = M.SDT.map((r, i) => { const g = asm(`reg${i}`, root, { title: r.name, sub: r.is }); slab(g, 3.6, 1.4, 0.5, [sx(i), 9, 0], { name: r.name, pal: i === 5 ? 'paper' : 'base' }); return meshes(g); });
    const light = lighter(lists, RED);
    const mz = asm('regmark', root, { title: "खिलाड़ी की अभिप्रेरणा", sub: "तीनों आवश्यकताएँ पूरी होने पर आंतरिक की ओर बढ़ती है" });
    stick(mz, V(sx(0) - 1.8, 7.4, 0), V(sx(5) + 1.8, 7.4, 0), 0.06, { pal: 'ink', name: "सातत्य" });
    const mk = free(ball(mz, 0.45, [0, 0, 0], { pal: 'red', name: "अभिप्रेरणा", mat: RED }));
    const nz = asm('needs', root, { title: "तीन मूल आवश्यकताएँ", sub: "स्वायत्तता, सक्षमता, संबद्धता" });
    const bars = M.NEEDS.map((nm, i) => free(slab(nz, 3, 1, 0.6, [0, 0, 0], { pal: 'blue', name: nm })));
    M.NEEDS.forEach((_, i) => slab(nz, 3.2, 0.12, 0.7, [X - 5 + 5 * i, 5.6, -0.2], { pal: 'dark', tone: 'lo', name: "पूरी तरह पूरी हुईं" }));
    let u = 0;
    labels.push(...M.SDT.map((r, i) => mark(r.name, () => V(sx(i), 10.2, 0.3), 'tick')), ...M.NEEDS.map((nm, i) => mark(nm, () => V(X - 5 + 5 * i, -0.8, 0), 'tick')),
      mark("बाह्य अभिप्रेरणा", () => V((sx(1) + sx(4)) / 2, 11.2, 0), 'axis'),
      live(() => V(sx(0) - 1.8 + (sx(5) - sx(0) + 3.6) * M.regAt(u), 6.5, 0), () => M.SDT[M.regIdx(M.regAt(u))].name.toLowerCase(), "vec red"));
    ups.push(s => {
      u = M.U(s, 'sdt'); const n = M.needs(u), r = M.regAt(u);
      bars.forEach((b, i) => { const h = 5.6 * n[i]; b.scale.y = h; b.position.set(X - 5 + 5 * i, h / 2, 0); });
      mk.position.set(sx(0) - 1.8 + (sx(5) - sx(0) + 3.6) * r, 7.4, 0.2); light(M.regIdx(r));
    });
  }

  // ---------- C.3.2 HL cognitive evaluation theory: one reward, two meanings ----------
  {
    const X = ST.mini;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 12], y: [0, 100], unit: [1.35, 0.09], grid: [1, 10], ticks: [2, 20] });
    const iz = asm('info', root, { title: "सूचनात्मक पुरस्कार", sub: "सक्षमता पर फ़ीडबैक के रूप में महसूस किया गया: रुचि बढ़ती है" });
    const ic = free(liveCurve(B, iz, { pal: 'red', r: 0.06, name: "सूचनात्मक" })), idt = free(dot(iz, { r: 0.22, pal: 'red', name: "अभी" }));
    const cz = asm('ctrl', root, { title: "नियंत्रक पुरस्कार", sub: "दबाव के रूप में महसूस: रुचि घटती है" });
    const cc = free(liveCurve(B, cz, { pal: 'blue', r: 0.06, name: "नियंत्रक" })), cdt = free(dot(cz, { r: 0.22, pal: 'blue', name: "अभी" }));
    const rz = asm('reward', root, { title: "पुरस्कार शुरू होता है", sub: `सप्ताह ${M.CET.reward}` });
    stick(rz, B.P(M.CET.reward, 0, 0.05), B.P(M.CET.reward, 100, 0.05), 0.05, { pal: 'ink', name: "पुरस्कार लाया गया" });
    let w = 0;
    labels.push(...B.tickLabels({ xName: 'week', yName: "आंतरिक रुचि" }), mark("पुरस्कार शुरू", () => B.P(M.CET.reward, 100).add(V(0, 0.5, 0)), 'tick'),
      live(() => B.P(w, M.cet(M.CET.info, w)).add(V(0.3, 0.8, 0)), () => `informational ${f(M.cet(M.CET.info, w))}`, "vec red"),
      live(() => B.P(w, M.cet(M.CET.ctrl, w)).add(V(0.3, -0.8, 0)), () => `controlling ${f(M.cet(M.CET.ctrl, w))}`, "vec blue"));
    ups.push(s => {
      w = M.CET.weeks * smooth(0.02, 0.9, M.U(s, 'mini')); const ww = Math.max(w, 0.01);
      ic.set(t => M.cet(M.CET.info, t), 0, ww); cc.set(t => M.cet(M.CET.ctrl, t), 0, ww);
      putAt(B, idt, w, M.cet(M.CET.info, w), 0.1); putAt(B, cdt, w, M.cet(M.CET.ctrl, w), 0.1);
    });
  }

  // ---------- C.3.3 motivational climate: the coach's slider and what follows ----------
  {
    const X = ST.climate, bx = i => X - 7.5 + 5 * i;
    const sz = asm('slider', root, { title: "प्रशिक्षक द्वारा बनाया गया वातावरण", sub: "प्रदर्शन (बाएँ) से निपुणता (दाएँ) तक" });
    stick(sz, V(X - 9, 10.6, 0), V(X + 9, 10.6, 0), 0.08, { pal: 'ink', name: "वातावरण" });
    const mk = free(ball(sz, 0.5, [0, 0, 0], { pal: 'red', name: "अब का वातावरण", mat: RED }));
    const oz = asm('outcomes', root, { title: "खिलाड़ियों के लिए परिणाम", sub: "100 में से उदाहरणात्मक अंक" });
    const bars = M.OUTCOMES.map((o, i) => free(slab(oz, 3, 1, 0.6, [0, 0, 0], { pal: i < 2 ? 'paper' : 'blue', name: o.name })));
    stick(oz, V(X - 10, 0, 0), V(X + 10, 0, 0), 0.05, { pal: 'ink', name: "आधार रेखा" });
    let m = 0;
    labels.push(mark("प्रदर्शन वातावरण", () => V(X - 9, 11.6, 0), 'axis'), mark("निपुणता वातावरण", () => V(X + 9, 11.6, 0), 'axis'),
      ...M.OUTCOMES.map((o, i) => mark(o.name, () => V(bx(i), -0.8, 0), 'tick')),
      ...M.OUTCOMES.map((o, i) => live(() => V(bx(i), 8 * M.outcome(o, m) / 100 + 0.6, 0), () => f(M.outcome(o, m)), 'tick')));
    ups.push(s => {
      m = M.climateAt(M.U(s, 'climate')); mk.position.set(X - 9 + 18 * m, 10.6, 0.2);
      bars.forEach((b, i) => { const h = 8 * M.outcome(M.OUTCOMES[i], m) / 100; b.scale.y = h; b.position.set(bx(i), h / 2, 0); });
    });
  }

  // ---------- C.4.1 cognitive and somatic anxiety through the week before a match ----------
  {
    const X = ST.anxiety;
    const B = graphBoard(root, { at: [X + 6, 0, 0], x: [-7, 1], y: [0, 1], unit: [2, 9], grid: [1, 0.1], ticks: [1, 0.5] });
    const cz = asm('cog', root, { title: "संज्ञानात्मक चिंता", sub: "फ़िक्र और नकारात्मक विचार: ऊँचे, और दिनों पहले से बढ़ते हुए" });
    curve(B, cz, M.cogA, -7, 1, { pal: 'red', r: 0.06, name: "संज्ञानात्मक चिंता" });
    const cd = free(dot(cz, { r: 0.22, pal: 'red', name: "अभी" }));
    const sz = asm('som', root, { title: "दैहिक चिंता", sub: "शरीर की प्रतिक्रिया: ठीक पहले तक कम, फिर खेल शुरू होते ही गिरती है" });
    curve(B, sz, M.somA, -7, 1, { pal: 'blue', r: 0.06, name: "दैहिक चिंता" });
    const sd = free(dot(sz, { r: 0.22, pal: 'blue', name: "अभी" }));
    const fz = asm('conf', root, { title: "आत्मविश्वास", sub: "यहाँ पूरे सप्ताह स्थिर" });
    curve(B, fz, M.confA, -7, 1, { pal: 'ink', r: 0.04, tone: 'lo', name: "आत्मविश्वास" });
    const tz = asm('today', root, { title: "आज", sub: "मैच से पहले के दिन" });
    const tl = free(rod(tz, { r: 0.04, pal: 'ink', name: "आज" }));
    let t = -7;
    labels.push(...B.tickLabels({ xName: 'days', yName: 'intensity' }), mark("मैच शुरू", () => B.P(0, 1).add(V(0, 0.5, 0)), 'tick'),
      live(() => B.P(t, M.cogA(t)).add(V(0.3, 0.7, 0)), () => 'cognitive', "vec red"), live(() => B.P(t, M.somA(t)).add(V(0.3, -0.7, 0)), () => 'somatic', "vec blue"),
      mark('self-confidence', () => B.P(-5.2, M.confA(0)).add(V(0, 0.5, 0)), 'tick'));
    ups.push(s => { t = M.dayAt(M.U(s, 'anxiety')); putAt(B, cd, t, M.cogA(t), 0.1); putAt(B, sd, t, M.somA(t), 0.1); setRod(tl, B.P(t, 0, 0.05), B.P(t, 1, 0.05)); });
  }

  // ---------- C.4.1 drive theory and the inverted-U: the performer slides along arousal ----------
  {
    const X = ST.arousal;
    const A = graphBoard(root, { at: [X - 13, 0.5, 0], x: [0, 1], y: [0, 1], unit: [9, 8], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const Bb = graphBoard(root, { at: [X + 1, 0.5, 0], x: [0, 1], y: [0, 1], unit: [11, 8], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const dz = asm('drive', root, { title: "ड्राइव सिद्धांत", sub: "P = H × D: उत्तेजन प्रबल प्रतिक्रिया को बाहर लाता है" });
    curve(A, dz, d => M.drive(M.DRIVE.expert, d), 0, 1, { pal: 'red', r: 0.06, name: "निपुण (प्रमुख प्रतिक्रिया सही)" });
    curve(A, dz, d => M.drive(M.DRIVE.novice, d), 0, 1, { pal: 'blue', r: 0.06, name: "नौसिखिया (प्रमुख प्रतिक्रिया गलत)" });
    const de = free(dot(dz, { r: 0.22, pal: 'red', name: "अब निपुण" })), dn = free(dot(dz, { r: 0.22, pal: 'blue', name: "अब नौसिखिया" }));
    const uz = asm('invu', root, { title: "उलटा-U", sub: "प्रदर्शन एक मध्यम उत्तेजन पर सर्वश्रेष्ठ, जो कार्य पर निर्भर करता है" });
    const uc = free(liveCurve(Bb, uz, { pal: 'red', r: 0.06, name: "उलटा-U" }));
    const zr = free(region(Bb, uz, { pal: 'red', opacity: 0.16, name: "इष्टतम क्षेत्र" }));
    const pz = asm('performer', root, { title: "प्रदर्शनकर्ता", sub: "उत्तेजन बढ़ता और घटता हुआ" });
    const pd = free(dot(pz, { r: 0.26, pal: 'red', name: "प्रदर्शनकर्ता", mat: RED })), pl = free(rod(pz, { r: 0.035, pal: 'ink', name: "अब उत्तेजन" }));
    let a = 0.5, k = 0;
    labels.push(...A.tickLabels({ xName: "उत्तेजन (ड्राइव)", yName: 'performance' }), ...Bb.tickLabels({ xName: 'arousal', yName: 'performance' }),
      mark('expert', () => A.P(0.8, M.drive(M.DRIVE.expert, 0.8)).add(V(0, 0.7, 0)), "vec red"), mark('novice', () => A.P(0.8, M.drive(M.DRIVE.novice, 0.8)).add(V(0, -0.7, 0)), "vec blue"),
      live(() => Bb.P(0.5, 1).add(V(-3.5, 1.4, 0)), () => `${M.TASKS[k].name}: ${M.TASKS[k].is}`, 'board'),
      live(() => Bb.P(a, M.invU(M.TASKS[k], a)).add(V(0, 0.8, 0)), () => { const t = M.TASKS[k]; return a < t.opt - t.w / 2 ? 'under-aroused' : a > t.opt + t.w / 2 ? 'over-aroused' : 'optimal'; }, "vec red"));
    ups.push(s => {
      const c = M.cycle(s, 'arousal', M.TASKS.length); k = c.k; const t = M.TASKS[k];
      a = 0.04 + 0.92 * M.pingpong(c.u);
      uc.set(x => M.invU(t, x), 0, 1); zr.set(() => 0, x => M.invU(t, x), Math.max(t.opt - t.w / 2, 0), Math.min(t.opt + t.w / 2, 1));
      putAt(Bb, pd, a, M.invU(t, a), 0.12); setRod(pl, Bb.P(a, 0, 0.05), Bb.P(a, M.invU(t, a), 0.05));
      putAt(A, de, a, M.drive(M.DRIVE.expert, a), 0.1); putAt(A, dn, a, M.drive(M.DRIVE.novice, a), 0.1);
    });
  }

  // ---------- C.4.1 catastrophe theory: the climb, the drop, the slow way back ----------
  {
    const X = ST.catastrophe;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 1], y: [0, 1], unit: [16, 9], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const lz = asm('calm', root, { title: "निम्न संज्ञानात्मक चिंता", sub: "एक कोमल उलटा-U" });
    curve(B, lz, M.calm, 0, 1, { pal: 'ink', r: 0.045, tone: 'lo', name: "निम्न संज्ञानात्मक चिंता" });
    const hz = asm('upper', root, { title: "उच्च संज्ञानात्मक चिंता", sub: "प्रदर्शन उत्तेजन के साथ चढ़ता है, फिर ढह जाता है" });
    curve(B, hz, M.upper, 0.05, M.CAT.peak, { pal: 'red', r: 0.06, name: "प्रलय से पहले" });
    curve(B, hz, M.lower, 0.05, 1, { pal: 'red', r: 0.06, name: "प्रलय के बाद" });
    const fz = asm('fall', root, { title: "प्रलय", sub: "एक अचानक, बड़ी गिरावट, धीमी गिरावट नहीं" });
    stick(fz, B.P(M.CAT.peak, M.upper(M.CAT.peak), 0.04), B.P(M.CAT.peak, M.lower(M.CAT.peak), 0.04), 0.04, { pal: 'blue', name: "बूँद" });
    stick(fz, B.P(M.CAT.back, M.lower(M.CAT.back), 0.04), B.P(M.CAT.back, M.upper(M.CAT.back), 0.04), 0.04, { pal: 'blue', name: "पुनरुद्धार" });
    const pz = asm('catperf', root, { title: "प्रदर्शनकर्ता", sub: "उच्च संज्ञानात्मक चिंता, शारीरिक उत्तेजन चढ़ता फिर गिरता हुआ" });
    const pd = free(dot(pz, { r: 0.28, pal: 'red', name: "प्रदर्शनकर्ता", mat: RED }));
    let p = M.catPath(0);
    labels.push(...B.tickLabels({ xName: "शारीरिक उत्तेजन", yName: 'performance' }),
      mark('catastrophe', () => B.P(M.CAT.peak, 0.55).add(V(1.6, 0, 0)), "vec blue"), mark('recovery', () => B.P(M.CAT.back, 0.3).add(V(-1.3, 0, 0)), "vec blue"),
      mark("निम्न संज्ञानात्मक चिंता", () => B.P(0.86, M.calm(0.86)).add(V(0, 0.6, 0)), 'tick'), mark("उच्च संज्ञानात्मक चिंता", () => B.P(0.4, M.upper(0.4)).add(V(-2, 0.4, 0)), "vec red"),
      live(() => B.P(0.5, 1).add(V(0, 1.3, 0)), () => ({ up: "उत्तेजन बढ़ रहा है: प्रदर्शन सुधर रहा है", fall: "प्रलय: प्रदर्शन ढह जाता है", past: "उत्तेजन अब भी बढ़ रहा है: ऊपर लौटने का कोई रास्ता नहीं", down: "उत्तेजन घट रहा है: अब भी कम", recover: "उत्तेजन शिखर से काफ़ी नीचे: सुधार", reset: "ऊपरी वक्र पर वापस" })[p.leg], 'board'));
    ups.push(s => { p = M.catPath(M.U(s, 'catastrophe')); putAt(B, pd, p.a, p.p, 0.12); });
  }

  // ---------- C.4.1 IZOF: one anxiety reading, three athletes' own zones ----------
  {
    const X = ST.izof, sx = v => X - 7 + 16 * (v - M.IZ.lo) / (M.IZ.hi - M.IZ.lo), ry = i => 8 - 3 * i;
    const lists = M.ATHLETES.map((a, i) => {
      const g = asm(`ath${i}`, root, { title: `${a.name} का क्षेत्र`, sub: `सर्वश्रेष्ठ प्रदर्शन ${a.zone[0]} और ${a.zone[1]} के बीच (काल्पनिक)` });
      stick(g, V(sx(M.IZ.lo), ry(i), 0), V(sx(M.IZ.hi), ry(i), 0), 0.05, { pal: 'ink', tone: 'lo', name: "चिंता का पैमाना" });
      slab(g, sx(a.zone[1]) - sx(a.zone[0]), 1.2, 0.3, [(sx(a.zone[0]) + sx(a.zone[1])) / 2, ry(i), -0.1], { pal: 'blue', name: "इष्टतम कार्यक्षमता का क्षेत्र" });
      return g;
    });
    const dz = asm('reading', root, { title: "प्रतियोगिता-पूर्व चिंता", sub: "तीनों के लिए एक ही मापन" });
    const dots = M.ATHLETES.map(a => free(ball(dz, 0.42, [0, 0, 0], { pal: 'paper', name: a.name })));
    const PAPER = dots[0].material, ln = free(rod(dz, { r: 0.035, pal: 'ink', name: "पाठ्यांक" }));
    let x = 40;
    labels.push(...M.ATHLETES.map((a, i) => mark(a.name, () => V(sx(M.IZ.lo) - 1.4, ry(i) + 0.7, 0), 'tick')), ...[20, 30, 40, 50, 60, 70, 80].map(v => mark(String(v), () => V(sx(v), -0.6, 0), 'tick')),
      mark("चिंता का अंक", () => V(sx(M.IZ.hi) + 1.6, -0.6, 0), 'axis'),
      live(() => V(sx(x), 10.6, 0), () => `${f(x)}: क्षेत्र में ${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "कोई नहीं"}`, "vec red"));
    ups.push(s => {
      x = M.anxAt(M.U(s, 'izof'));
      dots.forEach((d, i) => { d.position.set(sx(x), ry(i), 0.3); d.material = M.inZone(M.ATHLETES[i], x) ? RED : PAPER; });
      setRod(ln, V(sx(x), 0, 0.2), V(sx(x), 10, 0.2));
    });
    void lists;
  }

  // ---------- C.4.2 coping: demands tip the beam; resources and coping level it ----------
  {
    const X = ST.coping, Y = 3, Lb = 9;
    const pv = asm('pivot', root, { title: "खिलाड़ी", sub: "तनाव, जब अनुभूत माँगें अनुभूत संसाधनों से अधिक हों" });
    part(pv, cyl(1.4, 2.6, 3), { pal: 'dark', name: "आलंब", pos: [X, Y - 1.4, 0], rot: [0, 0, 0] });
    const bz = asm('beam', root, { title: "तराज़ू", sub: "जो पक्ष भारी हो, उसी ओर झुकता है" });
    const beam = free(slab(bz, 2 * Lb, 0.35, 2.2, [X, Y, 0], { name: "बीम" }));
    const dz = asm('demands', root, { title: "अनुभूत माँगें", sub: M.DEMANDS.join('; ') });
    const dtk = M.DEMANDS.map(d => free(slab(dz, 1.6, 1.2, 1.2, [0, 0, 0], { pal: 'red', name: d, mat: RED })));
    const rz = asm('resources', root, { title: "अनुभूत संसाधन और सामना करने के तरीके", sub: M.RESOURCES.join('; ') });
    const rtk = M.RESOURCES.map(d => free(slab(rz, 1.6, 1.2, 1.2, [0, 0, 0], { pal: 'blue', name: d })));
    const dx = [-7.4, -5.4, -3.4], rx = [3.4, 5.4, 7.4];
    let st = M.balance(0), ang = 0;
    const onBeam = (x, h) => V(X + x * Math.cos(ang), Y + x * Math.sin(ang) + 0.8 + h, 0);
    labels.push(mark("अनुभूत माँगें", () => V(X - 6, 11.6, 0), "vec red"), mark("अनुभूत संसाधन", () => V(X + 6, 11.6, 0), "vec blue"),
      ...M.DEMANDS.map((d, i) => live(() => onBeam(dx[i], 9 * (1 - st.d[i])).add(V(0, 1.2 + 0.9 * (i % 2), 0)), () => st.d[i] > 0.02 ? d : '', 'tick')),
      ...M.RESOURCES.map((d, i) => live(() => onBeam(rx[i], 9 * (1 - st.r[i])).add(V(0, 1.2 + 0.9 * (i % 2), 0)), () => st.r[i] > 0.02 ? d : '', 'tick')),
      live(() => V(X, -1.6, 0), () => st.tilt > 0.5 ? "तनाव: माँगें संसाधनों से भारी" : "संतुलित: खिलाड़ी सामना कर लेता है", 'board'));
    ups.push(s => {
      st = M.balance(M.U(s, 'coping')); ang = M.SEESAW.k * st.tilt;
      beam.position.set(X, Y, 0); beam.rotation.z = ang;
      dtk.forEach((m, i) => { m.visible = st.d[i] > 0.01; m.position.copy(onBeam(dx[i], 9 * (1 - st.d[i]))); m.rotation.z = ang; });
      rtk.forEach((m, i) => { m.visible = st.r[i] > 0.01; m.position.copy(onBeam(rx[i], 9 * (1 - st.r[i]))); m.rotation.z = ang; });
    });
  }

  // ---------- C.4.2 HL matching coping to how controllable the stressor is ----------
  {
    const X = ST.match, cx = pr => X + (pr ? -3.6 : 3.6), cy = ct => ct ? 7 : 2.4;
    const cells = [[true, true], [true, false], [false, true], [false, false]];
    const lists = cells.map(([ct, pr]) => { const g = asm(`cell${ct ? 'c' : 'u'}${pr ? 'p' : 'e'}`, root, { title: `${ct ? "नियंत्रणीय" : "अनियंत्रणीय"} तनावकारक, ${pr ? 'problem' : 'emotion'}-केंद्रित सामना`, sub: ct === pr ? "अच्छा मेल: सामना करना सफल रहता है" : "खराब मेल: सामना करना विफल रहता है" }); slab(g, 6.8, 4, 0.4, [cx(pr), cy(ct), -0.3], { pal: ct === pr ? 'paper' : 'base', name: ct === pr ? "अच्छा मेल" : "खराब मेल" }); return meshes(g); });
    const light = lighter(lists, RED);
    const tz = asm('stressor', root, { title: "एक तनाव-कारक", sub: "इस आधार पर छाँटा गया कि खिलाड़ी उसे बदल सकता है या नहीं" });
    const tk = free(ball(tz, 0.45, [0, 0, 0], { pal: 'blue', name: "तनाव-कारक" }));
    let k = 0;
    labels.push(mark('problem-focused', () => V(X - 3.6, 9.7, 0), 'axis'), mark('emotion-focused', () => V(X + 3.6, 9.7, 0), 'axis'), mark('controllable', () => V(X - 8.8, 7, 0), 'axis'), mark('uncontrollable', () => V(X - 8.8, 2.4, 0), 'axis'),
      ...cells.map(([ct, pr]) => mark(ct === pr ? "अच्छा मेल" : "खराब मेल", () => V(cx(pr), cy(ct) - 1.4, 0.3), 'tick')),
      live(() => V(X - 2.5, 12, 0), () => `${M.STRESSORS[k].name}: ${M.STRESSORS[k].ctrl ? "नियंत्रणीय, इसलिए इससे निपटें" : "अनियंत्रणीय, इसलिए भावना सँभालें"}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'match', M.STRESSORS.length); k = c.k; const z = M.STRESSORS[k], pr = z.ctrl;
      const q = smooth(0.1, 0.45, c.u); tk.position.set(lerp(X, cx(pr), q), lerp(11.2, cy(z.ctrl) + 0.4, q), 0.4); tk.scale.setScalar(0.45 * Math.max(ends(c.u, 0.08), 0.001));
      light(c.u > 0.45 ? cells.findIndex(([ct, p]) => ct === z.ctrl && p === pr) : -1);
    });
  }

  // ---------- C.5.1 goal setting: lap splits against the goal pace, and the three levels of goal ----------
  {
    const X = ST.goals, n = M.SPLITS.length, uy = 4;
    const B = graphBoard(root, { at: [X - 12, 1 - 73.5 * uy, 0], x: [0, 13], y: [73.5, 75.5], unit: [1.1, uy], grid: [1, 0.25], ticks: [2, 0.5] });
    const gz = asm('pace', root, { title: "लक्ष्य गति", sub: `${M.mmss(M.RUN5K.goal)} के लिए प्रति लैप ${f(M.LAP_T, 1)} s` });
    stick(gz, B.P(0, M.LAP_T, 0.05), B.P(13, M.LAP_T, 0.05), 0.06, { pal: 'red', name: "लक्ष्य गति", mat: RED });
    const sz = asm('splits', root, { title: "चक्करों के खंड-समय", sub: "प्रक्रिया लक्ष्य, लैप-दर-लैप जाँचा गया (काल्पनिक)" });
    const sd = M.SPLITS.map((t, i) => free(dot(sz, { r: 0.22, pal: 'blue', name: `लैप ${i + 1}: ${t} s` })));
    M.SPLITS.forEach((t, i) => putAt(B, sd[i], i + 1, t, 0.1));
    const lists = M.LEVELS.map((l, i) => { const g = asm(`lvl${i}`, root, { title: l.name, sub: `${l.is}: ${l.ex}` }); slab(g, 5.4, 2, 0.5, [X + 8.4, 8.2 - 3 * i, 0], { name: l.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let m = 0;
    labels.push(...B.tickLabels({ xName: 'lap', yName: "चक्कर का समय (s)" }), mark(`लक्ष्य गति ${f(M.LAP_T, 1)} s`, () => B.P(11, 75.35), "vec red"),
      ...M.LEVELS.map((l, i) => mark(l.name, () => V(X + 8.4, 8.2 - 3 * i + 0.4, 0.3), 'tick')), ...M.LEVELS.map((l, i) => mark(l.ex, () => V(X + 8.4, 8.2 - 3 * i - 0.4, 0.3), 'tick')),
      live(() => B.P(Math.max(m, 1), M.SPLITS[Math.max(m, 1) - 1]).add(V(0.3, 0.6, 0)), () => m ? `${M.SPLITS[m - 1]} s` : '', "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'goals'); m = Math.min(Math.floor(u * 1.15 * (n + 1)), n);
      sd.forEach((d, i) => { d.visible = i < m; }); light(m < 4 ? 2 : m < 9 ? 1 : 0);
    });
  }

  // ---------- C.5.1 HL the goal-setting paradox: harder helps, until it doesn't ----------
  {
    const X = ST.paradox;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 1], y: [0, 1], unit: [16, 9], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const uz = asm('unreal', root, { title: "अवास्तविक लक्ष्य", sub: "इससे आगे खिलाड़ी लक्ष्य पर विश्वास करना छोड़ देता है" });
    region(B, uz, { pal: 'blue', opacity: 0.12, name: "अवास्तविक" }).set(() => 0, () => 1, M.GOAL.knee, 1);
    const pz = asm('perf', root, { title: "निष्पादन क्षमता", sub: "लक्ष्य की कठिनाई के साथ बढ़ता है जब तक खिलाड़ी प्रतिबद्ध रहता है (उदाहरण)" });
    curve(B, pz, M.goalPerf, 0, 1, { pal: 'red', r: 0.06, name: "निष्पादन क्षमता" });
    const pd = free(dot(pz, { r: 0.24, pal: 'red', name: "अभी", mat: RED }));
    const cz = asm('commit', root, { title: "प्रतिबद्धता", sub: "लक्ष्य पहुँच से बाहर लगते ही गिरता है" });
    curve(B, cz, M.commit, 0, 1, { pal: 'blue', r: 0.05, name: "प्रतिबद्धता" });
    const cd = free(dot(cz, { r: 0.2, pal: 'blue', name: "अभी" }));
    let d = 0;
    labels.push(...B.tickLabels({ xName: "लक्ष्य की कठिनाई", yName: ' ' }), mark('commitment', () => B.P(0.25, 1).add(V(0, 0.5, 0)), "vec blue"), mark('performance', () => B.P(0.45, M.goalPerf(0.45)).add(V(-1, 0.6, 0)), "vec red"),
      mark('unrealistic', () => B.P(0.85, 0.92), 'axis'),
      live(() => B.P(0.5, 1).add(V(0, 1.4, 0)), () => d > M.GOAL.knee ? "बहुत कठिन: प्रतिबद्धता और प्रदर्शन गिरते हैं, इसलिए लक्ष्य नीचे समायोजित कीजिए" : d < 0.3 ? "बहुत आसान: कम प्रयास, इसलिए लक्ष्य ऊपर समायोजित कीजिए" : "कठिन पर यथार्थवादी: सर्वोत्तम प्रदर्शन", 'board'));
    ups.push(s => { d = M.diffAt(M.U(s, 'paradox')); putAt(B, pd, d, M.goalPerf(d), 0.12); putAt(B, cd, d, M.commit(d), 0.1); });
  }

  // ---------- C.5.2 HL imagery: the view moves from inside the head to outside; PETTLEP lit in turn ----------
  {
    const X = ST.imagery, H = V(X + 6.5, 9.2, 0);
    const az = asm('athlete', root, { title: "खिलाड़ी", sub: "फ़्री थ्रो की कल्पना" });
    const P = person(az, { pos: [X - 4, 0, 0], pal: 'paper' });
    const hz = asm('hoop2', root, { title: "घेरा", sub: "कल्पित परिवेश का भाग" });
    tube(hz, Array.from({ length: 40 }, (_, i) => V(H.x + 0.7 * Math.cos(TAU * i / 40), H.y, 0.7 * Math.sin(TAU * i / 40))), 0.07, { closed: true, pal: 'ink', name: "रिम" });
    slab(hz, 0.2, 2.6, 2.4, [H.x + 0.9, H.y + 1, 0], { name: "बैकबोर्ड" });
    const L = P.at.hand.clone().add(V(0, 4.6, 0)), arc = t => V(lerp(L.x, H.x, t), lerp(L.y, H.y, t) + 6 * t * (1 - t), 0);
    const bz = asm('ball', root, { title: "कल्पना किया गया शॉट", sub: `असली जितनी ही गति से: दिनचर्या के लिए ${M.SHOT.real} s` });
    const bl = free(ball(bz, 0.42, [0, 0, 0], { pal: 'red', name: "गेंद", mat: RED }));
    const ez = asm('eye', root, { title: "दृष्टिकोण", sub: "आंतरिक: आँखों से; बाह्य: दर्शक के रूप में" });
    const eye = free(part(ez, cyl(0.6, 1.6, 24, 0.02), { pal: 'blue', name: "दृष्टिकोण" }));
    const lists = M.PETTLEP.map(([nm, is], i) => { const g = asm(`pl${i}`, root, { title: nm, sub: is }); slab(g, 2.4, 1.2, 0.4, [X - 9 + 3 * i, -2.2, 0], { name: nm }); return meshes(g); });
    const light = lighter(lists, RED);
    let k = 0, v = 0;
    labels.push(...M.PETTLEP.map(([nm], i) => mark(nm, () => V(X - 9 + 3 * i, -2.2, 0.4), 'tick')),
      live(() => V(X - 2.5, 13.4, 0), () => `${M.VIEWS[v].name} imagery: ${M.VIEWS[v].is}`, 'board'));
    const tgt = V();
    ups.push(s => {
      const u = M.U(s, 'imagery'); k = M.cycle(s, 'imagery', M.PETTLEP.length).k; light(k);
      const half = frac(u * 2), q = smooth(0.1, 0.75, half); bl.position.copy(arc(q)); bl.scale.setScalar(0.42 * Math.max(ends(half, 0.06), 0.001));
      v = u < 0.5 ? 0 : 1;
      const inner = P.at.head.clone().add(V(0.4, 0.1, 0.6)), outer = V(X - 9, 6, 4), w = smooth(0.42, 0.55, u) * (1 - smooth(0.92, 1, u));
      eye.position.lerpVectors(inner, outer, w);
      tgt.copy(bl.position).sub(eye.position).normalize(); eye.quaternion.setFromUnitVectors(V(0, -1, 0), tgt);
    });
  }

  return { labels, update: (s, look = {}) => { for (const fn of ups) fn(s, look); } };
}
