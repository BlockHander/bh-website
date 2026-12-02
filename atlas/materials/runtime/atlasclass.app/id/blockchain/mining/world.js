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
    const mg = asm('miner', root, { title: "Seorang penambang", sub: "meng-hash header dengan nonce 0, 1, 2, … sampai satu hash cukup rendah" });
    machine(mg, mc, "Penambang", { w: 3.0, h: 2.4, d: 2.4 });
    const sg = asm('hashes', root, { title: "Semua hash yang mungkin", sub: "dari 0 sampai 2²⁵⁶ − 1, dibentangkan dari kiri ke kanan" });
    part(sg, box(L, 0.2, 1.6, 0.04), { pal: 'board', tone: 'lo', name: "Ruang hash", pos: [ox + 2, 0.1, 0] });
    const tg = asm('target', root, { title: "Target", sub: `hash harus jatuh di bawahnya: di sini, diawali ${M.ZEROS} digit heks nol` });
    part(tg, box(0.1, 1.4, 2.0, 0.02), { pal: 'blue', tone: 'hi', name: "Sasaran", pos: [sx(M.P_TRY) + 0.05, 0.7, 0] });
    part(tg, box(Math.max(L * M.P_TRY, 0.08), 0.24, 1.6, 0.02), { pal: 'blue', tone: 'mid', name: "Di bawah target", pos: [x0 + Math.max(L * M.P_TRY, 0.08) / 2, 0.13, 0] });
    const dots = M.TRIES.map((t, i) => moved(dot(sg, { r: 0.2, pal: i === M.SHOW - 1 ? 'red' : 'dark', name: `Nonce ${t.nonce}: ${t.hash.slice(0, 8)}…` })));
    let st = M.powAt(0);
    labels.push(mark('0', () => V(x0 - 0.2, 0.3, 1.2), 'tick'), mark('2<sup>256</sup>', () => V(x0 + L, 0.3, 1.2), 'tick'), mark('target', () => V(sx(M.P_TRY) - 0.4, 1.8, 0), "vec blue"),
      live(() => V(mc.x - 1.6, 3.2, 0), () => `nonce ${M.TRIES[st.k].nonce}`, 'val'),
      live(() => V(mc.x - 1.6, 3.8, 0), () => (st.k === M.SHOW - 1 ? R(`${M.TRIES[st.k].hash.slice(0, 16)}…  di bawah!`) : `${M.TRIES[st.k].hash.slice(0, 16)}…`), 'val'),
      live(() => (st.k === M.SHOW - 1 ? V(mc.x - 1.6, 4.4, 0) : null), () => `setelah ${M.MINED[0].tries.toLocaleString('en-US')} percobaan`, "val merah"));
    ups.push(s => {
      st = M.powAt(M.T(s, 'pow'));
      dots.forEach((d, i) => { const f = hexFrac(M.TRIES[i].hash); d.position.set(sx(f), 0.45, 0); scaleIn(d, i <= st.k ? st.fade : 0); });
    });
  }

  // ---------- 4.1 six toy blocks, really mined: tries per block, against the expected 16³ ----------
  {
    const ox = ST.tries, Bd = graphBoard(root, { at: [ox - 7, 0.4, -1], x: [0, M.NBLK + 1], y: [0, 20000], unit: [2, 0.00035], grid: [1, 2000], ticks: [1, 5000], axes: true });
    const bg = asm('triebars', root, { title: "Percobaan per blok", sub: `enam blok mainan, masing-masing ditambang sampai hash-nya diawali ${M.ZEROS} nol` });
    const br = bars(Bd, bg, M.NBLK, { pal: 'red', name: "Percobaan untuk satu blok", opacity: 0.9 });
    const eg = asm('expect', root, { title: "Jumlah percobaan yang diharapkan", sub: `16³ = ${M.EXPECT.toLocaleString('en-US')}` });
    const el = rod(eg, { r: 0.05, pal: 'blue', name: "Percobaan yang diharapkan" }); setRod(el, Bd.P(0, M.EXPECT, 0.1), Bd.P(M.NBLK + 1, M.EXPECT, 0.1));
    let st = M.triesAt(0);
    labels.push(...Bd.tickLabels({ xName: 'block', yName: 'tries' }), mark(`expected ${M.EXPECT.toLocaleString('en-US')}`, () => Bd.P(M.NBLK + 1, M.EXPECT).add(V(0.2, 0.3, 0)), 'val blue'),
      ...M.MINED.map((m, i) => live(() => (i < st.n ? Bd.P(i + 0.75, Math.min(m.tries, 19000)).add(V(0, 0.4, 0.2)) : null), () => m.tries.toLocaleString('en-US'), 'val')));
    ups.push(s => { st = M.triesAt(M.T(s, 'tries')); br.set(M.MINED.map((m, i) => i < st.n ? [i + 0.6, i + 1.4, Math.min(m.tries, 20000) * (i === st.n - 1 ? st.grow : 1)] : null)); });
  }

  // ---------- 4.2 the time to the next block: an exponential density ----------
  {
    const ox = ST.expo, Bd = graphBoard(root, { at: [ox - 9, 0.4, -1], x: [0, 40], y: [0, 0.1], unit: [0.45, 60], grid: [5, 0.02], ticks: [10, 0.05], axes: true });
    const cg = asm('density', root, { title: "Menit sampai blok berikutnya", sub: `eksponensial, rata-rata ${M.MEAN} menit` });
    curve(Bd, cg, M.pdf, 0, 40, { pal: 'blue', name: "Massa jenis" });
    const tg = asm('tail', root, { title: "Menunggu lebih lama dari t", sub: "area di sebelah kanan: e^(−t/10)" });
    const rg = region(Bd, tg, { pal: 'red', opacity: 0.3, name: "Peluang menunggu lebih lama" });
    const d = moved(dot(tg, { r: 0.14, pal: 'red', name: 't' }));
    let st = M.expoAt(0);
    labels.push(...Bd.tickLabels({ xName: 'minutes', yName: 'density' }), live(() => Bd.P(st.x, M.pdf(st.x)).add(V(0.4, 0.6, 0)), () => `P(menunggu > ${st.x.toFixed(0)} mnt) = ${(100 * M.pLonger(st.x)).toFixed(1)}%`, "val merah"));
    ups.push(s => { st = M.expoAt(M.T(s, 'expo')); rg.set(() => 0, M.pdf, st.x, 40); d.position.copy(Bd.P(st.x, M.pdf(st.x), 0.1)); });
  }

  // ---------- 4.3 retargeting: hash power jumps, blocks speed up, difficulty catches up ----------
  {
    const ox = ST.retarget, n = M.POWER.length, Bd = graphBoard(root, { at: [ox - 9, 0.4, -1], x: [0, n], y: [0, 16], unit: [3, 0.42], grid: [1, 2], ticks: [1, 4], axes: true });
    const ig = asm('interval', root, { title: "Rata-rata menit per blok", sub: "pada setiap jendela 2016 blok" });
    const br = bars(Bd, ig, n, { pal: 'blue', name: "Menit per blok" });
    const hg = asm('power', root, { title: "Daya hash", sub: "total kecepatan hashing para penambang, relatif terhadap awal" });
    const hp = M.POWER.map((h, i) => { const m = rod(hg, { r: 0.06, pal: 'red', name: `Daya hash ×${h}` }); setRod(m, Bd.P(i, 8 * h, 0.12), Bd.P(i + 1, 8 * h, 0.12)); return m; });
    const tg = rod(ig, { r: 0.03, pal: 'ink', name: "target 10 menit" }); setRod(tg, Bd.P(0, M.MEAN, 0.1), Bd.P(n, M.MEAN, 0.1));
    let st = M.retargetAt(0);
    labels.push(...Bd.tickLabels({ xName: 'window', yName: 'min/block' }), mark("target 10 menit", () => Bd.P(n, M.MEAN).add(V(0.2, 0.3, 0)), 'val'),
      ...M.WINDOWS.map((w, i) => live(() => (i < st.x ? Bd.P(i + 0.2, w.interval).add(V(0, 0.5, 0.2)) : null), () => `${w.interval.toFixed(1)} mnt<br>D ${w.d.toFixed(2)}`, 'val')),
      mark("daya hash", () => Bd.P(0, 8).add(V(-2.6, 0, 0)), "val merah"));
    ups.push(s => { st = M.retargetAt(M.T(s, 'retarget')); br.set(M.WINDOWS.map((w, i) => (i < st.x ? [i + 0.15, i + 0.85, w.interval * Math.min(1, st.x - i)] : null))); hp.forEach((m, i) => { m.visible = i < st.x; }); });
  }

  // ---------- 4.4 a fork at one height, settled by the next block ----------
  {
    const ox = ST.fork, gap = 4.6, x = i => ox - 9 + i * gap, H = M.FORK_H;
    const cg = asm('mainchain', root, { title: "Rantai sejauh ini", sub: "setiap node sepakat sampai di sini" });
    for (let i = 0; i < H; i++) { slab(cg, V(x(i), 0, 0), `Blok ${i + 1}`, { w: 3.2, d: 2.4 }); if (i) link(cg, V(x(i - 1) + 1.6, 0.25, 0), V(x(i) - 1.6, 0.25, 0), "Penunjuk hash"); }
    const ag = asm('blockA', root, { title: "Balok A", sub: "ditemukan oleh satu penambang…" });
    const bg = asm('blockB', root, { title: "Balok B", sub: "…sementara yang lain menemukan blok berbeda pada tinggi yang sama: yang akhirnya basi" });
    const nxt = asm('next', root, { title: "Blok berikutnya", sub: "dibangun di atas A: cabang A kini punya kerja lebih banyak" });
    const A = slab(ag, V(x(H), 0, -2.4), "Balok A", { w: 3.2, d: 2.0, pal: 'blue' }), Bk = slab(bg, V(x(H), 0, 2.4), "Balok B", { w: 3.2, d: 2.0, pal: 'red' }), N = slab(nxt, V(x(H + 1), 0, -2.4), "Blok berikutnya", { w: 3.2, d: 2.0, pal: 'blue' });
    [A, Bk, N].forEach(g => g.traverse(o => { if (o.isMesh) o.userData.home = null; }));
    const la = link(ag, V(x(H - 1) + 1.6, 0.25, 0), V(x(H) - 1.6, 0.25, -2.4), "A → blok 4"), lb = link(bg, V(x(H - 1) + 1.6, 0.25, 0), V(x(H) - 1.6, 0.25, 2.4), "B → blok 4"), ln = link(nxt, V(x(H) + 1.6, 0.25, -2.4), V(x(H + 1) - 1.6, 0.25, -2.4), "Berikutnya → A");
    let st = M.forkAt(0);
    labels.push(live(() => (st.split > 0.5 && st.settle < 0.5 ? V(x(H) - 1.4, 2.6, -2.4) : null), () => "node berselisih: sebagian di A, sebagian di B", 'val'),
      live(() => (st.settle > 0.5 ? V(x(H) - 1.4, 0.8, 4.0) : null), () => R("B basi: transaksinya kembali ke mempool"), 'val'));
    ups.push(s => {
      st = M.forkAt(M.T(s, 'fork'));
      scaleIn(A, st.a * st.fade); scaleIn(la, st.a * st.fade); scaleIn(Bk, st.b * st.fade * (1 - 0.5 * st.settle)); scaleIn(lb, st.b * st.fade * (1 - st.settle)); scaleIn(N, st.next * st.fade); scaleIn(ln, st.next * st.fade);
      Bk.position.y = -0.8 * st.settle;
    });
  }

  // ---------- 4.5 an attacker catching up from z blocks behind: Nakamoto's odds ----------
  {
    const ox = ST.race, Bd = graphBoard(root, { at: [ox - 8, 0.4, -1], x: [0, 30], y: [0, 1], unit: [0.55, 7], grid: [2, 0.1], ticks: [5, 0.5], axes: true });
    const cg = asm('odds', root, { title: "Peluang penyerang", sub: "untuk pernah menyusul dari tertinggal z blok, menurut pangsa daya hash q" });
    M.QS.forEach((q, i) => curve(Bd, cg, z => M.catchUp(q, Math.round(z)), 0, 30, { n: 600, pal: i ? 'red' : 'blue', name: `q = ${q}` }));
    const dg = asm('zdot', root, { title: "Konfirmasi", sub: "blok yang dibangun di atas blok pembayaran" });
    const ds = M.QS.map((q, i) => moved(dot(dg, { r: 0.15, pal: i ? 'red' : 'blue', name: `q = ${q}` })));
    let st = M.raceAt(0);
    labels.push(...Bd.tickLabels({ xName: "z, blok tertinggal", yName: 'P(catch up)' }), mark("q = 10%", () => Bd.P(2, 0.3), 'val blue'), mark("q = 30%", () => Bd.P(9, 0.35), "val merah"),
      live(() => Bd.P(Math.round(st.z), 0.9), () => `z = ${Math.round(st.z)}: ${M.QS.map(q => `${(100 * M.catchUp(q, Math.round(st.z))).toFixed(2)}%`).join(' · ')}`, 'val'));
    ups.push(s => { st = M.raceAt(M.T(s, 'race')); ds.forEach((d, i) => d.position.copy(Bd.P(Math.round(st.z), M.catchUp(M.QS[i], Math.round(st.z)), 0.1))); });
  }

  // ---------- 4.6 the subsidy halving every 210,000 blocks (left), and the supply it adds up to (right) ----------
  {
    const ox = ST.supply, E8 = 8, Bd = graphBoard(root, { at: [ox - 13, 0.4, -1], x: [0, E8], y: [0, 50], unit: [1.3, 0.14], grid: [1, 5], ticks: [2, 10], axes: true });
    const Bs = graphBoard(root, { at: [ox + 1.5, 0.4, -1], x: [0, E8], y: [0, 21], unit: [1.3, 0.333], grid: [1, 1], ticks: [2, 7], axes: true });
    const sg = asm('subsidy', root, { title: "Subsidi blok", sub: "koin baru per blok, berkurang separuh setiap era 210,000 blok" });
    const br = bars(Bd, sg, E8, { pal: 'red', name: "Subsidi" });
    const tg = asm('total', root, { title: "Total pasokan", sub: `mendekati ${M.supplyStr} koin` });
    const tot = e => { const i = Math.min(M.ERAS.length - 1, Math.floor(e)), prev = i ? M.ERAS[i - 1].total : 0; return (prev + (M.ERAS[i].total - prev) * (e - i)) / M.SAT / 1e6; };
    curve(Bs, tg, tot, 0, E8, { pal: 'blue', name: "Total koin, juta" });
    const d = moved(dot(tg, { r: 0.14, pal: 'blue', name: "Penawaran sekarang" }));
    let st = M.supplyAt(0);
    const era = () => Math.min(E8 - 1, Math.floor(st.era));
    labels.push(...Bd.tickLabels({ xName: 'era', yName: "koin per blok" }), ...Bs.tickLabels({ xName: 'era', yName: "total, juta" }),
      live(() => Bd.P(era() + 0.1, M.ERAS[era()].sub / M.SAT + 4), () => `${M.ERAS[era()].sub / M.SAT}`, "val merah"),
      live(() => Bs.P(st.era, tot(st.era)).add(V(0.3, 0.6, 0)), () => `${tot(st.era).toFixed(2)} M`, 'val blue'));
    ups.push(s => { st = M.supplyAt(M.T(s, 'supply')); br.set(M.ERAS.slice(0, E8).map((e, i) => (i < st.era ? [i + 0.1, i + 0.9, e.sub / M.SAT] : null))); d.position.copy(Bs.P(st.era, tot(st.era), 0.1)); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
