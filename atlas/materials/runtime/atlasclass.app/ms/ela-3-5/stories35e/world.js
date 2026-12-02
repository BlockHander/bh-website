// The figure: a story as paper solids, one scene per page along +x. Colour code: red is what the page is about (the
// character being read, the climax, the theme, the narrator, the inference, what two stories share); blue is the
// evidence and the second thing (clues, details, the other story). Characters are paper pawns.
import * as THREE from 'three';
import { tile, tileW, slab, swarm, pawn, courier, paint, fader, setFade, TOKEN, mark, live, lerp, smooth, V } from '../ela.js';
import { part, cyl } from '../engine/parts.js';
import * as M from './model.js';

export const SPOT = { mountain: [0, 0], traits: [30, 0], theme: [60, 0], pov: [90, 0], infer: [120, 0], compare: [150, 0] };
const T1 = V(), T2 = V();

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- 2.2 (and the opener) the story mountain: event blocks rise to the climax and fall away ----------
  {
    const [cx, cy] = SPOT.mountain, n = M.PLOT.length, w = 1.7, x0 = cx - (n - 1) * w / 2, y0 = cy - 2;
    const g = asm('mtEvents', root, { title: "Plot", sub: "permulaan, masalah, aksi menaik, klimaks, aksi menurun, peleraian" });
    const pk = asm('mtClimax', root, { title: "Klimaks", sub: M.PLOT[M.CLIMAX][1] });
    const tops = M.PLOT.map(([name, what, h], i) => {
      slab(i === M.CLIMAX ? pk : g, w - 0.12, h, 1.2, [x0 + i * w, y0 + h / 2, 0], { pal: i === M.CLIMAX ? 'red' : 'paper', name: `${name}: ${what}` });
      labels.push(mark(name, () => V(x0 + i * w, y0 - 0.45, 0.7), 'mark'));
      return V(x0 + i * w, y0 + h, 0);
    });
    const rd = asm('mtReader', root, { title: "Pembaca", sub: "bergerak melalui cerita, peristiwa demi peristiwa" });
    const tk = swarm(rd, TOKEN, 1, { pal: 'blue', tone: 'hi', name: "Di mana pembaca berada", o: [cx, cy, 0] });
    const at = c => { const k = M.walk2(c), i = Math.min(n - 2, Math.floor(k)), t = k - i; return T1.lerpVectors(tops[i], tops[i + 1], t * t * (3 - 2 * t)).add(V(0, 0.3, 0.2)); };
    ups.push(c => { const p = at(c); tk.begin(); tk.put(p.x, p.y, p.z, 1.3); tk.end(); });
    labels.push(live(() => at(now).clone().add(V(0, 0.75, 0)), () => M.PLOT[Math.round(M.walk2(now))][1], 'vec'));
  }

  // ---------- 2.1 character: evidence flies from the text into the pawn; the trait appears over it ----------
  {
    const [cx, cy] = SPOT.traits;
    const tx = asm('chText', root, { title: "Cerita", sub: "apa yang dilakukan dan dikatakan oleh watak" });
    slab(tx, 3.4, 4.2, 0.12, [cx - 4.2, cy, 0], { pal: 'paper', tone: 'lo', name: "Cerita" });
    const bars = M.TRAIT.evidence.map((e, i) => slab(tx, 2.6, 0.22, 0.08, [cx - 4.2, cy + 1.2 - 1.1 * i, 0.1], { pal: 'base', tone: 'lo', name: `${e[0]}: ${e[1]}` }));
    const ch = asm('chAnt', root, { title: M.TRAIT.who, sub: `${M.TRAIT.trait}: ditunjukkan oleh apa yang dia lakukan dan katakan` });
    pawn(ch, { pal: 'red', name: M.TRAIT.who, pos: [cx + 1.8, cy - 1.6, 0], s: 3.4 });
    const gh = asm('chOther', root, { title: M.OTHER.who, sub: `${M.OTHER.trait}: dia menyanyi dan ketawa` });
    pawn(gh, { pal: 'paper', name: M.OTHER.who, pos: [cx + 4.6, cy - 1.6, 0], s: 2.4 });
    const ev = asm('chEvidence', root, { title: "Bukti", sub: "perbuatan, kata-kata dan fikiran" });
    const tk = swarm(ev, TOKEN, 3, { pal: 'blue', tone: 'hi', name: "Satu bukti", o: [cx, cy, 0] });
    const A = i => V(cx - 2.7, cy + 1.2 - 1.1 * i, 0.3), B = i => V(cx + 1.8 + 0.3 * (i - 1), cy + 0.2, 0.6);
    ups.push(c => { tk.begin(); M.TRAIT.evidence.forEach((e, i) => { const k = M.flyK(c, i); paint(bars[i], k > 0.02 ? 'blue' : 'base'); if (k > 0.02 && k < 0.98) { T2.lerpVectors(A(i), B(i), k); T2.y += 1.4 * Math.sin(Math.PI * k); tk.put(T2.x, T2.y, T2.z, 1); } }); tk.end(); });
    M.TRAIT.evidence.forEach((e, i) => labels.push(mark(`${e[0]}: ${e[1]}`, () => V(cx - 5.7, cy + 1.55 - 1.1 * i, 0.3), 'board')));
    labels.push(live(() => V(cx + 1.8, cy + 0.9, 0.4), () => M.flyK(now, 2) > 0.95 ? M.TRAIT.trait : '', "vec red"), mark(M.TRAIT.who, () => V(cx + 1.8, cy - 2.1, 0.8)), mark(M.OTHER.who, () => V(cx + 4.6, cy - 2.1, 0.8)));
  }

  // ---------- 2.3 theme: three details rise as pillars; the theme rests on them ----------
  {
    const [cx, cy] = SPOT.theme;
    const dt = asm('thDetails', root, { title: "Butiran penting", sub: "apa yang berlaku dalam cerita itu" });
    const pil = M.DETAILS.map((d, i) => { const m = part(dt, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', name: d, pos: [cx - 3.4 + 3.4 * i, cy, 0] }); m.userData.home = null; return m; });
    const th = asm('thTheme', root, { title: "Tema", sub: M.THEME });
    const top = slab(th, 9.6, 0.5, 1.6, [cx, cy, 0], { pal: 'red', name: `Tema: ${M.THEME}` }); top.userData.home = null;
    const H = c => 0.2 + 2.6 * M.rise3(c);
    ups.push(c => { const h = H(c); pil.forEach(m => { m.scale.set(0.9, h, 0.9); m.position.y = cy - 1.8 + h / 2; }); top.position.y = cy - 1.8 + h + 0.25; });
    M.DETAILS.forEach((d, i) => labels.push(mark(d, () => V(cx - 3.4 + 3.4 * i, cy - 2.3, 0.6), 'mark')));
    labels.push(live(() => V(cx, cy - 1.8 + H(now) + 1.1, 0.6), () => M.THEME, "vec red"), mark(`topic: ${M.TOPIC}`, () => V(cx, cy + 3.4, 0), 'mark'));
  }

  // ---------- 2.4 point of view: a narrator outside the story, then inside it as one of the characters ----------
  {
    const [cx, cy] = SPOT.pov, C = V(cx, cy - 1.6, 0);
    const st = asm('pvStory', root, { title: "Cerita", sub: "Ant and Grasshopper di padang" });
    part(st, cyl(3, 0.2, 64), { pal: 'base', tone: 'lo', name: "Dunia cerita", pos: [C.x, C.y, 0] });
    pawn(st, { pal: 'paper', name: "Ant", pos: [cx - 1.4, C.y + 0.1, 0.4], s: 2 });
    const hop = pawn(st, { pal: 'paper', name: "Belalang", pos: [cx + 1.4, C.y + 0.1, -0.4], s: 2 });
    const nr = asm('pvNarrator', root, { title: "Pencerita", sub: "siapa yang menceritakan cerita" });
    const nar = pawn(nr, { pal: 'red', name: "Pencerita", pos: [cx, cy + 2.6, 0], s: 1.6 }); nar.children.forEach(m => { m.userData.home = null; });
    const cone = part(nr, new THREE.ConeGeometry(1.6, 3, 40, 1, true), { pal: 'red', tone: 'faint', name: "Apa yang dapat dilihat oleh pencerita", mat: fader('red', 0.18) }); cone.userData.home = null;
    ups.push(c => {
      const k = M.pov4(c), out = V(cx - 3.8, cy + 2.4, 0), inn = V(cx + 1.4, C.y + 0.1, -0.4);
      nar.position.lerpVectors(out, inn, k); nar.scale.setScalar(lerp(1.6, 2.05, k)); hop.visible = k < 0.5;
      const th = lerp(Math.PI / 4, -Math.PI / 2, k), dir = T1.set(-Math.sin(th), Math.cos(th), 0), head = T2.copy(nar.position).add(V(0, 0.56 * nar.scale.x, 0));
      cone.rotation.set(0, 0, th); cone.position.copy(head).addScaledVector(dir, -1.5);
      setFade(cone, 0.18 * Math.abs(2 * k - 1));
    });
    labels.push(live(() => V(cx, cy + 3.9, 0), () => M.pov4(now) > 0.5 ? "orang pertama: “I lay in the grass and sang”" : "orang ketiga: “he laughed”", "vec red"),
      mark("Ant", () => V(cx - 1.4, C.y - 0.5, 1.8)), live(() => V(cx + 1.4, C.y - 0.5, 1.8), () => M.pov4(now) > 0.5 ? "Grasshopper, yang menceritakannya" : "Belalang"));
  }

  // ---------- 2.5 inference: clues + what I know = an inference ----------
  {
    const [cx, cy] = SPOT.infer, I = M.INFER;
    const cl = asm('inClues', root, { title: "Petunjuk dalam teks", sub: I.clues.join('; ') });
    const clues = I.clues.map((t, i) => tile(cl, labels, t, { pal: 'blue', pos: [cx - 4.2, cy + 1.6 - 1.1 * i, 0], w: 4.4 }));
    const kn = asm('inKnow', root, { title: "Apa yang saya tahu", sub: I.know });
    const know = tile(kn, labels, I.know, { pos: [cx - 4.2, cy - 2.2, 0], w: 5.4, fade: true });
    const inf = asm('inInference', root, { title: "Inferens itu", sub: I.then });
    const out = tile(inf, labels, I.then, { pal: 'red', pos: [cx + 4.4, cy, 0], w: 5.6, fade: true });
    const link = courier(inf, "Terhasil menjadi", { pal: 'red' });
    labels.push(mark('+', () => V(cx - 4.2, cy - 1.15, 0.5), 'vec'), mark('=', () => V(cx + 0.9, cy + 0.6, 0.5), 'vec'));
    ups.push(c => {
      const k = M.step5(c);
      clues.forEach((t, i) => { t.visible = k > i; }); setFade(know, k >= 3 ? 1 : 0); setFade(out, k >= 4 ? 1 : 0);
      link.set(V(cx - 1.2, cy - 0.2, 0.3), V(cx + 1.5, cy, 0.3), 0.8, 0.5, k >= 4 ? smooth(0.68, 0.75, M.U(c)) : 0);
    });
  }

  // ---------- 2.6 comparing stories: two discs that overlap; what both share moves into the middle ----------
  {
    const [cx, cy] = SPOT.compare, R = 3.4, d = 2.3;
    const a = asm('cmFable', root, { title: "“The Ant and the Grasshopper”", sub: "sebuah fabel, diceritakan semula" });
    part(a, cyl(R, 0.12, 64), { pal: 'blue', tone: 'lo', name: "“The Ant and the Grasshopper”", pos: [cx - d, cy, -0.2], rot: [Math.PI / 2, 0, 0], mat: fader('blue', 0.35) });
    const b = asm('cmSnow', root, { title: "“The Snow Day Plan”", sub: "sebuah cerita realistik" });
    part(b, cyl(R, 0.12, 64), { pal: 'paper', tone: 'mid', name: "“The Snow Day Plan”", pos: [cx + d, cy, -0.4], rot: [Math.PI / 2, 0, 0], mat: fader('paper', 0.6) });
    const sh = asm('cmShared', root, { title: "Kedua-dua cerita", sub: M.VENN.both[0] });
    const both = M.VENN.both.map((t, i) => tile(sh, labels, t, { pal: i ? 'paper' : 'red', w: 3, h: 0.6, d: 0.3, moves: true, name: t }));
    M.VENN.a.forEach((t, i) => labels.push(mark(t, () => V(cx - d - 1.4, cy + 1 - 0.9 * i, 0.3), 'board')));
    M.VENN.b.forEach((t, i) => labels.push(mark(t, () => V(cx + d + 0.3, cy + 1 - 0.9 * i, 0.3), 'board')));
    labels.push(mark("fabel itu", () => V(cx - d, cy + R + 0.4, 0)), mark("cerita realistik itu", () => V(cx + d, cy + R + 0.4, 0)));
    ups.push(c => { const k = M.venn6(c); both.forEach((t, i) => t.position.set(cx + lerp(-3 + 6 * (i % 2), 0, k), cy + 1.1 - 1.1 * i - (1 - k) * 3.6, 0.4)); });
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
