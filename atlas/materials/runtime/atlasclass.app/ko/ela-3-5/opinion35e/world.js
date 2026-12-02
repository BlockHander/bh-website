// The figure: an opinion essay as a building, one scene per page along +x. Colour code: red is the opinion and what
// carries it (opinion statements, the opinion slab, the part of the essay being placed, the linking word, the revised
// line); blue is what holds it up (facts, the reasons' footings, the bins' other side).
import * as THREE from 'three';
import { tile, tileW, slab, block, place, paint, mark, live, lerp, V } from '../ela.js';
import * as M from './model.js';

export const SPOT = { pillars: [0, 0], sort: [30, 0], stack: [60, 0], links: [90, 0], revise: [120, 0] };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- 5.2 (and the opener) the opinion on reason pillars, the pillars on facts, built bottom up ----------
  {
    const [cx, cy] = SPOT.pillars, y0 = cy - 2.6, xs = M.REASONS.map((_, i) => cx - 3.6 + 3.6 * i);
    const fc = asm('plFacts', root, { title: "사실과 세부 내용", sub: "까닭마다 그 밑에 놓인 밑바탕" });
    const facts = xs.map((x, i) => block(fc, 'blue', `Fact: ${M.REASONS[i].fact}`));
    const rs = asm('plReasons', root, { title: "까닭", sub: M.REASONS.map(r => r.reason).join('; ') });
    const pil = xs.map((x, i) => block(rs, 'paper', `Reason: ${M.REASONS[i].reason}`));
    const op = asm('plOpinion', root, { title: "의견", sub: M.OPINION });
    const top = block(op, 'red', `의견: ${M.OPINION}`);
    const k3 = c => { const b = M.build2(c); return [Math.min(b * 3, 1), Math.min(Math.max(b * 3 - 1, 0), 1), Math.min(Math.max(b * 3 - 2, 0), 1)]; };
    ups.push(c => { const [a, b, t] = k3(c);
      xs.forEach((x, i) => { place(facts[i], x - 1, x + 1, y0, y0 + 0.8 * a + 0.01, -0.8, 0.8); place(pil[i], x - 0.4, x + 0.4, y0 + 0.8, y0 + 0.8 + 2.6 * b + 0.01, -0.4, 0.4); });
      place(top, cx - 5, cx + 5, y0 + 3.4 + 2 * (1 - t), y0 + 3.9 + 2 * (1 - t), -1, 1); top.visible = t > 0.02; });
    xs.forEach((x, i) => labels.push(mark(M.REASONS[i].reason, () => V(x, y0 - 0.45, 1))));
    labels.push(live(() => k3(now)[2] > 0.95 ? V(cx, y0 + 4.6, 0.6) : null, () => M.OPINION, "vec red"), mark('facts', () => V(cx - 5.6, y0 + 0.4, 0.9), 'tick'), mark('reasons', () => V(cx - 5.6, y0 + 2.1, 0.9), 'tick'));
  }

  // ---------- 5.1 sorting statements: facts drop into one bin, opinions into the other ----------
  {
    const [cx, cy] = SPOT.sort, y0 = cy - 2.6;
    const bins = asm('srBins', root, { title: "사실인가, 의견인가?", sub: "사실은 확인할 수 있고, 의견은 누군가가 생각하는 것" });
    for (const [x, pal, n] of [[cx - 3.2, 'blue', "사실"], [cx + 3.2, 'red', "의견"]]) {
      slab(bins, 4.6, 0.25, 2, [x, y0, 0], { pal, name: n }); slab(bins, 0.2, 1.4, 2, [x - 2.2, y0 + 0.7, 0], { pal, name: n }); slab(bins, 0.2, 1.4, 2, [x + 2.2, y0 + 0.7, 0], { pal, name: n });
    }
    const st = asm('srStatements', root, { title: "진술", sub: "하나씩 가름" });
    const tiles = M.SORT.map(([t, k]) => tile(st, labels, t, { pal: 'paper', w: 4.4, h: 0.5, d: 0.3, moves: true, cls: 'mark', name: `${k}: ${t}` }));
    const counts = { fact: 0, opinion: 0 }, slot = M.SORT.map(([, k]) => counts[k]++);
    ups.push(c => M.SORT.forEach(([, kind], i) => {
      const k = M.drop1(c, i), x = kind === 'fact' ? cx - 3.2 : cx + 3.2, m = tiles[i];
      m.position.set(lerp(cx, x, k), lerp(cy + 2.8, y0 + 0.4 + 0.52 * slot[i], k), lerp(0.6, 0, k)); m.visible = k > 0.001 || i === M.SORT.findIndex((_, j) => M.drop1(c, j) < 0.001);
      paint(m, k > 0.98 ? (kind === 'fact' ? 'blue' : 'red') : 'paper');
    }));
    labels.push(mark('facts', () => V(cx - 3.2, y0 - 0.5, 1)), mark('opinions', () => V(cx + 3.2, y0 - 0.5, 1)));
  }

  // ---------- 5.3 the essay's parts slide into place, top to bottom ----------
  {
    const [cx, cy] = SPOT.stack;
    const g = asm('skParts', root, { title: "의견 글", sub: "서론, 까닭, 결론" });
    const blocks = M.PARTS.map(([n], i) => block(g, i === 0 || i === M.PARTS.length - 1 ? 'red' : 'paper', n));
    const yOf = i => cy + 2.4 - 1.2 * i;
    ups.push(c => blocks.forEach((m, i) => { const k = M.stack3(c, i); place(m, cx - 3 + 9 * (1 - k), cx + 1 + 9 * (1 - k), yOf(i) - 0.45, yOf(i) + 0.45, -0.6, 0.6); m.visible = k > 0.01; }));
    M.PARTS.forEach(([n, what], i) => labels.push(live(() => M.stack3(now, i) > 0.95 ? V(cx + 1.4, yOf(i), 0.3) : null, () => `<b>${n}</b>: ${what}`, 'board')));
  }

  // ---------- 5.4 linking words drop between the ideas they join ----------
  {
    const [cx, cy] = SPOT.links, W = M.LINKED.reduce((s, w) => s + tileW(w, 0.22) + 0.25, -0.25);
    const g = asm('lkIdeas', root, { title: "아이디어", sub: "의견 하나, 까닭 하나, 예 하나" });
    const lk = asm('lkWords', root, { title: "이어 주는 말", sub: "because, for example" });
    let x = cx - W / 2;
    const ts = M.LINKED.map((w, i) => { const L = i % 2 === 1, ww = tileW(w, 0.22); const t = tile(L ? lk : g, labels, w, { w: ww, pal: L ? 'red' : 'paper', moves: true, name: L ? `이어 주는 말: “${w}”` : `“${w}”` }); t.x0 = x + ww / 2; x += ww + 0.25; return t; });
    ups.push(c => { const k = M.link4(c); ts.forEach((t, i) => t.position.set(t.x0 + (i % 2 ? 0 : (i - 2) * 0.35 * (1 - k)), cy + (i % 2 ? 2.2 * (1 - k) : 0), 0)); });
  }

  // ---------- 5.5 revising: weak lines slide out, stronger ones slide in ----------
  {
    const [cx, cy] = SPOT.revise;
    const pg = asm('rvPage', root, { title: "초안", sub: "고쳐 쓰는 중인 문단" });
    slab(pg, 9.4, 5.4, 0.12, [cx, cy, 0], { pal: 'paper', tone: 'lo', name: "쪽" });
    const rv = asm('rvLines', root, { title: "고쳐 쓴 문장", sub: "더 분명하고 사실이 들어 있음" });
    const yOf = i => cy + 1.8 - 1.2 * i;
    const old = M.DRAFT.map((t, i) => tile(pg, labels, t, { w: 8.4, h: 0.62, d: 0.2, moves: true, pal: 'base', name: `초고: ${t}`, cls: 'mark' }));
    const neu = M.REVISED.map((t, i) => i ? tile(rv, labels, `<span style="color: var(--red)">${t}</span>`, { w: 8.4, h: 0.62, d: 0.2, moves: true, pal: 'paper', name: `고친 글: ${t}`, cls: 'mark' }) : null);
    ups.push(c => M.DRAFT.forEach((_, i) => {
      const k = i ? M.swap5(c, i) : 0;
      old[i].position.set(cx + 10 * k, yOf(i), 0.2); old[i].visible = k < 0.98;
      if (neu[i]) { neu[i].position.set(cx - 10 * (1 - k), yOf(i), 0.2); neu[i].visible = k > 0.02; }
    }));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
