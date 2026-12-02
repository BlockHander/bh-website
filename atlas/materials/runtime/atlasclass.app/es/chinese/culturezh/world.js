// The figure: language and culture as paper, one scene per idea, spread along +x. Where each script is written, as map
// relief; characters as paper tiles, built from their parts (two meanings joined; a meaning part beside a sound part;
// a component simplified); an ad and a column as leaves; a door with its Spring Festival couplets; pinyin typed and a
// character picked; register as distance; idioms, punctuation and an email's parts as tiles and sheets; the writing
// section's two tasks.
// Colour code: red is what the page tests (simplified characters on the map, the part that gives meaning, the
// simplified component, the audience line, the writer's own view, the couplet or the 福 being talked about, the
// character picked, the formal distance, the character glossed, the mark, the email's part); blue is what it answers to
// (traditional characters, the whole character or the sound part, the other view, the pinyin typed, the task's sheets).
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, V } from '../engine/parts.js';
import { hexMap } from '../maps.js';
import { tiles, register, stack, leaf, slab, group, show, mark, live, lerp } from '../lang.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, build: 60, sound: 100, simp: 140, read: 180, door: 220, input: 260, register: 300, idiom: 340, punct: 380, email: 420, write: 460 };
const { smooth } = M;
const zh = t => `<span lang="zh-Hans">${t}</span>`;
const zht = t => `<span lang="zh-Hant">${t}</span>`;
const hue = t => `<span style="color:var(--red)">${t}</span>`;
// a big character tile's label
const big = t => `<span lang="zh-Hans" style="font-size:1.6em">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: simplified (red) and traditional (blue), a place at a time ----------
  {
    const X = ST.map, land = asm('land', root, { title: "Asia oriental y sudoriental", sub: "como relieve de papel" });
    // the crop's centre (116° E, 24° N) is set at X: the map is centred on its full range (149° E, 18° N)
    const map = hexMap(land, 'pacific', { at: [X + 33 / 114 * 60, 0, 3.5], width: 60, crop: [96, 136, -2, 50], graticule: 10 });
    const L = M.SCRIPTS.map((p, i) => map.layer(asm(`p${i}`, root, { title: p.name, sub: `${p.zh}: ${p.script} caracteres` }),
      { pal: p.script === 'simplified' ? 'red' : 'blue', name: p.name, where: t => p.has.includes(t.country) }));
    const mid = L.map(l => { const n = Math.max(l.tiles.length, 1); return map.P(l.tiles.reduce((a, t) => a + t.lon, 0) / n, l.tiles.reduce((a, t) => a + t.lat, 0) / n, 0.5); });
    const off = [V(0, 0, -1.4), V(0, 0, 1.4), V(2.2, 0, 0), V(-1.2, 0, 1.8)];
    let r = M.mapU(0);
    labels.push(...M.SCRIPTS.map((p, i) => live(() => r[i] > 0.5 ? mid[i].clone().add(off[i]) : null, () => p.script === 'simplified' ? zh('汉字') : zht('漢字'), p.script === 'simplified' ? "vec red" : "vec blue")));
    ups.push(s => { r = M.mapU(M.U(s, 'map')); L.forEach((l, i) => l.all(r[i])); map.flush(); });
  }

  // ---------- 2.B.5 compound ideographs: two part tiles slide together, and the whole character rises ----------
  {
    const X = ST.build, I = M.IDEO;
    const pa = asm('parts', root, { title: "Las partes", sub: "cada una con un significado propio" });
    const P = tiles(pa, [1, 1], { at: [X, 0, 0], studs: false, unit: 0.6, pad: 1.2, gap: 1.6, d: 1.8, h: 0.3, name: k => `Parte ${k + 1}` });
    P.paint(0, 'red'); P.paint(1, 'red');
    const wh = asm('whole', root, { title: "El carácter", sub: "el significado que forman juntas las dos partes" });
    const W = tiles(wh, [1], { at: [X, 0, 0], studs: false, unit: 0.8, pad: 1.6, d: 2.2, h: 0.4, name: () => "El carácter" });
    W.paint(0, 'blue');
    const x0 = [P.tiles[0].g.position.x, P.tiles[1].g.position.x];
    let t = { k: 0, u: 0 }, p = M.buildU(0);
    labels.push(...[0, 1].map(j => live(() => p.join < 0.6 ? P.at(j, 0.3) : null, () => big(I[t.k].parts[j]), 'mark')),
      ...[0, 1].map(j => live(() => p.join < 0.6 ? P.at(j, -0.4).add(V(0, 0, 1.4)) : null, () => I[t.k].glosses[j], 'tick')),
      live(() => p.join > 0.6 ? W.at(0, 0.3) : null, () => big(I[t.k].ch), "vec blue"),
      live(() => p.join > 0.6 ? W.at(0, -0.6).add(V(0, 0, 1.6)) : null, () => `${pinyin(I[t.k].py)} · ${I[t.k].en}`, 'tick'));
    ups.push(s => {
      t = M.turn(s, 'build', I.length); p = M.buildU(t.u);
      const j = p.join * (1 - p.back);
      [0, 1].forEach(i => { P.tiles[i].g.position.x = lerp(x0[i], x0[i] * 0.2, j); show(P.tiles[i].g, 1 - smooth(0.7, 1, j)); });
      show(W.group, smooth(0.6, 0.9, j)); W.lift(0, 0.4 * smooth(0.6, 0.9, j));
    });
  }

  // ---------- 2.B.5 semantic-phonetic compounds: four rows share the sound part 青 (blue); the radical (red) lights in turn ----------
  {
    const X = ST.sound, R = M.QING.rows;
    const rows = R.map((r, i) => {
      const a = asm(`q${i}`, root, { title: r.ch, sub: `${r.radEn} + 青: ${pinyin(r.py)}, ${r.en}` });
      const T = tiles(a, [1, 1], { at: [X - 2.4, 0, -4.2 + 2.8 * i], studs: false, unit: 0.6, pad: 1.0, gap: 0.15, d: 1.6, name: k => k ? "La parte fonética 青" : `El radical: ${r.radEn}` });
      T.paint(1, 'blue'); return { T, r };
    });
    let at = { k: 0, u: 0 }, was = -1;
    labels.push(...rows.flatMap(({ T, r }, i) => [
      mark(big(r.rad), () => T.at(0, 0.3)), mark(big(M.QING.snd), () => T.at(1, 0.3), "vec blue"),
      live(() => T.at(1, 0).add(V(3.2, 0, 0)), () => `= ${i === at.k ? hue(big(r.ch)) : big(r.ch)} ${pinyin(r.py)} · ${r.en}`, 'mark')]));
    ups.push(s => {
      at = M.turn(s, 'sound', rows.length);
      rows.forEach(({ T }, i) => T.lift(0, i === at.k ? 0.5 * smooth(0.05, 0.25, at.u) * (1 - smooth(0.85, 1, at.u)) : 0));
      if (was !== at.k) { rows.forEach(({ T }, i) => T.paint(0, i === at.k ? 'red' : 'paper')); was = at.k; }
    });
  }

  // ---------- 2.B.5 simplification: a traditional component (blue) and the simplified one (red) it became ----------
  {
    const X = ST.simp, S = M.SIMP;
    const rows = S.map((r, i) => {
      const a = asm(`s${i}`, root, { title: `${r.trad} → ${r.simp}`, sub: `${r.en}: ${r.eg.map(e => `${e[0]} → ${e[1]}`).join(', ')}` });
      const T = tiles(a, [1, 1], { at: [X, 0, -3 + 3 * i], studs: false, unit: 0.6, pad: 1.0, gap: 2.6, d: 1.6, name: k => k ? `Simplified: ${r.simp}` : `Traditional: ${r.trad}` });
      T.paint(0, 'blue'); return { T, r };
    });
    let p = M.simpU(0), was = -1;
    labels.push(...rows.flatMap(({ T, r }, i) => [
      mark(`${zht(r.trad)}`, () => T.at(0, 0.3), "vec blue"),
      live(() => T.at(1, 0.3), () => i === p.k && p.m > 0.5 ? hue(zh(r.simp)) : zh(r.simp), 'mark'),
      live(() => V(X, 0.4, -3 + 3 * i), () => '→', 'mark'),
      live(() => T.at(1, 0).add(V(3.4, 0, 0)), () => r.eg.map(e => `${zht(e[0])} → ${zh(e[1])}`).join('　'), 'mark')]));
    ups.push(s => {
      p = M.simpU(M.U(s, 'simp'));
      rows.forEach(({ T }, i) => T.lift(1, i === p.k ? 0.6 * p.m : 0));
      if (was !== p.k) { rows.forEach(({ T }, i) => T.paint(1, i === p.k ? 'red' : 'paper')); was = p.k; }
    });
  }

  // ---------- 1.B.2, 1.B.3 an ad and a column as leaves: the audience lines, the writer's own view red, the other blue ----------
  {
    const X = ST.read;
    const ad = asm('ad', root, { title: M.AD.lines[0], sub: "material promocional escrito para Atlas" });
    const A = leaf(ad, M.AD.lines.map(l => [...l].length), { pos: [X - 5, 0, 0], width: 5.6, gap: 0.66, name: "El anuncio", lineName: i => `Línea ${i + 1}` });
    const co = asm('column', root, { title: M.COLUMN.title, sub: "una columna de opinión escrita para Atlas" });
    const C = leaf(co, M.COLUMN.lines.map(l => [...l].length), { pos: [X + 5, 0, 0], width: 5.6, gap: 0.66, name: "La columna", lineName: i => `Oración ${i + 1}` });
    let p = M.readU(0);
    labels.push(live(() => p.a > 0.5 && p.back < 0.5 ? A.at(M.AD.audience[0]) : null, () => 'audience', "vec red"),
      live(() => p.b > 0.5 && p.back < 0.5 ? C.at(M.COLUMN.own[0]) : null, () => "la opinión del autor", "vec red"),
      live(() => p.a > 0.5 && p.back < 0.5 ? C.at(M.COLUMN.other[0]) : null, () => "otro punto de vista", "vec blue"),
      mark(zh(M.AD.lines[0]), () => V(X - 5, A.height + 0.5, 0), 'board'), mark(zh(M.COLUMN.title), () => V(X + 5, C.height + 0.5, 0), 'board'));
    let was = '';
    ups.push(s => {
      p = M.readU(M.U(s, 'read'));
      const st = `${p.a > 0.5 && p.back < 0.5}|${p.b > 0.5 && p.back < 0.5}`;
      if (st === was) return; was = st;
      const [a, b] = st.split('|').map(x => x === 'true');
      M.AD.audience.forEach(i => A.mark(i, a ? 'red' : 'paper'));
      M.COLUMN.other.forEach(i => C.mark(i, a ? 'blue' : 'paper')); M.COLUMN.own.forEach(i => C.mark(i, b ? 'red' : 'paper'));
    });
  }

  // ---------- 1.B.3 a door at the Spring Festival: the couplets go up, then 福 is turned upside down ----------
  {
    const X = ST.door;
    const dr = asm('door', root, { title: "Una puerta de entrada", sub: "en la Fiesta de la Primavera" });
    slab(dr, 8, 0.2, 3, [X, 0.1, 0], { pal: 'base', tone: 'lo', name: "El escalón" });
    part(dr, box(6.4, 6.4, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: "La pared", pos: [X, 3.4, -0.6] });
    part(dr, box(2.8, 4.6, 0.2, 0.03), { pal: 'dark', tone: 'mid', name: "La puerta", pos: [X, 2.5, -0.35] });
    const cp = asm('couplets', root, { title: "春联", sub: "los pareados: dos líneas a los lados, una banda arriba" });
    const strips = [[-2.05, 2.6, 0.7, 3.8], [2.05, 2.6, 0.7, 3.8], [0, 5.4, 2.6, 0.6]].map(([x, y, w, h], i) => {
      const m = part(cp, box(w, h, 0.06, 0.01), { pal: 'red', tone: 'mid', name: i < 2 ? "Una línea del pareado" : "La banda (横批)", pos: [X + x, y, -0.2] });
      m.userData.home = null; return m;
    });
    const fa = asm('fu', root, { title: '福', sub: "buena fortuna, pegada al revés: 倒 (al revés) suena como 到 (llegó)" });
    const fu = group(fa, [X, 2.9, -0.2]);
    part(fu, box(1.3, 1.3, 0.06, 0.01), { pal: 'red', tone: 'hi', name: '福', rot: [0, 0, Math.PI / 4] });
    let p = M.doorU(0);
    labels.push(live(() => p.strips > 0.5 && p.back < 0.5 ? V(X - 2.05, 4.7, 0) : null, () => zh('春联'), "vec red"),
      live(() => p.strips > 0.5 && p.back < 0.5 ? V(X, 6.1, 0) : null, () => zh('横批'), 'mark'),
      live(() => V(X, 2.9, 0.1), () => `<span lang="zh-Hans" style="display:inline-block;font-size:1.5em;transform:rotate(${p.fu > 0.5 && p.back < 0.5 ? 180 : 0}deg)">福</span>`, 'mark'),
      live(() => p.fu > 0.5 && p.back < 0.5 ? V(X + 3.6, 2.9, 0.4) : null, () => `${zh('福倒了')} = ${zh('福到了')}`, "vec red"));
    ups.push(s => {
      p = M.doorU(M.U(s, 'door'));
      const a = p.strips * (1 - p.back);
      strips.forEach((m, i) => { m.scale.set(1, Math.max(smooth(i * 0.2, 0.6 + i * 0.2, a), 1e-3), 1); m.visible = a > 0.01; });
      fu.rotation.z = Math.PI * p.fu * (1 - p.back);
    });
  }

  // ---------- 1.B.3 pinyin input: qing typed (blue), the candidates offered, the one wanted picked (red) ----------
  {
    const X = ST.input, N = M.INPUT;
    const ty = asm('typed', root, { title: "El pinyin escrito", sub: "el sonido, sin su tono" });
    const T = tiles(ty, [N.py.length], { at: [X, 0, -1.6], studs: false, unit: 0.5, pad: 0.8, d: 1.3, name: () => "Pinyin escrito" });
    T.paint(0, 'blue');
    const ca = asm('cands', root, { title: "Los candidatos", sub: "todos los caracteres que se leen qing, en cualquier tono" });
    const C = tiles(ca, N.cands.map(() => 1), { at: [X, 0, 1.2], studs: false, unit: 0.6, pad: 0.8, gap: 0.3, d: 1.3, name: k => `Candidata ${k + 1}` });
    let p = M.inputU(0), was = -1;
    labels.push(live(() => T.at(0, 0.3), () => N.py.slice(0, Math.round(N.py.length * p.type * (1 - p.back))) || '…', "vec blue"),
      ...N.cands.map((c, k) => live(() => p.type > 0.9 && p.back < 0.5 ? C.at(k, 0.3) : null, () => `<small>${k + 1}</small> ${k === N.want && p.pick > 0.5 ? hue(big(c)) : big(c)}`, 'mark')),
      live(() => p.pick > 0.5 && p.back < 0.5 ? C.at(N.want, -0.4).add(V(0, 0, 1.6)) : null, () => `${zh(N.word)}: ${N.wordEn}`, 'tick'));
    ups.push(s => {
      p = M.inputU(M.U(s, 'input'));
      const v = smooth(0.85, 1, p.type) * (1 - p.back);
      N.cands.forEach((_, k) => { show(C.tiles[k].g, smooth(k * 0.1, 0.5 + k * 0.1, v)); C.lift(k, k === N.want ? 0.5 * p.pick * (1 - p.back) : 0); });
      const k = p.pick > 0.5 && p.back < 0.5 ? N.want : -1;
      if (k !== was) { N.cands.forEach((_, i) => C.paint(i, i === k ? 'red' : 'paper')); was = k; }
    });
  }

  // ---------- 2.A.4 register: the gap between speaker and listener, close for 你, wide (red) for 您 ----------
  {
    const X = ST.register;
    const pp = asm('register', root, { title: "Registro", sub: "你 entre iguales, 您 a un mayor o a un desconocido" });
    const R = register(pp, { at: [X, 0, 0], length: 12, a: "Tú", b: "La persona a quien te diriges" });
    let t = { k: 0, u: 0 }, g = 2.4;
    labels.push(live(() => R.at(0, 3.0), () => zh('我'), "vec blue"),
      live(() => R.at(1, 3.0), () => M.REG[t.k].to, 'mark'),
      live(() => V(X, 3.6, 0), () => M.REG[t.k].formal ? hue(zh(M.REG[t.k].zh)) : zh(M.REG[t.k].zh), 'mark'));
    ups.push(s => {
      t = M.turn(s, 'register', M.REG.length);
      const prev = M.REG[(t.k + M.REG.length - 1) % M.REG.length].gap;
      g = lerp(prev, M.REG[t.k].gap, smooth(0, 0.3, t.u)); R.set(g, M.REG[t.k].formal && t.u > 0.3 ? 1 : 0);
    });
  }

  // ---------- 2.A.3 成语: four tiles, each character glossed as it lights ----------
  {
    const X = ST.idiom, I = M.IDIOMS;
    const id = asm('idiom', root, { title: "成语", sub: "cuatro caracteres, con una historia o un dicho detrás" });
    const T = tiles(id, [1, 1, 1, 1], { at: [X, 0, 0], studs: false, unit: 0.6, pad: 1.0, gap: 0.3, d: 1.6, name: k => `Carácter ${k + 1}` });
    let t = { k: 0, u: 0 }, was = '';
    const lit = () => Math.min(Math.floor(t.u * 5), 4);   // 0–3 a character each, then 4: the whole
    labels.push(...[0, 1, 2, 3].map(j => live(() => T.at(j, 0.3), () => j === lit() ? hue(big(I[t.k].zh[j])) : big(I[t.k].zh[j]), 'mark')),
      ...[0, 1, 2, 3].map(j => live(() => j <= lit() ? T.at(j, -0.4).add(V(0, 0, 1.4)) : null, () => I[t.k].gl[j], 'tick')),
      live(() => lit() === 4 ? V(X, 0.2, 3.2) : null, () => `${pinyin(I[t.k].py)}: ${I[t.k].en}`, "vec blue"));
    ups.push(s => {
      t = M.turn(s, 'idiom', I.length);
      const k = lit(), st = `${t.k}|${k}`;
      [0, 1, 2, 3].forEach(j => T.lift(j, j === k ? 0.4 : k === 4 ? 0.2 : 0));
      if (st !== was) { [0, 1, 2, 3].forEach(j => T.paint(j, j === k ? 'red' : k === 4 ? 'blue' : 'paper')); was = st; }
    });
  }

  // ---------- 2.B.5 punctuation: a sentence's tiles, its marks (red) rising one kind at a time ----------
  {
    const X = ST.punct, P = M.PUNCT, mk = P.tokens.map(t => !!P.marks[t]);
    const pu = asm('punct', root, { title: "Puntuación china", sub: "signos de ancho completo, cada uno ocupa el espacio de un carácter" });
    const T = tiles(pu, P.tokens.map(t => t.length), { at: [X, 0, 0], studs: false, unit: 0.6, pad: 0.4, gap: 0.12, d: 1.4, name: k => mk[k] ? `${P.marks[P.tokens[k]][0]}: ${P.tokens[k]}` : P.tokens[k] });
    let t = { k: 0, u: 0 }, was = -1;
    labels.push(...P.tokens.map((w, k) => mark(zh(w), () => T.at(k, 0.3), mk[k] ? "vec red" : 'mark')),
      live(() => V(X, 0.2, 2.2), () => { const m = P.marks[P.order[t.k]]; return `${zh(m[0])} ${pinyin(m[1])}: ${m[2]}`; }, 'tick'));
    ups.push(s => {
      t = M.turn(s, 'punct', P.order.length);
      const on = P.order[t.k], h = 0.5 * smooth(0.05, 0.25, t.u) * (1 - smooth(0.85, 1, t.u));
      P.tokens.forEach((w, k) => T.lift(k, w === on || (on === '《' && w === '》') ? h : 0));
      if (was !== t.k) { P.tokens.forEach((w, k) => T.paint(k, w === on || (on === '《' && w === '》') ? 'red' : 'paper')); was = t.k; }
    });
  }

  // ---------- 2.A.4, 2.D.1 an email's parts, dealt out in order, the part being set lit red ----------
  {
    const X = ST.email, E = M.EMAIL;
    const em = asm('email', root, { title: "Las partes de un correo", sub: "saludo, apertura, cuerpo, cierre, firma" });
    const S = stack(em, E.length, { at: [X - 3, 0, 0], w: 4.2, d: 1.2, out: 0, names: k => `${E[k].part}: ${E[k].zh}` });
    let g = M.emailU(0), was = -1;
    const now = () => { let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
    labels.push(...E.map((e, k) => live(() => g[k] > 0.5 ? S.at(k, 0.3).add(V(-2.4, 0.1, 0)) : null, () => `${zh(e.zh)} <small>${e.part}</small>`, 'mark')));
    ups.push(s => {
      g = M.emailU(M.U(s, 'email'));
      g.forEach((v, k) => { const m = S.sheets[k]; m.position.set(lerp(0, 3, v), lerp(m.base, 0.1, v), lerp(0, -3.6 + 1.6 * k, v)); });
      const k = now(); if (k !== was) { for (let i = 0; i < E.length; i++) S.paint(i, i === k ? 'red' : 'paper'); was = k; }
    });
  }

  // ---------- the writing section: four pictures dealt for the story (blue), and an email to answer (red) ----------
  {
    const X = ST.write;
    const st = asm('story', root, { title: "Narración de una historia", sub: "cuatro imágenes, una historia, 8 puntos" });
    const S = stack(st, 4, { at: [X - 4, 0, 0], w: 2.2, d: 1.8, out: 0, names: k => `Imagen ${k + 1}`, pal: 'blue' });
    const ea = asm('reply', root, { title: "Respuesta por correo electrónico", sub: "un correo para responder, 8 puntos" });
    leaf(ea, [10, 22, 26, 24, 18, 0, 8], { pos: [X + 4, 0, 0], width: 3.6, gap: 0.5, name: "El correo" });
    const pen = part(ea, box(3.8, 0.12, 0.3, 0.02), { pal: 'red', tone: 'hi', name: "Tu respuesta", pos: [X + 4, 0.2, 1] });
    let f = M.writeU(0);
    labels.push(...[0, 1, 2, 3].map(k => live(() => f[k] > 0.5 ? S.at(k, 0.4).add(V(-1.2, 0, 0)) : null, () => `${k + 1}`, 'tick')),
      mark("Narración de una historia", () => V(X - 4, 0.2, 3.2), 'tick'), mark("Respuesta por correo electrónico", () => V(X + 4, 0.2, 1.8), 'tick'));
    ups.push(s => {
      f = M.writeU(M.U(s, 'write'));
      f.forEach((v, k) => { const m = S.sheets[k]; m.position.set(lerp(0, (k % 2) * 2.5 - 1.25, v), lerp(m.base, 0.1, v), lerp(0, (k < 2 ? -1 : 1) * 1.1, v)); });
      pen.scale.x = Math.max(f[3], 1e-3); pen.visible = f[3] > 0.01;
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
