// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// A jointed paper body (its limbs hang from pivots, so it can flex, abduct and rotate) for the movement terms; levers
// as beams on a fulcrum, and the neck, foot and forearm drawn to scale as levers. Colour code: red is the movement or
// plane named, and on a lever the effort and effort arm; blue the second thing: the axis, and on a lever the load and
// load arm. Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { V, smooth, ends, mark, live, slab, ball, stick, setStick, tube, fader, swarm, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { position: 0, planes: 40, flex: 80, abduct: 120, other: 160, squat: 200, anthro: 240, classes: 280, ma: 320, neck: 360, calf: 400, curl: 440 };

const TAU = 2 * Math.PI, rad = M.rad;
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = (Array.isArray(k) ? k.includes(i) : i === k) ? RED : mats[i][j]; }));
}
const free = m => { m.userData.home = null; return m; };
const grp = (par, p = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...p); par.add(g); return g; };
const wp = (o, out = V()) => { o.updateWorldMatrix(true, false); return o.getWorldPosition(out); };
const big = (parent, pal, name) => arrow(parent, pal, { r: 0.07, head: 0.42, headR: 0.2, name });

// a person in anatomical position (standing on y = 0, facing +z, height about 9 units) whose limbs hang from pivots:
// S shoulder girdle, A shoulder, E elbow, W forearm (its long axis), H hip, K knee, F ankle, N neck, T trunk, P hips.
// s = +1 is the person's left (+x). reset() returns every joint to the anatomical position; paint() lights segments red.
function rig(parent, pos, RED, turn = 0) {
  const G = grp(parent, pos); G.rotation.y = turn;
  const seg = {}, add = (k, m) => { (seg[k] ||= []).push(m); m.userData.m0 = m.material; return m; };
  const P = grp(G, [0, 3.95, 0]), T = grp(P);
  add('pelvis', part(P, box(2.1, 0.9, 1.1, 0.4), { name: "श्रोणि", pos: [0, 0.2, 0] }));
  add('trunk', part(T, box(2.3, 3.0, 1.15, 0.45), { name: "तना", pos: [0, 1.9, 0] }));
  const N = grp(T, [0, 3.5, 0]);
  add('head', stick(N, V(0, -0.1, 0), V(0, 0.35, 0), 0.24, { name: "गर्दन" }));
  add('head', ball(N, 0.62, [0, 0.8, 0], { name: "सिर", s: [0.92, 1.08, 0.95] }));
  add('head', ball(N, 0.12, [0, 0.74, 0.6], { name: "नाक" }));
  const S = {}, A = {}, E = {}, W = {}, H = {}, K = {}, F = {};
  for (const s of [-1, 1]) {
    const side = s < 0 ? "सही" : "बायाँ";   // the person's own right is the viewer's left
    S[s] = grp(T, [1.35 * s, 3.1, 0]);
    add(`arm${s}`, ball(S[s], 0.3, [0, 0, 0], { name: `${side} कंधा` }));
    A[s] = grp(S[s]);
    add(`arm${s}`, stick(A[s], V(0, 0, 0), V(0, -1.65, 0), 0.26, { r2: 0.22, name: `${side} ऊपरी बाँह` }));
    E[s] = grp(A[s], [0, -1.65, 0]); W[s] = grp(E[s]);
    add(`fore${s}`, stick(W[s], V(0, 0, 0), V(0, -1.55, 0), 0.21, { r2: 0.17, name: `${side} अग्रबाहु` }));
    add(`fore${s}`, slab(W[s], 0.44, 0.62, 0.2, [0, -1.88, 0], { name: `${side} हाथ`, r: 0.08 }));
    add(`fore${s}`, slab(W[s], 0.32, 0.44, 0.04, [0, -1.9, 0.11], { pal: 'ink', tone: 'lo', name: `${side} हथेली` }));
    H[s] = grp(P, [0.55 * s, 0, 0]);
    add(`thigh${s}`, stick(H[s], V(0, 0, 0), V(0, -1.95, 0), 0.38, { r2: 0.28, name: `${side} जाँघ` }));
    K[s] = grp(H[s], [0, -1.95, 0]);
    add(`leg${s}`, stick(K[s], V(0, 0, 0), V(0, -1.75, 0), 0.27, { r2: 0.19, name: `${side} टाँग` }));
    F[s] = grp(K[s], [0, -1.75, 0]);
    add(`foot${s}`, ball(F[s], 0.3, [0, -0.11, 0.22], { name: `${side} पैर`, s: [0.8, 0.45, 1.35] }));
    add(`foot${s}`, slab(F[s], 0.4, 0.04, 0.85, [0, -0.24, 0.24], { pal: 'ink', tone: 'lo', name: `${side} तलवा` }));
  }
  const reset = () => {
    G.rotation.set(0, turn, 0); P.position.set(0, 3.95, 0); T.rotation.set(0, 0, 0); N.rotation.set(0, 0, 0);
    for (const s of [-1, 1]) { S[s].position.set(1.35 * s, 3.1, 0); A[s].rotation.set(0, 0, 0.1 * s); E[s].rotation.set(0, 0, 0); W[s].rotation.set(0, 0, 0); H[s].rotation.set(0, 0, 0); K[s].rotation.set(0, 0, 0); F[s].rotation.set(0, 0, 0); }
  };
  const paint = (keys = []) => { for (const k in seg) for (const m of seg[k]) m.material = keys.includes(k) ? RED : m.userData.m0; };
  reset();
  return { G, P, T, N, S, A, E, W, H, K, F, reset, paint };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');
  const tmp = V(), tmp2 = V();

  // ---------- anatomical position and directional terms ----------
  {
    const X = ST.position;
    const R = rig(asm('posbody', root, { title: "शारीरिक स्थिति", sub: "सीधे खड़े, सामने देखते, पैर साथ, बाँहें बग़ल में, हथेलियाँ सामने" }), [X, 0, 0], RED);
    const dg = asm('dirs', root, { title: "दिशासूचक शब्द", sub: "विपरीत शब्दों के जोड़े, सदा शारीरिक स्थिति से पढ़े जाते हैं" });
    const ar = [big(dg, 'red', "जोड़ी का पहला शब्द"), big(dg, 'blue', "जोड़ी का दूसरा शब्द")];
    const D = [
      [[V(X + 3.6, 5.0, 0), V(0, 3, 0)], [V(X + 3.6, 4.2, 0), V(0, -3, 0)]],
      [[V(X, 6.6, 0.8), V(0, 0, 2.8)], [V(X, 6.6, -0.8), V(0, 0, -2.8)]],
      [[V(X + 1.3, 2.5, 0.6), V(-1.7, 0, 0)], [V(X + 2.3, 2.5, 0.6), V(1.7, 0, 0)]],
      [[V(X + 2.5, 5.4, 0.3), V(-0.1, 1.7, 0)], [V(X + 2.5, 5.0, 0.3), V(0.1, -1.7, 0)]],
    ];
    let k = 0;
    labels.push(mark("हथेलियाँ आगे की ओर", () => V(X - 3.1, 3.0, 0.4), 'tick'),
      ...[0, 1].map(i => live(() => D[k][i][0].clone().addScaledVector(D[k][i][1], 1.25).add(V(0, i === 0 && k === 0 ? 0.2 : 0, 0)), () => M.DIRS[k].pair[i].toLowerCase(), i ? "vec blue" : "vec red")));
    ups.push(s => {
      const c = M.cycle(s, 'position', M.DIRS.length); k = c.k;
      const g = smooth(0.02, 0.22, c.u) * (1 - smooth(0.94, 1, c.u));
      ar.forEach((a, i) => setArrow(a, D[k][i][0], D[k][i][1].clone().multiplyScalar(Math.max(g, 0.02)), g));
      R.paint(M.DIRS[k].key === 'proxdist' ? ['arm1', 'fore1'] : []);
    });
  }

  // ---------- planes and axes ----------
  {
    const X = ST.planes;
    const R = rig(asm('plbody', root, { title: "शरीर", sub: "हर तल को उसमें होने वाली एक गति के साथ दिखाया गया है" }), [X, 0, 0], RED);
    const dims = { sagittal: [0.04, 10.6, 6.2], frontal: [6.6, 10.6, 0.04], transverse: [6.6, 0.04, 6.2] };
    const pl = M.PLANES.map(p => {
      const g = asm(p.key, root, { title: p.name, sub: `शरीर को ${p.divides} में बाँटता है; ${p.axis} के चारों ओर गतियाँ: ${p.moves}` });
      const lit = fader('red', 0.26), dim = fader('dark', 0.06);
      return { m: slab(g, ...dims[p.key], [X, 4.6, 0], { mat: dim, name: p.name, r: 0.02 }), lit, dim };
    });
    const ag = asm('axis', root, { title: "घूर्णन का अक्ष", sub: "हर धुरी अपने तल के लंबवत है" });
    const ax = free(part(ag, cyl(0.07, 1, 16), { pal: 'blue', name: "अक्ष" }));
    const AX = [[V(X - 3.4, 7.05, 0), V(X + 3.4, 7.05, 0)], [V(X + 1.35, 7.05, -2.8), V(X + 1.35, 7.05, 2.8)], [V(X, -0.6, 0), V(X, 10.6, 0)]];
    const NAME = [V(X, 10.4, 3.4), V(X + 3.6, 10.4, 0), V(X + 3.6, 4.6, 3.4)];
    let k = 0;
    labels.push(live(() => NAME[k], () => M.PLANES[k].name.toLowerCase(), "vec red"),
      live(() => AX[k][1].clone().add(V(k === 2 ? 0 : 0.4, 0.4, 0)), () => M.PLANES[k].axis, "vec blue"));
    ups.push(s => {
      const c = M.cycle(s, 'planes', 3), w = M.swing(c.u); k = c.k;
      pl.forEach((p, i) => { p.m.material = i === k ? p.lit : p.dim; });
      setStick(ax, AX[k][0], AX[k][1]);
      R.reset();
      if (k === 0) for (const s2 of [-1, 1]) R.A[s2].rotation.set(-rad(150) * w, 0, 0.1 * s2);
      if (k === 1) for (const s2 of [-1, 1]) R.A[s2].rotation.set(0, 0, s2 * (0.1 + rad(150) * w));
      if (k === 2) R.G.rotation.y = rad(60) * Math.sin(TAU * c.u);
      R.paint(k < 2 ? ['arm1', 'fore1', 'arm-1', 'fore-1'] : []);
    });
  }

  // ---------- flexion and extension, dorsiflexion and plantar flexion (side view) ----------
  {
    const X = ST.flex;
    const R = rig(asm('flexbody', root, { title: "अनुदैर्ध्य (सैजिटल) तल में गतियाँ", sub: "फ़्लेक्शन जोड़ को मोड़ता है, एक्सटेंशन उसे सीधा करता है" }), [X, 0, 0], RED, -Math.PI / 2);
    const piv = [R.A[1], R.E[1], R.K[1], R.F[1]];
    let st = M.flexAt({ c: 0 });
    labels.push(live(() => wp(piv[st.k], V()).add(V(-0.6, 0.9, 1.2)), () => `${st.verb} ${Math.round(Math.abs(st.ang))}°`, "vec red"));
    ups.push(s => {
      st = M.flexAt(s); const a = rad(st.ang);
      R.reset();
      if (st.k === 0) R.A[1].rotation.set(-a, 0, 0.1);
      if (st.k === 1) R.E[1].rotation.x = -a;
      if (st.k === 2) R.K[1].rotation.x = a;
      if (st.k === 3) { R.H[1].rotation.x = -0.5; R.K[1].rotation.x = 0.7; R.F[1].rotation.x = -a; }
      R.paint([['arm1', 'fore1'], ['fore1'], ['leg1', 'foot1'], ['foot1']][st.k]);
    });
  }

  // ---------- abduction, adduction, rotation and circumduction (front view) ----------
  {
    const X = ST.abduct;
    const R = rig(asm('abbody', root, { title: "ललाट और अनुप्रस्थ तलों की गतियाँ", sub: "अब्डक्शन, एडक्शन, घूर्णन और सर्कमडक्शन" }), [X, 0, 0], RED);
    const cg = asm('cone', root, { title: "हाथ का पथ", sub: "सर्कमडक्शन में बाँह एक शंकु बनाती है" });
    const trail = swarm(cg, TOKEN, 48, { pal: 'red', tone: 'hi', name: "हाथ का पथ", o: [X + 1.35, 7.05, 0], r: 6 });
    const axis = V(0.45, -0.35, 0.82).normalize(), e1 = V(0, 1, 0).addScaledVector(axis, -axis.y).normalize(), e2 = V().crossVectors(axis, e1), beta = 0.62;
    const dirAt = (t, out) => out.copy(axis).multiplyScalar(Math.cos(beta)).addScaledVector(e1, Math.sin(beta) * Math.cos(t)).addScaledVector(e2, Math.sin(beta) * Math.sin(t));
    const DOWN = V(0, -1, 0), SH = V(X + 1.35, 7.05, 0), q = new THREE.Quaternion();
    const piv = [R.A[1], R.H[1], R.N, R.A[1]];
    let st = M.abductAt({ c: 0 });
    labels.push(live(() => wp(piv[st.k], V()).add(st.k === 2 ? V(1.6, 1.2, 0) : V(1.1, 0.6, 0.6)), () => st.k === 3 ? 'circumduction' : `${st.verb} ${Math.round(Math.abs(st.ang))}°`, "vec red"));
    ups.push(s => {
      st = M.abductAt(s); const a = rad(st.ang);
      R.reset(); trail.begin();
      if (st.k === 0) R.A[1].rotation.z = Math.max(0.1, a);
      if (st.k === 1) R.H[1].rotation.z = a;
      if (st.k === 2) R.N.rotation.y = a;
      if (st.k === 3) {
        R.A[1].quaternion.copy(q.setFromUnitVectors(DOWN, dirAt(a, tmp)));
        for (let i = 0; i < 48; i++) { const t = TAU * i / 48; if (t > a) break; dirAt(t, tmp2); trail.put(SH.x + 3.5 * tmp2.x, SH.y + 3.5 * tmp2.y, SH.z + 3.5 * tmp2.z, 1.2); }
      }
      trail.end();
      R.paint([['arm1', 'fore1'], ['thigh1', 'leg1', 'foot1'], ['head'], ['arm1', 'fore1']][st.k]);
    });
  }

  // ---------- pronation and supination, inversion and eversion, elevation and depression ----------
  {
    const X = ST.other;
    const R = rig(asm('otbody', root, { title: "अग्रबाहु, पैर और कंधे की मेखला की गतियाँ", sub: "प्रोनेशन और सुपिनेशन, इन्वर्शन और एवर्शन, ऊपर उठना और नीचे जाना" }), [X, 0, 0], RED);
    const piv = [R.W[1], R.F[1], R.S[1]];
    let st = M.otherAt({ c: 0 });
    labels.push(live(() => wp(piv[st.k], V()).add([V(1.2, -0.4, 1.6), V(1.4, -0.2, 0.6), V(1.4, 0.9, 0)][st.k]), () => st.k === 2 ? st.verb : `${st.verb} ${Math.round(Math.abs(st.ang))}°`, "vec red"),
      live(() => st.k === 0 ? V(X + 2.4, 6.6, 3.2) : null, () => 'palm', 'tick'));
    ups.push(s => {
      st = M.otherAt(s);
      R.reset();
      if (st.k === 0) { R.E[1].rotation.x = -Math.PI / 2; R.W[1].rotation.y = rad(st.ang); }
      if (st.k === 1) { R.H[1].rotation.x = -0.35; R.K[1].rotation.x = 0.55; R.F[1].rotation.z = rad(st.ang); }
      if (st.k === 2) for (const s2 of [-1, 1]) R.S[s2].position.y = 3.1 + st.ang;
      R.paint([['fore1'], ['foot1'], ['arm1', 'arm-1']][st.k]);
    });
  }

  // ---------- a squat, joint by joint (side view) ----------
  {
    const X = ST.squat, L1 = 1.95, L2 = 1.75, AY = 0.25;
    const R = rig(asm('sqbody', root, { title: "एक स्क्वैट", sub: "नीचे जाते समय कूल्हे और घुटने का फ़्लेक्शन और टखने का डॉर्सिफ़्लेक्शन; ऊपर आते समय उलटा" }), [X, 0, 0], RED, -Math.PI / 2);
    const jg = asm('joints', root, { title: "तीन जोड़", sub: `सबसे नीचे: कूल्हे का फ़्लेक्शन ${M.SQ.hip}°, घुटने का ${M.SQ.knee}°, टखने का डॉर्सिफ़्लेक्शन ${M.SQ.ankle}° (उदाहरण)` });
    const piv = [R.H[1], R.K[1], R.F[1]];
    const dots = piv.map((_, i) => free(ball(jg, 0.24, [X, 0, 0], { pal: 'red', tone: 'hi', name: ["कूल्हा", "घुटना", "टखना"][i] })));
    let st = M.squatAt({ c: 0 });
    labels.push(...['hip', 'knee', 'ankle'].map((j, i) => live(() => dots[i].position.clone().add(V(i === 0 ? 1.4 : -1.4, 0.3, 0)), () => `${j} ${Math.round(st[j])}°`, "vec red")),
      live(() => V(X, 10.2, 0), () => st.down ? "नीचे: फ़्लेक्शन (टखने पर डॉर्सिफ़्लेक्शन)" : "ऊपर: एक्सटेंशन (टखने पर प्लांटर फ़्लेक्शन)", 'board'));
    ups.push(s => {
      st = M.squatAt(s);
      const a = rad(st.ankle), k = rad(st.knee), h = rad(st.hip), th = a - k;
      R.reset();
      R.P.position.set(0, AY + L2 * Math.cos(a) + L1 * Math.cos(th), L2 * Math.sin(a) + L1 * Math.sin(th));
      R.T.rotation.x = th + h;
      for (const s2 of [-1, 1]) { R.H[s2].rotation.x = th; R.K[s2].rotation.x = k; R.F[s2].rotation.x = -a; R.A[s2].rotation.set(-rad(80) * st.d - (th + h), 0, 0.1 * s2); }
      piv.forEach((p, i) => wp(p, dots[i].position));
      R.paint(['thigh1', 'leg1', 'thigh-1', 'leg-1']);
    });
  }

  // ---------- HL: anthropometry, five statures from one distribution ----------
  {
    const X = ST.anthro, k = 8.92 / M.STAT.mean, lists = [];
    M.PCTS.forEach((p, i) => {
      const g = asm(`p${p}`, root, { title: `${p}वाँ शतमक`, sub: `${M.f(M.statureAt(p))} cm: इस जनसंख्या के ${p}% लोग इससे छोटे हैं` });
      const P = person(g, { pos: [X - 8 + 4 * i, 0, 0] }); P.group.scale.setScalar(M.statureAt(p) / M.STAT.mean);
      lists.push(meshes(g));
    });
    const light = lighter(lists, RED);
    const lo = M.statureAt(5) * k, hi = M.statureAt(95) * k;
    const rg = asm('range', root, { title: "डिज़ाइन परास", sub: "5वें से 95वें शतमक तक: 90% उपयोगकर्ता अनुकूल बैठते हैं" });
    slab(rg, 21, hi - lo, 0.05, [X, (lo + hi) / 2, -1.4], { mat: fader('blue', 0.18), name: "डिज़ाइन परास", r: 0.01 });
    for (const y of [lo, hi]) setRod(rod(rg, { pal: 'blue', r: 0.04, name: y === lo ? "5वाँ प्रतिशतक" : "95वाँ प्रतिशतक" }), V(X - 10.5, y, -1.35), V(X + 10.5, y, -1.35));
    const rl = asm('ruler', root, { title: "कद", sub: "खड़े होने की ऊँचाई, cm में" });
    stick(rl, V(X - 11.5, 0, 0), V(X - 11.5, 200 * k, 0), 0.06, { pal: 'dark', name: "पैमाना" });
    const TK = [0, 50, 100, 150, 200];
    TK.forEach(c => stick(rl, V(X - 11.5, c * k, 0), V(X - 11, c * k, 0), 0.04, { pal: 'dark', name: `${c} cm` }));
    let n = 0;
    labels.push(...TK.map(c => mark(`${c}`, () => V(X - 12.3, c * k, 0), 'tick')), mark('cm', () => V(X - 11.5, 200 * k + 0.7, 0), 'tick'),
      ...M.PCTS.map((p, i) => mark(`${p}th`, () => V(X - 8 + 4 * i, -0.6, 0.6), 'tick')),
      live(() => V(X - 8 + 4 * n, M.statureAt(M.PCTS[n]) * k + 0.7, 0), () => `${M.f(M.statureAt(M.PCTS[n]))} cm`, "vec red"),
      mark("डिज़ाइन परास: 5वें से 95वें प्रतिशतक तक", () => V(X - 3, hi + 1.7, -1.4), "vec blue"));
    ups.push(s => { n = M.cycle(s, 'anthro', M.PCTS.length).k; light(n); });
  }

  // ---------- the three classes of lever ----------
  {
    const X = ST.classes;
    const LV = [{ F: -0.5, L: 4.5, E: -4.5, up: false }, { F: -4.5, L: 0, E: 4.5, up: true }, { F: -4.5, L: 4.5, E: -1.5, up: true }];
    const beams = [], pivots = [];
    M.CLASSES.forEach((c, i) => {
      const y0 = 11.5 - 5.6 * i, v = LV[i];
      const g = asm(c.key, root, { title: `${c.name} उत्तोलक`, sub: `${c.order}; शरीर में: ${c.body}` });
      part(g, new THREE.ConeGeometry(0.6, 1.0, 3), { pal: 'dark', name: "आधार-बिंदु", pos: [X + v.F, y0 - 0.65, 0] });
      const pv = grp(g, [X + v.F, y0, 0]); pivots.push(pv);
      const beam = slab(pv, 10.4, 0.3, 1, [-v.F, 0, 0], { name: "उत्तोलक (एक दृढ़ छड़)" }); beams.push([beam]);
      slab(pv, 1, 1, 1, [v.L - v.F, 0.65, 0], { pal: 'blue', tone: 'mid', name: "भार" });
      setArrow(big(pv, 'blue', "भार (प्रतिरोध)"), V(v.L - v.F, 2.9, 0), V(0, -1.6, 0));
      setArrow(big(pv, 'red', "प्रयास (पेशी बल)"), V(v.E - v.F, v.up ? -2.1 : 2.1, 0), V(0, v.up ? 1.85 : -1.85, 0));
      labels.push(mark(c.name.toLowerCase(), () => V(X - 9, y0 + 0.2, 0), 'board'),
        mark('fulcrum', () => V(X + v.F, y0 - 1.6, 0.6), 'tick'), mark('load', () => V(X + v.L + 1.0, y0 + 0.8, 0), "vec blue"),
        mark('effort', () => V(X + v.E + 1.1, y0 + (v.up ? -1.6 : 1.6), 0), "vec red"));
    });
    const light = lighter(beams, RED);
    ups.push(s => { const c = M.cycle(s, 'classes', 3); light(c.k); pivots.forEach((p, i) => { p.rotation.z = i === c.k ? 0.07 * Math.sin(TAU * 2 * c.u) : 0; }); });
  }

  // ---------- mechanical advantage: a sliding fulcrum ----------
  {
    const X = ST.ma, Y = 1.2, sc = 0.015, x0 = X - M.BEAM.len / 2, x1 = X + M.BEAM.len / 2;
    const bg = asm('beam', root, { title: "उत्तोलक और उसका भार", sub: `एक ${M.BEAM.len * M.BEAM.cm} cm की छड़ जिसके एक सिरे पर ${M.BEAM.load} N का भार है` });
    slab(bg, M.BEAM.len + 0.6, 0.3, 1, [X, Y, 0], { name: "उत्तोलक" });
    slab(bg, 0.9, 0.9, 0.9, [x0, Y + 0.6, 0], { pal: 'blue', name: "भार" });
    const fg = asm('fulcrum', root, { title: "आलंब", sub: "छड़ पर सरकता है: भुजाएँ बदलती हैं, और उनके साथ आवश्यक प्रयास" });
    const fu = free(part(fg, new THREE.ConeGeometry(0.6, 1.0, 3), { pal: 'dark', name: "आधार-बिंदु" }));
    const ag = asm('forces', root, { title: "प्रयास और भार", sub: "प्रयास × प्रयास भुजा = भार × भार भुजा" });
    setArrow(big(ag, 'blue', `भार, ${M.BEAM.load} N`), V(x0, Y + 1.05 + M.BEAM.load * sc + 0.1, 0), V(0, -M.BEAM.load * sc, 0));
    const ef = big(ag, 'red', "आयास");
    const mg = asm('arms', root, { title: "प्रयास भुजा और भार भुजा", sub: "हर एक आलंब से उस बिंदु तक मापी गई जहाँ उसका बल लगता है" });
    const la = free(rod(mg, { pal: 'blue', r: 0.06, name: "भार भुजा" })), ea = free(rod(mg, { pal: 'red', r: 0.06, name: "प्रयास भुजा" }));
    let fx = 2;
    labels.push(mark(`${M.BEAM.load} N`, () => V(x0 - 1.2, Y + 2.4, 0), "vec blue"),
      live(() => V(x1 + 1.2, Y + 0.6 + 0.5 * M.effortAt(fx) * sc, 0), () => `${M.f(M.effortAt(fx))} N`, "vec red"),
      live(() => V(x0 + fx / 2, Y - 1.5, 0), () => `${M.f(fx * M.BEAM.cm)} cm`, "vec blue"),
      live(() => V(x0 + (fx + M.BEAM.len) / 2, Y - 1.5, 0), () => `${M.f((M.BEAM.len - fx) * M.BEAM.cm)} cm`, "vec red"),
      live(() => V(X, 10.2, 0), () => `MA = ${M.f((M.BEAM.len - fx) * M.BEAM.cm)} ÷ ${M.f(fx * M.BEAM.cm)} = ${M.f(M.maAt(fx), 2)}`, 'board'));
    ups.push(s => {
      fx = M.fulcrumAt(M.U(s, 'ma'));
      fu.position.set(x0 + fx, Y - 0.65, 0);
      const e = M.effortAt(fx) * sc;
      setArrow(ef, V(x1, Y + 0.2 + e, 0), V(0, -e, 0));
      setRod(la, V(x0, Y - 0.9, 0.3), V(x0 + fx, Y - 0.9, 0.3)); setRod(ea, V(x0 + fx, Y - 0.9, 0.3), V(x1, Y - 0.9, 0.3));
    });
  }

  // ---------- first class: the head nodding on the atlas (hypothetical sizes, drawn to scale) ----------
  {
    const X = ST.neck, k = 0.4, sc = 0.06, J = V(X, 3, 0), N = M.NECK;
    const sk = asm('skull', root, { title: "सिर (भार)", sub: `लगभग ${N.kg} kg, उसका भार जोड़ से ${N.load} cm सामने लगता है (काल्पनिक)` });
    const pv = grp(sk, J.toArray());
    ball(pv, 3.1, [N.load * k, 2.7, 0], { name: "सिर", mat: fader('paper', 0.55) });
    ball(pv, 0.45, [N.load * k + 3.0, 2.3, 0], { name: "नाक", mat: fader('paper', 0.55) });
    ball(pv, 0.22, [N.load * k, 2.7, 0], { pal: 'blue', tone: 'hi', name: "सिर का द्रव्यमान केंद्र" });
    const cv = asm('cervical', root, { title: "एटलांटो-ऑक्सिपिटल जोड़ (आलंब)", sub: "जहाँ खोपड़ी पहली कशेरुका, एटलस, पर झूलती है" });
    ball(cv, 0.4, J.toArray(), { pal: 'dark', name: "एटलांटो-ऑक्सिपिटल जोड़" });
    stick(cv, V(X + 0.2, -3.2, 0), V(X, 2.6, 0), 0.5, { pal: 'paper', name: "ग्रीवा कशेरुक दंड" });
    slab(cv, 7, 1.6, 3, [X - 0.4, -4, 0], { name: "कंधे" });
    const eg = asm('extensors', root, { title: "गर्दन के प्रसारक (प्रयास)", sub: `वे खोपड़ी के पिछले भाग को नीचे खींचते हैं, जोड़ से ${N.effort} cm पीछे` });
    const mu = free(part(eg, cyl(0.45, 1, 16, 0.3), { pal: 'red', name: "गर्दन की प्रसारक पेशियाँ" }));
    const fg = asm('neckforces', root, { title: "प्रयास और भार", sub: `${M.f(M.NECK_E, 1)} N का प्रयास सिर के ${M.f(M.NECK_W)} N भार को संतुलित करता है` });
    const ef = big(fg, 'red', "आयास"), ld = big(fg, 'blue', "भार");
    const mg = asm('neckarms', root, { title: "उत्तोलक भुजाएँ", sub: `प्रयास भुजा ${N.effort} cm, भार भुजा ${N.load} cm: MA ${M.NECK_MA}` });
    setRod(rod(mg, { pal: 'red', r: 0.06, name: "प्रयास भुजा" }), V(X - N.effort * k, J.y - 1.4, 1.4), V(X, J.y - 1.4, 1.4));
    setRod(rod(mg, { pal: 'blue', r: 0.06, name: "भार भुजा" }), V(X, J.y - 1.4, 1.4), V(X + N.load * k, J.y - 1.4, 1.4));
    const Bl = V(-N.effort * k, 0.6, 0), Cl = V(N.load * k, 2.7, 0), Bw = V(), Cw = V();
    labels.push(mark('fulcrum', () => V(X + 1.6, J.y - 0.8, 1), 'tick'), mark(`${N.effort} cm`, () => V(X - N.effort * k / 2, J.y - 2.1, 1.4), "vec red"), mark(`${N.load} cm`, () => V(X + 0.9, J.y - 2.1, 1.4), "vec blue"),
      live(() => Bw.clone().add(V(-1.6, -0.6 - M.NECK_E * sc, 0)), () => `आयास ${M.f(M.NECK_E, 1)} N`, "vec red"),
      live(() => Cw.clone().add(V(1.6, -M.NECK_W * sc, 0)), () => `भार ${M.f(M.NECK_W)} N`, "vec blue"));
    ups.push(s => {
      pv.rotation.z = 0.1 * Math.sin(TAU * M.U(s, 'neck'));
      Bw.copy(Bl).applyEuler(pv.rotation).add(J); Cw.copy(Cl).applyEuler(pv.rotation).add(J);
      setStick(mu, V(X - 2.3, -3.2, 0), Bw);
      setArrow(ef, Bw.clone(), V(0, -M.NECK_E * sc, 0)); setArrow(ld, Cw.clone(), V(0, -M.NECK_W * sc, 0));
    });
  }

  // ---------- second class: a calf raise (hypothetical sizes, drawn to scale) ----------
  {
    const X = ST.calf, k = 0.4, sc = 0.008, C = M.CALF, B = V(X + 3, 0, 0);
    slab(root, 18, 0.2, 5, [X, -0.1, 0], { pal: 'base', name: "फ़र्श" });
    const fg = asm('calffoot', root, { title: "पैर (उत्तोलक)", sub: `पैर के अगले गोले पर घूमता है; शरीर का भार टखने से होकर लगता है, जो उससे ${C.load} cm पीछे है` });
    const pv = grp(fg, B.toArray());
    slab(pv, 7.6, 1.1, 2.2, [-3.6, 0.55, 0], { name: "पाया", r: 0.4 });
    slab(fg, 2.4, 0.6, 2.2, [B.x + 1.2, 0.3, 0], { name: "पैर की उँगलियाँ", r: 0.25 });
    ball(fg, 0.32, [B.x, 0.3, 1.2], { pal: 'dark', name: "पैर का अगला उभार (आलंब)" });
    const sh = free(part(fg, cyl(0.6, 1, 16), { name: "टिबिया और फ़िबुला" }));
    const mg = asm('calfmuscle', root, { title: "गैस्ट्रोक्नेमियस और सोलियस (प्रयास)", sub: `एकिलीज़ कंडरा के सहारे एड़ी को ऊपर खींचती हैं, पैर के अगले गोले से ${C.effort} cm पीछे` });
    const mu = free(part(mg, cyl(0.28, 1, 16, 0.85), { pal: 'red', name: "पिंडली की पेशियाँ और एकिलीज़ कंडरा" }));
    const ff = asm('calfforces', root, { title: "प्रयास और भार", sub: `${M.f(M.CALF_E)} N का प्रयास शरीर के ${M.f(M.CALF_W)} N भार को उठाता है` });
    const ef = big(ff, 'red', "आयास"), ld = big(ff, 'blue', "भार");
    const ag = asm('calfarms', root, { title: "उत्तोलक भुजाएँ", sub: `प्रयास भुजा ${C.effort} cm, भार भुजा ${C.load} cm: MA ${M.f(M.CALF_MA, 2)}` });
    setRod(rod(ag, { pal: 'blue', r: 0.06, name: "भार भुजा" }), V(B.x - C.load * k, -0.9, 1.4), V(B.x, -0.9, 1.4));
    setRod(rod(ag, { pal: 'red', r: 0.06, name: "प्रयास भुजा" }), V(B.x - C.effort * k, -1.7, 1.4), V(B.x, -1.7, 1.4));
    const Al = V(-C.load * k, 1.4, 0), Hl = V(-C.effort * k, 0.7, 0), Aw = V(), Hw = V();
    labels.push(mark('fulcrum', () => V(B.x + 1.0, 1.4, 1.2), 'tick'), mark(`${C.load} cm`, () => V(B.x - C.load * k / 2, -1.25, 1.4), "vec blue"), mark(`${C.effort} cm`, () => V(B.x - C.effort * k / 2, -2.1, 1.4), "vec red"),
      live(() => Hw.clone().add(V(-1.8, 2.2, 0)), () => `आयास ${M.f(M.CALF_E)} N`, "vec red"),
      live(() => Aw.clone().add(V(1.9, 3.6, 0)), () => `भार ${M.f(M.CALF_W)} N`, "vec blue"));
    ups.push(s => {
      pv.rotation.z = -rad(22) * M.swing(M.U(s, 'calf'));
      Aw.copy(Al).applyEuler(pv.rotation).add(B); Hw.copy(Hl).applyEuler(pv.rotation).add(B);
      setStick(sh, Aw, Aw.clone().add(V(0, 8.5, 0)));
      setStick(mu, Hw, V(Aw.x - 0.9, Aw.y + 6.8, 0));
      setArrow(ef, Hw.clone().add(V(-0.5, 0, 0)), V(0, M.CALF_E * sc, 0)); setArrow(ld, Aw.clone().add(V(0.9, M.CALF_W * sc, 0)), V(0, -M.CALF_W * sc, 0));
    });
  }

  // ---------- third class: a biceps curl (hypothetical sizes, drawn to scale) ----------
  {
    const X = ST.curl, k = 0.3, sc = 0.01, C = M.CURL, O = V(X - 3, 7.5, 0);
    const ug = asm('upperarm', root, { title: "ऊपरी बाँह और कोहनी (आलंब)", sub: "कोहनी वह कब्ज़ा है जिसके चारों ओर अग्रबाहु घूमती है" });
    stick(ug, O, V(O.x, O.y + 9, 0), 0.75, { r2: 0.9, name: "ऊपरी बाँह" });
    ball(ug, 0.5, O.toArray(), { pal: 'dark', name: "कोहनी का जोड़" });
    const fa = asm('forearm', root, { title: "अग्रबाहु (उत्तोलक)", sub: `कोहनी से हाथ में रखे वज़न तक ${C.load} cm` });
    const pv = grp(fa, O.toArray());
    stick(pv, V(0, 0, 0), V(0, -9.6, 0), 0.5, { r2: 0.35, name: "अग्रभुजा" });
    ball(pv, 0.75, [0, -C.load * k, 0], { name: "सुई" });
    const dg = asm('dumbbell', root, { title: `एक ${C.kg} kg का डंबल (भार)`, sub: `भार ${M.f(M.CURL_W, 1)} N, कोहनी से ${C.load} cm पर लगता है` });
    const pv2 = grp(dg, O.toArray());
    part(pv2, cyl(0.18, 2.4, 16), { pal: 'blue', name: "हैंडल", pos: [0, -C.load * k, 0], rot: [Math.PI / 2, 0, 0] });
    for (const z of [-1.2, 1.2]) part(pv2, cyl(0.85, 0.35, 24), { pal: 'blue', name: "प्लेट", pos: [0, -C.load * k, z], rot: [Math.PI / 2, 0, 0] });
    const bg = asm('biceps', root, { title: "बाइसेप्स ब्रैकाई (प्रयास)", sub: `रेडियस पर कोहनी से ${C.effort} cm पर जुड़ता है` });
    const mu = free(part(bg, cyl(0.3, 1, 16, 0.9), { pal: 'red', name: "द्विशिरस्क पेशी (बाइसेप्स ब्रैकाई)" }));
    const ff = asm('curlforces', root, { title: "प्रयास और भार", sub: `${M.f(M.CURL_E)} N का प्रयास अग्रबाहु क्षैतिज रखकर ${M.f(M.CURL_W, 1)} N को थामता है` });
    const ef = big(ff, 'red', "आयास"), ld = big(ff, 'blue', "भार");
    const pg = asm('paths', root, { title: "प्रत्येक बिंदु कितनी दूर जाता है", sub: `हाथ उसी समय में बाइसेप्स के जुड़ाव से ${M.f(M.CURL_SPEED, 2)} गुना अधिक दूरी चलता है` });
    const arc = r => Array.from({ length: 41 }, (_, i) => { const a = rad(M.CURL_ANG[0] + (M.CURL_ANG[1] - M.CURL_ANG[0]) * i / 40); return V(O.x + r * Math.sin(a), O.y - r * Math.cos(a), -1.4); });
    tube(pg, arc(C.load * k), 0.07, { pal: 'blue', name: "हाथ का पथ" });
    tube(pg, arc(C.effort * k), 0.07, { pal: 'red', name: "जुड़ाव-बिंदु का पथ" });
    const Iw = V(), Hw = V(), top = V(O.x + 0.9, O.y + 7.8, 0);
    let ang = 90;
    labels.push(mark('fulcrum', () => V(O.x - 1.6, O.y - 0.4, 0), 'tick'),
      live(() => V(O.x - 2.2, O.y + 1.4, 0), () => `कोहनी ${Math.round(ang)}°`, 'board'),
      live(() => Hw.clone().add(V(1.4, -1.6, 0)), () => `भार ${M.f(M.CURL_W, 1)} N`, "vec blue"),
      live(() => Iw.clone().add(V(1.6, 3.2, 0)), () => `आयास ${M.f(M.CURL_E)} N`, "vec red"));
    ups.push(s => {
      ang = M.curlAt(M.U(s, 'curl')); const a = rad(ang), d = V(Math.sin(a), -Math.cos(a), 0);
      pv.rotation.z = a; pv2.rotation.z = a;
      Iw.copy(O).addScaledVector(d, C.effort * k); Hw.copy(O).addScaledVector(d, C.load * k);
      setStick(mu, Iw, top);
      setArrow(ef, Iw.clone().add(V(-0.9, 0, 0)), top.clone().sub(Iw).normalize().multiplyScalar(M.CURL_E * sc));
      setArrow(ld, Hw.clone().add(V(0, -0.9, 0)), V(0, -M.CURL_W * sc, 0));
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
