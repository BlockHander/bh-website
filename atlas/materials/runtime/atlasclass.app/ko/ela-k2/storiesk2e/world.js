// The figure: one scene per idea along +x, the camera flying between them page by page. The story is acted out by
// paper pawns (Pip the mouse, Bo the bird) on a paper hill by a paper tree; its parts are cards joined by arrows.
// Colour code: red is the kite (what the story is about) and whatever part of the story we are in now (the card,
// the feeling, the step on the mountain, the lesson); blue is Bo, the helper. Every word and stage comes from model.js.
import * as THREE from 'three';
import { card, pawn, link, stroke, setStroke, pop, paint, face, V } from '../k2e.js';
import { part, box, cyl, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, who: 40, bme: 80, feel: 120, mountain: 160, lesson: 200 };

const out = c => 1 - M.smooth(0.94, 0.995, M.U(c));    // what was added shrinks away at the end of a run
const KITE = (() => { const s = new THREE.Shape(); s.moveTo(0, 0.42); s.lineTo(0.28, 0); s.lineTo(0, -0.5); s.lineTo(-0.28, 0); s.lineTo(0, 0.42); return new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }); })();

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  // the story's things, at any size: a tree, a kite
  const tree = (g, x, y, s = 1) => { part(g, cyl(0.15 * s, 2.2 * s, 16), { pal: 'dark', tone: 'mid', name: "줄기", pos: [x, y + 1.1 * s, 0] }); part(g, new THREE.SphereGeometry(0.9 * s, 24, 16), { pal: 'base', tone: 'mid', name: "잎", pos: [x, y + 2.6 * s, 0] }); };
  const kite = (g, s = 1, name = "빨간 연") => { const m = part(g, KITE, { pal: 'red', tone: 'mid', name }); m.scale.setScalar(s); return m; };

  // ---------- opener: a story map, and Pip walking through it ----------
  {
    const ox = ST.open, g = asm('map0', root, { title: "이야기 지도", sub: "처음, 중간, 끝" });
    M.PARTS.forEach((p, i) => { card(g, 2.6, 1.9, [ox + (i - 1) * 3.6, 0, -0.06], { pal: 'paper', tone: 'mid', name: `${p.name}` }); mark(p.name, V(ox + (i - 1) * 3.6, 1.3, 0), 'cap'); });
    [0, 1].forEach(i => link(g, V(ox + (i - 1) * 3.6 + 1.35, 0, 0.1), V(ox + i * 3.6 - 1.35, 0, 0.1), { name: "And then" }));
    const pg = asm('pip0', root, { title: "생쥐 Pip", sub: "이야기를 따라가는 주인공" });
    const pip = pawn(pg, { pal: 'dark', name: "생쥐 Pip", s: 0.8 }); pip.userData.home = null;
    const k = kite(pg, 0.8); k.userData.home = null;
    ups.push(c => { const x = ox - 3.6 + 7.2 * M.smooth(0.05, 0.9, M.U(c)); pip.position.set(x, -0.75, 0.2); k.position.set(x + 0.45, 0.35 + 0.1 * Math.sin(M.U(c) * Math.PI * 8), 0.2); });
  }

  // ---------- who, where, when: the story acted out on a hill by a tree ----------
  {
    const ox = ST.who;
    const sg = asm('setting1', root, { title: "배경", sub: `${M.SETTING.where}, ${M.SETTING.when}` });
    part(sg, new THREE.SphereGeometry(3, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'base', tone: 'lo', name: "언덕", pos: [ox - 1, -1.5, -0.4] }).scale.set(1, 0.5, 0.5);
    part(sg, box(10, 0.1, 2, 0.02), { pal: 'board', tone: 'faint', name: "배경", pos: [ox, -1.55, 0] });
    tree(sg, ox + 2.8, -1.5);
    const pg = asm('pip1', root, { title: "Pip", sub: "생쥐: 주인공" });
    pawn(pg, { pal: 'dark', name: "생쥐 Pip", pos: [ox - 1.6, -0.05, 0.3], s: 0.7 });
    const bg = asm('bo1', root, { title: "Bo", sub: "새: 도와주는 Pip의 친구" });
    const bo = pawn(bg, { pal: 'blue', name: "새 Bo", s: 0.55 }); bo.userData.home = null;
    const kg = asm('kite1', root, { title: "빨간 연", sub: "이야기가 다루는 것" });
    const k = kite(kg); k.userData.home = null;
    const str = stroke(kg, { r: 0.012, pal: 'ink', tone: 'mid', name: "연줄" });
    const hand = V(ox - 1.4, 0.55, 0.3), paws = V(ox - 1.1, 1.1, 0.3), high = V(ox - 0.1, 3.0, 0.3), stuck = V(ox + 2.5, 1.5, 1.0), home = V(ox + 0.3, 2.7, 0.3);
    const rest = V(ox + 4.5, -1.5, 0.3), top = V(ox + 2.8, 3.5, 0.3), near = V(ox - 0.8, -0.1, 0.3), tmp = V();
    mark("Pip", () => V(ox - 1.6, 1.1, 0.3), 'word');
    mark("Bo", () => bo.position.clone().add(V(0, 0.85, 0)), "word blue");
    mark("windy day", V(ox - 3.6, 3.2, 0), 'cap');
    ups.push(c => {
      const u = M.U(c), o = out(c);
      if (u < 0.3) k.position.lerpVectors(paws, high, M.smooth(0.06, 0.24, u)); else if (u < 0.62) k.position.lerpVectors(high, stuck, M.smooth(0.3, 0.42, u)); else k.position.lerpVectors(stuck, home, M.smooth(0.62, 0.74, u));
      k.position.y += Math.sin(u * Math.PI * 16) * 0.06 * (u < 0.3 || u > 0.74 ? 1 : 0);
      pop(k, o);
      if (u < 0.5) bo.position.copy(rest); else if (u < 0.62) bo.position.lerpVectors(rest, top, M.smooth(0.5, 0.62, u)); else bo.position.lerpVectors(top, near, M.smooth(0.62, 0.74, u));
      str.visible = (u < 0.3 || u > 0.74) && o > 0.5; if (str.visible) setStroke(str, hand, tmp.copy(k.position).add(V(0, -0.45, 0)));
    });
  }

  // ---------- beginning, middle, end: three cards, a little scene on each ----------
  {
    const ox = ST.bme, xs = [-3.6, 0, 3.6].map(d => ox + d);
    const keys = ['begin2', 'middle2', 'end2'];
    M.PARTS.forEach((p, i) => {
      const g = asm(keys[i], root, { title: `${p.name}`, sub: p.says });
      card(g, 3, 2.6, [xs[i], 0, -0.1], { pal: 'paper', tone: 'mid', name: `${p.name}` });
      mark(p.name, V(xs[i], 1.75, 0), 'cap');
      if (i === 0) { pawn(g, { pal: 'dark', name: "Pip", pos: [xs[i] - 0.5, -1.0, 0.1], s: 0.6 }); kite(g, 0.6).position.set(xs[i] + 0.6, 0.5, 0.1); }
      if (i === 1) { tree(g, xs[i] + 0.3, -1.25, 0.45); kite(g, 0.5).position.set(xs[i] + 0.15, 0.1, 0.5); pawn(g, { pal: 'dark', name: "Pip", pos: [xs[i] - 0.8, -1.0, 0.1], s: 0.6 }); }
      if (i === 2) { pawn(g, { pal: 'dark', name: "Pip", pos: [xs[i] - 0.6, -1.0, 0.1], s: 0.6 }); pawn(g, { pal: 'blue', name: "Bo", pos: [xs[i] - 0.1, -1.0, 0.1], s: 0.5 }); kite(g, 0.6).position.set(xs[i] + 0.7, 0.5, 0.1); }
    });
    const lg = asm('links2', root, { title: "차례대로", sub: "first, next, last" });
    [0, 1].forEach(i => link(lg, V(xs[i] + 1.55, 0, 0.1), V(xs[i + 1] - 1.55, 0, 0.1), { name: "And then" }));
    const rg = asm('now2', root, { title: "지금 말하는 부분", sub: "이야기를 차례대로 다시 말해요" });
    const frame = card(rg, 3.3, 2.9, [0, 0, -0.16], { pal: 'red', tone: 'hi', name: "지금 말하는 부분", d: 0.04 }); frame.userData.home = null;
    ups.push(c => { const n = M.p2(c); frame.visible = n > 0 && out(c) > 0.5; if (frame.visible) frame.position.set(xs[n - 1], 0, -0.16); });
  }

  // ---------- how Pip feels: a line that goes up for happy and down for sad ----------
  {
    const ox = ST.feel, dx = 2.1, x0 = ox - 2 * dx, H = 1.3;
    const ag = asm('scale3', root, { title: "Pip의 기분", sub: "위는 기쁨, 아래는 슬픔" });
    part(ag, box(5 * dx + 1.6, 2 * H + 1.4, 0.05, 0.03), { pal: 'board', tone: 'faint', name: "기분 그래프", pos: [ox + 0.3, 0, -0.08] });
    lines(ag, [x0 - 0.9, 0, 0, x0 + 4 * dx + 0.4, 0, 0], COLOR.lo);
    lines(ag, [x0 - 0.9, -H - 0.4, 0, x0 - 0.9, H + 0.4, 0], COLOR.axis);
    mark('happy', V(x0 - 1.5, H, 0), 'word'); mark('sad', V(x0 - 1.5, -H, 0), 'word');
    const pts = M.FEEL3.map(([, v], i) => V(x0 + i * dx, v * H, 0.05));
    const lg = asm('line3', root, { title: "기분 선", sub: "happy, happy, sad, hopeful, happy" });
    const curve = new THREE.CatmullRomCurve3(pts);
    part(lg, new THREE.TubeGeometry(curve, 80, 0.035, 8), { pal: 'dark', tone: 'mid', name: "이야기에 따라 달라지는 Pip의 기분" });
    pts.forEach((p, i) => { part(lg, new THREE.SphereGeometry(0.12, 16, 12), { pal: 'paper', tone: 'mid', name: M.FEEL3[i][0], pos: p.toArray() }); mark(M.FEEL3[i][0], V(p.x, -H - 0.9, 0), 'cap'); });
    const dg = asm('now3', root, { title: "지금의 Pip", sub: "이야기의 이 부분에서 Pip의 기분" });
    const dot = part(dg, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'red', tone: 'hi', name: "지금의 Pip" }); dot.userData.home = null;
    ups.push(c => { dot.position.copy(curve.getPoint(M.along3(c))); dot.visible = out(c) > 0.5; });
  }

  // ---------- the story mountain: up to the problem, down through the solution ----------
  {
    const ox = ST.mountain;
    const mg = asm('mountain4', root, { title: "이야기 산", sub: "이야기는 문제를 향해 올라갔다가 끝으로 내려와요" });
    const sh = new THREE.Shape([[-4.4, -1.6], [0, 1.9], [4.4, -1.6]].map(([x, y]) => new THREE.Vector2(x, y)));
    const m = part(mg, new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: false }), { pal: 'base', tone: 'lo', name: "이야기 산" }); m.position.set(ox, 0, -0.35);
    const stops = [V(ox - 3.2, -0.65, 0.1), V(ox, 2.05, 0.1), V(ox + 1.9, 0.45, 0.1), V(ox + 3.6, -0.95, 0.1)];
    const sg = asm('stops4', root, { title: "네 곳", sub: "처음, 문제, 해결, 끝" });
    const discs = stops.map((p, i) => { const d = part(sg, new THREE.SphereGeometry(0.17, 18, 12), { pal: 'paper', tone: 'mid', name: M.CLIMB4[i][0], pos: p.toArray() }); d.userData.home = null; return d; });
    M.CLIMB4.forEach(([n], i) => mark(n, stops[i].clone().add(V(i === 1 ? 0 : i < 1 ? -0.9 : 0.9, i === 1 ? 0.55 : 0.35, 0)), i === 1 ? "word red" : 'cap'));
    const pg = asm('pip4', root, { title: "Pip", sub: "이야기를 따라 올라가기" });
    const pip = pawn(pg, { pal: 'dark', name: "Pip", s: 0.5 }); pip.userData.home = null;
    const path = new THREE.CurvePath(); [0, 1, 2].forEach(i => path.add(new THREE.LineCurve3(stops[i], stops[i + 1])));
    ups.push(c => { const n = M.c4(c); pip.position.copy(path.getPointAt(M.along4(c))).add(V(0, 0.1, 0.1)); pip.visible = out(c) > 0.5; discs.forEach((d, i) => paint(d, i === n - 1 ? 'red' : 'paper')); });
  }

  // ---------- the lesson: three events, one message above them ----------
  {
    const ox = ST.lesson, xs = [-3.4, 0, 3.4].map(d => ox + d);
    const eg = asm('events5', root, { title: "일어나는 일", sub: M.EVENTS5.join(' ') });
    const cards = M.EVENTS5.map((e, i) => { const m = card(eg, 3.1, 1.1, [xs[i], -1.3, 0], { pal: 'paper', tone: 'mid', name: e }); m.userData.home = null; labels.push({ cls: 'word', html: e, at: face(m, 0.06) }); return m; });
    const lg = asm('lesson5', root, { title: "교훈", sub: M.LESSON });
    const L = card(lg, 4.4, 1.2, [ox, 1.6, 0], { pal: 'red', tone: 'mid', name: "교훈" }); L.userData.home = null;
    labels.push({ cls: 'word big', html: M.LESSON, at: face(L, 0.06) });
    const ag = asm('arrows5', root, { title: "사건들이 교훈으로 이어져요", sub: "일어난 일이 이야기의 교훈을 보여 줘요" });
    const ls = xs.map(x => { const g = link(ag, V(x * 0.7 + ox * 0.3, -0.65, 0.05), V(ox + (x - ox) * 0.25, 0.95, 0.05), { name: "보여 줘요" }); return g; });
    mark('lesson', V(ox - 2.8, 2.5, 0), 'cap');
    ups.push(c => { const n = M.ev5(c), l = M.lesson5(c), o = out(c); cards.forEach((m, i) => pop(m, i < n ? o : 0)); pop(L, l * o); ls.forEach(g => { g.visible = l > 0.5 && o > 0.5; }); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
