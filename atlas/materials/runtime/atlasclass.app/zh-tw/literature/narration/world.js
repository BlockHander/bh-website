// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// A passage is a leaf whose bars are its real lines; tellers, characters and readers are pawns; a point of view is a
// translucent cone of sight, and what a narrator knows of a mind is a window (a glassy shell) around that head.
// Colour code: red is the narrator or speaker and what comes from them (their cone, their words, their claim, the
// line being read); blue is the second thing: the one they speak to or about, the other voice, the younger self,
// what the telling itself shows. Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod } from '../kit.js';
import { leaf, swarm, pawn, slab, block, place, fader, setFade, arcAt, ends, lerp, mark, live, TOKEN, smooth } from '../text.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { cones: 0, voice: 34, speaker: 64, distance: 96, stream: 128, dial: 160, diction: 190, syntax: 220, omit: 252, gap: 284, voices: 314, shift: 346 };

const TAU = 2 * Math.PI, S = 1.6;   // pawns stand at 1.6 times the kit's size, so a face reads at a scene's distance
const T1 = V(), T2 = V(), T3 = V(), Q = new THREE.Quaternion(), DOWN = V(0, -1, 0);
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
const HEAD_Y = 0.56 * S;
// a pawn whose own material can fade (a character the narrator cannot see)
function figure(parent, name, pal = 'paper') {
  const g = new THREE.Group(); g.scale.setScalar(S); parent.add(g);
  const solid = shadeMat(pal), ghost = shadeMat('dark', { opacity: 0.3 });
  const ps = [part(g, BODY, { pal, name, pos: [0, 0.22, 0] }), part(g, HEAD, { pal, name, pos: [0, 0.56, 0] })];
  ps.forEach(p => { p.userData.home = null; });
  // out of the narrator's sight: grey, see-through, its ink faint
  g.fade = out => ps.forEach(p => { p.material = out ? ghost : solid; p.userData.tone = p.userData.baseTone = out ? TONE.faint : TONE.mid; });
  return g;
}
const stand = (parent, name, pal, pos, s = S) => pawn(parent, { pal, name, pos, s });
// the head of a pawn standing at p
const headOf = (p, out = V()) => out.set(p.x, p.y + HEAD_Y, p.z);
// a leaf's bar i in world space: its left end, its right end, and how long it is
function barEnds(L, i, out0, out1) {
  const b = L.bars[i]; if (!b) return null;
  L.group.localToWorld(out0.set(b.position.x - b.userData.L / 2, b.position.y, 0.14));
  L.group.localToWorld(out1.set(b.position.x + b.userData.L / 2, b.position.y, 0.14));
  return b.userData.L;
}
// mark exactly the listed rows of a leaf in their colours, clearing the rest
const paint = (L, colour) => L.bars.forEach((b, i) => b && L.mark(i, colour(i) || 'paper'));
// a translucent open cone with its apex at the origin, opening along −y; aimed with aimCone
const CONE = new THREE.ConeGeometry(1, 1, 48, 1, true).translate(0, -0.5, 0);
function aimCone(m, apex, dir, len, r) { m.position.copy(apex); m.quaternion.setFromUnitVectors(DOWN, T3.copy(dir).normalize()); m.scale.set(r, len, r); }

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let LOOK = {};

  // ---------- opener, 4.A, 4.B: point of view as a cone of sight; what the narrator knows as windows into heads ----------
  {
    const X = ST.cones, R = 4.4;
    const st = asm('stage', root, { title: "故事的世界", sub: "人物所在、事件發生的地方" });
    part(st, cyl(R, 0.24, 64), { pal: 'base', tone: 'lo', name: "故事的世界", pos: [X, -0.12, 0] });
    const cast = asm('cast', root, { title: "人物", sub: "敘述者所講述的人" });
    const HOME = [[0.9, 0.5], [-0.6, -1.7], [2.5, -1.2], [-3.1, -0.4], [1.3, 2.6]];
    const people = HOME.map((_, i) => figure(cast, i ? "一個人物" : "敘述者所同行的人物"));
    const nr = asm('narrator', root, { title: "敘述者", sub: "講述故事的聲音" });
    const teller = figure(nr, "敘述者", 'red');
    const cv = asm('cone', root, { title: "觀點", sub: "故事是從哪個位置講出來的，以及從那裡看得到什麼" });
    const coneMat = shadeMat('red', { opacity: 0.13 }); coneMat.side = THREE.DoubleSide;
    const cone = part(cv, CONE, { pal: 'red', tone: 'lo', name: "觀點", mat: coneMat }); cone.userData.home = null;
    const mn = asm('minds', root, { title: "通往內心的窗口", sub: "敘述者可以報導誰的想法和感受" });
    const SHELL = new THREE.SphereGeometry(0.34, 20, 14);
    const shells = [...people, teller].map(() => { const m = part(mn, SHELL, { pal: 'red', tone: 'lo', name: "敘述者看得進去的一顆心", mat: fader('red', 0) }); m.userData.home = null; return m; });
    // each mode: where the narrator is, which way it looks, how far its cone reaches and how wide
    const C0 = V(X + HOME[0][0], 0, HOME[0][1]);
    const POSE = {
      fp: { at: V(X - 2.7, 0, 2.2), dir: V(0.9, -0.08, -0.5), len: 6, r: 2.3 },
      lim: { at: V(C0.x - 1.1, 1.4, C0.z + 1.3), dir: V(0.55, -0.45, -0.7), len: 6.6, r: 2.6 },
      obs: { at: V(X + R + 1.2, 1.4, 3.4), dir: V(-R - 1.2, -1.4, -3.4), len: 7.8, r: 3.2 },
      omni: { at: V(X, 7.4, -0.2), dir: V(0, -1, 0), len: 7.2, r: 4.6 },
    };
    const where = HOME.map(() => V()), np = V(), dir = V(), apex = V();
    let w = {}, top = 'fp';
    labels.push(live(() => V(X - R - 3.2, 7.6, 0), () => M.MODES.find(m => m.key === top).name, 'board'),
      live(() => headOf(np, T1).add(V(0, 1.1, 0)), () => 'narrator', "vec red"),
      live(() => w.lim > 0.5 ? T2.copy(where[0]).add(V(0.4, -0.9, 1.6)) : null, () => "它所同行的人物", 'mark'),
      live(() => w.fp > 0.5 ? V(X, -1.1, R + 1.2) : null, () => "灰色：不在敘述者的視線內", 'mark'),
      live(() => w.omni > 0.5 ? V(X, -1.1, R + 1.2) : null, () => "每顆心都敞開", 'mark'),
      live(() => w.obs > 0.5 ? V(X, -1.1, R + 1.2) : null, () => "沒有任何一顆心敞開：只有看得見、聽得見的東西", 'mark'));
    ups.push((s, look) => {
      const c = M.clk(s, 'cones'), u = M.U(s, 'cones');
      // the opener cycles all four modes; a page can hold one (fp, lim) or cycle the third person's range (third)
      const all = M.modeW(u, M.CYCLE_ALL), third = M.modeW(u, M.CYCLE_3RD), fix = (look.fp || 0) + (look.lim || 0) + (look.third || 0), rest = Math.max(1 - fix, 0);
      w = {}; for (const m of M.MODES) w[m.key] = rest * all[m.key] + (look.third || 0) * third[m.key] + (m.key === 'fp' ? look.fp || 0 : 0) + (m.key === 'lim' ? look.lim || 0 : 0);
      top = M.MODES.reduce((a, m) => w[m.key] > w[a] ? m.key : a, 'fp');
      HOME.forEach(([x, z], i) => where[i].set(X + x + 0.25 * Math.sin(TAU * (c / M.RUN.cones) * (i % 3 + 1) + i), 0, z + 0.25 * Math.cos(TAU * (c / M.RUN.cones) * 2 + i * 1.7)));
      // the limited narrator rides with the first character, wherever it wanders
      np.set(0, 0, 0); dir.set(0, 0, 0); let len = 0, r = 0;
      for (const m of M.MODES) {
        const p = POSE[m.key], k = w[m.key]; if (!k) continue;
        np.addScaledVector(m.key === 'lim' ? T1.copy(p.at).add(where[0]).sub(C0) : p.at, k); dir.addScaledVector(T2.copy(p.dir).normalize(), k); len += k * p.len; r += k * p.r;
      }
      teller.position.copy(np); headOf(np, apex); aimCone(cone, apex, dir, len, r);
      dir.normalize();
      people.forEach((g, i) => {
        g.position.copy(where[i]);
        // a first-person narrator sees only what lies in its cone; the rest it cannot report
        headOf(where[i], T1).sub(apex); const inside = T1.dot(dir) / T1.length() > Math.cos(Math.atan2(r, len)) ? 1 : 0;
        g.fade(w.fp * (1 - inside) > 0.5);
        headOf(where[i], shells[i].position); setFade(shells[i], 0.42 * (w.omni + (i === 0 ? w.lim : 0)));
      });
      headOf(np, shells[HOME.length].position); setFade(shells[HOME.length], 0.42 * w.fp);
    });
  }

  // ---------- 4.A the narrator is not the author: Poe writes the page; his narrator speaks it to “you” ----------
  {
    const X = ST.voice, lines = M.wrap(M.POE.paras);
    slab(root, 15, 0.3, 7, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "這一頁" });
    const pg = asm('page', root, { title: "文本", sub: "“The Tell-Tale Heart”，它的第一段，一行一行來看" });
    const L = leaf(pg, M.lens(lines), { pos: [X + 0.2, 0.15, -0.8], width: 5.4, gap: 0.42, name: "文本", lineName: i => `第 ${i + 1} 行：${lines[i]}` });
    const au = asm('author', root, { title: "作者", sub: "Edgar Allan Poe，這篇故事的作者 (1843)" });
    stand(au, "Edgar Allan Poe，作者", 'dark', [X - 5.6, 0, -2.6]);
    const pen = rod(au, { pal: 'dark', tone: 'lo', name: "作者寫下這一頁", r: 0.03 });
    setRod(pen, V(X - 5.4, 0.9 * S * 0.7, -2.5), V(X - 2.6, 2.4, -0.8));
    const nv = asm('teller', root, { title: "敘述者", sub: "Poe 創造的一個人物，他堅稱自己沒有瘋" });
    const nPos = V(X - 4.4, 0, 1.6); stand(nv, "敘述者", 'red', nPos.toArray());
    const ls = asm('listener', root, { title: "聽者", sub: "敘述者對他說話的那個 “you”" });
    const rPos = V(X + 4.6, 0, 1.8); stand(ls, "聽者", 'blue', rPos.toArray());
    const words = swarm(nv, TOKEN, 6, { pal: 'red', tone: 'hi', name: "敘述者的話", o: [X, 2, 1] });
    const A = headOf(nPos, V()).add(V(0.3, 0.1, 0)), B = headOf(rPos, V()).add(V(-0.3, 0.1, 0));
    let line = 0;
    labels.push(mark("Poe，作者", () => V(X - 5.6, 1.9, -2.6), 'mark'), mark("敘述者", () => V(X - 4.4, -0.35, 2.6), "vec red"),
      mark('“you”', () => V(X + 4.6, -0.35, 2.8), "vec blue"),
      live(() => V(X - 1.6, 4.8, 1.2), () => `“${lines[line]}”`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'voice');
      line = Math.min(Math.floor(smooth(0.02, 0.92, u) * lines.length), lines.length - 1);
      paint(L, i => i === line ? 'red' : null);
      words.begin();
      for (let i = 0; i < 6; i++) { const t = M.frac(u * 4 + i / 6); words.put(...arcAt(A, B, 0.5, 1.4, t, T1).toArray(), smooth(0, 0.08, t) * (1 - smooth(0.92, 1, t))); }
      words.end();
    });
  }

  // ---------- 4.A the speaker of a poem: reading “The Man He Killed”, the eye stalls at every dash ----------
  {
    const X = ST.speaker, P = M.HARDY_MAN;
    slab(root, 13, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "這一頁" });
    const pm = asm('poem', root, { title: "這首詩", sub: "“The Man He Killed”，全部五個詩節，每行一根長條" });
    const L = leaf(pm, M.poemLens(P), { pos: [X - 0.6, 0.15, -0.6], width: 4.6, gap: 0.3, name: "這首詩", lineName: i => "詩的一行" });
    const sp = asm('speaker', root, { title: "說話者", sub: "一個剛從戰場回來的工人，在旅店裡說話" });
    stand(sp, "說話者", 'red', [X + 3.8, 0, 1.4]);
    const pt = asm('poet', root, { title: "詩人", sub: "Thomas Hardy，他寫下說話者的話 (1902)" });
    stand(pt, "Thomas Hardy，詩人", 'dark', [X - 4.8, 0, -1.8]);
    const eye = asm('eye', root, { title: "閱讀的眼睛", sub: "每行一拍，每個破折號再加一拍" });
    const cur = part(eye, TOKEN, { pal: 'red', tone: 'hi', name: "閱讀的眼睛" }); cur.userData.home = null;
    const STZ = [8, 9, 10, 11].map(i => M.poemRow(P, i));   // the third stanza, where he stumbles over his reason
    let at = { i: 0, t: 0 };
    const e0 = V(), e1 = V();
    labels.push(mark("Hardy，詩人", () => V(X - 4.8, -0.35, -1.8), 'mark'), mark("說話者", () => V(X + 3.8, -0.35, 2.4), "vec red"),
      mark("“I shot him dead because—”", () => { barEnds(L, STZ[0], e0, e1); return V(e1.x + 3.6, e1.y, e1.z); }, "vec blue"));
    ups.push(s => {
      at = M.manAt(M.U(s, 'speaker'));
      const row = M.poemRow(P, at.i);
      paint(L, i => i === row ? 'red' : STZ.includes(i) ? 'blue' : null);
      const len = barEnds(L, row, e0, e1);
      cur.position.copy(e0).lerp(e1, at.t).add(V(0, 0.16, 0.12)); cur.visible = !!len;
    });
  }

  // ---------- 4.A and 4.B narrative distance: a slider pulls the narrator away from the event; a reader addressed ----------
  {
    const X = ST.distance, X0 = X - 5.4, X1 = X + 7.6;
    const tr = asm('track', root, { title: "敘事距離", sub: "敘述者離事件有多遠：在時間上、地點上、感受上" });
    slab(tr, 16, 0.3, 4.4, [X + 1, -0.15, 0], { pal: 'base', tone: 'lo', name: "敘事距離" });
    slab(tr, X1 - X0 + 1.2, 0.12, 0.5, [(X0 + X1) / 2 + 0.6, 0.06, 1.4], { pal: 'paper', tone: 'mid', name: "滑桿的軌道" });
    const ev = asm('event', root, { title: "事件", sub: "發生了什麼：身處事件之中的較年輕的自己" });
    part(ev, cyl(1.8, 0.2, 48), { pal: 'paper', tone: 'mid', name: "事件", pos: [X0, 0.1, 0] });
    stand(ev, "較年輕的自己", 'blue', [X0 - 0.3, 0.2, -0.2]);
    const CUBE = new THREE.BoxGeometry(0.22, 0.22, 0.22), dets = swarm(ev, CUBE, M.DETAILS, { pal: 'paper', tone: 'mid', name: "一個細節", o: [X0, 0.3, 0] });
    let seed = 1914; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const DP = Array.from({ length: M.DETAILS }, (_, i) => { const a = TAU * i / M.DETAILS + rand(), r = 0.8 + 0.8 * rand(); return [X0 + r * Math.cos(a), 0.31, r * Math.sin(a)]; });
    const nr = asm('teller2', root, { title: "敘述者", sub: "現在講述它的自己" });
    const me = pawn(nr, { pal: 'red', name: "敘述者", pos: [X0, 0.12, 1.4], s: S }); me.userData.home = null; me.children.forEach(c => { c.userData.home = null; });
    const knob = block(nr, 'red', "滑桿");
    const sight = rod(nr, { pal: 'red', tone: 'mid', name: "敘述者回頭看的東西", r: 0.025 });
    const rd = asm('reader', root, { title: "讀者", sub: "“Reader, I married him”：敘述者轉向你" });
    const reader = pawn(rd, { pal: 'paper', name: "讀者", pos: [X + 4.2, 0, 3.6], s: S }); reader.userData.home = null;
    const msg = swarm(rd, TOKEN, 5, { pal: 'red', tone: 'hi', name: "敘述者對讀者說話", o: [X1, 1.5, 2.5] });
    let d = 0, rv = 0;
    labels.push(...M.DIST.map(p => mark(p.name, () => V(lerp(X0 + 1.6, X1, p.at), -0.3, 2.6), 'tick')),
      mark("較年輕的自己", () => V(X0 - 0.3, 2.5, -0.2), "vec blue"),
      live(() => T1.set(me.position.x, 2.3, 1.4), () => 'narrator', "vec red"),
      live(() => d > 0.7 && rv < 0.5 ? V(me.position.x - 4.2, 3.4, 1.4) : null, () => "“my foolish blood”：只有距離才容許的判斷", 'mark'),
      live(() => d < 0.25 && rv < 0.5 ? V(X0 + 0.6, 2.6, 0) : null, () => "近：每個細節都在，沒有事後的洞察", 'mark'),
      live(() => rv > 0.5 ? V(X + 2.6, 4.4, 3.6) : null, () => "“Reader, I married him.”", 'mark'));
    ups.push((s, look) => {
      const u = M.U(s, 'distance'); rv = look.reader || 0;
      d = lerp(M.distU(u), 1, rv);
      const x = lerp(X0 + 1.6, X1, d);
      me.position.set(x, 0.12, 1.4); place(knob, x - 0.35, x + 0.35, 0.12, 0.2, 1.1, 1.7);
      setRod(sight, T1.set(x, HEAD_Y + 0.12, 1.3), T2.set(X0, 0.6, 0));
      dets.begin(); const n = Math.round(M.DETAILS * (1 - 0.85 * d)); DP.forEach((p, i) => dets.put(p[0], p[1], p[2], i < n ? 1 : 0)); dets.end();
      reader.scale.setScalar(S * Math.max(rv, 1e-3)); reader.visible = rv > 0.02;
      const A = T1.set(x + 0.2, HEAD_Y + 0.2, 1.4), B = T2.set(X + 4.2, HEAD_Y + 0.2, 3.6);
      msg.begin(); for (let i = 0; i < 5; i++) { const t = M.frac(u * 4 + i / 5); msg.put(...arcAt(A, B, 1.2, 0.5, t, T3).toArray(), rv * smooth(0, 0.1, t) * (1 - smooth(0.9, 1, t))); } msg.end();
    });
  }

  // ---------- 4.B stream of consciousness: the thought runs on, out to memories and back; the narrator’s tag joins it ----------
  {
    const X = ST.stream;
    slab(root, 15, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "早晨" });
    const ch = asm('clarissa', root, { title: "Clarissa Dalloway", sub: "敘述跟隨誰的想法" });
    stand(ch, "Clarissa Dalloway", 'blue', [X - 5.4, 0, 0.6]);
    const PTS = [[-5.4, 1.15, 0.6], [-4.6, 2.2, 0.9], [-3.4, 3.2, 0.6], [-2.4, 4.2, -0.2], [-1.2, 3.4, 0.6], [0.2, 2.4, 1.1], [1.6, 3.5, 0.5], [2.8, 4.5, -0.3], [4.0, 3.4, 0.5], [5.2, 2.4, 1.0], [6.4, 2.2, 0.8]].map(([x, y, z]) => V(X + x, y, z));
    const path = new THREE.CatmullRomCurve3(PTS, false, 'centripetal');
    const sm = asm('stream', root, { title: "思緒之流", sub: "一段連續不斷的流動，從早晨到 Bourton，再到 Peter Walsh，然後折回來" });
    part(sm, new THREE.TubeGeometry(path, 200, 0.06, 10), { pal: 'blue', tone: 'mid', name: "思緒之流" });
    const beads = swarm(sm, TOKEN, 24, { pal: 'blue', tone: 'hi', name: "一個思緒", o: [X, 3, 0] });
    const mem = asm('memories', root, { title: "回憶", sub: "思緒自己跑去的地方：十八歲時的 Bourton、Peter Walsh" });
    slab(mem, 1.6, 1, 1, [X - 2.4, 5.4, -0.8], { name: "Bourton，十八歲時" });
    slab(mem, 1.6, 1, 1, [X + 2.8, 5.7, -0.9], { name: "Peter Walsh" });
    const nt = asm('tag', root, { title: "敘述者的標記", sub: "“thought Clarissa Dalloway”：敘述者，幾乎隱去了身影" });
    const NP = V(X - 6.2, 4.2, -1.2); stand(nt, "敘述者", 'red', NP.toArray(), S * 0.8);
    const JOIN = path.getPointAt(0.1), tagA = V(NP.x + 0.2, NP.y + 0.8, NP.z);
    const tagPath = new THREE.CatmullRomCurve3([tagA, V(NP.x + 0.9, NP.y + 0.6, -0.4), JOIN]);
    part(nt, new THREE.TubeGeometry(tagPath, 40, 0.04, 8), { pal: 'red', tone: 'mid', name: "敘述者的標記" });
    const tagBeads = swarm(nt, TOKEN, 4, { pal: 'red', tone: 'hi', name: "標記", o: [X - 6, 4, 0] });
    labels.push(mark("Clarissa", () => V(X - 5.4, -0.35, 1.8), "vec blue"), mark('narrator', () => V(NP.x - 0.6, NP.y - 0.6, NP.z + 0.6), "vec red"),
      ...M.STREAM.map((p, i) => mark(p.text, () => i === 1 ? V(X - 2.4, 6.3, -0.8) : i === 2 ? V(X + 2.8, 6.6, -0.9) : i === 0 ? path.getPointAt(p.at).add(V(2.4, -0.3, 0.4)) : path.getPointAt(p.at).add(V(0.9, -1.0, 0.4)), 'mark')),
      mark("“thought Clarissa Dalloway”", () => V(NP.x + 0.4, NP.y + 1.6, NP.z), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'stream');
      beads.begin(); for (let i = 0; i < 24; i++) { const t = M.frac(u * 2 + i / 24); beads.put(...path.getPointAt(t, T1).toArray(), 0.8 * smooth(0, 0.03, t) * (1 - smooth(0.97, 1, t))); } beads.end();
      tagBeads.begin(); for (let i = 0; i < 4; i++) { const t = M.frac(u * 3 + i / 4); tagBeads.put(...tagPath.getPointAt(t, T1).toArray(), 0.7 * smooth(0, 0.1, t) * (1 - smooth(0.85, 1, t))); } tagBeads.end();
    });
  }

  // ---------- 4.C tone: marked words travel from the passage and push a dial ----------
  {
    const X = ST.dial, lines = M.wrap(M.PRIDE.paras), CEN = V(X + 3.6, 1.0, 0), RD = 2.7;
    slab(root, 15, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "這一頁" });
    const pg = asm('page2', root, { title: "選文", sub: "Pride and Prejudice 的前兩個句子" });
    const L = leaf(pg, M.lens(lines), { pos: [X - 3.4, 0.15, 0], width: 5.2, gap: 0.42, name: "選文", lineName: i => `第 ${i + 1} 行：${lines[i]}` });
    const dl = asm('dial', root, { title: "語調", sub: "敘述者的態度，從承載它的字詞中讀出" });
    const half = new THREE.CylinderGeometry(RD, RD, 0.16, 48, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2);
    part(dl, half, { pal: 'paper', tone: 'mid', name: "語調", pos: CEN.toArray() });
    slab(dl, 2 * RD + 0.6, 0.3, 0.8, [CEN.x, CEN.y - 0.15, 0], { pal: 'base', tone: 'lo', name: "語調" });
    const needle = arrow(dl, 'red', { r: 0.05, head: 0.4, headR: 0.15, name: "指針：到目前為止的語調" });
    const wd = asm('words', root, { title: "標記的字詞", sub: "態度所在的地方：每一個都推動指針" });
    const tok = part(wd, TOKEN, { pal: 'red', tone: 'hi', name: "一個標記的字詞" }); tok.userData.home = null; tok.scale.setScalar(1.4);
    const rows = M.TONE_WORDS.map(t => M.lineOf(lines, t.word));
    const arr = k => 0.05 + 0.75 * (k + 1) / M.TONE_WORDS.length;
    let a = M.DIAL_START, k = 0;
    const ang = v => Math.PI * (1 - v);
    labels.push(...M.DIAL.map((n, i) => mark(n, () => V(CEN.x + (RD + 0.9) * Math.cos(ang(i / (M.DIAL.length - 1))), CEN.y + 0.25 + (RD + 0.4) * Math.sin(ang(i / (M.DIAL.length - 1))), 0.1), 'mark')),
      live(() => V(CEN.x, CEN.y - 0.75, 0.6), () => `語調：<b>${M.dialName(a)}</b>`, 'mark'),
      live(() => k ? V(X - 3.4, L.height + 0.75, 0.2) : null, () => k ? `“${M.TONE_WORDS[k - 1].word}”` : '', "vec red"));
    ups.push(s => {
      const u = M.U(s, 'dial'); a = M.dialAt(u); k = M.dialStep(u);
      setArrow(needle, T1.copy(CEN).add(V(0, 0, 0.14)), T2.set(Math.cos(ang(a)), Math.sin(ang(a)), 0).multiplyScalar(RD - 0.3));
      paint(L, i => rows.slice(0, k).includes(i) ? 'red' : null);
      // the word in flight: from its line to the dial’s hub
      const j = M.TONE_WORDS.findIndex((_, q) => u < arr(q)), t = j < 0 ? 0 : smooth(arr(j) - 0.12, arr(j), u);
      tok.visible = j >= 0 && t > 0 && t < 1;
      if (tok.visible) { const e0 = V(), e1 = V(); barEnds(L, rows[j], e0, e1); arcAt(e1, CEN, 1.4, 0.8, t, tok.position); }
    });
  }

  // ---------- 4.C diction: the same wall, built up from the narrator’s words and from plain ones ----------
  {
    const X = ST.diction, LX = X - 3.2, RX = X + 3.2, W = 3.4, H = 0.42;
    slab(root, 14, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "房間" });
    const gw = asm('gwall', root, { title: "敘述者的牆", sub: "“repellant, almost revolting”：Gilman 的敘述者描述壁紙" });
    slab(gw, W, 1.2, 1.6, [LX, 0.6, 0], { name: "她眼中的壁紙" });
    const pw = asm('pwall', root, { title: "同一面牆，用平實的字詞", sub: "“a pale yellow, faded in places”（為 Atlas 而寫）" });
    slab(pw, W, 1.2, 1.6, [RX, 0.6, 0], { name: "用平實的字詞描述的壁紙" });
    const G = M.DICTION.gilman, Pn = M.DICTION.plain;
    const gt = G.map(n => block(gw, 'red', `“${n}”`)), pt = Pn.map(n => block(pw, 'blue', `“${n}”`));
    let gn = 0, pn = 0;
    const tileY = (i, k, n, u) => { const t0 = 0.05 + 0.7 * (i + 1) / n; return 1.2 + (i + 0.5) * H + 3 * (1 - smooth(t0 - 0.08, t0, u)); };
    labels.push(...G.map((n, i) => live(() => i < gn ? V(LX - W / 2 - 1.5, 1.2 + (i + 0.5) * H, 0.8) : null, () => `“${n}”`, 'mark')),
      ...Pn.map((n, i) => live(() => i < pn ? V(RX + W / 2 + 1.4, 1.2 + (i + 0.5) * H, 0.8) : null, () => `“${n}”`, 'mark')),
      mark("敘述者的字詞", () => V(LX, -0.35, 1.6), "vec red"), mark("平實的字詞（為 Atlas 而寫）", () => V(RX, -0.35, 1.6), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'diction');
      gn = M.tilesIn(u, G.length); pn = M.tilesIn(u, Pn.length);
      gt.forEach((m, i) => { const y = tileY(i, gn, G.length, u); m.visible = u < 0.94 && y < 4.6; place(m, LX - W / 2 + 0.1, LX + W / 2 - 0.1, y - H / 2 + 0.02, y + H / 2 - 0.02, -0.7, 0.7); });
      pt.forEach((m, i) => { const y = tileY(i, pn, Pn.length, u); m.visible = u < 0.94 && y < 4.6; place(m, RX - W / 2 + 0.1, RX + W / 2 - 0.1, y - H / 2 + 0.02, y + H / 2 - 0.02, -0.7, 0.7); });
    });
  }

  // ---------- 4.C syntax: Bleak House’s opening laid out clause by clause; “fog” leads, the aside stands up ----------
  {
    const X = ST.syntax, C = M.CLAUSES, PER = 0.17, ROW = 1.15, CAP = 0.6;
    const bd = asm('sentences', root, { title: "句子", sub: "每一列是一個句子，每個方塊是一個子句，長度依字數而定" });
    slab(bd, 9.4, 0.3, 3, [X - 2.4, -0.15, 0], { pal: 'base', tone: 'lo', name: "段落" });
    // rows: a new sentence after each period; blocks laid end to end with a gap between clauses
    let row = 0, x = 0; const lay = C.map(c => { const o = { row, x0: x, x1: x + c.words * PER, ...c }; x = o.x1 + 0.3; if (/\.$/.test(c.text)) { row++; x = 0; } return o; });
    const rows = row, X0 = X - 5.8;
    const body = lay.map((c, i) => block(bd, 'paper', `子句 ${i + 1}：${c.text}`));
    const fg = asm('fog', root, { title: "“Fog”", sub: "一個接一個子句開頭的那個字" });
    const caps = lay.map(() => block(fg, 'red', "霧"));
    const as = asm('aside', root, { title: "旁白", sub: "“(and dirty)”：敘述者的意見，悄悄溜進來" });
    const asideAt = lay.findIndex(c => c.text.includes(M.ASIDE)), aside = block(as, 'blue', "旁白：(and dirty)");
    const yOf = r => 0.5 + (rows - 1 - r) * ROW;
    let n = 0;
    labels.push(mark("“Fog everywhere.”：完全沒有動詞", () => V(X0 + 2.6, yOf(0) + 0.1, 0.6), 'mark'),
      live(() => n > asideAt ? V(X0 + lay[asideAt].x1 - 0.6, yOf(lay[asideAt].row) + 1.9, 0.4) : null, () => "“(and dirty)”", "vec blue"),
      ...Array.from({ length: rows }, (_, r) => mark(`${r + 1}`, () => V(X0 - 0.5, yOf(r), 0.4), 'tick')));
    ups.push(s => {
      const u = M.U(s, 'syntax'); n = M.clausesIn(u) * (u < 0.94 ? 1 : 0);
      lay.forEach((c, i) => {
        const g = smooth(0, 1, (u - (0.04 + 0.66 * i / C.length)) / (0.66 / C.length)), y = yOf(c.row), x1 = lerp(c.x0, c.x1, g), cap = c.fog ? CAP : 0;
        body[i].visible = g > 0.02 && u < 0.94; caps[i].visible = body[i].visible && c.fog;
        place(body[i], X0 + c.x0 + cap, X0 + Math.max(x1, c.x0 + cap + 0.05), y - 0.3, y + 0.3, -0.5, 0.5);
        place(caps[i], X0 + c.x0, X0 + c.x0 + CAP - 0.04, y - 0.34, y + 0.34, -0.54, 0.54);
      });
      const c = lay[asideAt], up = smooth(0.74, 0.8, u) * (u < 0.94 ? 1 : 0), y = yOf(c.row);
      aside.visible = n > asideAt;
      place(aside, X0 + c.x1 - 1.3, X0 + c.x1 - 0.5, y + 0.3 + 0.5 * up, y + 0.62 + 0.5 * up, -0.3, 0.3);
    });
  }

  // ---------- 4.C what is told and what is left out: “My Last Duchess”, and what the Duke spends his lines on ----------
  {
    const X = ST.omit, P = M.DUCHESS, LX = X - 1.6, W = 4.4;
    slab(root, 16, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "畫廊" });
    const pm = asm('duchess', root, { title: "這首詩", sub: "“My Last Duchess”，全部 56 行" });
    const L = leaf(pm, M.poemLens(P), { pos: [LX, 0.15, -0.6], width: W, gap: 0.18, pad: 0.35, name: "這首詩", lineName: i => `第 ${i + 1} 行：${P.lines[i]}` });
    const tp = asm('topics', root, { title: "他談論的內容", sub: "每個方塊涵蓋公爵花在同一件事上的詩行" });
    const e0 = V(), e1 = V(), rowY = i => { L.group.localToWorld(e0.set(0, L.bars[i].position.y, 0)); return e0.y; };
    const BX = LX + W / 2 + 0.95;
    const tb = M.DUKE.map(d => { const m = block(tp, d.key === 'commands' ? 'red' : 'paper', d.name); return m; });
    const gh = asm('unsaid', root, { title: "他略去的", sub: "那些命令是什麼：三個字，其餘都是沉默" });
    const ghost = block(gh, 'red', "那些命令是什麼", { opacity: 0.2, tone: 'lo' });
    const dk = asm('duke', root, { title: "公爵", sub: "說話者：正在給一位客人看亡妻的肖像" });
    stand(dk, "Ferrara 公爵", 'red', [X - 5.8, 0, 1.8]);
    const en = asm('envoy', root, { title: "聽者", sub: "伯爵的使者，公爵將要迎娶他的女兒" });
    stand(en, "伯爵的使者", 'blue', [X - 4, 0, 2.4]);
    const cur = part(pm, TOKEN, { pal: 'red', tone: 'hi', name: "正在讀的那一行" }); cur.userData.home = null;
    let at = { line: 1, k: 0 };
    const CMD = M.DUKE.findIndex(d => d.key === 'commands');
    labels.push(...M.DUKE.filter(d => d.key !== 'stands').map(d => { const i = M.DUKE.indexOf(d); return mark(`${d.name} · ${M.DUKE_LINES[i]} 行${M.DUKE_LINES[i] > 1 ? 's' : ''}`, () => V(BX + (i === CMD ? 1.9 : 0.6), (rowY(d.from - 1) + rowY(d.to - 1)) / 2 + (i === CMD ? 0.55 : 0), 0.9), 'board'); }),
      mark('?', () => V(BX + 1.0, rowY(M.DUKE[CMD].from - 1), 1.8), 'qmark'),
      mark("公爵", () => V(X - 6.2, -0.35, 2.8), "vec red"), mark("使者", () => V(X - 3.6, -0.35, 3.4), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'omit'); at = M.dukeAt(u);
      paint(L, i => i === at.line - 1 ? 'red' : i === M.DUKE[CMD].from - 1 ? 'red' : null);
      M.DUKE.forEach((d, i) => { const out = i === at.k ? 0.25 : 0; place(tb[i], BX - 0.3 + out * 0, BX + 0.3, rowY(d.to - 1) - 0.08, rowY(d.from - 1) + 0.08, -0.2 + out, 0.2 + out); });
      const y = rowY(M.DUKE[CMD].from - 1), g = 0.6 + 0.4 * Math.sin(TAU * u * 3);
      place(ghost, BX + 0.4, BX + 1.6, y - 0.45, y + 0.45, -0.5, 0.5 + 0.6 * g);
      barEnds(L, at.line - 1, e0, e1); cur.position.copy(e1).add(V(0.25, 0, 0.1));
    });
  }

  // ---------- 4.D reliability: what the narrator says (calm) against what his sentences show (the gap) ----------
  {
    const X = ST.gap, lines = M.wrap(M.POE.paras), SX = X + 3.2, Y0 = 0.6, Y1 = 5.6;
    slab(root, 15, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "這一頁" });
    const pg = asm('page3', root, { title: "文本", sub: "“The Tell-Tale Heart”，它的第一段" });
    const L = leaf(pg, M.lens(lines), { pos: [X - 3.2, 0.15, 0], width: 5.4, gap: 0.42, name: "文本", lineName: i => `第 ${i + 1} 行：${lines[i]}` });
    const sc = asm('scale', root, { title: "從冷靜到激動", sub: "敘述者說自己在哪裡，與他的講述把他放在哪裡" });
    slab(sc, 0.3, Y1 - Y0 + 0.8, 0.3, [SX, (Y0 + Y1) / 2, 0], { pal: 'paper', tone: 'mid', name: "從冷靜到激動" });
    const cl = asm('claim', root, { title: "他說的", sub: "“how calmly I can tell you the whole story”" });
    const claim = block(cl, 'red', "他說的：冷靜");
    const sh = asm('shows', root, { title: "講述所顯示的", sub: "這個段落中每一個破折號、驚嘆號和問號，都被數了出來" });
    const shows = block(sh, 'blue', "講述所顯示的");
    const tok = part(sh, TOKEN, { pal: 'blue', tone: 'hi', name: "一個激動的跡象" }); tok.userData.home = null;
    const gp = asm('gapblock', root, { title: "落差", sub: "主張與證據之間的距離：讀者為什麼不再相信他" });
    const gapB = block(gp, 'blue', "落差", { opacity: 0.16, tone: 'lo' });
    // every mark in reading order, with the line it sits on
    const marks = lines.flatMap((l, i) => [...l.matchAll(/[—!?]/g)].map(() => i)), claimRow = M.lineOf(lines, "how calmly");
    let n = 0, level = Y0;
    const e0 = V(), e1 = V();
    labels.push(mark('calm', () => V(SX - 0.4, Y0, 0.3), 'tick'), mark('agitated', () => V(SX - 0.4, Y1, 0.3), 'tick'),
      mark("說：「how calmly」", () => V(SX + 1.7, Y0 - 0.1, 0.4), 'board'),
      live(() => n ? V(SX + 1.7, level + 0.1, 0.4) : null, () => `顯示：${n} 個標記${n === 1 ? '' : 's'}`, 'board'),
      live(() => level - Y0 > 1.2 ? V(SX + 1.5, (Y0 + level) / 2, 0.6) : null, () => "落差", 'mark'));
    ups.push(s => {
      const u = M.U(s, 'gap'); n = M.agitIn(u);
      level = lerp(Y0, Y1 - 0.2, n / M.AGIT_N);
      paint(L, i => i === claimRow ? 'red' : marks.slice(0, n).includes(i) ? 'blue' : null);
      place(claim, SX + 0.25, SX + 1.4, Y0 - 0.14, Y0 + 0.14, -0.3, 0.3);
      place(shows, SX + 0.25, SX + 1.4, level - 0.14, level + 0.14, -0.3, 0.3);
      gapB.visible = level - Y0 > 0.4; place(gapB, SX + 0.4, SX + 1.25, Y0 + 0.15, level - 0.15, -0.24, 0.24);
      // the next mark in flight, from its line to the scale
      const tN = q => 0.06 + 0.72 * q / M.AGIT_N, nxt = n < M.AGIT_N && u < 0.94 ? n : -1, t = nxt < 0 ? 0 : smooth(tN(nxt) + 0.72 / M.AGIT_N * 0.3, tN(nxt + 1), u);
      tok.visible = nxt >= 0 && t > 0 && t < 1;
      if (tok.visible) { barEnds(L, marks[nxt], e0, e1); arcAt(e1, T1.set(SX + 0.8, level + 0.4, 0.3), 1, 0.6, t, tok.position); }
    });
  }

  // ---------- 4.D two speakers, two readings: “The Ruined Maid”, each line marked by who says it ----------
  {
    const X = ST.voices, P = M.RUINED;
    slab(root, 15, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "通往城裡的路" });
    const pm = asm('ruined', root, { title: "這首詩", sub: "“The Ruined Maid”：紅色的行是朋友的，藍色的行是 ’Melia 的" });
    const L = leaf(pm, M.poemLens(P), { pos: [X, 0.15, -0.8], width: 5.4, gap: 0.26, pad: 0.4, name: "這首詩", lineName: i => "詩的一行" });
    const fr = asm('friend', root, { title: "從家鄉來的朋友", sub: "一位看見漂亮衣服並羨慕它們的鄉下女孩" });
    const FP = V(X - 4.8, 0, 1.6); stand(fr, "從家鄉來的朋友", 'red', FP.toArray());
    const ml = asm('melia', root, { title: "’Melia", sub: "那位 “ruined” 的女僕，她知道自己的衣服代價是什麼" });
    const MP = V(X + 4.8, 0, 1.6); stand(ml, '’Melia', 'blue', MP.toArray());
    const tR = part(fr, TOKEN, { pal: 'red', tone: 'hi', name: "一行，歸屬於它的說話者" }), tB = part(ml, TOKEN, { pal: 'blue', tone: 'hi', name: "一行，歸屬於它的說話者" });
    tR.userData.home = tB.userData.home = null; tR.scale.setScalar(1.3); tB.scale.setScalar(1.3);
    const who = i => M.RUINED_WHO[i];
    let line = 0;
    const e0 = V(), e1 = V();
    labels.push(mark("朋友：“such prosperi-ty”", () => V(FP.x + 1, -0.35, FP.z + 1), "vec red"), mark("’Melia：“You ain’t ruined”", () => V(MP.x - 1, -0.35, MP.z + 1), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'voices'); line = M.ruinAt(u);
      const row = M.poemRow(P, line);
      paint(L, r => { const i = P.lines.findIndex((_, k) => M.poemRow(P, k) === r); return i < 0 ? null : i <= line ? (who(i) === 'friend' ? 'red' : 'blue') : null; });
      const t = M.frac(smooth(0.03, 0.9, u) * P.lines.length), tk = who(line) === 'friend' ? tR : tB, other = tk === tR ? tB : tR;
      barEnds(L, row, e0, e1);
      const end = headOf(who(line) === 'friend' ? FP : MP, T1).add(V(0, 0.3, 0)), from = who(line) === 'friend' ? e0 : e1;
      arcAt(from, end, 1, 0.8, smooth(0.1, 0.9, t), tk.position); tk.visible = u < 0.92; other.visible = false;
    });
  }

  // ---------- 4.C a narrator who changes: the boy then (red) and the man now (blue), and the gap between them ----------
  {
    const X = ST.shift, B = graphBoard(root, { at: [X - 5, 0.6, 0], x: [0, 1], y: [0, 1], unit: [10, 5.4], grid: [0.1, 0.2], axes: true });
    const gr = asm('boy', root, { title: "當時的男孩", sub: "講述對她和市集的感受，如男孩所經歷的" });
    const boy = liveCurve(B, gr, { pal: 'red', name: "當時的男孩", r: 0.045 });
    const bd = dot(gr, { pal: 'red', name: "當時的男孩", r: 0.13 }); bd.userData.home = null;
    const mn = asm('man', root, { title: "現在的男人", sub: "年長的敘述者，評判著當年的那個男孩" });
    const man = liveCurve(B, mn, { pal: 'blue', name: "現在的男人", r: 0.045 });
    const md = dot(mn, { pal: 'blue', name: "現在的男人", r: 0.13 }); md.userData.home = null;
    const ir = asm('irony', root, { title: "反諷", sub: "男孩所感受到的，與男人所知道的之間的落差" });
    const gap = rod(ir, { pal: 'ink', tone: 'mid', name: "反諷", r: 0.03 });
    let x = 0;
    labels.push({ cls: 'axis', html: "故事 →", at: () => B.P(1, 0).add(V(0.2, -0.45, 0)) }, { cls: 'axis', html: 'enchantment', at: () => B.P(0, 1).add(V(0.4, 0.3, 0)) },
      ...M.ARABY_MARKS.map(m => live(() => x >= m.x - 0.01 ? B.P(m.x, (m.x === 1 ? M.MAN(m.x) : M.BOY(m.x)) + 0.12).add(V(m.x === 1 ? -1.6 : -1.0, 0.35, 0.1)) : null, () => m.text, m.x === 1 ? "vec blue" : "vec red")),
      live(() => x > 0.25 && x < 0.84 ? B.P(x + 0.02, (M.BOY(x) + M.MAN(x)) / 2).add(V(1.1, 0, 0.1)) : null, () => "落差：反諷", 'mark'),
      mark("當時的男孩", () => B.P(0.76, 0.99, 0.1), "vec red"), mark("現在的男人", () => B.P(0.6, M.MAN(0.6) - 0.1, 0.1), "vec blue"));
    ups.push(s => {
      x = Math.max(M.shiftX(M.U(s, 'shift')), 0.002);
      boy.set(M.BOY, 0, x); man.set(M.MAN, 0, x);
      bd.position.copy(B.P(x, M.BOY(x), 0.06)); md.position.copy(B.P(x, M.MAN(x), 0.06));
      setRod(gap, B.P(x, M.MAN(x), 0.05), B.P(x, M.BOY(x), 0.05)); gap.visible = Math.abs(M.BOY(x) - M.MAN(x)) > 0.05;
    });
  }

  return { labels, update(s, look) { LOOK = look || {}; for (const f of ups) f(s, LOOK); } };
}
