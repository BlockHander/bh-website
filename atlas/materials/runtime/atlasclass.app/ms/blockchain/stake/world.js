// The figure: one scene per idea, spread along +x. Validators are paper machines with their stake as a stack of
// coins; votes and messages are small tokens or ink rods; Ethereum's slots are tiles in rows of 32 (one row per epoch)
// with a checkpoint post at the head of each row; the chain is slabs.
// Color code: red is the subject of the idea: the proposer just drawn, the lying node, the validators slashed, the
// finalized checkpoint. Blue is the second quantity: expected counts, the honest quorum, justified checkpoints, the
// proof-of-stake chain. Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { mark, live, R, moved, scaleIn, slab, machine, token, coin, link, swarm, rod, setRod } from '../figs.js';
import * as M from './model.js';

export const ST = { select: 0, bft: 40, overlap: 80, rounds: 120, epochs: 160, slash: 200, merge: 240 };
const ring = (ox, r, n, i, y = 0) => V(ox + r * Math.sin(2 * Math.PI * i / n), y, r * Math.cos(2 * Math.PI * i / n));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: six validators, their stakes as coins; proposers drawn by hash, counted on the board behind ----------
  {
    const ox = ST.select, n = M.STAKES.length, Bd = graphBoard(root, { at: [ox - 8, 0.4, -3], x: [0, n], y: [0, 100], unit: [2.6, 0.06], grid: [1, 10], ticks: [1, 20], axes: true });
    const vx = i => Bd.P(i + 0.5, 0).x;
    const vg = asm('validators', root, { title: "Pengesah", sub: "setiap satu telah mengunci deposit; pertaruhan yang lebih besar dipilih lebih kerap" });
    M.STAKES.forEach((s, i) => {
      machine(vg, V(vx(i), 0, 3), `Pengesah ${i + 1}`, { w: 1.7, h: 1.0, d: 1.5 });
      for (let k = 0; k < s / 32; k++) { const c = coin(vg, `Pengesah ${i + 1}: 32 ETH pertaruhan`, 'paper', 0.5); c.position.set(vx(i), 1.07 + 0.15 * k, 3); }
    });
    const cg = asm('counts', root, { title: "Blok yang dicadangkan", sub: `daripada ${M.SLOTS} slot, setiap pencadang dipilih dengan meng-hash nombor slot` });
    const br = bars(Bd, cg, n, { pal: 'red', name: "Kali dipilih untuk mencadangkan", opacity: 0.9 });
    const eg = asm('fair', root, { title: "Bahagian saksama", sub: "slot × pertaruhan ÷ jumlah pertaruhan" });
    const ex = M.STAKES.map((s, i) => rod(eg, { r: 0.05, pal: 'blue', name: `Pengesah ${i + 1}: dijangka` }));
    const pg = asm('proposer', root, { title: "Pencadang slot ini", sub: "pengesah yang julat pertaruhannya dijatuhi hash" });
    const tok = token(pg, "Pencadang slot ini", 'red', [0.7, 0.4, 0.7]);
    let st = M.selectAt(0);
    labels.push(...Bd.tickLabels({ xName: 'validator', yName: 'blocks' }),
      ...M.STAKES.map((s, i) => mark(`${s} ETH`, () => V(vx(i) - 0.5, 0.2, 4.3), 'val')),
      ...M.STAKES.map((s, i) => live(() => Bd.P(i + 0.25, M.countTo(st.n)[i] + 8), () => `${M.countTo(st.n)[i]}`, 'val')),
      live(() => V(ox - 9, 7.6, -3), () => `slot ${st.n}`, "val merah"));
    ups.push(s => {
      st = M.selectAt(M.T(s, 'select'));
      const c = M.countTo(st.n);
      br.set(c.map((k, i) => [i + 0.2, i + 0.8, k]));
      M.STAKES.forEach((sk, i) => { const e = st.n * sk / M.TOTAL; setRod(ex[i], Bd.P(i + 0.1, e, 0.1), Bd.P(i + 0.9, e, 0.1)); });
      const p = M.PICKS[st.n - 1]; tok.position.set(vx(p), 1.4 + 0.15 * M.STAKES[p] / 32 + 0.3, 3); scaleIn(tok, 1);
    });
  }

  // ---------- 5.1 four nodes, one lying: every honest node still reaches the same value ----------
  {
    const ox = ST.bft, n = M.BFT_N, at = i => ring(ox, 5, n, i + 0.5);
    const ng = asm('honest', root, { title: "Nod jujur", sub: "mengikut protokol dan menghantar nilai yang sama kepada semua orang" });
    const tg = asm('traitor', root, { title: "Nod Byzantine", sub: "boleh berbohong, berdiam diri, atau memberitahu setiap nod sesuatu yang berbeza" });
    for (let i = 0; i < n; i++) machine(i === M.TRAITOR ? tg : ng, at(i), i === M.TRAITOR ? "Nod Byzantine" : `Nod jujur ${i + 1}`, { w: 1.8, h: 1.2, d: 1.8, pal: i === M.TRAITOR ? 'red' : 'paper' });
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) link(ng, at(i).setY(0.08), at(j).setY(0.08), "Pautan", 'dark', 0.03);
    const mg = asm('messages', root, { title: "Mesej", sub: "setiap nod menghantar nilainya kepada tiga yang lain" });
    const toks = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) toks.push({ i, j, m: token(i === M.TRAITOR ? tg : mg, i === M.TRAITOR ? "Mesej yang bercanggah" : "Mesej yang jujur", i === M.TRAITOR ? 'red' : 'blue', [0.4, 0.3, 0.4]) });
    let st = M.bftAt(0);
    const lie = j => (j % 2 ? 'B' : 'A');
    labels.push(...[0, 1, 2].map(i => live(() => (st.tally > 0.5 ? at(i).add(V(-1.6, 2.2, 0)) : null), () => `A A ${lie(i)} → A`, 'val')),
      live(() => at(M.TRAITOR).add(V(-1.6, 2.2, 0)), () => R("menghantar A kepada sesetengah, B kepada yang lain"), 'val'),
      mark(`n = ${n}, f = ${M.BFT_F}: kuorum ${M.quorum(n)}`, () => V(ox - 3, 0.2, 6.6), 'val blue'));
    ups.push(s => {
      st = M.bftAt(M.T(s, 'bft'));
      toks.forEach(({ i, j, m }) => { m.position.lerpVectors(at(i).setY(1.6), at(j).setY(1.6), st.send); scaleIn(m, st.send > 0.02 && st.send < 0.98 ? st.fade : 0); });
    });
  }

  // ---------- 5.2 two quorums of 5 out of 7 share at least 3 nodes: f + 1, so one honest ----------
  {
    const ox = ST.overlap, at = (i, y = 0) => ring(ox, 6, M.QN, i, y);
    const ng = asm('ring', root, { title: "Pengesah", sub: `${M.QN} daripadanya, paling banyak ${M.QF} Byzantine` });
    for (let i = 0; i < M.QN; i++) part(ng, cyl(0.9, 0.5, 32), { pal: 'paper', tone: 'mid', name: `Pengesah ${i + 1}`, pos: at(i, 0.25).toArray() });
    const ag = asm('quorumA', root, { title: "Kuorum A", sub: `${M.QQ} pengesah menandatangani blok A` });
    const bg = asm('quorumB', root, { title: "Kuorum B", sub: `${M.QQ} pengesah menandatangani blok B yang bercanggah` });
    const og = asm('both', root, { title: "Pertindihan", sub: `sekurang-kurangnya 2 × ${M.QQ} − ${M.QN} = ${M.minOverlap(M.QN)} pengesah menandatangani kedua-duanya` });
    const A = M.QA.map(i => moved(part(ag, box(0.6, 0.3, 0.6, 0.04), { pal: 'blue', tone: 'hi', name: "Menandatangani A", pos: at(i, 0.65).add(V(-0.35, 0, 0)).toArray() })));
    const B = M.QB.map(i => moved(part(bg, box(0.6, 0.3, 0.6, 0.04), { pal: 'red', tone: 'hi', name: "Menandatangani B", pos: at(i, 0.65).add(V(0.35, 0, 0)).toArray() })));
    const O = M.QBOTH.map(i => moved(part(og, cyl(1.15, 0.08, 40), { pal: 'red', tone: 'mid', name: "Menandatangani kedua-duanya", pos: at(i, 0.04).toArray() })));
    let st = M.overlapAt(0);
    labels.push(live(() => (st.both > 0.5 ? V(ox - 3.4, 0.4, 8.2) : null), () => `${M.QBOTH.length} menandatangani kedua-duanya: paling banyak ${M.QF} ialah Byzantine, jadi seorang jujur`, "val merah"),
      mark('A', () => at(0, 1.4).add(V(-0.6, 0, 0)), 'val blue'), mark('B', () => at(6, 1.4).add(V(0.4, 0, 0)), "val merah"));
    ups.push(s => {
      st = M.overlapAt(M.T(s, 'overlap'));
      A.forEach(m => scaleIn(m, st.a)); B.forEach(m => scaleIn(m, st.b)); O.forEach(m => scaleIn(m, st.both));
    });
  }

  // ---------- 5.3 one round as a message chart: propose, prepare, commit ----------
  {
    const ox = ST.rounds, n = M.RN, L = 18, x0 = ox - L / 2, z = i => -3.6 + i * 2.4, seg = L / 3, px = (p, f) => x0 + seg * (p + f);
    const lg = asm('lines', root, { title: "Empat pengesah", sub: "masa berjalan dari kiri ke kanan; setiap garisan ialah satu pengesah" });
    for (let i = 0; i < n; i++) part(lg, box(L, 0.12, 0.3, 0.02), { pal: i ? 'paper' : 'blue', tone: 'mid', name: i ? `Pengesah ${i + 1}` : "Pengesah 1, ketua", pos: [ox, 0.06, z(i)] });
    for (let p = 1; p < 3; p++) part(lg, box(0.05, 0.05, 2.4 * n, 0.01), { pal: 'dark', tone: 'lo', name: "Sempadan fasa", pos: [px(p, 0), 0.05, z(1.5)] });
    const groups = M.PHASES.map(([name], p) => asm(name, root, { title: ["Propose", "Prepare", "Commit"][p], sub: ["ketua menghantar blok kepada semua", "semua orang memberitahu semua orang ia melihat blok itu", "semua orang memberitahu semua orang ia sedia untuk komit"][p] }));
    const arrows = M.PHASES.map(([, k], p) => {
      const out = [];
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && (p || i === 0)) out.push(link(groups[p], V(px(p, 0.12), 0.2, z(i)), V(px(p, 0.88), 0.2, z(j)), "Satu mesej", p === 2 ? 'red' : p ? 'blue' : 'dark', 0.035));
      return out;
    });
    let st = M.roundsAt(0);
    labels.push(...M.PHASES.map(([name, k], p) => mark(`${name}: ${k}`, () => V(px(p, 0.3), 0.3, z(-0.8)), 'val')),
      live(() => V(ox - 2, 0.3, z(n) + 0.6), () => `${M.PHASES.slice(0, Math.ceil(st.ph)).reduce((s, [, k]) => s + k, 0)} mesej setakat ini`, 'val'));
    ups.push(s => {
      st = M.roundsAt(M.T(s, 'rounds'));
      arrows.forEach((a, p) => a.forEach(m => { m.visible = st.ph - p > 0.01; }));
    });
  }

  // ---------- 5.4 Ethereum's clock: rows of 32 slots, a checkpoint at the head of each ----------
  {
    const ox = ST.epochs, w = 0.5, x0 = ox - 7, z = e => -3 + e * 2.2, sx = k => x0 + k * w;
    const tg = asm('slots', root, { title: "Slot", sub: `${M.SLOT_S} saat setiap satu; satu pencadang blok setiap slot` });
    const tiles = swarm(tg, box(0.42, 0.22, 1.2, 0.03), M.NEP * M.EPOCH_SLOTS, { pal: 'paper', tone: 'mid', name: "Satu slot", r: 20 });
    const cg = asm('checkpoints', root, { title: "Pusat semakan", sub: "slot pertama setiap epoch; pengesah mengundinya" });
    const post = (e, pal, nm) => moved(part(cg, box(0.7, 1.6, 1.4, 0.04), { pal, tone: 'mid', name: nm, pos: [x0 - 1, 0.8, z(e)] }));
    const P = Array.from({ length: M.NEP }, (_, e) => ({ p: post(e, 'paper', `Pusat semakan ${e + 1}: menunggu undi`), j: post(e, 'blue', `Pusat semakan ${e + 1}: dibenarkan`), f: post(e, 'red', `Pusat semakan ${e + 1}: dimuktamadkan`) }));
    let st = M.epochsAt(0);
    labels.push(...Array.from({ length: M.NEP }, (_, e) => live(() => V(x0 + M.EPOCH_SLOTS * w + 2.6, 0.3, z(e)), () => { const k = M.status(e, st.slot); return k === 'finalized' ? R(`epoch ${e + 1}: dimuktamadkan`) : `epoch ${e + 1}: ${k}`; }, 'val')),
      mark(`32 slot = ${M.EPOCH_MIN} min`, () => V(x0, 0.3, z(-0.8)), 'val blue'));
    ups.push(s => {
      st = M.epochsAt(M.T(s, 'epochs'));
      tiles.begin();
      for (let k = 0; k < Math.floor(st.slot); k++) tiles.put(sx(k % M.EPOCH_SLOTS), 0.11, z(Math.floor(k / M.EPOCH_SLOTS)));
      tiles.end();
      P.forEach(({ p, j, f }, e) => { const k = M.status(e, st.slot); p.visible = k === 'pending'; j.visible = k === 'justified'; f.visible = k === 'finalized'; });
    });
  }

  // ---------- 5.5 two conflicting checkpoints, each with two-thirds: a third of the stake signed both, and is slashed ----------
  {
    const ox = ST.slash, gap = 2, vx = i => ox - 8 + i * gap;
    const vg = asm('stakers', root, { title: "Pengesah", sub: `${M.SN} dengan pertaruhan yang sama` });
    const stacks = Array.from({ length: M.SN }, (_, i) => { machine(vg, V(vx(i), 0, 3), `Pengesah ${i + 1}`, { w: 1.4, h: 0.8, d: 1.2 }); return [0, 1, 2].map(k => { const c = coin(vg, `Pengesah ${i + 1}: pertaruhan`, 'paper', 0.45); c.position.set(vx(i), 0.87 + 0.15 * k, 3); return c; }); });
    const ag = asm('checkA', root, { title: "Pusat semakan A", sub: `dimuktamadkan dengan ${M.SQ} daripada ${M.SN} undi` });
    const bg = asm('checkB', root, { title: "Pusat semakan B", sub: "pusat semakan yang bercanggah, juga dengan dua pertiga" });
    const cA = V(ox - 4, 0, -4), cB = V(ox + 6, 0, -4);
    slab(ag, cA, "Pusat semakan A", { w: 3.2, d: 2.2 }); slab(bg, cB, "Pusat semakan B", { w: 3.2, d: 2.2 });
    const LA = M.SA.map(i => link(ag, V(vx(i), 0.9, 3), cA.clone().setY(0.6), "Undi untuk A", 'blue', 0.04));
    const LB = M.SB.map(i => link(bg, V(vx(i), 0.9, 3), cB.clone().setY(0.6), "Undi untuk B", 'red', 0.04));
    const xg = asm('slashed', root, { title: "Dikenakan slashing", sub: "menandatangani kedua-duanya: terbukti daripada tandatangan mereka sendiri" });
    const X = M.SBOTH.map(i => moved(part(xg, box(1.6, 0.06, 1.4, 0.02), { pal: 'red', tone: 'hi', name: "Pengesah yang dikenakan slashing", pos: [vx(i), 0.03, 3] })));
    let st = M.slashAt(0);
    labels.push(live(() => (st.cut > 0.5 ? V(vx(2.6), 0.2, 5) : null), () => R(`${M.SBOTH.length} daripada ${M.SN} dikenakan slashing: satu pertiga pertaruhan`), 'val'));
    ups.push(s => {
      st = M.slashAt(M.T(s, 'slash'));
      LA.forEach(m => { m.visible = st.a > 0.02; }); LB.forEach(m => { m.visible = st.b > 0.02; }); X.forEach(m => scaleIn(m, st.both));
      M.SBOTH.forEach(i => stacks[i].forEach((c, k) => scaleIn(c, Math.min(1, Math.max(0, 3 * (1 - st.cut) - k)))));
    });
  }

  // ---------- 5.6 the Merge: proof-of-work blocks, then slots with validators; energy before and after ----------
  {
    const ox = ST.merge, gap = 3.4, x = i => ox - 12 + i * gap + (i >= M.POW_N ? 1.4 : 0);
    const wg = asm('powchain', root, { title: "Blok bukti kerja", sub: "sebelum 15 September 2022: dilombong" });
    const sg = asm('poschain', root, { title: "Blok bukti pertaruhan", sub: "selepas Merge: dicadangkan oleh pengesah, satu setiap slot 12 saat" });
    const blocks = Array.from({ length: M.POW_N + M.POS_N }, (_, i) => {
      const pos = i >= M.POW_N, g = slab(pos ? sg : wg, V(x(i), 0, 0), pos ? `Slot ${i - M.POW_N + 1}` : `Blok dilombong ${i + 1}`, { w: 2.4, d: 2.0, pal: pos ? 'blue' : 'paper' });
      g.traverse(o => { if (o.isMesh) o.userData.home = null; });
      if (i) link(pos ? sg : wg, V(x(i - 1) + 1.2, 0.25, 0), V(x(i) - 1.2, 0.25, 0), "Penuding hash");
      return g;
    });
    const mg = asm('merge', root, { title: "Merge", sub: `${M.MERGE}: rantaian yang sama, cara baharu untuk bersetuju` });
    part(mg, box(0.12, 2.4, 3.2, 0.02), { pal: 'red', tone: 'hi', name: "Merge", pos: [(x(M.POW_N - 1) + x(M.POW_N)) / 2, 1.2, 0] });
    let st = M.mergeAt(0);
    labels.push(mark("Merge", () => V((x(M.POW_N - 1) + x(M.POW_N)) / 2 - 1, 2.8, 0), "val merah"),
      mark('mined', () => V(x(1), 1.2, 1.4), 'val'), mark('validated', () => V(x(M.POW_N + 2), 1.2, 1.4), 'val blue'),
      mark(`tenaga: −${M.ENERGY_CUT}%`, () => V(x(M.POW_N + 1), 2.4, 0), 'val'));
    ups.push(s => { st = M.mergeAt(M.T(s, 'merge')); blocks.forEach((g, i) => scaleIn(g, Math.min(1, Math.max(0, st.k - i)))); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
