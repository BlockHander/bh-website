// The figure: one scene per idea, spread along +x. A miner is a paper machine hashing a header again and again; each
// try lands on a long strip, the space of all hashes, with the target line near its start; graphs stand on graph paper;
// blocks are slabs; a fork is two slabs at one height.
// Color code: red is the subject of the idea: the winning hash, the block just found, the attacker and his chain, the
// stale block. Blue is the second quantity: the target, the honest chain, the expected value, the supply. Grey is a
// miss. Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, curve, dot, bars, region, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { esc, R, B, mark, live, MAT, moved, scaleIn, board, rows, slab, machine, token, link, rod, setRod } from '../figs.js';
import * as M from './model.js';

export const ST = { pow: 0, tries: 40, expo: 80, retarget: 120, fork: 160, race: 200, supply: 240 };
const PH = 0.5;
const hexFrac = h => parseInt(h.slice(0, 8), 16) / 2 ** 32;   // where a hash falls among all hashes, 0..1

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a miner trying nonces; each hash lands on the strip of all hashes ----------
  {
    const ox = ST.pow, L = 18, x0 = ox - 7, mc = V(ox - 11, 0, 0), sx = f => x0 + L * f;
    const mg = asm('miner', root, { title: "Um minerador", sub: "calcula o hash do cabeçalho com nonce 0, 1, 2, … até que um hash seja baixo o bastante" });
    machine(mg, mc, "Minerador", { w: 3.0, h: 2.4, d: 2.4 });
    const sg = asm('hashes', root, { title: "Todos os hashes possíveis", sub: "de 0 a 2²⁵⁶ − 1, dispostos da esquerda para a direita" });
    part(sg, box(L, 0.2, 1.6, 0.04), { pal: 'board', tone: 'lo', name: "O espaço de hashes", pos: [ox + 2, 0.1, 0] });
    const tg = asm('target', root, { title: "O alvo", sub: `um hash precisa ficar abaixo dele: aqui, começar com ${M.ZEROS} dígitos hexadecimais zero` });
    part(tg, box(0.1, 1.4, 2.0, 0.02), { pal: 'blue', tone: 'hi', name: "Alvo", pos: [sx(M.P_TRY) + 0.05, 0.7, 0] });
    part(tg, box(Math.max(L * M.P_TRY, 0.08), 0.24, 1.6, 0.02), { pal: 'blue', tone: 'mid', name: "Abaixo do alvo", pos: [x0 + Math.max(L * M.P_TRY, 0.08) / 2, 0.13, 0] });
    const dots = M.TRIES.map((t, i) => moved(dot(sg, { r: 0.2, pal: i === M.SHOW - 1 ? 'red' : 'dark', name: `Nonce ${t.nonce}: ${t.hash.slice(0, 8)}…` })));
    let st = M.powAt(0);
    labels.push(mark('0', () => V(x0 - 0.2, 0.3, 1.2), 'tick'), mark('2<sup>256</sup>', () => V(x0 + L, 0.3, 1.2), 'tick'), mark('target', () => V(sx(M.P_TRY) - 0.4, 1.8, 0), "vec blue"),
      live(() => V(mc.x - 1.6, 3.2, 0), () => `nonce ${M.TRIES[st.k].nonce}`, 'val'),
      live(() => V(mc.x - 1.6, 3.8, 0), () => (st.k === M.SHOW - 1 ? R(`${M.TRIES[st.k].hash.slice(0, 16)}…  abaixo!`) : `${M.TRIES[st.k].hash.slice(0, 16)}…`), 'val'),
      live(() => (st.k === M.SHOW - 1 ? V(mc.x - 1.6, 4.4, 0) : null), () => `após ${M.MINED[0].tries.toLocaleString('en-US')} tentativas`, "val em vermelho"));
    ups.push(s => {
      st = M.powAt(M.T(s, 'pow'));
      dots.forEach((d, i) => { const f = hexFrac(M.TRIES[i].hash); d.position.set(sx(f), 0.45, 0); scaleIn(d, i <= st.k ? st.fade : 0); });
    });
  }

  // ---------- 4.1 six toy blocks, really mined: tries per block, against the expected 16³ ----------
  {
    const ox = ST.tries, Bd = graphBoard(root, { at: [ox - 7, 0.4, -1], x: [0, M.NBLK + 1], y: [0, 20000], unit: [2, 0.00035], grid: [1, 2000], ticks: [1, 5000], axes: true });
    const bg = asm('triebars', root, { title: "Tentativas por bloco", sub: `seis blocos de brinquedo, cada um minerado até que seu hash comece com ${M.ZEROS} zeros` });
    const br = bars(Bd, bg, M.NBLK, { pal: 'red', name: "Tentativas para um bloco", opacity: 0.9 });
    const eg = asm('expect', root, { title: "O número esperado de tentativas", sub: `16³ = ${M.EXPECT.toLocaleString('en-US')}` });
    const el = rod(eg, { r: 0.05, pal: 'blue', name: "Tentativas esperadas" }); setRod(el, Bd.P(0, M.EXPECT, 0.1), Bd.P(M.NBLK + 1, M.EXPECT, 0.1));
    let st = M.triesAt(0);
    labels.push(...Bd.tickLabels({ xName: 'block', yName: 'tries' }), mark(`expected ${M.EXPECT.toLocaleString('en-US')}`, () => Bd.P(M.NBLK + 1, M.EXPECT).add(V(0.2, 0.3, 0)), 'val blue'),
      ...M.MINED.map((m, i) => live(() => (i < st.n ? Bd.P(i + 0.75, Math.min(m.tries, 19000)).add(V(0, 0.4, 0.2)) : null), () => m.tries.toLocaleString('en-US'), 'val')));
    ups.push(s => { st = M.triesAt(M.T(s, 'tries')); br.set(M.MINED.map((m, i) => i < st.n ? [i + 0.6, i + 1.4, Math.min(m.tries, 20000) * (i === st.n - 1 ? st.grow : 1)] : null)); });
  }

  // ---------- 4.2 the time to the next block: an exponential density ----------
  {
    const ox = ST.expo, Bd = graphBoard(root, { at: [ox - 9, 0.4, -1], x: [0, 40], y: [0, 0.1], unit: [0.45, 60], grid: [5, 0.02], ticks: [10, 0.05], axes: true });
    const cg = asm('density', root, { title: "Minutos até o próximo bloco", sub: `exponencial, média de ${M.MEAN} minutos` });
    curve(Bd, cg, M.pdf, 0, 40, { pal: 'blue', name: "Densidade" });
    const tg = asm('tail', root, { title: "Esperar mais que t", sub: "a área à direita: e^(−t/10)" });
    const rg = region(Bd, tg, { pal: 'red', opacity: 0.3, name: "Chance de esperar mais" });
    const d = moved(dot(tg, { r: 0.14, pal: 'red', name: 't' }));
    let st = M.expoAt(0);
    labels.push(...Bd.tickLabels({ xName: 'minutes', yName: 'density' }), live(() => Bd.P(st.x, M.pdf(st.x)).add(V(0.4, 0.6, 0)), () => `P(espera > ${st.x.toFixed(0)} min) = ${(100 * M.pLonger(st.x)).toFixed(1)}%`, "val em vermelho"));
    ups.push(s => { st = M.expoAt(M.T(s, 'expo')); rg.set(() => 0, M.pdf, st.x, 40); d.position.copy(Bd.P(st.x, M.pdf(st.x), 0.1)); });
  }

  // ---------- 4.3 retargeting: hash power jumps, blocks speed up, difficulty catches up ----------
  {
    const ox = ST.retarget, n = M.POWER.length, Bd = graphBoard(root, { at: [ox - 9, 0.4, -1], x: [0, n], y: [0, 16], unit: [3, 0.42], grid: [1, 2], ticks: [1, 4], axes: true });
    const ig = asm('interval', root, { title: "Minutos médios por bloco", sub: "em cada janela de 2016 blocos" });
    const br = bars(Bd, ig, n, { pal: 'blue', name: "Minutos por bloco" });
    const hg = asm('power', root, { title: "Poder de hash", sub: "a velocidade total de hash dos mineradores, relativa ao início" });
    const hp = M.POWER.map((h, i) => { const m = rod(hg, { r: 0.06, pal: 'red', name: `Poder de hash ×${h}` }); setRod(m, Bd.P(i, 8 * h, 0.12), Bd.P(i + 1, 8 * h, 0.12)); return m; });
    const tg = rod(ig, { r: 0.03, pal: 'ink', name: "meta de 10 minutos" }); setRod(tg, Bd.P(0, M.MEAN, 0.1), Bd.P(n, M.MEAN, 0.1));
    let st = M.retargetAt(0);
    labels.push(...Bd.tickLabels({ xName: 'window', yName: 'min/block' }), mark("meta de 10 minutos", () => Bd.P(n, M.MEAN).add(V(0.2, 0.3, 0)), 'val'),
      ...M.WINDOWS.map((w, i) => live(() => (i < st.x ? Bd.P(i + 0.2, w.interval).add(V(0, 0.5, 0.2)) : null), () => `${w.interval.toFixed(1)} min<br>D ${w.d.toFixed(2)}`, 'val')),
      mark("poder de hash", () => Bd.P(0, 8).add(V(-2.6, 0, 0)), "val em vermelho"));
    ups.push(s => { st = M.retargetAt(M.T(s, 'retarget')); br.set(M.WINDOWS.map((w, i) => (i < st.x ? [i + 0.15, i + 0.85, w.interval * Math.min(1, st.x - i)] : null))); hp.forEach((m, i) => { m.visible = i < st.x; }); });
  }

  // ---------- 4.4 a fork at one height, settled by the next block ----------
  {
    const ox = ST.fork, gap = 4.6, x = i => ox - 9 + i * gap, H = M.FORK_H;
    const cg = asm('mainchain', root, { title: "A cadeia até agora", sub: "todos os nós concordam até aqui" });
    for (let i = 0; i < H; i++) { slab(cg, V(x(i), 0, 0), `Bloco ${i + 1}`, { w: 3.2, d: 2.4 }); if (i) link(cg, V(x(i - 1) + 1.6, 0.25, 0), V(x(i) - 1.6, 0.25, 0), "Ponteiro de hash"); }
    const ag = asm('blockA', root, { title: "Bloco A", sub: "encontrado por um minerador…" });
    const bg = asm('blockB', root, { title: "Bloco B", sub: "…enquanto outro encontrou um bloco diferente na mesma altura: o obsoleto, no fim" });
    const nxt = asm('next', root, { title: "O próximo bloco", sub: "construído sobre A: o ramo de A agora tem mais trabalho" });
    const A = slab(ag, V(x(H), 0, -2.4), "Bloco A", { w: 3.2, d: 2.0, pal: 'blue' }), Bk = slab(bg, V(x(H), 0, 2.4), "Bloco B", { w: 3.2, d: 2.0, pal: 'red' }), N = slab(nxt, V(x(H + 1), 0, -2.4), "Próximo bloco", { w: 3.2, d: 2.0, pal: 'blue' });
    [A, Bk, N].forEach(g => g.traverse(o => { if (o.isMesh) o.userData.home = null; }));
    const la = link(ag, V(x(H - 1) + 1.6, 0.25, 0), V(x(H) - 1.6, 0.25, -2.4), "A → bloco 4"), lb = link(bg, V(x(H - 1) + 1.6, 0.25, 0), V(x(H) - 1.6, 0.25, 2.4), "B → bloco 4"), ln = link(nxt, V(x(H) + 1.6, 0.25, -2.4), V(x(H + 1) - 1.6, 0.25, -2.4), "Próximo → A");
    let st = M.forkAt(0);
    labels.push(live(() => (st.split > 0.5 && st.settle < 0.5 ? V(x(H) - 1.4, 2.6, -2.4) : null), () => "os nós discordam: alguns em A, outros em B", 'val'),
      live(() => (st.settle > 0.5 ? V(x(H) - 1.4, 0.8, 4.0) : null), () => R("B está obsoleto: suas transações voltam para a mempool"), 'val'));
    ups.push(s => {
      st = M.forkAt(M.T(s, 'fork'));
      scaleIn(A, st.a * st.fade); scaleIn(la, st.a * st.fade); scaleIn(Bk, st.b * st.fade * (1 - 0.5 * st.settle)); scaleIn(lb, st.b * st.fade * (1 - st.settle)); scaleIn(N, st.next * st.fade); scaleIn(ln, st.next * st.fade);
      Bk.position.y = -0.8 * st.settle;
    });
  }

  // ---------- 4.5 an attacker catching up from z blocks behind: Nakamoto's odds ----------
  {
    const ox = ST.race, Bd = graphBoard(root, { at: [ox - 8, 0.4, -1], x: [0, 30], y: [0, 1], unit: [0.55, 7], grid: [2, 0.1], ticks: [5, 0.5], axes: true });
    const cg = asm('odds', root, { title: "As chances do atacante", sub: "de algum dia alcançar partindo de z blocos atrás, por fatia de poder de hash q" });
    M.QS.forEach((q, i) => curve(Bd, cg, z => M.catchUp(q, Math.round(z)), 0, 30, { n: 600, pal: i ? 'red' : 'blue', name: `q = ${q}` }));
    const dg = asm('zdot', root, { title: "Confirmações", sub: "blocos construídos sobre o bloco do pagamento" });
    const ds = M.QS.map((q, i) => moved(dot(dg, { r: 0.15, pal: i ? 'red' : 'blue', name: `q = ${q}` })));
    let st = M.raceAt(0);
    labels.push(...Bd.tickLabels({ xName: "z, blocos atrás", yName: 'P(catch up)' }), mark("q = 10%", () => Bd.P(2, 0.3), 'val blue'), mark("q = 30%", () => Bd.P(9, 0.35), "val em vermelho"),
      live(() => Bd.P(Math.round(st.z), 0.9), () => `z = ${Math.round(st.z)}: ${M.QS.map(q => `${(100 * M.catchUp(q, Math.round(st.z))).toFixed(2)}%`).join(' · ')}`, 'val'));
    ups.push(s => { st = M.raceAt(M.T(s, 'race')); ds.forEach((d, i) => d.position.copy(Bd.P(Math.round(st.z), M.catchUp(M.QS[i], Math.round(st.z)), 0.1))); });
  }

  // ---------- 4.6 the subsidy halving every 210,000 blocks (left), and the supply it adds up to (right) ----------
  {
    const ox = ST.supply, E8 = 8, Bd = graphBoard(root, { at: [ox - 13, 0.4, -1], x: [0, E8], y: [0, 50], unit: [1.3, 0.14], grid: [1, 5], ticks: [2, 10], axes: true });
    const Bs = graphBoard(root, { at: [ox + 1.5, 0.4, -1], x: [0, E8], y: [0, 21], unit: [1.3, 0.333], grid: [1, 1], ticks: [2, 7], axes: true });
    const sg = asm('subsidy', root, { title: "O subsídio do bloco", sub: "moedas novas por bloco, caindo pela metade a cada era de 210,000 blocos" });
    const br = bars(Bd, sg, E8, { pal: 'red', name: "Subsídio" });
    const tg = asm('total', root, { title: "Oferta total", sub: `aproximando-se de ${M.supplyStr} moedas` });
    const tot = e => { const i = Math.min(M.ERAS.length - 1, Math.floor(e)), prev = i ? M.ERAS[i - 1].total : 0; return (prev + (M.ERAS[i].total - prev) * (e - i)) / M.SAT / 1e6; };
    curve(Bs, tg, tot, 0, E8, { pal: 'blue', name: "Total de moedas, em milhões" });
    const d = moved(dot(tg, { r: 0.14, pal: 'blue', name: "Oferta agora" }));
    let st = M.supplyAt(0);
    const era = () => Math.min(E8 - 1, Math.floor(st.era));
    labels.push(...Bd.tickLabels({ xName: 'era', yName: "moedas por bloco" }), ...Bs.tickLabels({ xName: 'era', yName: "total, em milhões" }),
      live(() => Bd.P(era() + 0.1, M.ERAS[era()].sub / M.SAT + 4), () => `${M.ERAS[era()].sub / M.SAT}`, "val em vermelho"),
      live(() => Bs.P(st.era, tot(st.era)).add(V(0.3, 0.6, 0)), () => `${tot(st.era).toFixed(2)} M`, 'val blue'));
    ups.push(s => { st = M.supplyAt(M.T(s, 'supply')); br.set(M.ERAS.slice(0, E8).map((e, i) => (i < st.era ? [i + 0.1, i + 0.9, e.sub / M.SAT] : null))); d.position.copy(Bs.P(st.era, tot(st.era), 0.1)); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
