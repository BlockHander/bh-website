// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: DNA ink; what is made (RNA, β-galactosidase, the orange coat) red; regulators that bind DNA (the
// repressor, CAP, an activator) blue; proteins that read DNA (RNA polymerase) translucent paper.
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { mark, card, ball, grow, glass, rod, setRod, strand, tile } from '../gen.js';
import * as M from './model.js';

export const ST = { lac: 0, mero: 20, cap: 40, trp: 60, enh: 80, xi: 100 };
const geneBox = (g, pal, w, name, at) => part(g, box(w, 0.42, 0.22, 0.03), { pal, tone: 'mid', name, pos: at });
const blob = (g, pal, s, name, mat) => { const m = ball(g, pal, 1, name, 'mid', mat); m.scale.set(...s); m.userData.s = s; return m; };
const scaleBy = (m, k) => { const [a, b, c] = m.userData.s; m.scale.set(a * k + 1e-4, b * k + 1e-4, c * k + 1e-4); m.visible = k > 0.01; };

// an operon drawn along x at height y: lacI, promoter, operator and the three genes; returns where each part sits
function operon(g, X, y, { oc = false, z = '+', name = '' } = {}) {
  const at = { I: X - 4.2, P: X - 2.75, O: X - 2.05, Z: X - 0.6, Y: X + 1.25, A: X + 2.75 };
  const d = rod(g, { r: 0.05, pal: 'ink', name: `ADN${name}` }); setRod(d, V(X - 5.1, y, 0), V(X + 3.6, y, 0)); d.userData.home = d.position.clone();
  geneBox(g, 'paper', 1.1, `lacI${name}: fabrica el represor`, [at.I, y, 0]);
  geneBox(g, 'dark', 0.55, `Promotor${name}`, [at.P, y, 0]);
  geneBox(g, oc ? 'red' : 'ink', 0.5, oc ? `Operador Oᶜ${name}: no puede unir el represor` : `Operador${name}`, [at.O, y, 0]);
  geneBox(g, z === '+' ? 'paper' : 'dark', 1.9, z === '+' ? `lacZ${name}` : `lacZ⁻${name}: un gen de β-galactosidasa dañado`, [at.Z, y, 0]);
  geneBox(g, 'paper', 1.2, `lacY${name}`, [at.Y, y, 0]);
  geneBox(g, 'paper', 1.2, `lacA${name}`, [at.A, y, 0]);
  return at;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 5.1: the lac operon switching on and off ----------
  {
    const X = ST.lac, Y = -0.4;
    card(root, [X - 0.6, 0.4], [10, 5.8]);
    const go = asm('lacDNA', root, { title: "El operón lac", sub: "lacI, luego promotor, operador, lacZ, lacY, lacA" });
    const at = operon(go, X, Y);
    const gr = asm('repressor', root, { title: "El represor Lac", sub: "sobre el operador, bloquea la polimerasa; la alolactosa lo separa" });
    const rep = blob(gr, 'blue', [0.42, 0.34, 0.3], "Represor Lac (tetrámero)");
    const gl = asm('lactose', root, { title: "Lactosa y alolactosa", sub: "el inductor se une al represor y cambia su forma" });
    const sug = Array.from({ length: 10 }, (_, k) => ({ m: ball(gl, 'paper', 0.12, "Alolactosa (inductor)"), a: k * 2.39, r: 0.9 + (k % 3) * 0.5 }));
    const gp = asm('rnapLac', root, { title: "ARN polimerasa", sub: "transcribe lacZYA como un solo ARNm" });
    const pol = blob(gp, 'paper', [0.55, 0.45, 0.45], "ARN polimerasa", glass('paper', 0.5));
    const mrna = strand(gp, 60, 0.06, 'red', "ARNm de lacZYA (policistrónico)");
    labels.push(...[['lacI', 'I'], ['P', 'P'], ['O', 'O'], ['lacZ', 'Z'], ['lacY', 'Y'], ['lacA', 'A']].map(([t, k]) => mark(t.length > 1 ? `<i>${t}</i>` : t, () => V(at[k], Y - 0.55, 0), 'tick')),
      { ...mark('', () => V(X - 0.6, 2.75, 0), 'board'), text: () => { const s = M.lacState(st0); return s.lactose > 0.5 ? (s.tx ? "hay lactosa: se transcribe lacZYA" : "lactosa presente") : "sin lactosa: reprimido"; } });
    let st0 = 0;
    ups.push(st => {
      st0 = st.c; const S = M.lacState(st.c);
      // the repressor sits on O, lifts up when induced
      rep.position.set(at.O, Y + 0.45 + 1.3 * S.off, 0.05); rep.rotation.z = 0.6 * S.off;
      sug.forEach((q, k) => { q.m.position.set(at.O + 0.4 + q.r * Math.cos(q.a + 0.3 * st.c), Y + 2.0 + 0.45 * Math.sin(q.a + 0.3 * st.c), 0.1); grow(q.m, S.lactose); });
      const t = M.smooth(...M.LAC.tx, S.u), on = S.tx;
      const px = at.P + (at.A + 0.6 - at.P) * t;
      pol.position.set(px, Y, 0); scaleBy(pol, on ? 1 : M.smooth(M.LAC.release, M.LAC.tx[0], S.u) * (S.u < M.LAC.tx[1] ? 1 : 0));
      const len = Math.max(0, px - at.P - 0.4);
      mrna.visible = on && len > 0.05;
      mrna.set((s, p) => p.set(px - 0.3 - s * len, Y - 0.6 - 0.25 * Math.sin(s * 9 + st.c), 0.1));
    });
  }

  // ---------- 5.2 a partial diploid: Iᐩ Oᶜ Z⁻ / F′ Iᐩ Oᐩ Zᐩ ----------
  {
    const X = ST.mero, Y1 = 1.1, Y2 = -1.3;
    card(root, [X - 0.6, 0], [10.2, 6.6]);
    const gc = asm('chromo', root, { title: "La copia del cromosoma", sub: "I⁺ Oᶜ Z⁻: su operador ignora al represor, pero su lacZ está dañado" });
    const gf = asm('fprime', root, { title: "La copia del plásmido F′", sub: "I⁺ O⁺ Z⁺: normal" });
    const a1 = operon(gc, X, Y1, { oc: true, z: '-', name: " (cromosoma)" }), a2 = operon(gf, X, Y2, { name: " (F′)" });
    const gr = asm('meroRep', root, { title: "Represores", sub: "fabricados por cualquier lacI, se difunden: trans" });
    const reps = [0, 1, 2].map(k => blob(gr, 'blue', [0.36, 0.28, 0.26], "Represor lac"));
    const gz = asm('enzyme', root, { title: "Lo que fabrica cada lacZ", sub: "β-galactosidasa (rojo) de Z⁺; proteína inactiva (gris) de Z⁻" });
    const prods = [0, 1].map(k => Array.from({ length: 5 }, () => ball(gz, k ? 'red' : 'dark', 0.13, k ? 'β-galactosidase' : "Proteína lacZ⁻ inactiva")));
    let ind = false;
    labels.push(mark('chromosome', () => V(X - 5.4, Y1 + 0.55, 0), 'tick'), mark('F′', () => V(X - 5.4, Y2 + 0.55, 0), 'tick'),
      mark("<i>O</i><sup>c</sup>", () => V(a1.O, Y1 - 0.55, 0), 'tick'), mark("<i>Z</i><sup>−</sup>", () => V(a1.Z, Y1 - 0.55, 0), 'tick'),
      mark("<i>O</i><sup>+</sup>", () => V(a2.O, Y2 - 0.55, 0), 'tick'), mark("<i>Z</i><sup>+</sup>", () => V(a2.Z, Y2 - 0.55, 0), 'tick'),
      { ...mark('', () => V(X - 0.6, 2.8, 0), 'board'), text: () => `${ind ? "con inductor añadido" : "sin inductor"}: β-galactosidasa ${M.betaGal(M.parse(M.FIG_MERO), ind) ? 'made' : 'none'}` });
    ups.push(st => {
      ind = M.induced(st.c); const u = M.phase(st.c, M.MERO_RUN), h = (u * 2) % 1, ls = M.loopScale(u);
      // without inducer one repressor sits on the F′ operator, the others wander; with inducer all wander
      reps.forEach((r, k) => {
        const wx = X - 1 + 2.6 * Math.cos(st.c * 0.5 + k * 2.1), wy = 0 + 0.5 * Math.sin(st.c * 0.7 + k * 1.3);
        if (k === 0 && !ind) r.position.set(a2.O, Y2 + 0.42, 0.05); else r.position.set(wx, wy, 0.1);
      });
      // products: from the chromosome's Z⁻ always (its operator is free); from the F′'s Z⁺ only when induced
      const grow1 = M.smooth(0.1, 0.8, h) * ls;
      prods.forEach((list, k) => list.forEach((b, i) => {
        const on = k === 0 ? true : ind, y = k ? Y2 : Y1, n = Math.floor(grow1 * 5);
        b.visible = on && i < n; b.position.set(a1.Z - 0.6 + i * 0.32, y + 0.55 + 0.12 * Math.sin(st.c + i), 0.12);
      }));
    });
  }

  // ---------- 5.3 catabolite repression: four conditions, four levels ----------
  {
    const X = ST.cap;
    card(root, [X, 0], [9.6, 6.6]);
    const B = graphBoard(root, { at: [X - 3.6, -2.2, 0], x: [0, 4], y: [0, 8], unit: [1.8, 0.5], grid: [0, 2], ticks: [1, 8] });
    const gb = asm('capBars', root, { title: "transcripción de lacZYA", sub: "alta solo con lactosa presente y glucosa ausente" });
    const bsLow = bars(B, gb, 4, { pal: 'blue', name: "Transcripción" }), bsHigh = bars(B, gb, 1, { pal: 'red', name: "Transcripción, con CAP–cAMP unido" });
    const gs = asm('signals', root, { title: "Las dos señales", sub: "lactosa (mediante el represor), glucosa (mediante cAMP y CAP)" });
    M.CONDS.forEach((c, k) => {
      const x = B.P(k + 0.5, 0).x;
      if (c.glucose) { const m = ball(gs, 'paper', 0.16, "Glucosa"); m.position.set(x - 0.3, 2.25, 0.05); m.userData.home = m.position.clone(); }
      if (c.lactose) { const m = ball(gs, 'dark', 0.16, "Lactosa"); m.position.set(x + 0.3, 2.25, 0.05); m.userData.home = m.position.clone(); }
      if (c.cAMP === 'high') { const m = blob(gs, 'blue', [0.22, 0.16, 0.16], 'CAP–cAMP'); m.position.set(x, 1.65, 0.05); m.userData.home = m.position.clone(); }
    });
    labels.push(...M.CONDS.map((c, k) => mark(`glucosa ${c.glucose ? '+' : '−'}<br>lactosa ${c.lactose ? '+' : '−'}`, () => B.P(k + 0.5, -0.9), 'tick')),
      ...M.CONDS.map((c, k) => mark(c.level === 0 ? 'off' : c.level < 4 ? 'low' : 'high', () => B.P(k + 0.5, c.level + 0.6), 'tick')),
      mark("glucosa · lactosa", () => V(X - 2.6, 2.75, 0), 'tick'), mark("cAMP alto: CAP unido", () => V(X + 2.6, 1.15, 0), 'tick'));
    ups.push(st => {
      const g = M.capGrow(st.c);
      bsLow.set(M.CONDS.map((c, k) => c.level > 0 && c.level < 4 ? [k + 0.2, k + 0.8, c.level * g] : null));
      bsHigh.set([[3.2, 3.8, M.CONDS[3].level * g]]);
    });
  }

  // ---------- 5.4 attenuation: the leader RNA folds one way or the other ----------
  {
    const X = ST.trp, Y = -0.6, L = 1.4, x0 = X - 3.6;
    card(root, [X, 0.4], [9.6, 6.2]);
    const gl = asm('leader', root, { title: "El ARN líder", sub: "regiones 1, 2, 3, 4: la 2 se aparea con la 3, o la 3 con la 4" });
    const PAL = ['ink', 'blue', 'red', 'dark'];
    const seg = PAL.map((p, k) => rod(gl, { r: 0.09, pal: p, name: `Región ${k + 1}${k === 0 ? " (dos codones Trp)" : k === 3 ? " (con la 3, el terminador)" : ''}` }));
    const tail = strand(gl, 30, 0.05, 'red', "El resto del ARNm (trpE …)");
    const gr = asm('trpRibo', root, { title: "El ribosoma", sub: "traduciendo el péptido líder, de 14 aminoácidos con Trp en 10 y 11" });
    const rib = blob(gr, 'paper', [0.55, 0.45, 0.45], "Ribosoma", glass('paper', 0.55));
    const gp = asm('trpPol', root, { title: "ARN polimerasa", sub: "justo adelante, fabricando el líder" });
    const pol = blob(gp, 'paper', [0.45, 0.38, 0.38], "ARN polimerasa", glass('paper', 0.45));
    let S = M.trpState(0);
    labels.push(...[1, 2, 3, 4].map(k => ({ ...mark(`${k}`, () => null, 'tick'), at: () => { const m = seg[k - 1]; return m.visible ? m.position.clone().add(V(0, -0.35, 0)) : null; } })),
      { ...mark('', () => V(X, 2.75, 0), 'board'), text: () => S.mode === 'high' ? "abundante triptófano: terminador 3:4" : "poco triptófano: el ribosoma se detiene, se forma 2:3" },
      { ...mark('', () => V(X + 2.6, -2.2, 0)), text: () => S.h34 > 0.5 ? "la transcripción se detiene" : S.h23 > 0.5 ? "continúa hacia <i>trpE</i>" : '' });
    // each region flat along the line, or standing up as half of a hairpin stem
    const flat = k => [V(x0 + k * L, Y, 0), V(x0 + (k + 1) * L - 0.1, Y, 0)];
    const stem = (k, side, base) => [V(base + side * 0.14, Y, 0), V(base + side * 0.14, Y + L - 0.1, 0)];
    const A = V(), B = V(), tmp = V();
    ups.push(st => {
      S = M.trpState(st.c);
      const fold23 = S.h23, fold34 = S.h34;
      seg.forEach((m, k) => {
        let [a, b] = flat(k);
        // 2:3 hairpin stands between regions 2 and 3; 3:4 between 3 and 4
        if (fold23 > 0 && (k === 1 || k === 2)) { const base = x0 + 2 * L - 0.05, [c, d] = k === 1 ? stem(1, -1, base) : stem(2, 1, base); a = a.clone().lerp(k === 1 ? c : d, fold23); b = b.clone().lerp(k === 1 ? d : c, fold23); }
        if (fold34 > 0 && (k === 2 || k === 3)) { const base = x0 + 3 * L - 0.05, [c, d] = k === 2 ? stem(2, -1, base) : stem(3, 1, base); a = a.clone().lerp(k === 2 ? c : d, fold34); b = b.clone().lerp(k === 2 ? d : c, fold34); }
        A.copy(a); B.copy(b); setRod(m, A, B);
      });
      const end = x0 + 4 * L, more = S.mode === 'low' ? S.rnap : Math.min(S.rnap, 0.35);
      tail.visible = more > 0.02; tail.set((t, p) => p.set(end + t * 2.0 * more, Y, 0));
      rib.position.set(x0 + S.rib * 2 * L, Y + 0.05, 0.05);
      pol.position.copy(tmp.set(end + 2.0 * more + 0.35, Y, 0)); scaleBy(pol, S.mode === 'high' && S.h34 > 0.6 ? 1 - M.smooth(0.6, 1, S.h34) : 1);
    });
  }

  // ---------- 5.5 an enhancer far upstream loops to the promoter ----------
  {
    const X = ST.enh, Y = -0.8, Ex = M.ENH.xe, Px = M.ENH.xp, Lp = Px - Ex, R = Lp / (2 * Math.PI);
    card(root, [X, 0.4], [10, 6]);
    const gd = asm('enhDNA', root, { title: "El ADN", sub: "potenciador a miles de pb río arriba; promotor con una caja TATA" });
    const dna = strand(gd, 220, 0.06, 'ink', 'DNA');
    const ga = asm('activator', root, { title: "El activador", sub: "un factor de transcripción unido al potenciador" });
    const act = blob(ga, 'blue', [0.34, 0.28, 0.26], "Activador");
    const gm = asm('machinery', root, { title: "Mediador y ARN polimerasa II", sub: "con los factores generales en el promotor" });
    const pol = blob(gm, 'paper', [0.65, 0.5, 0.5], "ARN polimerasa II y factores generales", glass('paper', 0.5));
    const med = blob(gm, 'dark', [0.35, 0.3, 0.3], "Mediador");
    const rna = strand(gm, 40, 0.06, 'red', 'mRNA');
    const P = (s, k, out) => {
      const x = -5 + 10 * s;
      if (x <= Ex) return out.set(X + x + k * Lp, Y, 0);
      if (x >= Px) return out.set(X + x, Y, 0);
      const t = (x - Ex) / Lp, cx = Px - R * Math.sin(2 * Math.PI * t), cy = R - R * Math.cos(2 * Math.PI * t);
      return out.set(X + x * (1 - k) + cx * k, Y + cy * k, 0);
    };
    let S = M.enhState(0);
    labels.push(mark('enhancer', () => V(X + Ex + S.loop * Lp, Y - 0.5, 0), 'tick'), mark('promoter', () => V(X + Px, Y - 0.5, 0), 'tick'),
      { ...mark('', () => V(X, 2.85, 0), 'board'), text: () => S.tx ? "transcripción encendida" : S.loop > 0.5 ? "con lazo: el activador encuentra la maquinaria" : S.bind > 0.5 ? "activador unido" : "gen apagado" });
    const tmp = V();
    ups.push(st => {
      S = M.enhState(st.c); const k = S.loop;
      dna.set((s, p) => P(s, k, p));
      P((Ex + 5) / 10, k, tmp); act.position.set(tmp.x, tmp.y + 0.38, 0.05); scaleBy(act, S.bind);
      pol.position.set(X + Px + 0.35, Y + 0.45, 0); med.position.set(X + Px - 0.15, Y + 0.9, 0.05);
      const t = M.smooth(...M.ENH.tx, S.u), len = 2.5 * t;
      rna.visible = S.tx && len > 0.05; rna.set((s, p) => p.set(X + Px + 0.6 + s * len, Y - 0.35 - 0.2 * Math.sin(s * 8 + st.c), 0.1));
    });
  }

  // ---------- 5.6 X inactivation: a calico's coat, patch by patch ----------
  {
    const X = ST.xi, s = 0.42, W = M.XI.cols * s, H = M.XI.rows * s, x0 = X - W / 2 - 0.9, y0 = 2.2;
    card(root, [X, 0], [10, 6.4]);
    const gs = asm('coat', root, { title: "El pelaje de una gata calicó", sub: "cada mancha es el clon de una célula embrionaria" });
    const tiles = M.PATCH.cells.map(c => { const t = tile(gs, c.orange ? 'red' : 'ink', s * 0.94, c.orange ? "Célula con el X naranja activo" : "Célula con el X negro activo"); t.position.set(x0 + (c.j + 0.5) * s, y0 - (c.i + 0.5) * s, 0); return { t, c }; });
    const gn = asm('nucleus', root, { title: "El núcleo de una célula", sub: "dos X: uno activo, uno condensado como corpúsculo de Barr" });
    const nuc = ball(gn, 'paper', 0.95, "Núcleo", 'mid', glass('paper', 0.4)); nuc.position.set(X + 3.6, 0.8, 0); nuc.userData.home = nuc.position.clone();
    part(gn, new THREE.CapsuleGeometry(0.1, 0.9, 6, 12), { pal: 'red', tone: 'hi', name: "X activo (alelo naranja)", pos: [X + 3.4, 0.85, 0.1], rot: [0, 0, 0.4] });
    const bb = ball(gn, 'ink', 0.2, "Corpúsculo de Barr: el X inactivo, condensado"); bb.position.set(X + 3.95, 0.55, 0.1); bb.userData.home = bb.position.clone();
    labels.push(mark("Corpúsculo de Barr", () => V(X + 3.95, -0.3, 0)), mark("hembra X<sup>O</sup> X<sup>o</sup>", () => V(x0 + W / 2, y0 + 0.4, 0), 'board'));
    ups.push(st => {
      const g = M.xiGrow(st.c);
      tiles.forEach(({ t, c }) => { const k = M.smooth(c.d / M.PATCH.dmax - 0.08, c.d / M.PATCH.dmax + 0.08, g * 1.1); t.visible = k > 0.01; t.scale.set(s * 0.94 * k + 1e-4, s * 0.94 * k + 1e-4, 1); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
