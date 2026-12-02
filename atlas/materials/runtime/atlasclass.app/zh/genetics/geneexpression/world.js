// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: DNA ink; RNA being made or read red; tRNAs, the cap and tail, and the second actor blue; proteins
// (polymerase, ribosome) translucent paper; the growing polypeptide paper beads. Bases: A red, U/T blue, G ink, C grey.
import * as THREE from 'three';
import { V } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { mark, card, ball, grow, glass, rod, setRod, strand, BASE_PAL, moving } from '../gen.js';
import * as M from './model.js';

export const ST = { tl: 0, path: 20, tx: 40, splice: 60, code: 80, poly: 100 };

// a strand of RNA as a backbone rod with a stub per base, along x from x0 at height y; stubs point up (s = 1) or down
function rnaLadder(parent, seq, { x0, y, dx = 0.3, up = 1, name = 'mRNA' }) {
  const n = seq.length;
  const bb = rod(parent, { r: 0.06, pal: 'red', name: `${name} 骨架` }); setRod(bb, V(x0 - dx / 2, y, 0), V(x0 + (n - 0.5) * dx, y, 0)); bb.userData.home = bb.position.clone();
  [...seq].forEach((b, i) => { const r = rod(parent, { r: 0.05, pal: BASE_PAL[b], name: b }); setRod(r, V(x0 + i * dx, y, 0), V(x0 + i * dx, y + up * 0.32, 0)); r.userData.home = r.position.clone(); });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 4.5: a ribosome reading codons ----------
  {
    const X = ST.tl, seq = M.GENE.mrna, dx = 0.34, x0 = X - 3.2, y = -1.2, cw = 3 * dx;
    card(root, [X, 0.3], [9.2, 6.6]);
    const gm = asm('mrna', root, { title: "mRNA", sub: "按 5′ → 3′ 方向阅读,每次三个碱基" });
    rnaLadder(gm, seq, { x0, y, dx });
    const gr = asm('ribosome', root, { title: "核糖体", sub: "小亚基在 mRNA 上,大亚基在上方;E、P、A 位" });
    const small = ball(gr, 'paper', 1, "小亚基", 'mid', glass('paper', 0.4)); small.scale.set(1.35, 0.5, 0.8); small.userData.s = [1.35, 0.5, 0.8];
    const large = ball(gr, 'paper', 1, "大亚基", 'mid', glass('paper', 0.32)); large.scale.set(1.55, 0.95, 1.0); large.userData.s = [1.55, 0.95, 1.0];
    const gt = asm('trnas', root, { title: "tRNA", sub: "每个反密码子与一个密码子配对,并带来一个氨基酸" });
    const gp = asm('chain', root, { title: "多肽链", sub: "每个密码子使它增长一个氨基酸" });
    const T = [0, 1, 2].map(() => ({ stem: rod(gt, { r: 0.09, pal: 'blue', name: "tRNA" }), aa: ball(gt, 'paper', 0.17, "氨基酸", 'hi') }));
    const beads = Array.from({ length: M.TL.codons }, (_, k) => ball(gp, k === 0 ? 'ink' : 'paper', 0.17, M.GENE.protein[k] ?? "氨基酸", 'hi'));
    const cx = k => x0 + (3 * k + 1) * dx;          // centre of codon k
    let step = 0;
    labels.push(mark('5′', () => V(x0 - 0.4, y, 0)), mark('3′', () => V(x0 + seq.length * dx, y, 0)),
      ...seq.match(/.{3}/g).map((cod, k) => mark(cod, () => V(cx(k), y - 0.45, 0), 'tick')),
      { ...mark('', () => V(X + 1.8, 2.8, 0), 'board'), text: () => M.GENE.protein.slice(0, Math.min(step + 1, M.GENE.protein.length)).join('-') });
    ups.push(st => {
      const u = M.phase(st.c, M.TL.run), ls = Math.max(M.loopScale(u), 1e-3);
      step = M.tlStep(st.c); const sub = M.tlSub(st.c);
      const mv = M.smooth(0.65, 0.95, sub), P = step + mv;     // the P site sits over codon P; A over P + 1
      const rc = cx(P) + cw / 2;
      small.position.set(rc, y - 0.05, 0); large.position.set(rc, y + 1.05, 0);
      small.scale.set(1.35 * ls, 0.5 * ls, 0.8 * ls); large.scale.set(1.55 * ls, 0.95 * ls, 1.0 * ls);
      // tRNA 0: in the P site (holding the chain); 1: arriving in A; 2: leaving from E
      const inA = M.smooth(0, 0.35, sub), lastStep = step >= M.TL.codons - 2;
      const place = (t, x, top, show) => { t.stem.visible = show; t.aa.visible = show; if (!show) return; setRod(t.stem, V(x, y + 0.35, 0.3), V(x, top, 0.3)); t.aa.position.set(x, top + 0.15, 0.3); };
      place(T[0], cx(P), y + 1.5, ls > 0.02);
      place(T[1], cx(step + 1) + (1 - inA) * 1.2, y + 1.5 + (1 - inA) * 1.4, !lastStep && sub < 0.66 && ls > 0.02);
      place(T[2], cx(P - 1) - mv * 0.8, y + 1.5 + mv * 1.2, step > 0 && sub > 0.66 && ls > 0.02);
      T[1].aa.visible = T[1].aa.visible && sub < 0.45;
      // the chain hangs from the P-site tRNA, beads up and to the left
      const n = Math.min(step + 1 + (sub > 0.45 && !lastStep ? 1 : 0), M.GENE.protein.length);
      beads.forEach((b, k) => { const show = k < n && ls > 0.02; b.visible = show; if (!show) return; const j = n - 1 - k; b.position.set(cx(P) - 0.05 - 0.28 * j, y + 1.85 + 0.3 * j, 0.3); grow(b, ls); });
    });
  }

  // ---------- 4.1 the arginine pathway and its mutants ----------
  {
    const X = ST.path, steps = M.PATH.steps;
    card(root, [X, 0], [10.4, 7]);
    const gw = asm('pathway', root, { title: "代谢途径", sub: "每个箭头是一种酶,由一个基因合成" });
    const nodes = steps.map((s, i) => { const m = ball(gw, i === 3 ? 'red' : 'paper', 0.3, s, 'hi'); m.position.set(X - 3.9 + i * 2.6, 2.3, 0); m.userData.home = m.position.clone(); return m; });
    nodes.slice(1).forEach((n, i) => { const r = rod(gw, { r: 0.04, pal: 'ink', name: `酶 ${i + 1}` }); setRod(r, nodes[i].position.clone().add(V(0.4, 0, 0)), n.position.clone().add(V(-0.4, 0, 0))); r.userData.home = r.position.clone();
      part(gw, new THREE.ConeGeometry(0.1, 0.25, 12), { pal: 'ink', tone: 'hi', name: `酶 ${i + 1}`, pos: n.position.clone().add(V(-0.45, 0, 0)).toArray(), rot: [0, 0, -Math.PI / 2] }); });
    const gp = asm('plates', root, { title: "生长测试", sub: "三类突变体,四种培养基" });
    const S = 1.55, gx = X - 2.6, gy = 0.3;
    const colonies = [];
    M.MUTANTS.forEach((mu, m) => M.PATH.media.forEach((_, k) => {
      part(gp, cyl(0.6, 0.08, 36), { pal: 'board', tone: 'lo', name: "培养皿", pos: [gx + k * S, gy - m * 1.4, 0], rot: [Math.PI / 2, 0, 0] });
      const col = ball(gp, 'red', 0.36, `${mu.name} 在 ${M.PATH.media[k]} 上:${M.grows(m, k) ? 'grows' : "不生长"}`); col.scale.set(0.36, 0.36, 0.12); col.userData.s = 0.36;
      col.position.set(gx + k * S, gy - m * 1.4, 0.08); colonies.push({ col, m, k });
    }));
    labels.push(...steps.map((s, i) => mark(s, () => V(X - 3.9 + i * 2.6, 2.85, 0))),
      ...[1, 2, 3].map(i => mark(`enzyme ${i}`, () => V(X - 3.9 + (i - 0.5) * 2.6, 1.85, 0), 'tick')),
      ...M.PATH.media.map((md, k) => mark(md, () => V(gx + k * S, gy + 0.85, 0), 'tick')),
      ...M.MUTANTS.map((mu, m) => mark(mu.name, () => V(gx - 1.25, gy - m * 1.4, 0), 'tick')));
    ups.push(st => {
      const u = M.phase(st.c, M.PATH.run), ls = M.loopScale(u), pu = M.resetting(u) ? 0 : u;
      colonies.forEach(({ col, m, k }) => { const g = M.grows(m, k) ? M.smooth(0.1 + 0.15 * k, 0.3 + 0.15 * k, pu) * ls : 0; col.scale.set(0.36 * g + 1e-4, 0.36 * g + 1e-4, 0.12 * g + 1e-4); col.visible = g > 0.01; });
    });
  }

  // ---------- 4.2 transcription: RNA polymerase opens a bubble and trails RNA ----------
  {
    const X = ST.tx, T = M.TX, Y = 0;
    card(root, [X, 0.6], [10.4, 6]);
    const gd = asm('txDNA', root, { title: "基因", sub: "模板链(下方)按 3′ → 5′ 方向读取" });
    const top = strand(gd, 160, 0.06, 'ink', "编码链(非模板链)"), bot = strand(gd, 160, 0.06, 'ink', "模板链");
    const gpr = asm('promoter', root, { title: "启动子和终止子", sub: "聚合酶在此结合,并在此脱离" });
    part(gpr, box(0.9, 0.7, 0.1), { pal: 'blue', tone: 'mid', name: "启动子(−35 框和 −10 框)", pos: [X + T.x0 - 0.7, Y, -0.1] });
    part(gpr, box(0.5, 0.7, 0.1), { pal: 'dark', tone: 'mid', name: "终止子", pos: [X + T.x1 + 0.3, Y, -0.1] });
    const gpo = asm('rnap', root, { title: "RNA 聚合酶", sub: "解开约 14 bp,并把核苷酸加到 RNA 的 3′ 端" });
    const pol = ball(gpo, 'paper', 1, "RNA 聚合酶", 'mid', glass('paper', 0.45)); pol.scale.set(0.95, 0.8, 0.8); pol.userData.s = [0.95, 0.8, 0.8];
    const gr = asm('txRNA', root, { title: "RNA", sub: "与编码链序列相同,以 U 代替 T" });
    const rna = strand(gr, 80, 0.07, 'red', "RNA 转录产物");
    let px = 0;
    labels.push(mark('5′', () => V(X - 5, Y + 0.25, 0)), mark('3′', () => V(X + 5, Y + 0.25, 0)), mark('3′', () => V(X - 5, Y - 0.25, 0)), mark('5′', () => V(X + 5, Y - 0.25, 0)),
      mark('promoter', () => V(X + T.x0 - 0.7, Y - 0.7, 0), 'tick'), mark('terminator', () => V(X + T.x1 + 0.3, Y - 0.7, 0), 'tick'),
      mark("RNA 5′", () => px > T.x0 + 0.5 ? V(X + T.x0 + 0.1, Y + 2.9, 0) : null));
    const bump = (x, s) => { const d = (x - px) / 0.9; return s * (0.18 + 0.42 * Math.exp(-d * d * 2)); };
    ups.push(st => {
      const u = M.phase(st.c, T.run), ls = M.loopScale(u), w = M.txU(st.c);
      px = T.x0 + (T.x1 - T.x0) * w;
      const open = M.smooth(0, 0.05, u) * (1 - M.smooth(T.end, T.end + 0.08, u));
      top.set((t, p) => { const x = -5 + 10 * t; p.set(X + x, Y + 0.18 + (bump(x, 1) - 0.18) * open, 0); });
      bot.set((t, p) => { const x = -5 + 10 * t; p.set(X + x, Y - 0.18 + (bump(x, -1) + 0.18) * open, 0); });
      pol.position.set(X + px, Y, 0); const k = (1 - M.smooth(T.end, T.end + 0.1, u)) * ls; pol.scale.set(0.95 * k + 1e-4, 0.8 * k + 1e-4, 0.8 * k + 1e-4); pol.visible = k > 0.01;
      // the RNA leaves the polymerase and curls up behind it; after release it floats up
      const len = (px - T.x0), rel = M.smooth(T.end, T.end + 0.12, u);
      rna.visible = len > 0.05 && ls > 0.02;
      rna.set((t, p) => { const s = t * len; p.set(X + px - s * 0.82 - 0.2, Y + 0.45 + s * 0.38 + 0.15 * Math.sin(s * 3) + rel * 1.2, 0.1); });
    });
  }

  // ---------- 4.3 RNA processing: cap, splicing, tail ----------
  {
    const X = ST.splice, S = M.SPLICE, k = 1 / 200, Y = 0.4;
    card(root, [X, 0], [10, 6]);
    const ge = asm('exons', root, { title: "外显子", sub: `${S.exons.join(', ')} nt:被保留并连接` });
    const gi = asm('introns', root, { title: "内含子", sub: `${S.introns.join(', ')} nt:被环出并去除` });
    const gc = asm('capTail', root, { title: "帽和尾", sub: "5′ 甲基-G 帽;3′ poly(A) 尾" });
    // lengths along x in the pre-mRNA, and in the mature mRNA
    const segs = []; let x = -M.PRE_NT * k / 2;
    S.exons.forEach((e, i) => { segs.push({ ex: true, n: e, x0: x }); x += e * k; if (i < S.introns.length) { segs.push({ ex: false, n: S.introns[i], x0: x }); x += S.introns[i] * k; } });
    let m = -M.EXON_NT * k / 2; for (const s of segs) if (s.ex) { s.m0 = m; m += s.n * k; }
    const exR = S.exons.map(() => rod(ge, { r: 0.13, pal: 'red', name: "外显子" }));
    const inR = S.introns.map(() => strand(gi, 48, 0.05, 'ink', "内含子"));
    const cap = ball(gc, 'blue', 0.2, "5′ 帽(7-甲基鸟苷)"), tail = rod(gc, { r: 0.06, pal: 'blue', name: "Poly(A) 尾" });
    let su = 0;
    labels.push({ ...mark('', () => V(X, 2.5, 0), 'board'), text: () => su < 0.5 ? `前体 mRNA ${M.PRE_NT.toLocaleString('en-US')} nt` : `mRNA ${M.EXON_NT} nt + 帽 + 尾` },
      mark('GU', () => su < 0.2 ? V(X + segs[1].x0, Y - 0.45, 0) : null, 'tick'), mark('AG', () => su < 0.2 ? V(X + segs[2].x0, Y - 0.45, 0) : null, 'tick'),
      mark("5′ 帽", () => V(X + (segs[0].x0 + (segs[0].m0 - segs[0].x0) * su) - 0.45, Y + 0.5, 0)), mark('AAAA…', () => V(X + 3.3, Y - 0.55, 0)));
    ups.push(st => {
      const u = M.phase(st.c, S.run), ls = M.loopScale(u);
      su = M.spliceU(st.c) * (ls > 0.5 ? 1 : 0);
      const pos = s => s.x0 + (s.m0 - s.x0) * su;
      let j = 0, i = 0;
      for (const s of segs) {
        if (s.ex) { const a = pos(s); setRod(exR[j], V(X + a, Y, 0), V(X + a + s.n * k, Y, 0)); exR[j].visible = ls > 0.02; j++; continue; }
        // an intron: an arc between its exons' ends that lifts and shrinks away as the exons close up
        const left = segs[segs.indexOf(s) - 1], right = segs[segs.indexOf(s) + 1];
        const a = pos(left) + left.n * k, b = pos(right), lift = M.smooth(0, 0.4, su), gone = M.smooth(0.75, 1, su);
        inR[i].visible = gone < 0.98 && ls > 0.02;
        inR[i].set((t, p) => { const h = Math.sin(Math.PI * t) * (0.2 + 1.6 * lift) * (1 - gone); p.set(X + a + (b - a) * t, Y + h, 0); });
        i++;
      }
      const c0 = pos(segs[0]); cap.position.set(X + c0 - 0.2, Y, 0); grow(cap, M.capU(st.c) * ls);
      const e3 = segs.at(-1), end = pos(e3) + e3.n * k, tl = M.tailU(st.c) * ls;
      setRod(tail, V(X + end, Y, 0), V(X + end + tl * S.tail * k * 1.6, Y, 0)); tail.visible = tl > 0.02;
    });
  }

  // ---------- 4.4 three reading frames of one sequence ----------
  {
    const X = ST.code, seq = M.FRAME_SEQ, dx = 0.42, x0 = X - (seq.length - 1) * dx / 2, Y = 0.6;
    card(root, [X, 0], [10.2, 5.4]);
    const gm = asm('frameRNA', root, { title: "一条 mRNA", sub: "没有逗号:从哪里开始读,决定了密码子的划分" });
    rnaLadder(gm, seq, { x0, y: Y, dx, up: 1 });
    const gf = asm('codons', root, { title: "这个读框的密码子", sub: "每个三个碱基,连续阅读,没有间隔" });
    const tiles = Array.from({ length: 7 }, (_, j) => moving(part(gf, box(3 * dx - 0.06, 0.32, 0.06, 0.02), { pal: j % 2 ? 'blue' : 'paper', tone: 'lo', name: "密码子" })));
    let fr = 0;
    labels.push(...[...seq].map((b, i) => mark(b, () => V(x0 + i * dx, Y + 0.62, 0), 'tick')), mark('5′', () => V(x0 - 0.5, Y, 0)), mark('3′', () => V(x0 + seq.length * dx - 0.1, Y, 0)),
      { ...mark('', () => V(X, 2.2, 0), 'board'), text: () => `阅读框 ${fr + 1}` },
      ...Array.from({ length: 7 }, (_, j) => ({ ...mark('', () => { const i = fr + 3 * j; return i + 3 <= seq.length && j < M.FRAMES[fr].length ? V(x0 + (i + 1) * dx, Y - 0.85, 0) : null; }, 'tick'), text: () => M.FRAMES[fr][j] ?? '' })));
    ups.push(st => {
      fr = M.frameAt(st.c);
      const t = (M.phase(st.c, M.CODE_RUN) * 3) % 1, k = M.smooth(0, 0.15, t);
      tiles.forEach((m, j) => { const i = fr + 3 * j, on = i + 3 <= seq.length && j < M.FRAMES[fr].length; m.visible = on; if (on) { m.position.set(x0 + (i + 1) * dx, Y - 0.32, 0); m.scale.set(Math.max(k, 0.02), 1, 1); } });
    });
  }

  // ---------- 4.6 a bacterial gene: transcription and translation at once ----------
  {
    const X = ST.poly, P = M.POLY, x0 = X - 4, sp = 1.7, Y = 1.8;
    card(root, [X, -0.4], [10, 6.6]);
    const gd = asm('polyDNA', root, { title: "基因", sub: "一段 DNA,被一遍又一遍地转录" });
    const d = rod(gd, { r: 0.06, pal: 'ink', name: "DNA" }); setRod(d, V(x0 - 0.6, Y, 0), V(x0 + P.rnas * sp + 0.4, Y, 0)); d.userData.home = d.position.clone();
    const gp = asm('polymerases', root, { title: "RNA 聚合酶", sub: "沿着基因一个接着一个" });
    const gr = asm('polysomes', root, { title: "每条 mRNA 上的核糖体", sub: "多聚核糖体:翻译在转录结束之前就开始了" });
    const L = Array.from({ length: P.rnas + 1 }, () => ({ pol: ball(gp, 'paper', 0.24, "RNA 聚合酶", 'mid', glass('paper', 0.6)), rna: strand(gr, 30, 0.05, 'red', 'mRNA'), ribs: Array.from({ length: 8 }, () => ball(gr, 'blue', 0.13, "核糖体")) }));
    labels.push(mark('promoter', () => V(x0 - 0.3, Y + 0.45, 0), 'tick'), mark("转录 →", () => V(X + 1.5, Y + 0.6, 0)));
    ups.push(st => {
      const u = M.phase(st.c, P.run);
      L.forEach((q, j) => {
        const x = x0 + (j + u) * sp, len = (x - x0) * 0.48, fade = M.clamp01((x0 + P.rnas * sp + 0.3 - x) / 0.6) * M.clamp01((x - x0) / 0.3);
        q.pol.position.set(x, Y, 0); grow(q.pol, fade);
        q.rna.visible = len > 0.05 && fade > 0.02;
        q.rna.set((t, p) => p.set(x - 0.1 - 0.15 * t * len, Y - 0.2 - t * len, 0.05));
        const nr = Math.floor(len / 0.42);
        q.ribs.forEach((r, k) => { const on = k < nr && fade > 0.02; r.visible = on; if (on) { const t = 1 - (k + 0.5) * 0.42 / len; r.position.set(x - 0.1 - 0.15 * t * len, Y - 0.2 - t * len, 0.1); grow(r, fade); } });
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
