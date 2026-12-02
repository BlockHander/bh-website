// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: bases A red, T blue, G ink, C grey; new DNA and the thing being made red; references and markers ink
// or blue.
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { mark, card, ball, grow, glass, rod, setRod, moving, BASE_PAL, PAIR } from '../gen.js';
import * as M from './model.js';

export const ST = { cut: 0, pcr: 20, gel: 40, sanger: 60, genome: 80, crispr: 100 };

// a stretch of double-stranded DNA made of separate half-rungs, so the strands can be cut apart where they are
// cut: top bases [t0, t1), bottom bases [b0, b1) of seq go into group g, each half-rung at x0 + i·dx
function piece(g, seq, { x0, dx, top, bot, t: [t0, t1], b: [b0, b1], name = 'DNA' }) {
  const mid = (top + bot) / 2;
  if (t1 > t0) setRod(rod(g, { r: 0.07, pal: 'paper', name: `${name}: fita superior` }), V(x0 + (t0 - 0.5) * dx, top, 0), V(x0 + (t1 - 0.5) * dx, top, 0));
  if (b1 > b0) setRod(rod(g, { r: 0.07, pal: 'paper', name: `${name}: fita inferior` }), V(x0 + (b0 - 0.5) * dx, bot, 0), V(x0 + (b1 - 0.5) * dx, bot, 0));
  for (let i = t0; i < t1; i++) setRod(rod(g, { r: 0.055, pal: BASE_PAL[seq[i]], name: seq[i] }), V(x0 + i * dx, top, 0), V(x0 + i * dx, mid + 0.03, 0));
  for (let i = b0; i < b1; i++) { const b = PAIR[seq[i]]; setRod(rod(g, { r: 0.055, pal: BASE_PAL[b], name: b }), V(x0 + i * dx, mid - 0.03, 0), V(x0 + i * dx, bot, 0)); }
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 8.1: EcoRI cuts GAATTC, leaving sticky ends ----------
  {
    const X = ST.cut, s = M.CUT_DNA, n = s.length, dx = 0.5, x0 = X - (n - 1) * dx / 2, top = 0.55, bot = -0.55, a = M.SITE_AT, k = M.ECORI.cut;
    card(root, [X, 0], [10, 5.4]);
    const gl = asm('leftEnd', root, { title: "O fragmento da esquerda", sub: `sua fita inferior termina em uma extremidade 5′ ${M.revcomp(M.OVERHANG)} de fita simples` });
    const gr = asm('rightEnd', root, { title: "O fragmento da direita", sub: `sua fita superior começa com uma extremidade 5′ ${M.OVERHANG} de fita simples` });
    const L = new THREE.Group(), R = new THREE.Group(); gl.add(L); gr.add(R);
    // top strand cut between a + k − 1 and a + k; bottom strand between a + 6 − k and a + 6 − k − 1 (read 5′→3′ it is the same site)
    const tc = a + k, bc = a + M.ECORI.site.length - k;
    piece(L, s, { x0, dx, top, bot, t: [0, tc], b: [0, bc], name: "Fragmento da esquerda" });
    piece(R, s, { x0, dx, top, bot, t: [tc, n], b: [bc, n], name: "Fragmento da direita" });
    const gz = asm('ecoRI', root, { title: "EcoRI", sub: "um dímero: cada metade corta uma fita, entre G e A" });
    const enz = ball(gz, 'paper', 1, 'EcoRI', 'mid', glass('paper', 0.45)); enz.userData.r = 1;
    let open = 0, cc = 0;
    labels.push(...[...s].map((b, i) => ({ ...mark(b, () => V(x0 + i * dx + (i < tc ? -open : open), top + 0.38, 0), 'tick') })),
      ...[...s].map((b, i) => ({ ...mark(PAIR[b], () => V(x0 + i * dx + (i < bc ? -open : open), bot - 0.38, 0), 'tick') })),
      mark('5′', () => V(x0 - 0.6 - open, top, 0)), mark('3′', () => V(x0 - 0.6 - open, bot, 0)), mark('3′', () => V(x0 + (n - 0.4) * dx + open, top, 0)), mark('5′', () => V(x0 + (n - 0.4) * dx + open, bot, 0)),
      { ...mark('', () => V(X, 2.1, 0), 'board'), text: () => open > 0.3 ? `extremidades coesivas: protuberâncias 5′ ${M.OVERHANG}` : M.cutSealed(cc) ? "a ligase pode unir quaisquer duas extremidades de EcoRI" : `GAATTC: igual nas duas fitas, 5′→3′` });
    ups.push(st => {
      cc = st.c; open = 0.9 * M.cutOpen(st.c); L.position.x = -open; R.position.x = open;
      const u = M.phase(st.c, M.CUTRUN.run), on = M.smooth(0.05, 0.2, u) * (1 - M.smooth(0.3, 0.4, u));
      enz.position.set(x0 + (a + 2.5) * dx, 0, 0.1); enz.scale.set(1.9 * on + 1e-4, 1.6 * on + 1e-4, 0.9 * on + 1e-4); enz.visible = on > 0.01;
    });
  }

  // ---------- 8.2 PCR: one molecule, then 2, 4, 8, 16, 32 ----------
  {
    const X = ST.pcr, cols = 8, rows = 4, w = 0.95, sx = 1.1, sy = 0.85, x0 = X - (cols - 1) * sx / 2, y0 = 1.3;
    card(root, [X, 0], [10, 5.8]);
    const go = asm('template', root, { title: "A molécula inicial", sub: "a região-alvo, as duas fitas" });
    const gn = asm('copies', root, { title: "As cópias", sub: "cada ciclo copia todas as fitas: 2ⁿ após n ciclos" });
    const at = j => [x0 + (j % cols) * sx, y0 - Math.floor(j / cols) * sy];
    const mol = Array.from({ length: cols * rows }, (_, j) => j === 0
      ? { a: rod(go, { r: 0.06, pal: 'blue', name: "Fita original" }), b: rod(go, { r: 0.06, pal: 'blue', name: "Fita original" }) }
      : { a: rod(gn, { r: 0.06, pal: 'ink', name: "Fita molde" }), b: rod(gn, { r: 0.06, pal: 'red', name: "Fita nova" }) });
    let S = { n: 0, step: 0 };
    labels.push({ ...mark('', () => V(X, 2.3, 0), 'board'), text: () => `ciclo ${S.n}: ${M.copies(S.n)} ${S.n ? 'copies' : 'copy'}` },
      { ...mark('', () => V(X, -2.3, 0)), text: () => { const [name, T] = M.PCR.steps[S.step]; return `${name}, ${T} °C`; } });
    ups.push(st => {
      S = M.pcrState(st.c); const u = M.phase(st.c, M.PCR.run), ls = M.loopScale(u), have = M.copies(S.n), last = S.n >= M.PCR.cycles;
      const sep = S.step === 0 ? 0.12 + 0.2 * M.smooth(0, 1 / 3, S.f) : S.step === 1 ? 0.32 : 0.32 - 0.2 * M.smooth(2 / 3, 1, S.f);
      const grow2 = S.step === 2 && !last ? M.smooth(2 / 3, 1, S.f) : 0;
      mol.forEach((m, j) => {
        const [x, y] = at(j), born = j < have, coming = !born && j < 2 * have && grow2 > 0, g = born ? 1 : coming ? grow2 : 0, d = born && !last ? sep / 2 : 0.06;
        m.a.visible = m.b.visible = g > 0.01 && ls > 0.02; if (!m.a.visible) return;
        setRod(m.a, V(x - w / 2, y + d, 0), V(x - w / 2 + w * g, y + d, 0)); setRod(m.b, V(x - w / 2, y - d, 0), V(x - w / 2 + w * g, y - d, 0));
      });
    });
  }

  // ---------- 8.3 a gel: fragments sorted by size ----------
  {
    const X = ST.gel, top = 2.1, lanes = [X - 1.6, X, X + 1.6], bw = 1.1;
    card(root, [X, 0], [9.4, 6.4]);
    part(root, box(5.2, 5.0, 0.12, 0.02), { pal: 'board', tone: 'lo', name: "Gel de agarose", pos: [X, -0.1, -0.1] });
    lanes.forEach(x => part(root, box(bw, 0.14, 0.14, 0.01), { pal: 'dark', tone: 'lo', name: "Poço", pos: [x, top + 0.15, 0] }));
    const groups = [asm('gelLadder', root, { title: "A escada de tamanhos", sub: "fragmentos de comprimentos conhecidos" }), asm('gelUncut', root, { title: "O fragmento sem cortar", sub: `${M.INSERT.length.toLocaleString('en-US')} pb` }), asm('gelDigest', root, { title: "A digestão com EcoRI", sub: `${M.FRAGMENTS.join(' + ')} = ${M.INSERT.length.toLocaleString('en-US')} bp` })];
    const sets = [M.LADDER, [M.INSERT.length], M.FRAGMENTS], pals = ['ink', 'blue', 'red'];
    const bands = sets.map((list, k) => list.map(bp => ({ bp, m: moving(part(groups[k], box(bw, 0.09, 0.1, 0.02), { pal: pals[k], tone: 'hi', name: `${bp} pb` })) })));
    let u = 0;
    labels.push(mark('ladder', () => V(lanes[0], top + 0.55, 0), 'tick'), mark('uncut', () => V(lanes[1], top + 0.55, 0), 'tick'), mark('EcoRI', () => V(lanes[2], top + 0.55, 0), 'tick'),
      mark('−', () => V(X - 2.9, top + 0.15, 0), 'board'), mark('+', () => V(X - 2.9, -2.4, 0), 'board'),
      ...M.LADDER.map(bp => ({ ...mark(`${bp}`, () => u > 0.95 ? V(lanes[0] - 1.05, top - M.dist(bp) * u, 0) : null, 'tick') })),
      ...M.FRAGMENTS.map(bp => ({ ...mark(`${bp}`, () => u > 0.95 ? V(lanes[2] + 1.0, top - M.dist(bp) * u, 0) : null, 'tick') })));
    ups.push(st => {
      u = M.gelU(st.c);
      bands.forEach((list, k) => list.forEach(({ bp, m }) => m.position.set(lanes[k], top - M.dist(bp) * u, 0.02)));
    });
  }

  // ---------- 8.4 Sanger sequencing: every length, sorted, read off ----------
  {
    const X = ST.sanger, n = M.READ.length, dx = 0.42, h = 0.36, xs = X - 3.6, y0 = -2.1, prim = 0.9;
    card(root, [X, 0], [9.4, 6.4]);
    const gp = asm('primer', root, { title: "O iniciador (primer)", sub: "toda cadeia começa aqui" });
    const gf = asm('fragments', root, { title: "As cadeias", sub: "cada uma interrompida por uma base didesoxi, colorida segundo a base" });
    const F = M.READ.split('').map((b, i) => ({ p: rod(gp, { r: 0.05, pal: 'ink', name: "Iniciador (primer)" }), s: rod(gf, { r: 0.05, pal: 'dark', name: "DNA novo" }), e: ball(gf, BASE_PAL[b], 0.13, `Cadeia terminando em dd${b}TP (comprimento ${i + 1} após o iniciador)`), i, b }));
    let read = 0;
    labels.push(mark('5′', () => V(xs - 0.35, y0 + (n - 1) * h / 2, 0)), mark("o menor embaixo", () => V(X + 2.6, y0 - 0.45, 0), 'tick'),
      ...F.map(f => ({ ...mark(f.b, () => read > f.i ? V(X + 2.9, y0 + f.i * h, 0) : null, 'tick') })),
      { ...mark('', () => V(X, 2.5, 0), 'board'), text: () => `leitura: 5′-${M.READ.slice(0, read)}${read < n ? '…' : '-3′'}` });
    ups.push(st => {
      const k = M.sangerSort(st.c); read = M.sangerRead(st.c);
      F.forEach(f => {
        const y = y0 + (M.FRAG_ORDER.indexOf(f.i) * (1 - k) + f.i * k) * h, xe = xs + prim + (f.i + 1) * dx;
        setRod(f.p, V(xs, y, 0), V(xs + prim, y, 0)); setRod(f.s, V(xs + prim, y, 0), V(xe, y, 0)); f.e.position.set(xe, y, 0.02);
      });
    });
  }

  // ---------- 8.5 genomes: size against gene number ----------
  {
    const X = ST.genome, G = M.GENOMES, n = G.length;
    card(root, [X, 0], [10, 6.8]);
    const B1 = graphBoard(root, { at: [X - 3.9, 0.45, 0], x: [0, n], y: [0, 4], unit: [1.3, 0.52], grid: [0, 1], ticks: [0, 0] });
    const B2 = graphBoard(root, { at: [X - 3.9, -2.75, 0], x: [0, n], y: [0, 30], unit: [1.3, 0.072], grid: [0, 10], ticks: [0, 10] });
    const g1 = asm('genomeSize', root, { title: "Tamanho do genoma", sub: "pares de bases, cada linha dez vezes a anterior" });
    const g2 = asm('geneCount', root, { title: "Genes codificadores de proteínas", sub: "milhares: sem relação simples com o tamanho" });
    const b1 = bars(B1, g1, n, { pal: 'red', name: "Tamanho do genoma" }), b2 = bars(B2, g2, n, { pal: 'blue', name: "Genes codificadores de proteínas" });
    labels.push(...["1 Mb", "10 Mb", "100 Mb", "1 Gb", "10 Gb"].map((t, i) => mark(t, () => B1.P(0, i).add(V(-0.45, 0, 0)), 'tick')),
      ...B2.tickLabels({ xName: '', yName: "genes (milhares)" }).filter(l => l.cls === 'tick' || /genes/.test(l.html)),
      ...G.map((g, i) => mark(g.name === 'E. coli' ? "<i>E. coli</i>" : g.name, () => B2.P(i + 0.5, 0).add(V(0, -0.35, 0)), 'tick')),
      ...G.map((g, i) => mark(M.sizeLabel(g.bp), () => B1.P(i + 0.5, Math.log10(g.bp) - 6).add(V(0, 0.25, 0)), 'tick')));
    ups.push(st => {
      const k = M.genomeGrow(st.c);
      b1.set(G.map((g, i) => [i + 0.2, i + 0.8, (Math.log10(g.bp) - 6) * k]));
      b2.set(G.map((g, i) => [i + 0.2, i + 0.8, g.genes / 1000 * k]));
    });
  }

  // ---------- 8.6 CRISPR–Cas9: find, cut, repair ----------
  {
    const X = ST.crispr, s = M.CR_DNA, n = s.length, dx = 0.33, x0 = X - (n - 1) * dx / 2, top = 0.45, bot = -0.45, c = M.CUT_AT;
    card(root, [X, 0], [10.4, 5.8]);
    const gd = asm('target', root, { title: "O DNA-alvo", sub: `uma correspondência de 20 bp com o guia, depois a PAM ${M.PAM}` });
    const L = new THREE.Group(), R = new THREE.Group(); gd.add(L); gd.add(R);
    piece(L, s, { x0, dx, top, bot, t: [0, c], b: [0, c], name: "DNA" });
    piece(R, s, { x0, dx, top, bot, t: [c, n], b: [c, n], name: "DNA" });
    const gg = asm('guide', root, { title: "O RNA guia", sub: "suas 20 bases pareiam com a fita-alvo" });
    const gb = rod(gg, { r: 0.065, pal: 'red', name: "RNA guia" });
    const gStubs = M.TARGET.split('').map(b => rod(gg, { r: 0.045, pal: 'red', name: `Base ${b === 'T' ? 'U' : b} do guia` }));
    const gc = asm('cas9', root, { title: "Cas9", sub: "corta as duas fitas, 3 bp antes da PAM" });
    const cas = ball(gc, 'paper', 1, 'Cas9', 'mid', glass('paper', 0.4)); cas.userData.r = 1;
    const gi = asm('indel', root, { title: "A correção", sub: "a junção de extremidades acrescentou um par de bases: mudança de fase de leitura" });
    const ins = [rod(gi, { r: 0.055, pal: 'red', name: "Base inserida" }), rod(gi, { r: 0.055, pal: 'red', name: "Base inserida" })], insB = [rod(gi, { r: 0.07, pal: 'red', name: "Novo esqueleto" }), rod(gi, { r: 0.07, pal: 'red', name: "Novo esqueleto" })];
    const yg = bot - 0.5;
    let S = { bind: 0, open: 0, ins: 0 }, stage = 0;
    labels.push({ ...mark('', () => V(X, 2.3, 0), 'board'), text: () => M.CR_STAGES[stage][1] },
      mark('PAM', () => V(x0 + (M.PAM_AT + 1) * dx + R.position.x, top + 0.45, 0), 'tick'),
      mark("alvo de 20 nt", () => V(x0 + (M.PROTO_AT + 9.5) * dx, top + 0.45, 0), 'tick'),
      mark('5′', () => V(x0 - 0.5, top, 0)), mark('3′', () => V(x0 - 0.5, bot, 0)));
    ups.push(st => {
      S = M.crState(st.c); stage = M.crStage(st.c);
      const shift = 0.45 * S.open + dx * S.ins;
      R.position.x = shift;
      // the guide under the target strand, pairing base for base
      const gx = M.PROTO_AT, ge = M.PAM_AT, on = S.bind > 0.01 || S.open > 0.01;
      const gy = yg - 0.8 * (1 - M.smooth(0.05, 0.25, M.phase(st.c, M.CRISPR.run)));
      gb.visible = on;
      gStubs.forEach((r, i) => { const x = x0 + (gx + i) * dx + (gx + i >= c ? shift : 0); r.visible = on && S.bind > 0.5; if (r.visible) setRod(r, V(x, gy, 0), V(x, bot - 0.08, 0)); });
      if (on) setRod(gb, V(x0 + (gx - 0.4) * dx, gy, 0), V(x0 + (ge - 0.6) * dx + shift, gy, 0));
      const k = Math.max(S.bind, S.open);
      cas.position.set(x0 + (M.PROTO_AT + 12) * dx + shift / 2, -0.35, 0.1); cas.scale.set(3.9 * k + 1e-4, 1.25 * k + 1e-4, 0.8 * k + 1e-4); cas.visible = k > 0.01;
      // the inserted pair, red, filling the gap as the ends are joined
      const xi = x0 + (c - 0.5) * dx + dx * S.ins / 2;
      [...ins, ...insB].forEach(r => { r.visible = S.ins > 0.02; });
      if (S.ins > 0.02) {
        setRod(ins[0], V(xi, top, 0), V(xi, 0.03, 0)); setRod(ins[1], V(xi, -0.03, 0), V(xi, bot, 0)); ins.forEach(r => { r.scale.x = r.scale.z = 0.055 * S.ins; });
        const xa = x0 + (c - 0.5) * dx, xb = xa + dx * S.ins; setRod(insB[0], V(xa, top, 0), V(xb, top, 0)); setRod(insB[1], V(xa, bot, 0), V(xb, bot, 0));
      }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
