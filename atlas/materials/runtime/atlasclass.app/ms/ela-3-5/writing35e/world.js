// The figure: writing as paper solids, one scene per page along +x. Colour code: red is what the page is about (the
// fact being sorted, the piece being added, the precise word, the event being told, the showing details, the transition
// being taken); blue is the frame it goes into (topic boxes, the topic, the other line of events).
import * as THREE from 'three';
import { tile, tileW, slab, swarm, pawn, block, place, paint, fader, setFade, TOKEN, mark, live, lerp, smooth, V } from '../ela.js';
import * as M from './model.js';

export const SPOT = { sortbox: [0, 0], develop: [30, 0], precise: [60, 0], timeline: [90, 0], show: [120, 0], tracks: [150, 0] };
const T1 = V();

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- 6.1 (and the opener) facts sort themselves into subtopic boxes ----------
  {
    const [cx, cy] = SPOT.sortbox, y0 = cy - 2.4, xs = M.GROUPS.map((_, i) => cx - 4 + 4 * i);
    const bx = asm('gbBoxes', root, { title: "Subtopik", sub: M.GROUPS.join(', ') });
    xs.forEach((x, i) => { slab(bx, 3.6, 0.2, 1.6, [x, y0, 0], { pal: 'blue', name: `Subtopik: ${M.GROUPS[i]}` }); slab(bx, 0.15, 2.4, 1.6, [x - 1.75, y0 + 1.2, 0], { pal: 'blue', name: `Subtopik: ${M.GROUPS[i]}` }); slab(bx, 0.15, 2.4, 1.6, [x + 1.75, y0 + 1.2, 0], { pal: 'blue', name: `Subtopik: ${M.GROUPS[i]}` }); });
    const ft = asm('gbFacts', root, { title: "Fakta", sub: `tentang ${M.TOPIC.toLowerCase()}` });
    const n = M.GROUPS.map(() => 0), slot = M.FACTS.map(([, g]) => n[g]++);
    const ts = M.FACTS.map(([t]) => tile(ft, labels, t, { w: 3.2, h: 0.55, d: 0.3, moves: true, cls: 'mark', name: `Fakta: ${t}` }));
    ups.push(c => M.FACTS.forEach(([, g], i) => { const k = M.sort1(c, i), m = ts[i]; m.position.set(lerp(cx, xs[g], k), lerp(cy + 3, y0 + 0.45 + 0.62 * slot[i], k), lerp(0.8, 0, k)); m.visible = k > 0.001 || i === M.FACTS.findIndex((_, j) => M.sort1(c, j) < 0.001); }));
    M.GROUPS.forEach((g, i) => labels.push(mark(g, () => V(xs[i], y0 - 0.5, 1), "vec blue")));
    labels.push(mark(M.TOPIC, () => V(cx, cy + 3.9, 0), 'vec'));
  }

  // ---------- 6.2 a topic grows as facts, a definition, an example, a detail and a quotation stack onto it ----------
  {
    const [cx, cy] = SPOT.develop, y0 = cy - 2.6;
    const tp = asm('dvTopic', root, { title: "Topik", sub: "bagaimana sotong kurita bersembunyi" });
    slab(tp, 4.4, 0.5, 2, [cx - 2, y0, 0], { pal: 'blue', name: "Topik: bagaimana sotong kurita bersembunyi" });
    const pc = asm('dvPieces', root, { title: "Apa yang mengembangkannya", sub: M.KINDS.map(k => k[0]).join(', ') });
    const bs = M.KINDS.map(([k]) => block(pc, 'paper', k));
    ups.push(c => bs.forEach((m, i) => { const k = M.grow2(c, i), y = y0 + 0.25 + 0.8 * i; place(m, cx - 3.8, cx - 0.2, y + 3 * (1 - k), y + 3 * (1 - k) + 0.7, -0.8, 0.8); m.visible = k > 0.02; paint(m, k < 0.98 ? 'red' : 'paper'); }));
    M.KINDS.forEach(([k, t], i) => labels.push(live(() => M.grow2(now, i) > 0.95 ? V(cx + 0.2, y0 + 0.6 + 0.8 * i, 0.4) : null, () => `<b>${k}</b>`, 'board')));
    labels.push(mark("bagaimana sotong kurita bersembunyi", () => V(cx - 2, y0 - 0.55, 1)));
  }

  // ---------- 6.3 vague words swap out for precise ones ----------
  {
    const [cx, cy] = SPOT.precise;
    const vg = asm('prVague', root, { title: "Perkataan kabur", sub: M.PRECISE.map(p => p[0]).join(', ') });
    const pr = asm('prPrecise', root, { title: "Perkataan yang tepat", sub: M.PRECISE.map(p => p[1]).join(', ') });
    const rows = M.PRECISE.map(([a, b], i) => { const y = cy + 2.4 - 1.2 * i;
      return { a: tile(vg, labels, a, { pal: 'base', w: 2.6, moves: true, name: `Kabur: “${a}”` }), b: tile(pr, labels, b, { pal: 'red', w: 2.8, moves: true, name: `Tepat: “${b}”` }), y }; });
    ups.push(c => rows.forEach(({ a, b, y }, i) => { const k = M.swap3(c, i); a.position.set(cx - 2 - 3 * k, y, -0.6 * k); b.position.set(cx + 2.2 - 4.2 * k, y, 0.6 * k); }));
    labels.push(mark('vague', () => V(cx - 5, cy + 3.5, 0)), mark('precise', () => V(cx, cy + 3.5, 0)));
  }

  // ---------- 6.4 a story's events on a path; the reader walks along it ----------
  {
    const [cx, cy] = SPOT.timeline, n = M.STORY.length, sp = 3.4, x0 = cx - (n - 1) * sp / 2, y0 = cy - 1.6;
    const ev = asm('tlEvents', root, { title: "Peristiwa mengikut turutan", sub: "permulaan, pertengahan, pengakhiran" });
    const bs = M.STORY.map(([part, t], i) => slab(ev, 2.8, 0.5, 1.6, [x0 + sp * i, y0, 0], { pal: 'paper', name: `${part}: ${t}` }));
    const ch = asm('tlMaya', root, { title: "Maya", sub: "watak utama" });
    const maya = pawn(ch, { pal: 'red', name: "Maya", pos: [x0, y0 + 0.25, 0], s: 2 }); maya.children.forEach(m => { m.userData.home = null; });
    ups.push(c => { const k = M.walk4(c), i = Math.round(k); maya.position.x = x0 + sp * k; bs.forEach((m, j) => paint(m, j === i ? 'red' : j < i ? 'base' : 'paper')); });
    M.STORY.forEach(([part, t], i) => labels.push(mark(part, () => V(x0 + sp * i, y0 - 0.65, 1)), live(() => Math.round(M.walk4(now)) === i ? V(x0 + sp * i, y0 + 2.6, 0.3) : null, () => t, 'vec')));
  }

  // ---------- 6.5 show, don't tell: the telling sentence fades as showing details gather round the pawn ----------
  {
    const [cx, cy] = SPOT.show;
    const tl = asm('swTell', root, { title: "Memberitahu", sub: M.TELL });
    const tell = tile(tl, labels, M.TELL, { pal: 'base', w: 4.2, fade: true, pos: [cx, cy + 2.8, 0] });
    const ch = asm('swMaya', root, { title: "Maya", sub: "di papan lompat tinggi" });
    pawn(ch, { pal: 'paper', name: "Maya", pos: [cx, cy - 2.2, 0], s: 3.2 });
    const sh = asm('swShow', root, { title: "Butiran yang menunjukkan", sub: "perbuatan, kata-kata dan deria" });
    const at = i => V(cx + (i % 2 ? 3.4 : -3.4), cy + 0.9 - 1.6 * Math.floor(i / 2), 0.4);
    const ts = M.SHOW.map((t, i) => tile(sh, labels, `<span style="color: var(--red)">${t}</span>`, { pal: 'paper', w: 4.6, h: 0.6, d: 0.3, moves: true, fade: true, cls: 'mark', name: `Menunjukkan: ${t}` }));
    ups.push(c => { setFade(tell, M.tell5(c)); ts.forEach((m, i) => { const k = M.show5(c, i); m.position.lerpVectors(V(cx, cy - 0.6, 0.4), at(i), k); setFade(m, k); }); });
  }

  // ---------- 6.6 two lines of events; a token hops between them on each transition ----------
  {
    const [cx, cy] = SPOT.tracks, sp = 3.6, ys = [cy + 1.4, cy - 1.4];
    const tr = asm('trTracks', root, { title: "Dua garisan peristiwa", sub: "Maya di kolam renang; Dad dalam perjalanan" });
    M.TRACKS.forEach((evs, r) => { slab(tr, sp * 3, 0.15, 0.6, [cx, ys[r] - 0.4, 0], { pal: r ? 'blue' : 'base', tone: 'lo', name: r ? "Garisan Dad" : "Garisan Maya" });
      evs.forEach((t, i) => labels.push(mark(t, () => V(cx - sp + sp * i, ys[r] - 0.85, 0.5)))); });
    labels.push(mark("Maya", () => V(cx - sp * 1.5 - 0.4, ys[0] - 0.4, 0.3), 'tick'), mark("Dad", () => V(cx - sp * 1.5 - 0.4, ys[1] - 0.4, 0.3), 'tick'));
    const tk = asm('trToken', root, { title: "Peralihan itu", sub: "perkataan yang menggerakkan pembaca" });
    const ball = swarm(tk, TOKEN, 1, { pal: 'red', tone: 'hi', name: "Di mana cerita itu berada", o: [cx, cy, 0] });
    const pos = h => V(cx - sp + sp * M.HOPS[h][2], ys[M.HOPS[h][1]], 0.3);
    ups.push(c => { const h = M.hop6(c), u = M.frac(M.U(c) * M.HOPS.length), p = T1.copy(pos((h + M.HOPS.length - 1) % M.HOPS.length)).lerp(pos(h), smooth(0, 0.3, u)); p.y += 0.9 * Math.sin(Math.PI * smooth(0, 0.3, u)); ball.begin(); ball.put(p.x, p.y, p.z, 1.3); ball.end(); });
    labels.push(live(() => pos(M.hop6(now)).add(V(0, 0.75, 0)), () => M.HOPS[M.hop6(now)][0], "vec red"));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
