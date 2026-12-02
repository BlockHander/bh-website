// The figure: one scene per idea, spread along +x. Keys are small solids (the private key red, the public key blue);
// curves and points stand on graph paper; signatures and computations are boards of mono text; an address is built by
// a row of paper machines, each as wide as the bytes it outputs; a recovery phrase is a strip of 132 bit cubes.
// Color code: red is the subject of the idea: the private key and everything that must stay secret, the sum P + Q, the
// nonce's point R, the checksum bits, the recovered key. Blue is the second quantity: the public key, the generator G,
// the point Q, the 1 bits. Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, curve, dot, V } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { esc, R, B, mark, live, MAT, moved, scaleIn, board, rows, machine, token, link, along, swarm, rod, setRod } from '../figs.js';
import * as M from './model.js';

export const ST = { pair: 0, real: 40, field: 80, ecdsa: 120, reuse: 160, addr: 200, seed: 240 };
const PH = 0.5;

// a key: a bow (a ring) and a blade, lying on the table
function key(parent, at, name, pal) {
  const g = new THREE.Group(); g.position.copy(at); parent.add(g);
  part(g, new THREE.TorusGeometry(0.55, 0.16, 12, 40).rotateX(Math.PI / 2), { pal, tone: 'mid', name, pos: [-0.9, 0.18, 0] });
  part(g, box(1.6, 0.3, 0.32, 0.05), { pal, tone: 'mid', name, pos: [0.45, 0.18, 0] });
  [0.7, 1.05].forEach(x => part(g, box(0.16, 0.3, 0.36, 0.03), { pal, tone: 'mid', name, pos: [x, 0.18, 0.3] }));
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a private key, its public key, a signature made and checked ----------
  {
    const ox = ST.pair, kp = V(ox - 9, 0, -2.6), kq = V(ox - 1, 0, -2.6), msg = V(ox - 9, 2.0, 2.6), sm = V(ox - 3, 0, 2.6), vm = V(ox + 7, 0, 0.2);
    const pg = asm('privkey', root, { title: "A chave privada", sub: `um número aleatório de ${M.KEY_BYTES * 8} bits, mantido em segredo` });
    key(pg, kp, "Chave privada", 'red');
    const qg = asm('pubkey', root, { title: "A chave pública", sub: "calculada a partir da chave privada; compartilhada com todos" });
    key(qg, kq, "Chave pública", 'blue');
    link(qg, V(kp.x + 2, 0.2, kp.z), V(kq.x - 1.8, 0.2, kq.z), "Um só sentido: fácil para a frente, inviável para trás", 'dark', 0.06);
    const sg = asm('signer', root, { title: "Assinatura", sub: "mensagem + chave privada → assinatura" });
    board(sg, msg, 4.2, 1.6, "Mensagem"); machine(sg, sm, "Assinar", { w: 2.4, h: 1.8, d: 1.8 });
    const vg = asm('verifier', root, { title: "Verificação", sub: "mensagem + assinatura + chave pública → válida ou não" });
    machine(vg, vm, "Verificar", { w: 2.6, h: 2.0, d: 2.0 });
    link(vg, V(kq.x + 1.6, 0.2, kq.z), V(vm.x - 0.6, 0.2, vm.z - 1.0), "A chave pública, para quem confere", 'blue', 0.05);
    const sig = token(sg, "A assinatura", 'red', [0.9, 0.3, 0.6]);
    let st = M.pairAt(0);
    labels.push(mark("chave privada d", () => kp.clone().add(V(-1.6, 1.2, 0)), "vec red"), mark("chave pública Q", () => kq.clone().add(V(-1.6, 1.2, 0)), "vec blue"),
      mark("um só sentido", () => V(ox - 5.4, 0.9, -2.6), 'mark'), mark('sign', () => sm.clone().add(V(0, 2.4, 0)), 'mark'), mark('verify', () => vm.clone().add(V(0, 2.6, 0)), 'mark'),
      ...rows(1, msg.x - 1.8, msg.y + 0.1, msg.z, 0.4, () => esc(M.MSG)),
      live(() => (st.check > 0.9 ? vm.clone().add(V(-0.4, 3.4, 0)) : null), () => B("válida ✓"), 'val'));
    const path = [V(sm.x + 1.3, PH, sm.z), V(vm.x - 1.4, PH, sm.z), V(vm.x - 1.4, PH, vm.z)];
    ups.push(s => { st = M.pairAt(M.T(s, 'pair')); along(path, st.send, sig.position); scaleIn(sig, st.sign > 0.5 ? st.fade * (st.check < 0.9 ? 1 : 1 - (st.check - 0.9) * 10) : 0); });
  }

  // ---------- 2.2 adding points on the real curve y² = x³ + 7 ----------
  {
    const ox = ST.real, Bd = graphBoard(root, { at: [ox - 3, 6.6, -1], x: [-2.5, 4], y: [-7, 7], unit: [2, 0.9], grid: [0.5, 1], ticks: [1, 2], axes: true });
    const x0 = -Math.cbrt(M.B) + 1e-4;
    const cg = asm('realcurve', root, { title: "A curva y² = x³ + 7", sub: "a equação da secp256k1, desenhada sobre os números reais" });
    curve(Bd, cg, x => M.yOf(x), x0, 4, { name: "Ramo superior" }); curve(Bd, cg, x => -M.yOf(x), x0, 4, { name: "Ramo inferior" });
    const lg = asm('chord', root, { title: "A reta por P e Q", sub: "ela encontra a curva em exatamente mais um ponto" });
    const line = rod(lg, { r: 0.04, pal: 'ink', name: "Reta por P e Q" }), drop = rod(lg, { r: 0.03, pal: 'dark', name: "Reflexão no eixo x" });
    const pg = asm('pq', root, { title: "P e Q", sub: "P fixo, Q deslizando ao longo da curva" });
    const dP = dot(pg, { r: 0.18, pal: 'ink', name: 'P' }), dQ = moved(dot(pg, { r: 0.18, pal: 'blue', name: 'Q' })), dT = moved(dot(lg, { r: 0.14, pal: 'dark', name: "Terceiro ponto" }));
    const sg = asm('sum', root, { title: "P + Q", sub: "o terceiro ponto, refletido" });
    const dS = moved(dot(sg, { r: 0.2, pal: 'red', name: "P + Q" }));
    let st = M.realAt(0);
    labels.push(...Bd.tickLabels({ xName: 'x', yName: 'y' }), mark("<i>P</i>", () => dP.position.clone().add(V(-0.5, 0.4, 0)), 'vec'),
      live(() => dQ.position.clone().add(V(0.3, 0.5, 0)), () => "<i>Q</i>", "vec blue"), live(() => dS.position.clone().add(V(0.35, -0.3, 0)), () => "<i>P</i> + <i>Q</i>", "vec red"));
    ups.push(s => {
      st = M.realAt(M.T(s, 'real'));
      dP.position.copy(Bd.P(...st.P, 0.12)); dQ.position.copy(Bd.P(...st.Q, 0.12)); dT.position.copy(Bd.P(...st.third, 0.12)); dS.position.copy(Bd.P(...st.sum, 0.14));
      const xa = Math.min(st.P[0], st.third[0]) - 0.3, xb = Math.max(st.Q[0], st.third[0]) + 0.3, yl = x => st.P[1] + st.l * (x - st.P[0]);
      setRod(line, Bd.P(xa, yl(xa), 0.06), Bd.P(xb, yl(xb), 0.06)); setRod(drop, Bd.P(...st.third, 0.05), Bd.P(...st.sum, 0.05));
    });
  }

  // ---------- 2.3 the same equation over 43 elements: 30 points, and k·G hopping among them ----------
  {
    const ox = ST.field, Bd = graphBoard(root, { at: [ox - 6.3, 0.6, -1], x: [0, 42], y: [0, 42], unit: 0.3, grid: [1, 1], ticks: [6, 6], axes: true });
    const pg = asm('points', root, { title: `Os pontos de y² = x³ + 7 (mod ${M.FP})`, sub: `${M.NPTS} pontos, mais o ponto no infinito O` });
    M.C.pts.forEach(p => { const d = dot(pg, { r: 0.13, pal: 'paper', name: `(${p[0]}, ${p[1]})` }); d.position.copy(Bd.P(...p, 0.08)); });
    const gg = asm('gen', root, { title: "O gerador G", sub: `${M.ptText(M.G)}; seus múltiplos alcançam todos os ${M.GORD - 1} pontos antes de O` });
    const dG = dot(gg, { r: 0.22, pal: 'blue', name: `G = ${M.ptText(M.G)}` }); dG.position.copy(Bd.P(...M.G, 0.1));
    const hg = asm('hops', root, { title: "k·G, uma soma de cada vez", sub: `G, 2G, 3G, … até ${M.PRIV}G` });
    const hops = Array.from({ length: M.PRIV - 1 }, (_, i) => rod(hg, { r: 0.04, pal: 'ink', name: `${i + 1}G → ${i + 2}G` }));
    const kg = asm('pubpt', root, { title: "A chave pública Q", sub: `Q = ${M.PRIV}·G = ${M.ptText(M.PUB)}` });
    const dQ = dot(kg, { r: 0.24, pal: 'red', name: `Q = ${M.ptText(M.PUB)}` }); dQ.position.copy(Bd.P(...M.PUB, 0.12));
    let st = M.fieldAt(0);
    labels.push(...Bd.tickLabels({ xName: 'x', yName: 'y' }), mark("<i>G</i>", () => Bd.P(...M.G).add(V(0.3, 0.4, 0)), "vec blue"),
      mark(`<i>Q</i> = ${M.PRIV}<i>G</i>`, () => Bd.P(...M.PUB).add(V(0.35, 0.45, 0)), "vec red"),
      ...M.MULTS.slice(2, M.PRIV).map((P, i) => live(() => (st.k >= i + 2 ? Bd.P(...P).add(V(0.25, 0.35, 0)) : null), () => `${i + 2}G`, 'val')));
    ups.push(s => { st = M.fieldAt(M.T(s, 'field')); hops.forEach((h, i) => { if (st.k >= i + 2) setRod(h, Bd.P(...M.MULTS[i + 1], 0.06), Bd.P(...M.MULTS[i + 2], 0.06)); else h.visible = false; }); });
  }

  // ---------- 2.4 ECDSA, worked on the toy curve ----------
  {
    const ox = ST.ecdsa, bc = V(ox - 4.5, 3.4, -1), L = M.ECDSA_LINES;
    const wg = asm('working', root, { title: "Assinar e verificar", sub: `ECDSA na curva de brinquedo, n = ${M.n}` });
    board(wg, bc, 13, 6.4, "O desenvolvimento");
    const Bd = graphBoard(root, { at: [ox + 4.2, 0.6, -1], x: [0, 42], y: [0, 42], unit: 0.17, grid: [6, 6], ticks: [42, 42], axes: true });
    const pg = asm('sigpts', root, { title: "Os pontos usados", sub: "G, a chave pública Q, o ponto R do nonce e o ponto de verificação X" });
    M.C.pts.forEach(p => { const d = dot(pg, { r: 0.08, pal: 'paper', name: `(${p[0]}, ${p[1]})` }); d.position.copy(Bd.P(...p, 0.06)); });
    const big = (P, pal, name) => { const d = moved(dot(pg, { r: 0.16, pal, name })); d.position.copy(Bd.P(...P, 0.1)); return d; };
    big(M.G, 'blue', 'G'); big(M.PUB, 'ink', 'Q'); const dR = big(M.SIG.R, 'red', "R = k·G"); const dX = big(M.VER.X, 'red', 'X');
    const tg = asm('sigtok', root, { title: "A assinatura", sub: `(r, s) = (${M.SIG.r}, ${M.SIG.s})` });
    const sig = token(tg, "Assinatura (r, s)", 'red', [1.2, 0.36, 0.8]);
    let st = M.ecdsaAt(0);
    labels.push(mark("ECDSA, resolvido", () => V(bc.x - 6.2, bc.y + 2.8, bc.z), 'board'),
      ...rows(L.length, bc.x - 6.1, bc.y + 2.2, bc.z, 0.5, i => (i < st.lines ? `${esc(L[i][0]).padEnd(24)} ${i === 6 || i === 5 ? R(L[i][1]) : i === L.length - 1 ? B(L[i][1]) : L[i][1]}` : '')),
      live(() => (st.lines > 4 ? dR.position.clone().add(V(0.25, 0.35, 0)) : null), () => "<i>R</i>", "vec red"),
      live(() => (st.lines > 8 ? dX.position.clone().add(V(0.25, -0.35, 0)) : null), () => "<i>X</i> = <i>R</i>", "vec red"));
    ups.push(s => {
      st = M.ecdsaAt(M.T(s, 'ecdsa'));
      dR.visible = st.lines > 4; dX.visible = st.lines > 8;
      sig.position.set(bc.x + 4.4, 0.4, bc.z + 2.2); scaleIn(sig, st.lines > 6 ? st.fade : 0);
    });
  }

  // ---------- 2.5 two signatures with the same nonce, and the key they give away ----------
  {
    const ox = ST.reuse, bc = V(ox, 3.6, -1.4), L = M.REUSE_LINES;
    const sg = asm('twosigs', root, { title: "Duas assinaturas, um nonce", sub: `k = ${M.NONCE} nas duas vezes: o mesmo R, portanto o mesmo r` });
    [-4, 4].forEach((x, i) => { part(sg, box(5.2, 0.4, 2.4, 0.05), { pal: 'paper', tone: 'mid', name: `Assinatura ${i + 1}`, pos: [ox + x, 0.2, 2.6] }); });
    const wg = asm('recover', root, { title: "Recuperando a chave", sub: "duas equações, duas incógnitas (k e d)" });
    board(wg, bc, 13.6, 4.0, "A álgebra");
    const kg = asm('leaked', root, { title: "A chave privada vazada", sub: `d = ${M.D_REC}: qualquer pessoa pode agora assinar como Alice` });
    const lk = token(kg, "Chave privada recuperada", 'red', [1.0, 0.6, 0.6]);
    let st = M.reuseAt(0);
    labels.push(mark(esc(M.MSG), () => V(ox - 6.2, 1.5, 2.6), 'val'), mark(esc(M.MSG2), () => V(ox + 1.8, 1.5, 2.6), 'val'),
      mark(`(r, s) = (${R(M.SIG.r)}, ${M.SIG.s})`, () => V(ox - 6.2, 0.45, 2.6), 'val'), mark(`(r, s) = (${R(M.SIG2.r)}, ${M.SIG2.s})`, () => V(ox + 1.8, 0.45, 2.6), 'val'),
      ...rows(L.length, bc.x - 6.5, bc.y + 1.3, bc.z, 0.55, i => (i < st.lines ? `${esc(L[i][0]).padEnd(26)} ${i === L.length - 1 ? R(L[i][1]) : L[i][1]}` : '')),
      live(() => (st.lines >= L.length ? V(ox + 7.2, 1.5, 0.4) : null), () => R(`d = ${M.D_REC} = a chave verdadeira ✓`), 'val'));
    ups.push(s => { st = M.reuseAt(M.T(s, 'reuse')); lk.position.set(ox + 7.2, 0.3, -0.6); scaleIn(lk, st.lines >= L.length ? st.fade : 0); });
  }

  // ---------- 2.6 a public key becomes an address: Bitcoin's row and Ethereum's ----------
  {
    const ox = ST.addr, sc = 0.1, gap = 1.6;
    const lay = steps => { let x = 0; return steps.map(([, b]) => { const w = Math.max(b * sc, 1.2), c = x + w / 2; x += w + gap; return [c, w]; }).map(([c, w], _, a) => [c - (a.at(-1)[0] + a.at(-1)[1] / 2) / 2, w]); };
    const rowsOf = [[M.BTC_STEPS, -2.4, 'btc', "Bitcoin (P2PKH legado)"], [M.ETH_STEPS, 4.4, 'eth', "Ethereum"]];
    const toks = [];
    rowsOf.forEach(([steps, z, k, title]) => {
      const g = asm(k, root, { title, sub: steps.map(s => s[0]).join(' → ') });
      const L = lay(steps);
      L.forEach(([c, w], i) => part(g, box(w, 0.6 + 0.02 * steps[i][1], 1.6, 0.06), { pal: i === steps.length - 1 ? 'blue' : i === 0 ? 'paper' : 'base', tone: 'mid', name: `${steps[i][0]}: ${steps[i][1]} ${i === steps.length - 1 && k === 'btc' ? 'characters' : 'bytes'}`, pos: [ox + c, 0.3 + 0.01 * steps[i][1], z] }));
      L.slice(1).forEach(([c, w], i) => link(g, V(ox + L[i][0] + L[i][1] / 2, 0.3, z), V(ox + c - w / 2, 0.3, z), "Próxima etapa"));
      labels.push(...L.map(([c, w], i) => mark(`${esc(steps[i][0])}<br>${steps[i][1]} ${i === steps.length - 1 ? 'chars' : 'bytes'}`, () => V(ox + c - w / 2, 0.9 + 0.02 * steps[i][1], z + (i % 2 ? -1.5 : 1.2)), 'val')));
      toks.push([token(g, "A chave, sendo transformada em endereço", 'red', [0.5, 0.5, 0.5]), L, z, steps.length]);
    });
    labels.push(mark("Bitcoin", () => V(ox - 13.5, 0.6, -2.4), 'board'), mark("Ethereum", () => V(ox - 13.5, 0.6, 4.4), 'board'));
    ups.push(s => {
      const a = M.addrAt(M.T(s, 'addr'));
      toks.forEach(([tk, L, z, n]) => { const f = Math.min(n - 1, a.step * (n - 1) / (M.BTC_STEPS.length - 1)), i = Math.floor(f), w = f - i, x = L[Math.min(i + 1, n - 1)][0] * w + L[i][0] * (1 - w); tk.position.set(ox + x, 1.9, z - 1.2); scaleIn(tk, a.fade); });
    });
  }

  // ---------- 2.7 a recovery phrase: 128 random bits and a 4-bit checksum, cut into 12 words of 11 bits ----------
  {
    const ox = ST.seed, n = M.ALL_BITS.length, cw = 0.26, gx = 0.34, perRow = M.WORD_BITS * 4, rowsN = Math.ceil(n / perRow);
    const xAt = i => { const w = i % perRow, g = Math.floor(w / M.WORD_BITS); return ox - (perRow * cw + 3 * gx) / 2 + w * cw + g * gx; }, zAt = i => -2.4 + Math.floor(i / perRow) * 2.2;
    const eg = asm('entropy', root, { title: "A entropia", sub: `${M.ENT} bits aleatórios` });
    const ones = swarm(eg, new THREE.BoxGeometry(cw * 0.8, 0.4, 0.8), n, { pal: 'blue', tone: 'mid', name: "Um bit 1" });
    const zeros = swarm(eg, new THREE.BoxGeometry(cw * 0.8, 0.1, 0.8), n, { pal: 'paper', tone: 'lo', name: "Um bit 0" });
    const cg = asm('checksum', root, { title: "O checksum", sub: `os primeiros ${M.CS} bits do SHA-256(entropia)` });
    const chk = swarm(cg, new THREE.BoxGeometry(cw * 0.8, 0.4, 0.8), M.CS, { pal: 'red', tone: 'mid', name: "Um bit de checksum" });
    const wg = asm('words', root, { title: "As palavras", sub: `${M.WORDS} grupos de ${M.WORD_BITS} bits, cada um um índice em uma lista de ${M.WORDLIST} palavras` });
    part(wg, box(perRow * cw + 3 * gx + 0.6, 0.06, rowsN * 2.2, 0.02), { pal: 'board', tone: 'faint', name: "A frase", pos: [ox, 0.03, -2.4 + (rowsN - 1) * 1.1] });
    let st = M.seedAt(0);
    labels.push(...M.WORD_IDX.map((w, j) => live(() => V(xAt(j * M.WORD_BITS) - 0.05, 0.3, zAt(j * M.WORD_BITS) + 0.9), () => (j < st.words ? `${j + 1}: #${w}` : ''), 'val')),
      mark(`entropia ${M.ENT_HEX.slice(0, 16)}…`, () => V(ox - 6.4, 0.3, -4.0), 'val'), mark(`checksum ${M.CHECK_BITS}`, () => V(xAt(n - 1) + 0.6, 0.3, zAt(n - 1)), "val em vermelho"));
    ups.push(s => {
      st = M.seedAt(M.T(s, 'seed'));
      ones.begin(); zeros.begin(); chk.begin();
      for (let i = 0; i < n; i++) { const x = xAt(i), z = zAt(i); if (i >= M.ENT) chk.put(x, 0.22, z); else if (M.ALL_BITS[i] === '1') ones.put(x, 0.22, z); else zeros.put(x, 0.07, z); }
      ones.end(); zeros.end(); chk.end();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
