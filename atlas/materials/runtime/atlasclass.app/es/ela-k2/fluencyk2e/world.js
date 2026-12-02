// The figure: one scene per idea along +x, the camera flying between them page by page. Words are paper blocks and
// letters paper tiles standing on the page. Colour code: red is the word or part being read right now (the card on
// top, the tricky part, the phrase, the end mark and the voice riding over it, the word that needs fixing); blue
// what is found or done (each "the" spotted, the fixed word). Every word and count comes from model.js.
import * as THREE from 'three';
import { tiles, block, sentence, soundBoxes, card, stroke, setStroke, pop, paint, face, wordW, T, V } from '../k2e.js';
import { part } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, sight: 40, tricky: 80, phrases: 120, expression: 160, fix: 200 };

const out = c => 1 - M.smooth(0.94, 0.995, M.U(c));    // what was added shrinks away at the end of a run

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });

  // ---------- opener: a fan of word cards; each in turn lifts and is read ----------
  {
    const ox = ST.open, n = M.CARDS0.length;
    const g = asm('cards0', root, { title: "Tarjetas de palabras", sub: `${n} palabras para saber de memoria` });
    const tg = asm('top0', root, { title: "La tarjeta que se lee ahora", sub: "léela de un vistazo, sin separar los sonidos" });
    const cs = M.CARDS0.map((w, i) => { const m = card(g, 1.7, 1.1, [0, 0, 0], { pal: 'paper', tone: 'mid', name: `La tarjeta de la palabra “${w}”`, d: 0.08 }); m.userData.home = null; labels.push({ cls: 'word big', html: w, at: face(m, 0.08) }); return m; });
    const ring = part(tg, new THREE.TorusGeometry(1.15, 0.035, 8, 60), { pal: 'red', tone: 'hi', name: "La tarjeta que se lee ahora" }); ring.userData.home = null; ring.scale.set(1, 0.68, 1);
    ups.push(c => {
      const k = M.card0(c), o = out(c);
      cs.forEach((m, i) => {
        const col = i % 4, row = Math.floor(i / 4), a = (col - 1.5) * 0.05, up = i === k - 1 && o > 0.5 ? 0.35 : 0;
        m.position.set(ox + (col - 1.5) * 2.05, 0.75 - row * 1.6 + up, 0); m.rotation.z = -a;
        paint(m, i === k - 1 && o > 0.5 ? 'red' : i < k - 1 && o > 0.5 ? 'blue' : 'paper');
      });
      ring.visible = k > 0 && o > 0.5; if (ring.visible) ring.position.copy(cs[k - 1].position).setZ(0.08);
    });
  }

  // ---------- sight words: spot every "the" ----------
  {
    const ox = ST.sight;
    const g = asm('sent1', root, { title: "Una oración", sub: M.WORDS1.join(' ') });
    const rows = M.LINES1.map((ws, l) => { const S = sentence(g, ws, V(ox - 3.6, 0.9 - l * 1.1, 0), { left: true }); labels.push(...S.labels); return S; });
    const blocks = rows.flatMap(S => S.blocks);
    const sg = asm('scan1', root, { title: "Leer siguiendo el texto", sub: "la palabra en la que vamos" });
    const under = stroke(sg, { r: 0.05, pal: 'red', name: "La palabra en la que vamos" });
    const fg = asm('found1', root, { title: `Cada “${M.TARGET1}”`, sub: `${M.COUNT1} en total, con T mayúscula o minúscula` });
    const tally = Array.from({ length: M.COUNT1 }, (_, i) => { const m = block(fg, 'the', { pal: 'blue', name: `“the” número ${i + 1}`, pos: [ox - 1.4 + i * 1.4, -2.1, 0] }); m.userData.home = null; labels.push({ cls: 'word', html: 'the', at: face(m) }); return m; });
    mark('found', V(ox - 3.2, -2.1, 0), 'cap');
    ups.push(c => {
      const n = M.scan1(c), f = M.found1(c), o = out(c);
      blocks.forEach((m, i) => paint(m, i < n && M.bare(M.WORDS1[i]) === M.TARGET1 && o > 0.5 ? (i === n - 1 ? 'red' : 'blue') : i === n - 1 && o > 0.5 ? 'base' : 'paper'));
      const b = blocks[Math.max(n, 1) - 1], hw = wordW(M.WORDS1[Math.max(n, 1) - 1]) / 2;
      under.visible = n > 0 && o > 0.5; if (under.visible) setStroke(under, V(b.position.x - hw, b.position.y - 0.45, 0.1), V(b.position.x + hw, b.position.y - 0.45, 0.1));
      tally.forEach((m, i) => pop(m, i < f ? o : 0));
    });
  }

  // ---------- tricky words: one part does not say what it usually says ----------
  {
    const ox = ST.tricky;
    M.HEART2.forEach(({ w, pieces, odd, says }, r) => {
      const y = 2.2 - r * 2.2;
      const g = asm(`heart2${r}`, root, { title: `La palabra ${w}`, sub: `${pieces[odd]} dice /${says}/ aquí: aprende esta parte de memoria` });
      const L = tiles(g, pieces, V(ox - 0.8, y + 0.45, 0)); labels.push(...L.labels);
      soundBoxes(g, V(ox - 0.8, y - 0.5, 0), pieces.length, { cell: 0.8, name: `Casillas de sonidos para ${w}` });
      mark(`/${says}/`, () => M.h2(now) > r && out(now) > 0.5 ? V(ox + 2.4, y + 0.45, 0) : null, "word big red");
      mark('says', () => M.h2(now) > r && out(now) > 0.5 ? V(ox + 1.6, y + 0.45, 0) : null, 'cap');
      ups.push(c => { const on = M.h2(c) > r && out(c) > 0.5; L.tiles.forEach((m, i) => paint(m, on && i === odd ? 'red' : 'paper')); });
    });
  }

  // ---------- reading smoothly: word by word, then in phrases ----------
  {
    const ox = ST.phrases, words = M.PHR3.flat(), gi = M.PHR3.flatMap((p, k) => p.map(() => k));
    const g = asm('words3', root, { title: "La oración", sub: words.join(' ') });
    const bs = words.map(w => { const m = block(g, w, { name: `La palabra “${w}”` }); m.userData.home = null; labels.push({ cls: 'word', html: w, at: face(m) }); return m; });
    const pg = asm('phrase3', root, { title: "La frase que se lee ahora", sub: "palabras que van juntas, leídas de un solo aliento" });
    const tray = card(pg, 1, 0.9, [0, 0, -0.2], { pal: 'red', tone: 'hi', name: "La frase que se lee ahora", d: 0.08 }); tray.userData.home = null;
    const W = words.map(wordW);
    ups.push(c => {
      const k = M.group3(c), p = M.p3(c), o = out(c), gap = 0.4 - 0.3 * k, big = 0.75 * k;
      const total = W.reduce((a, b) => a + b, 0) + gap * (words.length - 1) + big * (M.PHR3.length - 1);
      let x = ox - total / 2;
      const span = M.PHR3.map(() => [Infinity, -Infinity]);
      bs.forEach((m, i) => {
        if (i && gi[i] !== gi[i - 1]) x += big;
        m.position.set(x + W[i] / 2, 0.2, 0); span[gi[i]][0] = Math.min(span[gi[i]][0], x); span[gi[i]][1] = Math.max(span[gi[i]][1], x + W[i]); x += W[i] + gap;
      });
      tray.visible = k > 0.95 && p > 0 && o > 0.5;
      if (tray.visible) { const [a, b] = span[p - 1]; tray.scale.set(b - a + 0.3, 1, 1); tray.position.set((a + b) / 2, 0.2, -0.16); }
    });
  }

  // ---------- reading with expression: the voice line over each sentence ----------
  {
    const ox = ST.expression;
    M.SENT4.forEach(({ words, end, voice }, r) => {
      const y = 1.9 - r * 2.0;
      const g = asm(`sent4${r}`, root, { title: `${words.join(' ')}${end}`, sub: `en el ${end === '.' ? 'period' : end === '?' ? "signo de interrogación" : "signo de exclamación"}, la voz ${voice}` });
      const S = sentence(g, [...words, end], V(ox - 0.3, y, 0), { pal: i => i === words.length ? 'red' : 'paper', cls: i => i === words.length ? 'word big' : 'word' }); labels.push(...S.labels);
      const x0 = ox - 0.3 - S.W / 2, x1 = ox - 0.3 + S.W / 2, h = y + 0.75, lift = end === '!' ? 0.2 : 0;
      const pts = end === '?' ? [V(x0, h, 0), V(x0 + S.W * 0.5, h, 0), V(x1 - 0.6, h + 0.05, 0), V(x1, h + 0.55, 0)]
        : end === '.' ? [V(x0, h, 0), V(x0 + S.W * 0.5, h + 0.05, 0), V(x1 - 0.6, h, 0), V(x1, h - 0.3, 0)]
          : [V(x0, h + lift, 0), V(x0 + S.W * 0.5, h + lift + 0.15, 0), V(x1 - 0.6, h + lift + 0.3, 0), V(x1, h + lift + 0.35, 0)];
      const curve = new THREE.CatmullRomCurve3(pts);
      const vg = asm(`voice4${r}`, root, { title: "La voz", sub: `la voz ${voice}` });
      part(vg, new THREE.TubeGeometry(curve, 48, end === '!' ? 0.05 : 0.03, 8), { pal: 'dark', tone: 'mid', name: "Cómo va la voz" });
      const dot = part(vg, new THREE.SphereGeometry(0.13, 20, 14), { pal: 'red', tone: 'hi', name: "La voz ahora" }); dot.userData.home = null;
      ups.push(c => { const on = M.s4(c) === r + 1 && out(c) > 0.5; dot.visible = on; if (on) dot.position.copy(curve.getPoint(M.smooth(0.05, 0.9, M.along4(c)))); });
    });
  }

  // ---------- check and fix: bake makes no sense, so go back and read it again ----------
  {
    const ox = ST.fix;
    const g = asm('sent5', root, { title: "La oración", sub: M.SENT5.join(' ') });
    const S = sentence(g, M.SENT5, V(ox, 0.4, 0));
    labels.push(...S.labels.map((L, i) => i === M.AT5 ? { ...L, html: '', text: () => (M.stage5(now) === 'misread' || M.stage5(now) === 'check' ? M.MISS5 : M.RIGHT5) } : L));
    const fg = asm('fix5', root, { title: "La palabra que hay que revisar", sub: `“${M.MISS5}” no tiene sentido; “${M.RIGHT5}” sí` });
    const ring = part(fg, new THREE.TorusGeometry(0.7, 0.035, 8, 48), { pal: 'red', tone: 'hi', name: "¿Tiene sentido?" }); ring.userData.home = null; ring.scale.set(1, 0.6, 1);
    const ug = asm('read5', root, { title: "Leer siguiendo el texto", sub: "la palabra en la que vamos" });
    const under = stroke(ug, { r: 0.05, pal: 'ink', name: "La palabra en la que vamos" });
    mark("¿Tiene sentido?", () => M.stage5(now) === 'check' ? V(S.x(M.AT5), 1.5, 0) : null, "word red");
    mark('reread', () => M.stage5(now) === 'fixed' ? V(S.x(M.AT5), 1.5, 0) : null, 'cap');
    ups.push(c => {
      const n = M.read5(c), st = M.stage5(c), o = out(c), b = S.blocks[M.AT5];
      paint(b, st === 'misread' || st === 'check' ? 'base' : st === 'fixed' || st === 'on' ? 'blue' : 'paper');
      ring.visible = (st === 'check' || st === 'fixed') && o > 0.5; ring.position.set(S.x(M.AT5), 0.4, 0.15);
      const i = Math.max(n, 1) - 1, hw = wordW(M.SENT5[i]) / 2;
      under.visible = n > 0 && o > 0.5 && st !== 'check'; if (under.visible) setStroke(under, V(S.x(i) - hw, -0.05, 0.1), V(S.x(i) + hw, -0.05, 0.1));
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
