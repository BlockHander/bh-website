// The figure: one scene per idea, spread along +x. Messages and digests are boards of mono text; the hash function is a
// paper machine; records and blocks are paper slabs; the 256 bits of a digest are a 16 × 16 field of small cubes.
// Color code: red is the subject of the idea: the digest being made, the changed character and the bits it flipped,
// the tampered record and the broken pointer, the proof path. Blue is the second quantity: a value being checked
// against (the stored pointer, the published root, the published commitment) and the toy hash's collision curve.
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, curve, dot, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { esc, R, B, mark, live, MAT, moved, scaleIn, board, rows, slab, machine, token, link, along, hexLines, swarm } from '../figs.js';
import * as M from './model.js';

export const ST = { hash: 0, aval: 40, bday: 80, rounds: 120, chain: 160, merkle: 200, commit: 240 };
const PH = 0.5;
const wrap = (s, n) => s.match(new RegExp(`.{1,${n}}(\\s|$)`, 'g')).map(x => x.trim());

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a message into SHA-256, a 256-bit digest out ----------
  {
    const ox = ST.hash, inC = V(ox - 8.4, 2.6, 0), outC = V(ox + 8.6, 2.6, 0), mc = V(ox, 0, 0);
    const ig = asm('input', root, { title: "Input", sub: "sebarang panjang: satu perkataan, satu halaman, satu fail penuh" });
    board(ig, inC, 6.4, 4.2, "Input");
    const hg = asm('sha', root, { title: "SHA-256", sub: "fungsi hash: sebarang input masuk, 256 bit keluar" });
    machine(hg, mc, 'SHA-256', { w: 3.4, h: 2.6, d: 2.4 });
    const og = asm('digest', root, { title: "Hadam", sub: `${M.DIGEST_BITS} bit, ditulis sebagai ${M.HEX_DIGITS} digit heks` });
    board(og, outC, 6.4, 3.0, "Hadam");
    const tk = token(hg, "Mesej, sedang masuk", 'red', [0.7, 0.5, 0.4]);
    link(hg, V(inC.x + 3.2, PH, 0), V(mc.x - 1.7, PH, 0), "Ke dalam fungsi hash"); link(og, V(mc.x + 1.7, PH, 0), V(outC.x - 3.2, PH, 0), "Keluar daripada fungsi hash");
    let st = M.hashAt(0);
    const IN = M.INPUTS.map(s => wrap(s, 22));
    labels.push(mark('input', () => V(inC.x - 3.0, inC.y + 1.75, 0), 'board'), mark("digest (heks)", () => V(outC.x - 3.0, outC.y + 1.15, 0), 'board'),
      mark('SHA-256', () => V(mc.x, 3.3, 0), 'vec'),
      ...rows(4, inC.x - 2.9, inC.y + 1.0, inC.z, 0.5, i => (IN[st.k][i] === undefined ? null : esc(IN[st.k][i]))),
      ...rows(4, outC.x - 2.6, outC.y + 0.55, outC.z, 0.42, i => (st.out > 0.5 ? R(hexLines(M.DIGESTS[st.k], 4)[i]) : '')),
      live(() => V(inC.x - 2.9, inC.y - 1.65, 0), () => `${M.bytesOf(M.INPUTS[st.k])} bytes`, 'val'),
      live(() => V(outC.x - 2.6, outC.y - 1.2, 0), () => (st.out > 0.5 ? `${M.DIGEST_BITS} bit, sentiasa` : ''), 'val'));
    const path = [V(inC.x + 3.2, PH, 0), V(mc.x - 1.2, PH, 0)];
    ups.push(s => { st = M.hashAt(M.T(s, 'hash')); along(path, st.feed, tk.position); scaleIn(tk, st.feed < 1 ? st.fade : 0); });
  }

  // ---------- 1.1 the avalanche: two digests, the bits that differ raised in red ----------
  {
    const ox = ST.aval, G = M.AV_GRID, cs = 0.42, x0 = ox - (G - 1) * cs / 2, z0 = -(G - 1) * cs / 2;
    const ag = asm('bits', root, { title: "256 bit dibandingkan", sub: "merah: bit yang berbeza antara kedua-dua digest" });
    part(ag, box(G * cs + 0.4, 0.08, G * cs + 0.4, 0.02), { pal: 'board', tone: 'faint', name: "Medan bit", pos: [ox, 0.04, 0] });
    const same = swarm(ag, new THREE.BoxGeometry(cs * 0.82, 0.14, cs * 0.82), G * G, { pal: 'paper', tone: 'lo', name: "Bit yang kekal sama" });
    const diff = swarm(ag, new THREE.BoxGeometry(cs * 0.82, 0.6, cs * 0.82), G * G, { pal: 'red', tone: 'mid', name: "Bit yang terbalik" });
    const mg = asm('pair', root, { title: "Dua mesej", sub: "berbeza satu aksara" });
    const bd = V(ox, 4.4, -5.2); board(mg, bd, 9.0, 3.2, "Kedua-dua mesej dan digestnya");
    let st = M.avAt(0);
    const hl = (s, other) => [...s].map((c, i) => (c !== other[i] ? R(c) : esc(c))).join('');
    labels.push(mark("dua mesej, berbeza satu aksara", () => V(bd.x - 4.2, bd.y + 1.25, bd.z), 'board'),
      ...rows(4, bd.x - 4.1, bd.y + 0.55, bd.z, 0.46, i => [hl(M.AV[0], M.AV[1]), M.short(M.AV_D[0], 24), hl(M.AV[1], M.AV[0]), M.short(M.AV_D[1], 24)][i]),
      live(() => V(ox + G * cs / 2 + 0.6, 0.4, z0), () => `${M.flippedIn(st.rows)} daripada ${st.rows * G} bit berbeza`, "val merah"));
    ups.push(s => {
      st = M.avAt(M.T(s, 'aval'));
      same.begin(); diff.begin();
      for (let i = 0; i < G * G; i++) {
        const r = Math.floor(i / G), c = i % G, x = x0 + c * cs, z = z0 + r * cs, on = r < st.rows;
        if (on && M.AV_BITS[0][i] !== M.AV_BITS[1][i]) diff.put(x, 0.38, z, st.fade); else same.put(x, 0.15, z, Math.max(st.fade, 0.001));
      }
      same.end(); diff.end();
    });
  }

  // ---------- 1.2 the birthday bound: the chance of a collision among n outputs of a 16-bit hash ----------
  {
    const ox = ST.bday, N = M.TOY_N, Bd = graphBoard(root, { at: [ox - 9, 0.4, -1], x: [0, M.BDAY_MAX], y: [0, 1], unit: [0.02, 7], grid: [100, 0.25], ticks: [300, 0.5], axes: true });
    const cg = asm('bcurve', root, { title: "Kebarangkalian perlanggaran", sub: `n output hash ${M.TOY_BITS} bit (${N.toLocaleString('en-US')} nilai yang mungkin)` });
    curve(Bd, cg, n => M.pApprox(n), 0, M.BDAY_MAX, { pal: 'blue', name: "Kebarangkalian sekurang-kurangnya satu perlanggaran" });
    const hg = asm('half', root, { title: "Satu daripada dua", sub: `dicapai pada n = ${M.HALF_TOY}, kira-kira 1.18√N` });
    const hd = dot(hg, { r: 0.16, pal: 'ink', name: `n = ${M.HALF_TOY}` }); hd.position.copy(Bd.P(M.HALF_TOY, 0.5, 0.08));
    const fg = asm('first', root, { title: "Perlanggaran sebenar pertama", sub: `“tx ${M.FIRST_COLLISION.a}” dan “tx ${M.FIRST_COLLISION.b}” berkongsi ${M.FIRST_COLLISION.h}` });
    const fd = dot(fg, { r: 0.16, pal: 'red', name: `Perlanggaran pertama pada percubaan ${M.FIRST_COLLISION.tries}` }); fd.position.copy(Bd.P(M.FIRST_COLLISION.tries, M.pApprox(M.FIRST_COLLISION.tries), 0.1));
    const nd = moved(dot(cg, { r: 0.13, pal: 'blue', name: "Sekarang" }));
    let st = M.bdayAt(0);
    labels.push(...Bd.tickLabels({ xName: "n, output yang di-hash", yName: 'P(collision)' }),
      mark(`½ pada n = ${M.HALF_TOY}`, () => Bd.P(M.HALF_TOY, 0.5).add(V(0.4, -0.4, 0)), 'val'),
      mark(`perlanggaran pertama: percubaan ${M.FIRST_COLLISION.tries}`, () => Bd.P(M.FIRST_COLLISION.tries, M.pApprox(M.FIRST_COLLISION.tries)).add(V(-5.2, 0.5, 0)), "val merah"),
      live(() => Bd.P(st.n, M.pApprox(st.n)).add(V(0.4, 0.5, 0)), () => `n = ${st.n}: ${(100 * M.pApprox(st.n)).toFixed(0)}%`, 'val'));
    ups.push(s => { st = M.bdayAt(M.T(s, 'bday')); nd.position.copy(Bd.P(st.n, M.pApprox(st.n), 0.1)); });
  }

  // ---------- 1.3 inside SHA-256: padded blocks into the compression function, the chaining value carried along ----------
  {
    const ox = ST.rounds, nb = M.LONG_BLOCKS, gap = 9, xs = Array.from({ length: nb }, (_, i) => ox - (nb - 1) * gap / 2 + i * gap);
    const bg = asm('blocks', root, { title: "Mesej berpadding", sub: `${M.LONG_BYTES} bait, dipadding kepada ${nb} blok ${M.BLOCK_BITS} bit` });
    xs.forEach((x, i) => part(bg, box(3.6, 0.3, 1.4, 0.04), { pal: 'paper', tone: 'mid', name: `Blok ${i + 1}`, pos: [x, 4.2, 0] }));
    const cg = asm('compress', root, { title: "Fungsi pemampatan", sub: `${M.ROUNDS} pusingan mencampurkan satu blok ke dalam nilai berantai` });
    xs.forEach((x, i) => machine(cg, V(x, 0, 0), `Pemampatan ${i + 1}`, { w: 2.8, h: 2.2, d: 2.0 }));
    xs.forEach(x => link(cg, V(x, 3.95, 0), V(x, 2.25, 0), "Blok masuk ke fungsi pemampatan"));
    const vg = asm('chainval', root, { title: "Nilai berantai", sub: "lapan perkataan 32 bit, dibawa dari blok ke blok" });
    const ends = [ox - (nb - 1) * gap / 2 - gap / 2 - 1.6, ...xs, ox + (nb - 1) * gap / 2 + gap / 2 + 1.6];
    link(vg, V(ends[0], 1.1, 0), V(ends.at(-1), 1.1, 0), "Nilai berantai", 'blue', 0.07);
    const tk = token(vg, "Nilai berantai", 'red', [0.6, 0.6, 0.6]);
    let st = M.roundsAt(0);
    labels.push(...xs.map((x, i) => mark(`block ${i + 1}`, () => V(x - 1.6, 4.85, 0), 'board')),
      mark(`H₀ ${M.short(M.LONG_CHAIN[0], 8)}`, () => V(ends[0] - 0.4, 1.9, 0), 'val blue'),
      ...xs.map((x, i) => live(() => V(x + gap / 2 - 1.4, 1.9, 0), () => (st.x >= i + 1 ? (i === nb - 1 ? R(`digest ${M.short(M.LONG_CHAIN[i + 1], 8)}`) : B(`H${'₁₂₃₄'[i]} ${M.short(M.LONG_CHAIN[i + 1], 8)}`)) : ''), 'val')),
      live(() => V(xs[st.blk] - 1.0, 2.9, 1.2), () => (st.x < nb ? `pusingan ${st.round} daripada ${M.ROUNDS}` : ''), 'val'));
    ups.push(s => {
      st = M.roundsAt(M.T(s, 'rounds'));
      tk.position.set(xs[0] - gap / 2 + gap * st.x, 1.1, 0);
      scaleIn(tk, st.fade);
    });
  }

  // ---------- 1.4 hash pointers: five records, the second one edited ----------
  {
    const ox = ST.chain, n = M.RECORDS.length, gap = 6.2, xs = Array.from({ length: n }, (_, i) => ox - (n - 1) * gap / 2 + i * gap);
    const rg = asm('records', root, { title: "Rekod", sub: "setiap satu menyimpan datanya dan hash rekod sebelumnya" });
    const slabs = xs.map((x, i) => slab(rg, V(x, 0, 0), `Rekod ${i + 1}`, { w: 4.6, d: 3.2 }));
    const pg = asm('pointers', root, { title: "Penuding hash", sub: "hash tersimpan bagi rekod sebelumnya" });
    const ptrs = xs.slice(1).map((x, i) => link(pg, V(xs[i] + 2.3, 0.3, 0), V(x - 2.3, 0.3, 0), `Penuding ${i + 2} → ${i + 1}`, 'blue', 0.07));
    const tg = asm('tamper', root, { title: "Suntingan", sub: `rekod ${M.TAMPER.k + 1} berubah selepas kejadian` });
    const flag = token(tg, "Suntingan pemalsu", 'red', [0.6, 0.6, 0.6]);
    let st = M.chainAt(0);
    const edited = () => st.edit > 0.5;
    const hashNow = i => (edited() && i >= M.TAMPER.k && st.wave >= i - M.TAMPER.k ? M.CHAIN_T[i] : M.CHAIN[i]);
    const stored = i => (i === 0 ? '0'.repeat(64) : M.CHAIN[i - 1]);
    labels.push(...xs.flatMap((x, i) => [
      mark(`record ${i + 1}`, () => V(x - 2.1, 0.8, -1.9), 'board'),
      live(() => V(x - 2.0, 0.62, -0.45), () => `prev ${(i > 0 && edited() && hashNow(i - 1) !== stored(i)) ? R(stored(i).slice(0, 8)) : B(stored(i).slice(0, 8))}`, 'val'),
      live(() => V(x - 2.0, 0.62, 0.35), () => (edited() && i === M.TAMPER.k ? R(esc(M.TAMPER.to)) : esc(M.RECORDS[i])), 'val'),
      live(() => V(x - 2.0, 0.62, 1.15), () => `hash ${hashNow(i) !== M.CHAIN[i] ? R(hashNow(i).slice(0, 8)) : hashNow(i).slice(0, 8)}`, 'val')]),
      live(() => (edited() && st.wave > 1 ? V(xs[M.brokenLink] - 3.6, 2.0, 0) : null), () => R(`penuding ${M.brokenLink + 1} tidak lagi sepadan`), 'val'));
    ups.push(s => {
      st = M.chainAt(M.T(s, 'chain'));
      flag.position.set(xs[M.TAMPER.k] - 1.6, 1.4, -1.9); scaleIn(flag, st.edit);
      ptrs.forEach((p, j) => { p.material = edited() && j + 1 === M.brokenLink && st.wave > 1 ? MAT.red() : MAT.blue(); });
      slabs.forEach((g, i) => g.children[1].material = edited() && i >= M.TAMPER.k && st.wave >= i - M.TAMPER.k ? MAT.red() : MAT.paper());
    });
  }

  // ---------- 1.5 a Merkle tree of eight transactions, and the proof that one of them is in it ----------
  {
    const ox = ST.merkle, D = M.DEPTH, w = 2.6, yAt = d => 0.6 + d * 2.6;
    const xAt = (d, j) => ox + (j + 0.5) * (8 * w / (8 >> d)) - 4 * w;
    const lg = asm('leaves', root, { title: "Transaksi", sub: "setiap satu di-hash: daun" });
    const ng = asm('nodes', root, { title: "Gambar rajah pokok", sub: "setiap nod ialah hash bagi dua anaknya" });
    const rg = asm('root', root, { title: "Akar Merkle", sub: "satu hash yang berkomitmen kepada setiap transaksi" });
    const nodes = M.LEVELS.map((lv, d) => lv.map((h, j) => moved(part(d === D ? rg : d === 0 ? lg : ng, box(d === D ? 2.6 : 2.0, 0.7, 0.5, 0.06), { pal: d === D ? 'blue' : 'paper', tone: 'mid', name: d === D ? "Akar Merkle" : `Hash ${d}.${j}`, pos: [xAt(d, j), yAt(d), 0] }))));
    M.LEVELS.slice(1).forEach((lv, d) => lv.forEach((_, j) => [2 * j, 2 * j + 1].forEach(c => link(ng, V(xAt(d + 1, j), yAt(d + 1) - 0.35, 0), V(xAt(d, c), yAt(d) + 0.35, 0), "Di-hash bersama"))));
    const pg = asm('proof', root, { title: "Bukti Merkle", sub: `${M.PROOF.length} hash adik-beradik membuktikan “${M.TXS[M.PROVE]}” berada dalam pokok` });
    const tk = token(pg, "Hash yang sedang dibina semula", 'red', [0.5, 0.5, 0.5]);
    const pathNodes = Array.from({ length: D + 1 }, (_, d) => [d, M.PROVE >> d]), sib = pathNodes.slice(0, D).map(([d, j]) => [d, j ^ 1]);
    let st = M.merkleAt(0);
    labels.push(...M.TXS.map((t, j) => mark(esc(t), () => V(xAt(0, j) - 1.0, j % 2 ? -0.4 : -1.2, 0.4), j === M.PROVE ? "val merah" : 'val')),
      ...M.LEVELS.flatMap((lv, d) => lv.map((h, j) => mark(h.slice(0, 6), () => V(xAt(d, j) - 0.6, yAt(d), 0.3), 'val'))),
      mark(`root ${M.short(M.ROOT, 8)}`, () => V(xAt(D, 0) + 1.6, yAt(D) + 0.2, 0), 'val blue'),
      live(() => V(xAt(D, 0) + 1.6, yAt(D) - 0.5, 0), () => (st.up >= D ? R("akar yang dibina semula sepadan: termasuk") : `aras ${Math.floor(st.up)} daripada ${D}`), 'val'));
    ups.push(s => {
      st = M.merkleAt(M.T(s, 'merkle'));
      const d = Math.min(D, Math.floor(st.up)), f = st.up - d;
      const a = V(xAt(d, M.PROVE >> d), yAt(d) + 0.6, 0.5), b = d < D ? V(xAt(d + 1, M.PROVE >> (d + 1)), yAt(d + 1) + 0.6, 0.5) : a;
      tk.position.lerpVectors(a, b, f); scaleIn(tk, st.fade);
      nodes.forEach((lv, dd) => lv.forEach((m, j) => {
        if (dd === D) return;
        m.material = pathNodes.some(([pd, pj]) => pd === dd && pj === j) && dd <= st.up ? MAT.red() : sib.some(([sd, sj]) => sd === dd && sj === j) ? MAT.blue() : MAT.paper();
      }));
    });
  }

  // ---------- 1.6 a commitment: publish the hash of a salted guess now, reveal the guess later ----------
  {
    const ox = ST.commit, me = V(ox - 9, 0, 0), you = V(ox + 9, 0, 0), C = M.COMMIT;
    const ag = asm('committer', root, { title: "Pembuat komitmen", sub: "memilih satu tekaan dan salt rawak, merahsiakan kedua-duanya" });
    board(ag, V(me.x, 2.8, 0), 5.4, 2.8, "Tekaan dan salt rahsia");
    const hg = asm('commitment', root, { title: "Komitmen", sub: "hash bagi salt + tekaan, diterbitkan sekarang" });
    const env = token(hg, "Komitmen", 'blue', [1.4, 0.2, 1.0]);
    const vg = asm('verifier', root, { title: "Penyemak", sub: "memegang komitmen; kemudian, meng-hash semula pendedahan" });
    board(vg, V(you.x, 2.8, 0), 6.2, 2.8, "Komitmen dipegang");
    link(hg, V(me.x + 2.8, PH, 0), V(you.x - 3.2, PH, 0), "Diterbitkan");
    let st = M.commitAt(0);
    labels.push(mark("dirahsiakan", () => V(me.x - 2.5, 4.4, 0), 'board'), mark('verifier', () => V(you.x - 2.9, 4.4, 0), 'board'),
      ...rows(2, me.x - 2.4, 3.4, 0, 0.5, i => [`guess  ${R(C.guess)}`, `salt   ${C.salt}`][i]),
      ...rows(3, you.x - 2.8, 3.4, 0, 0.5, i => [st.send >= 1 ? `held   ${B(M.short(M.C_HASH, 10))}` : '', st.open >= 1 ? `reveal ${C.salt} ${C.guess}` : '', st.check >= 1 ? `hash semula ${R(M.short(M.C_HASH, 10))} ✓` : ''][i]));
    const a = V(me.x + 2.8, PH + 0.3, 0), b = V(you.x - 3.2, PH + 0.3, 0);
    ups.push(s => { st = M.commitAt(M.T(s, 'commit')); env.position.lerpVectors(a, b, st.send); scaleIn(env, st.seal * st.fade); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
