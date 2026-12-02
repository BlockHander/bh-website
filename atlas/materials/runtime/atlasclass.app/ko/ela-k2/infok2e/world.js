// The figure: one scene per idea along +x, the camera flying between them page by page. Facts are paper cards and
// word blocks; a book page is a card with its heading, picture, caption and lines of print; the frog's life cycle is
// four small paper models round a ring. Colour code: red is what we are looking at now (the question and its answer,
// the main topic, the text feature, the stage, the step); blue is water and what is already answered. Every word,
// stage and count comes from model.js.
import * as THREE from 'three';
import { sentence, card, link, stroke, setStroke, pop, paint, face, wordW, V } from '../k2e.js';
import { part, box, cyl, zAxis } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, ask: 40, topic: 80, features: 120, cycle: 160, steps: 200 };

const out = c => 1 - M.smooth(0.94, 0.995, M.U(c));    // what was added shrinks away at the end of a run

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  // the frog at each stage, as small paper solids, centred on (x, y); s scales it
  function stage(g, k, x, y, s = 1) {
    const P = (dx, dy, dz = 0) => [x + dx * s, y + dy * s, dz * s];
    if (k === 0) [[0, 0], [0.3, 0.1], [-0.3, 0.12], [0.15, -0.25], [-0.15, -0.22], [0.42, -0.2]].forEach(([a, b]) => part(g, new THREE.SphereGeometry(0.15 * s, 14, 10), { pal: 'base', tone: 'mid', name: "Frog eggs", pos: P(a, b) }));
    else {
      const body = k === 3 ? [0.5, 0.32, 0.4] : k === 2 ? [0.38, 0.3, 0.32] : [0.32, 0.28, 0.28];
      const m = part(g, new THREE.SphereGeometry(1, 20, 14), { pal: k === 3 ? 'base' : 'dark', tone: 'mid', name: M.CYCLE4[k][0], pos: P(0, 0) }); m.scale.set(...body.map(v => v * s));
      if (k < 3) part(g, new THREE.ConeGeometry(0.13 * s, (k === 1 ? 0.8 : 0.4) * s, 12).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "꼬리날개", pos: P(-body[0] - (k === 1 ? 0.35 : 0.15), 0) });
      if (k >= 2) [-1, 1].forEach(sd => part(g, box(0.14 * s, 0.34 * s, 0.1 * s, 0.03), { pal: k === 3 ? 'base' : 'dark', tone: 'mid', name: "Back leg", pos: P(-0.2, -0.28, sd * 0.2), rot: [0, 0, 0.6] }));
      if (k === 3) { [-1, 1].forEach(sd => part(g, box(0.1 * s, 0.26 * s, 0.1 * s, 0.03), { pal: 'base', tone: 'mid', name: "Front leg", pos: P(0.3, -0.26, sd * 0.2) })); [-1, 1].forEach(sd => part(g, new THREE.SphereGeometry(0.09 * s, 12, 8), { pal: 'paper', tone: 'mid', name: "눈", pos: P(0.3, 0.28, sd * 0.14 + 0.1) })); }
    }
  }

  // ---------- opener: three books that teach; one comes off the shelf ----------
  {
    const ox = ST.open;
    const sg = asm('shelf0', root, { title: "가르쳐 주는 책", sub: "실제 사물에 대한 사실을 알려 줘요" });
    part(sg, box(6.4, 0.16, 1.2, 0.02), { pal: 'board', tone: 'lo', name: "선반", pos: [ox, -1.38, 0] });
    const bg = asm('book0', root, { title: `${M.BOOKS0[0].toLowerCase()}에 관한 책`, sub: "이 단원에서 읽은 책" });
    const bs = M.BOOKS0.map((t, i) => { const m = part(i ? sg : bg, box(1.6, 2.4, 0.4, 0.04), { pal: i ? 'paper' : 'red', tone: 'mid', name: `책: ${t}` }); m.userData.home = null; labels.push({ cls: 'word big', html: t, at: face(m, 0.24) }); return m; });
    ups.push(c => { const k = M.pick0(c); bs.forEach((m, i) => m.position.set(ox + (i - 1) * 1.9 - (i === 0 ? 0.3 * k : 0), -0.1 + (i === 0 ? 0.6 * k : 0), i === 0 ? 1.4 * k : 0)); });
  }

  // ---------- asking and answering: each question card points at the words that answer it ----------
  {
    const ox = ST.ask;
    const sg = asm('sent1', root, { title: "책에서 가져온 문장", sub: M.SENT1.join(' ') });
    const S = sentence(sg, M.SENT1, V(ox, -0.9, 0)); labels.push(...S.labels);
    const qg = asm('asks1', root, { title: "자주 묻는 질문", sub: "who, what, when, where (누가, 무엇을, 언제, 어디서)" });
    const qs = M.ASK1.map(([q], i) => { const m = card(qg, wordW(q) + 0.2, 0.8, [ox + (i - 1.5) * 2.7, 1.6, 0], { pal: 'paper', tone: 'mid', name: `질문 “${q}”` }); m.userData.home = null; labels.push({ cls: 'word', html: q, at: face(m, 0.06) }); return m; });
    const ag = asm('answer1', root, { title: "답", sub: "문장에서 질문에 답이 되는 낱말" });
    const ptr = stroke(ag, { r: 0.04, pal: 'red', name: "답을 가리켜요" });
    ups.push(c => {
      const n = M.q1(c), o = out(c);
      qs.forEach((m, i) => paint(m, i === n - 1 && o > 0.5 ? 'red' : i < n - 1 && o > 0.5 ? 'blue' : 'paper'));
      S.blocks.forEach((m, j) => { const k = M.ASK1.findIndex(([, idx]) => idx.includes(j)); paint(m, o > 0.5 && k === n - 1 ? 'red' : o > 0.5 && k < n - 1 ? 'blue' : 'paper'); });
      ptr.visible = n > 0 && o > 0.5;
      if (ptr.visible) { const idx = M.ASK1[n - 1][1], x = (S.x(idx[0]) + S.x(idx.at(-1))) / 2; setStroke(ptr, V(qs[n - 1].position.x, 1.15, 0.1), V(x, -0.5, 0.1)); }
    });
  }

  // ---------- main topic and key details ----------
  {
    const ox = ST.topic;
    const tg = asm('topic2', root, { title: "중심 소재", sub: `글 전체가 말하는 것: ${M.TOPIC2.toLowerCase()}` });
    const T = card(tg, 2.4, 1.3, [ox - 3.4, 0, 0], { pal: 'red', tone: 'mid', name: "중심 소재" });
    labels.push({ cls: 'word big', html: M.TOPIC2, at: face(T, 0.06) });
    const dg = asm('details2', root, { title: "핵심 세부 내용", sub: "소재에 대해 알려 주는 사실" });
    const ds = M.DETAILS2.map((d, i) => { const m = card(dg, 5.6, 0.95, [ox + 1.6, 1.6 - i * 1.6, 0], { pal: 'paper', tone: 'mid', name: d }); m.userData.home = null; labels.push({ cls: 'word', html: d, at: face(m, 0.06) }); return m; });
    const lg = asm('links2', root, { title: "세부 내용은 소재에 대해 알려 줘요", sub: "하나하나가 개구리에 대한 사실이에요" });
    const ls = M.DETAILS2.map((_, i) => link(lg, V(ox - 2.15, 0.2 - i * 0.2, 0.05), V(ox - 1.25, 1.6 - i * 1.6, 0.05), { name: "알려 줘요" }));
    ups.push(c => { const n = M.d2(c), o = out(c); ds.forEach((m, i) => pop(m, i < n ? o : 0)); ls.forEach((g, i) => { g.visible = i < n && o > 0.5; }); });
  }

  // ---------- text features: a book page with a heading, a picture, a caption and a bold word ----------
  {
    const ox = ST.features, px = ox - 1.2;
    const pg = asm('page3', root, { title: "책에서 가져온 한 쪽", sub: "각 부분이 사실을 찾고 이해하도록 도와줘요" });
    card(pg, 4.8, 6, [px, 0, -0.1], { pal: 'paper', tone: 'mid', name: "쪽" });
    const hg = asm('heading3', root, { title: "제목", sub: "쪽이 무엇에 관한 것인지 알려 줘요" });
    const H = card(hg, 3.9, 0.7, [px, 2.4, 0.02], { pal: 'base', tone: 'mid', name: "제목" });
    labels.push({ cls: 'word big', html: M.HEADING, at: face(H, 0.06) });
    const ig = asm('picture3', root, { title: "그림", sub: "올챙이를 보여 줘요" });
    card(ig, 2.6, 1.7, [px, 0.95, 0.02], { pal: 'board', tone: 'lo', name: "그림" });
    stage(ig, 1, px + 0.25, 0.95, 1.1);
    const cg = asm('caption3', root, { title: "캡션", sub: "그림 아래에 있는 글" });
    const C = card(cg, 2.9, 0.45, [px, -0.2, 0.02], { pal: 'base', tone: 'lo', name: "캡션" });
    labels.push({ cls: 'word', html: `<i>${M.CAPTION3}</i>`, at: face(C, 0.06) });
    const lg = asm('print3', root, { title: "단어들", sub: "인쇄된 글줄" });
    [0, 1, 2, 3].forEach(i => part(lg, box(i === 3 ? 2.4 : 3.9, 0.1, 0.05, 0.02), { pal: 'dark', tone: 'lo', name: "인쇄된 글줄 하나", pos: [px - (i === 3 ? 0.75 : 0), -0.95 - i * 0.42, 0.04] }));
    const bg = asm('bold3', root, { title: "굵은 낱말", sub: "진한 글자: 중요한 낱말이에요. 용어 풀이에서 찾을 수 있어요" });
    const B = card(bg, 1.3, 0.38, [px + 1.1, -1.37, 0.06], { pal: 'base', tone: 'mid', name: "굵은 낱말" });
    labels.push({ cls: 'word', html: `<b>${M.BOLD3}</b>`, at: face(B, 0.06) });
    const spots = [[px, 2.4, 4.2, 1.0], [px, 0.95, 2.9, 2.0], [px, -0.2, 3.2, 0.75], [px + 1.1, -1.37, 1.6, 0.68]];
    M.FEATURES3.forEach(([n], i) => mark(n, V(ox + 2.6, spots[i][1], 0), 'cap'));
    const rg = asm('now3', root, { title: "지금 보고 있는 글의 보조 요소", sub: "제목, 그림, 사진 설명, 굵은 낱말" });
    const ring = card(rg, 1, 1, [0, 0, -0.04], { pal: 'red', tone: 'hi', name: "지금의 보조 요소", d: 0.04 }); ring.userData.home = null;
    const ptr = stroke(rg, { r: 0.03, pal: 'red', name: "보조 요소를 가리켜요" });
    ups.push(c => {
      const n = M.f3(c), o = out(c); ring.visible = n > 0 && o > 0.5;
      if (ring.visible) { const [x, y, w, h] = spots[n - 1]; ring.scale.set(w, h, 1); ring.position.set(x, y, 0.0); setStroke(ptr, V(x + w / 2, y, 0.1), V(ox + 1.9, y, 0.1)); } else ptr.visible = false;
    });
  }

  // ---------- a diagram: the frog's life cycle, round a ring ----------
  {
    const ox = ST.cycle, R = 2.3, at = i => V(ox + R * Math.sin(i * Math.PI / 2), R * Math.cos(i * Math.PI / 2), 0);
    M.CYCLE4.forEach(([n, d], i) => { const g = asm(`stage4${i}`, root, { title: `${n}`, sub: d }); const p = at(i); stage(g, i, p.x, p.y, 0.9); mark(n, p.clone().add(V(0, -1.1, 0)), 'word'); });
    const ag = asm('arrows4', root, { title: "회로", sub: "egg, tadpole, froglet, frog, 그리고 개구리가 다시 알을 낳아요" });
    for (let i = 0; i < 4; i++) { const a = at(i + 0.28), b = at(i + 0.72); link(ag, a, b, { name: "자라서 돼요" }); }
    const rg = asm('now4', root, { title: "지금의 단계", sub: "화살표를 따라 한 바퀴 돌아요" });
    const ring = part(rg, new THREE.TorusGeometry(0.85, 0.04, 8, 48), { pal: 'red', tone: 'hi', name: "지금의 단계" }); ring.userData.home = null;
    ups.push(c => { const n = M.s4(c); ring.visible = n > 0 && out(c) > 0.5; if (ring.visible) ring.position.copy(at(n - 1)).setZ(0.2); });
  }

  // ---------- steps in order: planting a seed ----------
  {
    const ox = ST.steps, xs = [0, 1, 2, 3].map(i => ox + (i - 1.5) * 3);
    const water = [];
    M.STEPS5.forEach(([w, s], i) => {
      const g = asm(`step5${i}`, root, { title: `${w}: ${s}`, sub: `${M.STEPS5.length}단계 중 ${i + 1}단계` });
      const x = xs[i];
      card(g, 2.7, 2.6, [x, 0, -0.1], { pal: 'paper', tone: 'mid', name: `단계 ${i + 1}` });
      part(g, box(2.3, 0.5, 0.6, 0.03), { pal: 'base', tone: 'mid', name: "토양", pos: [x, -0.8, 0.1] });
      if (i === 0) part(g, zAxis(cyl(0.3, 0.06, 24)), { pal: 'ink', tone: 'mid', name: "구멍", pos: [x, -0.65, 0.42] });
      if (i === 1) { part(g, zAxis(cyl(0.3, 0.06, 24)), { pal: 'ink', tone: 'mid', name: "구멍", pos: [x, -0.65, 0.42] }); part(g, new THREE.SphereGeometry(0.14, 14, 10), { pal: 'red', tone: 'mid', name: "씨앗", pos: [x, -0.6, 0.5] }); }
      if (i >= 2) part(g, new THREE.SphereGeometry(0.45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'base', tone: 'mid', name: "위에 흙", pos: [x, -0.55, 0.1] }).scale.set(1.3, 0.6, 0.8);
      if (i === 3) for (let k = 0; k < 3; k++) { const d = part(g, new THREE.SphereGeometry(0.09, 12, 8), { pal: 'blue', tone: 'mid', name: "물" }); d.userData.home = null; water.push([d, x + (k - 1) * 0.4, k]); }
      mark(w, V(x, 1.65, 0), 'cap');
      mark(s, V(x, -1.75, 0), 'word');
    });
    const rg = asm('now5', root, { title: "지금의 단계", sub: "단계를 순서대로 해요" });
    const frame = card(rg, 3, 2.9, [0, 0, -0.16], { pal: 'red', tone: 'hi', name: "지금의 단계", d: 0.04 }); frame.userData.home = null;
    ups.push(c => {
      const n = M.s5(c), o = out(c), u = M.U(c);
      frame.visible = n > 0 && o > 0.5; if (frame.visible) frame.position.set(xs[n - 1], 0, -0.16);
      water.forEach(([d, x, k]) => { const f = M.frac(u * 8 + k / 3); d.position.set(x, 0.9 - 1.3 * f, 0.3); d.visible = f < 0.9; });
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
