// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: old DNA (a template, a parent strand, ¹⁵N DNA) ink or blue; new DNA red; RNA (primers, telomerase's
// template) blue. Bases: A red, T blue, G ink, C grey. Proteins are translucent paper solids.
import * as THREE from 'three';
import { V } from '../kit.js';
import { part, cyl } from '../engine/parts.js';
import { mark, card, ball, grow, glass, rod, setRod, strand, BASE_PAL, PAIR, TAU, moving } from '../gen.js';
import * as M from './model.js';

export const ST = { helix: 0, phage: 20, ms: 40, fork: 60, ori: 80, telo: 100 };
const PUR = { A: 1, G: 1 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 3.2: the double helix, turning ----------
  {
    const X = ST.helix, seq = M.HELIX.seq, N = seq.length, rise = 0.36, Rr = 1, tw = TAU / M.HELIX.turn, off = 0.78 * Math.PI;
    card(root, [X, 0], [9.6, 5.6]);
    const g = new THREE.Group(); g.position.set(X, 0.2, 0); root.add(g);
    const x0 = -(N - 1) * rise / 2, at = (i, s) => { const a = i * tw + (s ? off : 0); return V(x0 + i * rise, Rr * Math.cos(a), Rr * Math.sin(a)); };
    const bb = asm('backbone', g, { title: "Esqueletos de azúcar y fosfato", sub: "dos cadenas, antiparalelas" });
    for (const s of [0, 1]) {
      const pts = []; for (let k = 0; k <= (N - 1) * 8; k++) { const i = k / 8, a = i * tw + (s ? off : 0); pts.push(V(x0 + i * rise, Rr * Math.cos(a), Rr * Math.sin(a))); }
      part(bb, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.08, 10), { pal: 'paper', tone: 'hi', name: s ? "Cadena 2, 3′→5′" : "Cadena 1, 5′→3′" });
    }
    const pr = asm('pairs', g, { title: "Pares de bases", sub: "A con T (2 puentes de hidrógeno), G con C (3)" });
    for (let i = 0; i < N; i++) {
      const a = at(i, 0), b = at(i, 1), b1 = seq[i], b2 = PAIR[b1], mid = a.clone().lerp(b, PUR[b1] ? 0.56 : 0.44);
      const r1 = rod(pr, { r: 0.075, pal: BASE_PAL[b1], name: b1 }), r2 = rod(pr, { r: 0.075, pal: BASE_PAL[b2], name: b2 });
      setRod(r1, a, mid.clone().lerp(a, 0.04)); setRod(r2, mid.clone().lerp(b, 0.04), b);
      r1.userData.home = r1.position.clone(); r2.userData.home = r2.position.clone();
    }
    const lab = p => { const v = V(); return () => g.localToWorld(v.copy(p)); };
    labels.push(mark('5′', lab(at(0, 0).add(V(-0.4, 0, 0)))), mark('3′', lab(at(N - 1, 0).add(V(0.4, 0, 0)))),
      mark('3′', lab(at(0, 1).add(V(-0.4, 0, 0)))), mark('5′', lab(at(N - 1, 1).add(V(0.4, 0, 0)))),
      mark(`${M.HELIX.turn} pb por vuelta · ${M.HELIX.rise} nm por pb · ${M.HELIX.diameter} nm de ancho`, () => V(X, -2.1, 0), 'board'));
    ups.push(s => { g.rotation.x = M.helixTurn(s.c); });
  }

  // ---------- 3.1 Hershey and Chase: the DNA goes in, the coat stays out ----------
  {
    const X = ST.phage;
    card(root, [X, -0.3], [9, 6.4]);
    const gc = asm('bacterium', root, { title: "La bacteria", sub: "E. coli, infectada por el fago T2" });
    const gp = asm('coat', root, { title: "Cubiertas de proteína del fago", sub: "marcadas con ³⁵S: se quedan afuera" });
    const gd = asm('phageDNA', root, { title: "ADN del fago", sub: "marcado con ³²P: entra en la célula" });
    const cell = part(gc, new THREE.CapsuleGeometry(1.25, 4.2, 8, 24), { pal: 'paper', tone: 'mid', name: "Célula de E. coli", mat: glass('paper', 0.45) });
    cell.rotation.z = Math.PI / 2; cell.position.set(X, -1.2, 0);
    const PH = [-1.9, 0, 1.9].map(dx => {
      const h = new THREE.Group(); gp.add(h);
      const head = part(h, new THREE.IcosahedronGeometry(0.5, 0), { pal: 'blue', tone: 'hi', name: "Cabeza del fago (proteína)" });
      head.position.y = 1.2;
      part(h, cyl(0.09, 0.9), { pal: 'blue', tone: 'hi', name: "Cola del fago (proteína)", pos: [0, 0.5, 0] });
      for (const s of [-1, 1]) part(h, cyl(0.03, 0.6), { pal: 'blue', tone: 'mid', name: "Fibra de la cola", pos: [s * 0.22, -0.05, 0], rot: [0, 0, s * 0.7] });
      h.position.set(X + dx, 0.15, 0); h.userData.home0 = h.position.clone();
      const dna = strand(gd, 40, 0.06, 'red', "ADN del fago");
      return { h, dna, dx };
    });
    labels.push(mark("Proteína con ³⁵S", () => V(X - 3.2, 2.3, 0)), mark("ADN con ³²P", () => V(X + 3.2, -1.1, 0)));
    ups.push(st => {
      const u = M.phase(st.c, M.PHAGE.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      const inj = M.smooth(...M.PHAGE.inject, pu), off = M.smooth(...M.PHAGE.blend, pu);
      PH.forEach(({ h, dna, dx }, k) => {
        h.position.copy(h.userData.home0).add(V(dx * 0.3 * off, 2.2 * off, 0)); h.rotation.z = 0.5 * off * (k - 1);
        h.scale.setScalar(Math.max(ls, 1e-3));
        // the DNA leaves the head down the tail and coils inside the cell
        const hx = X + dx, top = V(hx, 1.35, 0.05);
        dna.set((t, p) => {
          const along = t * (0.4 + 3.6 * inj);                         // how far along its path this point is
          if (along < 1.4) p.set(hx + 0.12 * Math.sin(t * 40), top.y - along, 0.05);
          else { const a = (along - 1.4) * 2.2 + k; p.set(hx + 0.35 * Math.cos(a) * (1 + 0.3 * k), -1.3 + 0.35 * Math.sin(a), 0.05 + 0.1 * Math.sin(a * 0.7)); }
          if (inj < 0.02) p.copy(top).add(V(0.15 * Math.cos(t * 30), 0.15 * Math.sin(t * 30) - 0.15, 0));
        });
        dna.scale.setScalar(1); dna.visible = ls > 0.02;
      });
    });
  }

  // ---------- 3.3 Meselson and Stahl: bands in a density gradient, generation by generation ----------
  {
    const X = ST.ms;
    card(root, [X, 0], [9, 6.6]);
    const gt = asm('tube', root, { title: "El gradiente de CsCl", sub: "el ADN más denso se asienta más abajo" });
    const gb = asm('bands', root, { title: "Las bandas de ADN", sub: "pesado, híbrido, ligero" });
    const tube = part(gt, cyl(0.7, 5.2, 40), { pal: 'paper', tone: 'mid', name: "Tubo de centrífuga", mat: glass('paper', 0.35) });
    tube.position.set(X - 2.2, 0, 0);
    const Y = { heavy: -1.6, hybrid: -0.2, light: 1.2 };
    const bandOf = k => { const m = moving(part(gb, cyl(0.66, 1, 40), { pal: k === 'heavy' ? 'blue' : k === 'light' ? 'red' : 'dark', tone: 'hi', name: `ADN ${k} (${M.MS.rho[k]} g/cm³)` })); m.position.set(X - 2.2, Y[k], 0); return m; };
    const B = { heavy: bandOf('heavy'), hybrid: bandOf('hybrid'), light: bandOf('light') };
    // beside the tube, a duplex for each band: its two strands, ¹⁵N blue, ¹⁴N red
    const dup = {};
    for (const [k, pals] of [['heavy', ['blue', 'blue']], ['hybrid', ['blue', 'red']], ['light', ['red', 'red']]]) {
      dup[k] = pals.map((p, j) => { const r = rod(gb, { r: 0.07, pal: p, name: p === 'blue' ? "Cadena vieja (¹⁵N)" : "Cadena nueva (¹⁴N)" }); setRod(r, V(X - 0.7, Y[k] + (j ? -0.13 : 0.13), 0), V(X + 1.1, Y[k] + (j ? -0.13 : 0.13), 0)); return r; });
    }
    let gen = 0;
    labels.push(...['heavy', 'hybrid', 'light'].map(k => mark(`${k}<br>${M.MS.rho[k]}`, () => V(X + 2.3, Y[k], 0), 'tick')),
      { ...mark('', () => V(X, 2.85, 0), 'board'), text: () => `generation ${gen}` },
      { ...mark('', () => V(X - 2.2, -2.95, 0)), text: () => { const f = M.semi(gen); return gen ? `híbrido ${Math.round(f.hybrid * 100)}% · ligero ${Math.round(f.light * 100)}%` : "todo pesado"; } });
    ups.push(st => {
      gen = M.genAt(st.c); const fr = M.semi(gen), t = (M.phase(st.c, M.MS.run) * (M.MS.gens + 1)) % 1, e = M.smooth(0, 0.25, t);
      const prev = gen ? M.semi(gen - 1) : fr;
      for (const k of ['heavy', 'hybrid', 'light']) {
        const v = prev[k] + (fr[k] - prev[k]) * e, show = v > 0.005;
        B[k].scale.set(1, Math.max(0.04 + 0.5 * v, 1e-3), 1); B[k].visible = show;
        dup[k].forEach(r => { r.visible = show; });
      }
    });
  }

  // ---------- 3.4 the replication fork: leading and lagging strands ----------
  {
    const X = ST.fork, F = M.FORK, W = (x, y, z = 0) => V(X + x, y, z);
    card(root, [X - 1.4, 0], [11.6, 5.4]);
    const gp = asm('templates', root, { title: "Las cadenas parentales", sub: "desenrolladas en la horquilla; cada una es un molde" });
    for (const sg of [1, -1]) {
      for (const [a, b] of [[[F.left, F.armY], [F.knee, F.armY]], [[F.knee, F.armY], [0, F.duY]], [[0, F.duY], [F.right, F.duY]]]) {
        const r = rod(gp, { r: 0.06, pal: 'ink', name: sg > 0 ? "Molde de la cadena líder" : "Molde de la cadena rezagada" }); setRod(r, W(a[0], sg * a[1]), W(b[0], sg * b[1])); r.userData.home = r.position.clone();
      }
    }
    const gl = asm('leading', root, { title: "La cadena líder", sub: "sintetizada de forma continua, hacia la horquilla" });
    const lead = rod(gl, { r: 0.06, pal: 'red', name: "Cadena líder (nueva)" });
    const pol1 = ball(gl, 'paper', 0.34, "ADN polimerasa III (líder)", 'mid', glass('paper', 0.5));
    const gg = asm('lagging', root, { title: "La cadena retrasada", sub: "se sintetiza alejándose de la horquilla, en fragmentos de Okazaki" });
    const gr = asm('primers', root, { title: "Cebadores de ARN", sub: "colocado por la primasa; cada fragmento empieza en uno" });
    const frags = M.FRAGS.map(() => ({ d: rod(gg, { r: 0.06, pal: 'red', name: "Fragmento de Okazaki" }), p: rod(gr, { r: 0.075, pal: 'blue', name: "Cebador de ARN" }), pol: ball(gg, 'paper', 0.3, "ADN polimerasa III (rezagada)", 'mid', glass('paper', 0.5)) }));
    const ge = asm('enzymes', root, { title: "Las otras enzimas", sub: "la helicasa abre, la topoisomerasa alivia la torsión, la ligasa sella" });
    const hel = part(ge, new THREE.TorusGeometry(0.42, 0.12, 12, 28), { pal: 'paper', tone: 'hi', name: "Helicasa", pos: [X + 0.05, 0, 0] }); hel.rotation.y = Math.PI / 2;
    const top = part(ge, new THREE.TorusGeometry(0.3, 0.09, 10, 24), { pal: 'dark', tone: 'hi', name: "Topoisomerasa", pos: [X + 2.4, F.duY + 0.05, 0] }); top.rotation.y = Math.PI / 2;
    const ligs = M.FRAGS.map(() => ball(ge, 'ink', 0.14, "ADN ligasa"));
    labels.push(mark('3′', () => W(F.left - 0.35, F.armY)), mark('5′', () => W(F.left - 0.35, -F.armY)), mark('5′', () => W(F.right + 0.35, F.duY)), mark('3′', () => W(F.right + 0.35, -F.duY)),
      mark("cadena líder", () => W(-4.4, F.newY - 0.55)), mark("cadena retrasada", () => W(-4.4, -F.newY + 0.55)),
      mark('helicase', () => W(0.2, 0.95)), mark('topoisomerase', () => W(2.4, 0.9)), mark("horquilla →", () => W(1.2, -1.0)));
    ups.push(st => {
      const u = M.phase(st.c, F.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      const tip = M.leadTip(pu);
      setRod(lead, W(F.left, F.newY), W(F.left + (tip - F.left) * ls, F.newY)); pol1.position.copy(W(tip + 0.15, F.newY + 0.05, 0.05)); grow(pol1, ls);
      frags.forEach((q, j) => {
        const [, b, t0] = M.FRAGS[j], on = pu > t0, l = M.fragLeft(j, pu);
        q.p.visible = q.d.visible = on && ls > 0.02;
        setRod(q.p, W(b - 0.45, -F.newY), W(b, -F.newY));
        if (b - l > 0.47) setRod(q.d, W(l, -F.newY), W(b - 0.45, -F.newY)); else q.d.visible = false;
        q.p.visible = on && ls > 0.02 && !M.sealed(j, pu);
        if (M.sealed(j, pu) && on) setRod(q.d, W(l, -F.newY), W(b, -F.newY));
        if (!on) { q.p.visible = q.d.visible = false; }
        const making = on && l > M.FRAGS[j][0] + 0.02;
        q.pol.position.copy(W(l - 0.1, -F.newY - 0.05, 0.05)); grow(q.pol, making ? ls : 0);
        const lg = ligs[j], seal = M.sealed(j, pu) && pu < M.FRAGS[j][2] + 0.42;
        lg.position.copy(W(b, -F.newY - 0.05, 0.12)); grow(lg, seal ? ls : 0);
      });
    });
  }

  // ---------- 3.5 origins: one on a circle, many on a line ----------
  {
    const X = ST.ori;
    card(root, [X, 0], [10, 6.8]);
    const gb = asm('circle', root, { title: "Un cromosoma bacteriano", sub: "un origen, dos horquillas que se encuentran en el lado opuesto" });
    const ge = asm('linear', root, { title: "Un cromosoma eucarionte", sub: "muchos orígenes; las burbujas crecen y se fusionan" });
    const C0 = V(X - 2.3, 0.4, 0), Rc = 1.6;
    part(gb, new THREE.TorusGeometry(Rc, 0.06, 10, 96), { pal: 'ink', tone: 'mid', name: "Cromosoma parental", pos: C0.toArray() });
    const arc = strand(gb, 96, 0.09, 'red', "ADN copiado");
    const forks = [0, 1].map(() => ball(gb, 'paper', 0.2, "Horquilla de replicación", 'hi'));
    const Y = -2.2;
    const par = rod(ge, { r: 0.06, pal: 'ink', name: "Cromosoma parental" }); setRod(par, V(X - 4.6, Y, 0), V(X + 4.6, Y, 0)); par.userData.home = par.position.clone();
    const tops = M.ORI.bubbles.map(() => strand(ge, 24, 0.07, 'red', "Burbuja de replicación (ADN nuevo)")), bots = M.ORI.bubbles.map(() => strand(ge, 24, 0.07, 'red', "Burbuja de replicación (ADN nuevo)"));
    let done = 0;
    labels.push(mark("<i>oriC</i>", () => C0.clone().add(V(0, Rc + 0.4, 0))), mark('terminus', () => C0.clone().add(V(0, -Rc - 0.4, 0))),
      ...M.ORI.bubbles.map(b => mark('ori', () => V(X + b, Y + 0.75, 0), 'tick')),
      { ...mark('', () => V(X + 2.2, 1.7, 0), 'board'), text: () => `copiado ${Math.round(100 * done)}%` });
    ups.push(st => {
      const u = M.phase(st.c, M.ORI.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      done = M.circleDone(pu) * ls;
      const a = Math.PI * done;                    // each fork has gone this far from the top
      arc.set((t, p) => { const th = Math.PI / 2 - a + 2 * a * t; p.copy(C0).add(V(Rc * 1.0 * Math.cos(th), Rc * Math.sin(th), 0.1)); });
      arc.visible = done > 0.01;
      forks[0].position.copy(C0).add(V(Rc * Math.cos(Math.PI / 2 - a), Rc * Math.sin(Math.PI / 2 - a), 0.15));
      forks[1].position.copy(C0).add(V(Rc * Math.cos(Math.PI / 2 + a), Rc * Math.sin(Math.PI / 2 + a), 0.15));
      forks.forEach(f => grow(f, done > 0.01 && done < 0.99 ? 1 : 0));
      M.ORI.bubbles.forEach((b, j) => {
        const w = M.bubble(j, pu) * ls;
        const lo = Math.max(b - w, j ? (M.ORI.bubbles[j - 1] + b) / 2 : -9), hi = Math.min(b + w, j < 3 ? (M.ORI.bubbles[j + 1] + b) / 2 : 9);
        const h = (x0w, x1w) => (t, p, s) => { const x = x0w + (x1w - x0w) * t, open = Math.min(1, (x - x0w) / 0.4, (x1w - x) / 0.4); p.set(X + x, Y + s * 0.32 * Math.max(open, 0), 0); };
        tops[j].visible = bots[j].visible = w > 0.02;
        if (w > 0.02) { const f1 = h(lo, hi); tops[j].set((t, p) => f1(t, p, 1)); bots[j].set((t, p) => f1(t, p, -1)); }
      });
    });
  }

  // ---------- 3.6 telomerase extends a chromosome's 3′ end ----------
  {
    const X = ST.telo, dx = 0.34, y1 = 0.45, y2 = -0.45, n0 = 10;
    card(root, [X, 0], [10, 5.8]);
    const gd = asm('chromEnd', root, { title: "El extremo del cromosoma", sub: "la cadena 3′ sobresale; la cadena 5′ no puede terminarse" });
    const gt = asm('telomerase', root, { title: "Telomerasa", sub: "una transcriptasa inversa que lleva su propio molde de ARN" });
    const gn = asm('newRepeats', root, { title: "Repeticiones nuevas", sub: "TTAGGG añadido de seis en seis" });
    const xs = i => X - 4.2 + i * dx;
    // the old duplex: the bottom (5′) strand stops short, the top (3′) one overhangs by 4
    const top = rod(gd, { r: 0.07, pal: 'ink', name: "Cadena que termina en 3′" }); setRod(top, V(xs(0), y1, 0), V(xs(n0 + 4), y1, 0)); top.userData.home = top.position.clone();
    const bot = rod(gd, { r: 0.07, pal: 'ink', name: "Cadena que termina en 5′" }); setRod(bot, V(xs(0), y2, 0), V(xs(n0), y2, 0)); bot.userData.home = bot.position.clone();
    const rep = M.TELO.repeat, nNew = M.TELO.adds * 6;
    for (let i = 0; i < n0; i++) { const b = rep[i % 6], r1 = rod(gd, { r: 0.05, pal: BASE_PAL[b], name: b }), r2 = rod(gd, { r: 0.05, pal: BASE_PAL[PAIR[b]], name: PAIR[b] }); setRod(r1, V(xs(i), y1, 0), V(xs(i), 0.02, 0)); setRod(r2, V(xs(i), -0.02, 0), V(xs(i), y2, 0)); }
    for (let i = n0; i < n0 + 4; i++) { const b = rep[i % 6], r1 = rod(gd, { r: 0.05, pal: BASE_PAL[b], name: b }); setRod(r1, V(xs(i), y1, 0), V(xs(i), 0.12, 0)); }
    const adds = Array.from({ length: nNew }, (_, k) => { const i = n0 + 4 + k, b = rep[i % 6]; return { bb: rod(gn, { r: 0.07, pal: 'red', name: "ADN telomérico nuevo" }), st: rod(gn, { r: 0.05, pal: BASE_PAL[b], name: b }), i }; });
    const enz = ball(gt, 'paper', 0.95, "Telomerasa", 'mid', glass('paper', 0.42));
    const rna = rod(gt, { r: 0.06, pal: 'blue', name: "Molde de ARN de la telomerasa 3′-CAAUCCCAAUC-5′" });
    let added = 0;
    labels.push(mark('5′', () => V(xs(n0) + 0.3, y2, 0)), mark('3′', () => V(xs(0) - 0.35, y2, 0)), mark('5′', () => V(xs(0) - 0.35, y1, 0)),
      { ...mark('', () => V(X + 1.5, 2.2, 0), 'board'), text: () => `repeticiones añadidas: ${Math.floor(added + 1e-6)} de ${M.TELO.adds}` },
      mark("molde de ARN", () => V(xs(n0 + 4) + 1.4, y1 - 0.85, 0)));
    ups.push(st => {
      const u = M.phase(st.c, M.TELO.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      added = M.teloAdded(pu) * (ls > 0.5 ? 1 : 0);
      const nb = Math.round(added * 6);
      adds.forEach((q, k) => { const on = k < nb && ls > 0.02; q.bb.visible = q.st.visible = on; if (on) { setRod(q.bb, V(xs(q.i - 1), y1, 0), V(xs(q.i), y1, 0)); setRod(q.st, V(xs(q.i), y1, 0), V(xs(q.i), 0.12, 0)); } });
      const end = xs(n0 + 4 + nb);
      enz.position.set(end + 0.2, y1 - 0.15, 0.1); grow(enz, ls);
      setRod(rna, V(end - 1.0, y1 - 0.45, 0.15), V(end + 1.6, y1 - 0.45, 0.15)); rna.visible = ls > 0.02;
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
