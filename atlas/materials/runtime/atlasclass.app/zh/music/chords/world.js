// The figure for Triads and seventh chords: one scene per idea along +x, the camera flying between them page by page.
// Chords are stacks of whole notes on paper staves (ink lines, extruded Bravura clefs and accidentals) and the same
// notes pressed on a keyboard; the thirds a chord is built from are paper blocks whose height is their size in half
// steps. Colour code: red is what the page is about (the chord sounding, the bass, a major third, the figure, the
// chordal seventh); blue the second thing (a minor third, the other pressed keys, the raised leading tone, the
// intervals measured above the bass). Every moving thing runs on loops that divide its scene's run; opening a
// breakdown sounds it (staff.js sounds()).
import * as THREE from 'three';
import { part, cyl, shadeMat, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { staff, note, accidental, keySig, keyboard, sounds, BLOCK } from '../staff.js';
import * as M from './model.js';

const { T, smooth, sh, dia } = M;
export const ST = { open: 0, stack: 44, quality: 88, major: 132, minor: 176, inversion: 220, figures: 264, realize: 310, sevenths: 356, resolve: 398, seventhinv: 440 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// one label in two styles: `on` while test() holds, `off` otherwise (a label's class is fixed when it is made)
const duo = (at, text, test, on, off) => [live(() => test() ? at() : null, text, on), live(() => test() ? null : at(), text, off)];
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const paint = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); });
const chordPlay = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const rnText = n => n.replace(/o/g, '°');
// the staff's step of a diatonic index (the staff only knows notes)
const stepOfDia = (st, d) => st.stepOf('C4') + d - dia('C4');
// in a chord, a note a second above another sits to the right of it (the lower of a pair stays on the stem side)
const seconds = ds => { const order = ds.map((d, i) => [d, i]).sort((a, b) => a[0] - b[0]), off = ds.map(() => 0);
  for (let j = 1; j < order.length; j++) if (order[j][0] - order[j - 1][0] === 1 && !off[order[j - 1][1]]) off[order[j][1]] = 1; return off; };
// does a note need an accidental in this key (or with no key signature)?
const needs = (n, k) => T.parse(n).acc !== (k ? T.parse(T.inKey(k, T.fromDia(dia(n)))).acc : 0);

// a chord of whole notes at x on a staff: rebuilt only when its notes or colours change (ledger lines, accidentals,
// seconds set to the side). set(notes, pals) — pals per note; set(null) hides it.
const ledgerGeo = new Map();
function chordSlot(parent, st, x, { key = null, name = "弦" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const lg = ledgerGeo.get(st.s) ?? ledgerGeo.set(st.s, cyl(0.022, 1.9 * st.s, 8).rotateZ(Math.PI / 2)).get(st.s);
  let sig = '';
  return { group: g, set(notes, pals = []) {
    g.visible = !!notes; if (!notes) return;
    const k = notes.join() + '|' + pals.join(); if (k === sig) return; sig = k;
    for (const c of [...g.children]) g.remove(c);
    const ds = notes.map(dia), off = seconds(ds); let col = 0;
    notes.map((n, i) => [n, i]).sort((a, b) => dia(b[0]) - dia(a[0])).forEach(([n, i]) => {
      const step = st.stepOf(n), xx = x + off[i] * 1.25, pal = pals[i] ?? 'ink';
      const h = note(g, { value: 'w', s: st.s, pal, name: `${name}: ${T.show(n)}` }); h.position.copy(st.P(xx, step, 0.08));
      if (needs(n, key)) accidental(st, g, x - 1.3 * col++, step, T.parse(n).acc, { pal, partName: `${name}: ${T.show(n)}` });
      for (let l = -2; l >= step; l -= 2) part(g, lg, { pal: 'ink', tone: 'lo', name: "加线", pos: st.P(xx, l, 0.03).toArray() });
      for (let l = 10; l <= step; l += 2) part(g, lg, { pal: 'ink', tone: 'lo', name: "加线", pos: st.P(xx, l, 0.03).toArray() });
    });
  } };
}
// notes that glide (inversions, a resolution): one whole note per voice and up to three ledger lines each, posed every
// frame from a continuous diatonic position. set(ds, offs, pals)
function movers(parent, st, x, n, name) {
  const lg = cyl(0.022, 1.9 * st.s, 8).rotateZ(Math.PI / 2);
  const vs = Array.from({ length: n }, (_, i) => ({ h: note(parent, { value: 'w', s: st.s, name: `${name}` }), led: [0, 1, 2].map(() => { const m = part(parent, lg, { pal: 'ink', tone: 'lo', name: "加线" }); m.userData.home = null; return m; }), pal: 'ink' }));
  return { vs, set(ds, offs, pals) {
    vs.forEach((v, i) => {
      const step = stepOfDia(st, ds[i]), xx = x + (offs?.[i] ?? 0) * 1.25;
      v.h.position.copy(st.P(xx, step, 0.08));
      if (pals && pals[i] !== v.pal) { v.pal = pals[i]; paint(v.h, v.pal); }
      const r = Math.round(step), need = r <= -2 ? Array.from({ length: Math.floor(-r / 2) }, (_, j) => -2 - 2 * j) : r >= 10 ? Array.from({ length: Math.floor((r - 8) / 2) }, (_, j) => 10 + 2 * j) : [];
      v.led.forEach((m, j) => { m.visible = j < need.length; if (m.visible) m.position.copy(st.P(xx, need[j], 0.03)); });
    });
  } };
}
// a stack of thirds as blocks: height = half steps, red a major third, blue a minor third, a rod beside measuring the
// span from the root. set(prev, cur, t): heights ease from the last chord's thirds to this one's
function ladder(parent, at, n, name) {
  const H = 0.55, W = 1.8, gap = 0.08;
  const bl = Array.from({ length: n }, (_, i) => { const m = part(parent, BLOCK, { pal: 'paper', tone: 'mid', name: `${name}：三音 ${i + 1}` }); m.userData.home = null; return m; });
  const rod = part(parent, cyl(0.05, 1, 8), { pal: 'ink', tone: 'hi', name: `${name}：自根音起` }); rod.userData.home = null;
  const tops = [];
  return { tops, set(prev, cur, t) {
    let y = at[1];
    bl.forEach((m, i) => {
      const s = lerp(prev[i].semis, cur[i].semis, t), h = s * H;
      m.scale.set(W, h - gap, 0.7); m.position.set(at[0], y + h / 2, at[2]);
      m.material = shadeMat(cur[i].quality === 'M' ? 'red' : 'blue'); tops[i] = y + h / 2; y += h;
    });
    rod.scale.y = y - at[1]; rod.position.set(at[0] - W / 2 - 0.45, (y + at[1]) / 2, at[2]); tops[n] = y;
  } };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const clockOf = key => () => M.clk({ c: now, reduced: red }, key);
  let now = 0, red = false;

  // ---------- opener: I vi IV V7 in C, each a stack of thirds, its keys pressed ----------
  {
    const X = ST.open;
    const pA = asm('progression', root, { title: "C 大调的四个和弦", sub: "I、vi、IV、V7：每个都是三度叠置", sound: { play: `${M.OPEN.map(c => chordPlay(c.notes, 'h')).join(' ')} ${chordPlay(M.OPEN[0].notes)}`, bpm: 72 } });
    const st = staff(pA, { at: [X - 9.5, 2.4, -1.6], s: 0.8, length: 24, clef: 'treble' });
    const xs = M.OPEN.map((_, i) => 6.5 + i * 4.8);
    const slots = xs.map(x => chordSlot(pA, st, x, { name: "弦" }));
    const kA = asm('keys0', root, { title: "键盘", sub: "正在发声的和弦，琴键被按下：每个和弦成员一个键" });
    const kb = keyboard(kA, { at: [X - 7, -1.6, 2.6], from: 'C4', to: 'C6', w: 1.0 });
    let at = { k: 0, u: 0 };
    labels.push(...M.OPEN.map((c, i) => live(() => st.P(xs[i] + 0.6, -6.5, 0.2), () => i === at.k ? '' : rnText(c.num), 'mark')),
      ...M.OPEN.map((c, i) => live(() => i === at.k ? st.P(xs[i] + 0.6, -6.5, 0.2) : null, () => rnText(c.num), "vec red")));
    ups.push(s => {
      at = M.openAt(s); kb.release();
      slots.forEach((sl, i) => sl.set(M.OPEN[i].notes, M.OPEN[i].notes.map(() => i === at.k ? 'red' : 'ink')));
      const e = ends(at.u, 0.1);
      M.OPEN[at.k].notes.forEach((n, j) => kb.press(n, e, j ? 'blue' : 'red'));
    });
  }

  // ---------- 3.1 chord members: root, third, fifth, seventh, a third apart ----------
  {
    const X = ST.stack;
    const mA = asm('members', root, { title: "和弦成员", sub: "根音、三音、五音、七音：每个在前一个之上隔一个三度", sound: { play: `${M.STACK.map(n => n + 'q').join(' ')} ${chordPlay(M.STACK)}`, bpm: 88 } });
    const st = staff(mA, { at: [X - 7, 2.2, -1.2], s: 0.8, length: 14, clef: 'treble' });
    const xN = 6.5, heads = M.STACK.map((n, i) => { const h = note(mA, { value: 'w', s: 0.8, name: `${M.ROLES[i]}：${T.show(n)}` }); h.position.copy(st.NP(xN, n, 0.08)); return h; });
    const kA = asm('keysStack', root, { title: "键盘", sub: "每隔一个白键：三度叠置每次跳过一个字母" });
    const kb = keyboard(kA, { at: [X - 6.3, -1.8, 2.4], from: 'C4', to: 'C6', w: 0.9 });
    let u = 0;
    // left-aligned beside each note; the member just added in red
    labels.push(...M.STACK.map((n, i) => live(() => M.stackShown(u, i) > 0.5 ? st.NP(xN + 2.2, n, 0.2) : null,
      () => `<span style="color:${i === newest() && u < 0.75 ? COLOR.red : 'inherit'}"><b>${M.ROLES[i]}</b> ${sh(n)}${i ? ` · 根音之上 ${M.STACK_IVL[i].name}` : ''}</span>`, 'board')));
    function newest() { return M.STACK.reduce((a, _, i) => M.stackShown(u, i) > 0.5 ? i : a, -1); }
    ups.push(s => {
      u = M.U(s, 'stack'); kb.release(); const top = newest();
      M.STACK.forEach((n, i) => {
        const a = M.stackShown(u, i); heads[i].visible = a > 0.01; heads[i].scale.setScalar(Math.max(a, 0.01));
        paint(heads[i], i === top && u < 0.75 ? 'red' : 'ink');
        if (a > 0.01) kb.press(n, a, i === top && u < 0.75 ? 'red' : 'blue');
      });
    });
  }

  // ---------- 3.1 triad qualities on C: two thirds, four ways ----------
  {
    const X = ST.quality;
    const tA = asm('triad', root, { title: "所示的三和弦", sub: "大、小、减、增：同一个根音，不同的三度",
      sound: { get play() { return `${M.TRIADS[M.qualityAt({ c: qClock(), reduced: red }).k].notes.map(n => n + 'q').join(' ')} ${chordPlay(M.TRIADS[M.qualityAt({ c: qClock(), reduced: red }).k].notes)}`; } } });
    const qClock = clockOf('quality');
    const st = staff(tA, { at: [X - 9, 2.2, -1], s: 0.8, length: 11, clef: 'treble' });
    const slot = chordSlot(tA, st, 7, { name: "三和弦" });
    const lA = asm('thirds', root, { title: "它的两个三度", sub: "方块高度 = 半音数：红色为大三度（4），蓝色为小三度（3）" });
    const lad = ladder(lA, [X + 4.6, -1.6, 0], 2, "三和弦");
    const kA = asm('keysQ', root, { title: "键盘", sub: "根音相同；三音和五音以半音移动" });
    const kb = keyboard(kA, { at: [X - 8.2, -1.8, 2.6], from: 'C4', to: 'C5', w: 0.95 });
    let at = { k: 0, u: 0 };
    labels.push(live(() => st.P(5.4, 13, 0.2), () => `${M.TRIADS[at.k].name}三和弦 · <i>${M.leadSym('C', M.TRIADS[at.k].q)}</i>`, "vec red"),
      ...[0, 1].map(i => live(() => V(X + 6.1, lad.tops[i] ?? 0, 0.4), () => M.TRIADS[at.k].thirds[i].name, `vec ${M.TRIADS[at.k].thirds[i].quality === 'M' ? 'red' : 'blue'}`)),
      live(() => V(X + 2.9, ((lad.tops[2] ?? 0) - 1.6) / 2, 0.4), () => M.TRIADS[at.k].fifth.name, 'tick'));
    ups.push(s => {
      at = M.qualityAt(s); const c = M.TRIADS[at.k], p = M.TRIADS[(at.k + M.TRIADS.length - 1) % M.TRIADS.length];
      slot.set(c.notes, ['red', 'red', 'red']);
      lad.set(p.thirds, c.thirds, smooth(0, 0.12, at.u));
      kb.release(); c.notes.forEach((n, j) => kb.press(n, smooth(0, 0.1, at.u), j ? 'blue' : 'red'));
    });
  }

  // ---------- 3.2 the diatonic triads of D major, and of D minor ----------
  for (const [sc, list, k, title] of [['major', M.MAJOR, M.MAJ_KEY, "D 大调的三和弦"], ['minor', M.MINOR, M.MIN_KEY, "D 小调的三和弦"]]) {
    const X = ST[sc];
    const dA = asm(sc === 'major' ? 'majorTriads' : 'minorTriads', root, { title, sub: `每个音级上都有一个三和弦：${list.map(c => rnText(c.num)).join(' ')}`,
      sound: { play: list.map(c => chordPlay(c.notes, 'h')).join(' '), bpm: 96 } });
    const st = staff(dA, { at: [X - 11, 2.4, -1.4], s: 0.75, length: 29, clef: 'treble' });
    const kw = keySig(st, dA, 3.4, k);
    const xs = list.map((_, i) => 5.2 + kw + i * 3.1);
    const slots = xs.map(x => chordSlot(dA, st, x, { key: k, name: "三和弦" }));
    const kA = asm(sc === 'major' ? 'keysMaj' : 'keysMin', root, { title: "键盘", sub: `${T.keyName(k)}：正在发声的和弦` });
    const kb = keyboard(kA, { at: [X - 7.8, -2.2, 2.6], from: 'C4', to: 'A5', w: 1.25 });
    const lt = sc === 'minor' ? M.LT_MINOR : null;
    let at = { k: 0, u: 0 };
    labels.push(...list.flatMap((c, i) => duo(() => st.P(xs[i] + 0.6, -5.2, 0.2), () => rnText(c.num), () => i === at.k, "vec red", 'vec')),
      ...list.map((c, i) => mark(c.q, () => st.P(xs[i] + 0.6, -8.0, 0.2), 'tick')),
      mark('quality', () => st.P(1.4, -8.0, 0.2), 'tick'),
      live(() => st.P(xs[at.k] + 0.6, 14.5, 0.2), () => `${list[at.k].degree} · ${T.QUALITY_NAMES[list[at.k].q]}`, "vec red"),
      ...(lt ? [mark(`升高的导音 ${sh(lt)}`, () => st.P(xs[5] + 0.6, 18.5, 0.2), "vec blue")] : []));
    ups.push(s => {
      at = M.diatAt(s, sc); kb.release();
      slots.forEach((sl, i) => sl.set(list[i].notes, list[i].notes.map(n => i === at.k ? 'red' : lt && T.name(n) === T.name(lt) ? 'blue' : 'ink')));
      list[at.k].notes.forEach((n, j) => kb.press(n, ends(at.u, 0.1), lt && T.name(n) === T.name(lt) ? 'blue' : j ? 'blue' : 'red'));
    });
  }

  // ---------- 3.3 inversions: the same triad, its bass rising an octave each time ----------
  // ---------- 3.5 seventh-chord inversions: the same with four notes ----------
  const invScene = (X, sc, notes, clef, aKey, kKey, kbFrom, kbTo, title, sub) => {
    const iA = asm(aKey, root, { title, sub, sound: { get play() { const a = M.inversionAt({ c: clockOf(sc)(), reduced: false }, sc, notes); return `${a.now.slice().sort((x, y) => T.midi(x) - T.midi(y)).map(n => n + 'q').join(' ')} ${chordPlay(a.now)}`; }, bpm: 90 } });
    const st = staff(iA, { at: [X - 7, 2.2, -1.2], s: 0.8, length: 14, clef });
    const mv = movers(iA, st, 6.5, notes.length, "和弦成员");
    const pos = M.positions(notes), offs = pos.map(p => seconds(p.map(dia)));
    const kA = asm(kKey, root, { title: "键盘", sub: "红色：最低音，即低音" });
    const kb = keyboard(kA, { at: [X - 6.5, -1.8, 2.6], from: kbFrom, to: kbTo, w: 0.95 });
    let a = M.inversionAt({ c: 0 }, sc, notes);
    labels.push(...notes.map((_, i) => live(() => st.P(6.5 + 1.8 + (offs[a.k][i] ? 1.25 : 0), stepOfDia(st, a.pos[i]), 0.2), () => `<span style="color:${a.k === i ? COLOR.red : 'inherit'}">${M.ROLES[i]}</span>`, 'board')));
    ups.push(s => {
      a = M.inversionAt(s, sc, notes);
      const nx = (a.k + 1) % notes.length, o = offs[a.k].map((v, i) => lerp(v, offs[nx][i], a.t));
      mv.set(a.pos, o, notes.map((_, i) => i === a.k ? 'red' : 'ink'));
      kb.release(); if (!a.moving) a.now.forEach((n, i) => kb.press(n, smooth(0, 0.08, a.u), i === a.k ? 'red' : 'blue'));
    });
    return { st, get a() { return a; } };
  };
  {
    const sc = invScene(ST.inversion, 'inversion', M.INV_TRIAD, 'treble', 'inv', 'keysInv', 'C4', 'C6', "转位的 E 小三和弦", "低音是根音、三音或五音");
    labels.push(live(() => sc.st.P(4, 15, 0.2), () => `${M.INV_NAMES[sc.a.k]}：低音为${sh(sc.a.bass)}`, "vec red"));
  }
  {
    const sc = invScene(ST.seventhinv, 'seventhinv', M.SEV_INV, 'bass', 'sevInv', 'keysSI', 'F2', 'E4', "G7 的转位", "低音为根音、三音、五音或七音：7、6/5、4/3、4/2");
    labels.push(live(() => sc.st.P(3, 15, 0.2), () => `${M.INV_NAMES[sc.a.k]}：低音为${sh(sc.a.bass)}`, "vec red"),
      live(() => sc.st.P(13.5, 4, 0.2), () => { const f = T.figParts(T.SEVENTH_FIGS[sc.a.k]); return `V<span style="display:inline-block;font-size:.62em;line-height:.95;vertical-align:middle;margin-left:2px">${f.join('<br>')}</span>`; }, "vec red"));
  }

  // ---------- 3.3 figures: the intervals above the bass, the bass moving under the same three notes ----------
  {
    const X = ST.figures;
    const uA = asm('upper', root, { title: "上方的音", sub: `${M.FIG_UP.map(sh).join(', ')}：它们始终不动`, sound: { play: chordPlay(M.FIG_UP) } });
    const tr = staff(uA, { at: [X - 7.5, 2.6, 0], s: 0.7, length: 15, clef: 'treble' });
    const bA = asm('fbass', root, { title: "低音", sub: `${M.FIG_BASS.map(sh).join(', ')}：G 大三和弦的根音、三音、五音`, sound: { get play() { return `${M.FIG_BASS[M.figAt({ c: clockOf('figures')(), reduced: red }).k]}w`; } } });
    const bs = staff(bA, { at: [X - 7.5, -2.6, 0], s: 0.7, length: 15, clef: 'bass' });
    part(uA, cyl(0.035, 2.6 + 2.8, 8), { pal: 'ink', tone: 'lo', name: "大谱表", pos: [X - 7.5, 0.4 + 0.4, 0.02] });
    const xN = 5.5;
    M.FIG_UP.forEach(n => { const h = note(uA, { value: 'w', s: 0.7, name: T.show(n) }); h.position.copy(tr.NP(xN, n, 0.08)); });
    const bm = movers(bA, bs, xN, 1, "低音");
    const fA = asm('figs', root, { title: "图形", sub: "每个上方的音都表示为低音之上的音程，已去掉八度", sound: { get play() { const k = M.figAt({ c: clockOf('figures')(), reduced: red }).k; return chordPlay([M.FIG_BASS[k], ...M.FIG_UP]); } } });
    const rods = M.FIG_UP.map((n, i) => { const r = part(fA, cyl(0.06, 1, 8), { pal: 'blue', tone: 'hi', name: `至 ${T.show(n)} 的音程` }); r.userData.home = null; return r; });
    const xr = i => xN + 3 + i * 2.4;
    let f = M.figAt({ c: 0 });
    const bassY = () => bs.P(0, stepOfDia(bs, f.bassDia)).y, upY = n => tr.NP(0, n).y;
    labels.push(...M.FIG_UP.map((n, i) => live(() => f.t > 0.02 ? null : tr.P(xr(i), 0, 0.3).setY(upY(n) + 0.55), () => { const e = M.FIGS[f.k].each[i]; return `${e.iv.name} → <b>${e.fig}</b>`; }, "vec blue")),
      live(() => bs.P(xN + 0.6, -5.5, 0.3), () => f.t > 0.02 ? '' : `<span style="display:inline-block;line-height:1">${M.FIGS[f.k].figs.join('<br>')}</span>`, "vec red"),
      live(() => bs.P(xN + 4, -6.5, 0.3), () => f.t > 0.02 ? '' : `${M.INV_NAMES[f.k]}`, 'board'));
    ups.push(s => {
      f = M.figAt(s);
      bm.set([f.bassDia], [0], ['red']);
      const grow = smooth(0.05, 0.3, f.u) * (1 - f.t);
      rods.forEach((r, i) => { const y0 = bassY(), y1 = upY(M.FIG_UP[i]), y = lerp(y0, y1, smooth(0.05 + 0.08 * i, 0.3 + 0.08 * i, f.u) * (1 - f.t));
        r.visible = grow > 0.01; r.scale.y = Math.max(y - y0, 0.01); r.position.set(tr.P(xr(i), 0).x, (y0 + y) / 2, 0.2); });
    });
  }

  // ---------- 3.3 realizing a figured bass in D minor: chords appear over each bass note in turn ----------
  {
    const X = ST.realize, k = M.REAL_KEY;
    const bA = asm('fbline', root, { title: "数字低音", sub: "一条低音线及其数字标记：已知条件", sound: { play: M.REAL.map(c => c.bass + 'h').join(' '), bpm: 80 } });
    const tr = staff(bA, { at: [X - 10, 2.6, 0], s: 0.65, length: 31, clef: 'treble' });
    const bs = staff(bA, { at: [X - 10, -2.4, 0], s: 0.65, length: 31, clef: 'bass' });
    part(bA, cyl(0.035, 2.6 + 2.6, 8), { pal: 'ink', tone: 'lo', name: "大谱表", pos: [X - 10, 0.2 + 0.4, 0.02] });
    const kw = keySig(tr, bA, 3.4, k); keySig(bs, bA, 3.4, k);
    const xs = M.REAL.map((_, i) => 6 + kw + i * 3.9);
    const bSlots = xs.map(x => chordSlot(bA, bs, x, { key: k, name: "低音" }));
    const rA = asm('realization', root, { title: "配出的和声", sub: "由数字标记构建的上方声部：i、vii°6、i6、iv、V、i", sound: { play: M.REAL.map(c => chordPlay([c.bass, ...c.up], 'h')).join(' '), bpm: 80 } });
    const uSlots = xs.map(x => chordSlot(rA, tr, x, { key: k, name: "上方声部" }));
    const raised = n => T.parse(n).acc > T.parse(T.inKey(k, T.fromDia(dia(n)))).acc;   // raised above the key signature
    let at = { k: 0, u: 0 }, fade = 1;
    labels.push(...M.REAL.map((c, i) => mark(c.fig === '6+' ? '6<sup>+</sup>' : c.fig, () => bs.P(xs[i] + 0.6, -4.8, 0.2), "vec blue")),
      ...M.REAL.flatMap((c, i) => duo(() => i <= at.k && fade > 0.5 ? bs.P(xs[i] + 0.6, -9.0, 0.2) : null, () => rnText(c.num).replace(/(\d)$/, '<sup>$1</sup>'), () => i === at.k, "vec red", 'vec')),
      ...M.REAL.map((c, i) => live(() => i <= at.k && fade > 0.5 ? tr.P(xs[i] + 0.6, 14.5, 0.2) : null, () => c.sym, 'mark')),
      mark('figures', () => bs.P(1.8, -4.8, 0.2), 'tick'), mark("和弦谱", () => tr.P(1.8, 14.5, 0.2), 'tick'));
    ups.push(s => {
      at = M.realAt(s); const u = M.U(s, 'realize'); fade = 1 - smooth(0.95, 1, u);
      bSlots.forEach((sl, i) => sl.set([M.REAL[i].bass], [i === at.k ? 'red' : 'ink']));
      uSlots.forEach((sl, i) => sl.set(i <= at.k && fade > 0.5 ? M.REAL[i].up : null, M.REAL[i].up.map(n => raised(n) ? 'blue' : i === at.k ? 'red' : 'ink')));
    });
  }

  // ---------- 3.4 seventh-chord qualities on E: three thirds, five ways ----------
  {
    const X = ST.sevenths;
    const sClock = clockOf('sevenths');
    const tA = asm('seventh', root, { title: "所示的七和弦", sub: "根音之上的一个三和弦加一个七度",
      sound: { get play() { const c = M.SEVENTHS[M.seventhAt({ c: sClock(), reduced: red }).k]; return `${c.notes.map(n => n + 'q').join(' ')} ${chordPlay(c.notes)}`; } } });
    const st = staff(tA, { at: [X - 9, 2.2, -1], s: 0.8, length: 11, clef: 'treble' });
    const slot = chordSlot(tA, st, 7, { name: "七和弦" });
    const lA = asm('thirds7', root, { title: "它的三个三度", sub: "方块高度 = 半音数：红色为大三度（4），蓝色为小三度（3）" });
    const lad = ladder(lA, [X + 4.6, -2.4, 0], 3, "七和弦");
    const kA = asm('keysS', root, { title: "键盘", sub: "一个根音，上方三个音以半音移动" });
    const kb = keyboard(kA, { at: [X - 8.2, -1.8, 2.6], from: 'C4', to: 'F5', w: 0.8 });
    let at = { k: 0, u: 0 };
    labels.push(live(() => st.P(4.6, 14, 0.2), () => `${M.SEVENTHS[at.k].name} · <i>${M.SEV_ABBR[M.SEVENTHS[at.k].q]}</i>`, "vec red"),
      ...[0, 1, 2].map(i => live(() => V(X + 6.1, lad.tops[i] ?? 0, 0.4), () => M.SEVENTHS[at.k].thirds[i].name, `vec ${M.SEVENTHS[at.k].thirds[i].quality === 'M' ? 'red' : 'blue'}`)),
      live(() => V(X + 2.9, ((lad.tops[3] ?? 0) - 2.4) / 2, 0.4), () => `${M.SEVENTHS[at.k].seventh.name}`, 'tick'));
    ups.push(s => {
      at = M.seventhAt(s); const c = M.SEVENTHS[at.k], p = M.SEVENTHS[(at.k + M.SEVENTHS.length - 1) % M.SEVENTHS.length];
      slot.set(c.notes, c.notes.map(() => 'red'));
      lad.set(p.thirds, c.thirds, smooth(0, 0.12, at.u));
      kb.release(); c.notes.forEach((n, j) => kb.press(n, smooth(0, 0.1, at.u), j ? 'blue' : 'red'));
    });
  }

  // ---------- 3.4 the chordal seventh resolves down by step: V7 to I ----------
  {
    const X = ST.resolve;
    const vA = asm('v7', root, { title: "C 调中 V7 到 I", sub: "不协和的七音级进下行；导音级进上行",
      sound: { play: `${chordPlay([M.RES_FROM.bass, ...M.RES_FROM.up], 'h')} ${chordPlay([M.RES_TO.bass, ...M.RES_TO.up], 'h')}`, bpm: 60 } });
    const tr = staff(vA, { at: [X - 7, 2.6, 0], s: 0.7, length: 14, clef: 'treble' });
    const bs = staff(vA, { at: [X - 7, -2.6, 0], s: 0.7, length: 14, clef: 'bass' });
    part(vA, cyl(0.035, 2.6 + 2.8, 8), { pal: 'ink', tone: 'lo', name: "大谱表", pos: [X - 7, 0.4 + 0.4, 0.02] });
    const sA = asm('chordal7', root, { title: "和弦的七音", sub: `${sh(M.RES_SEVENTH)}：根音之上的七度，是向下解决的不协和音`, sound: { play: `${M.RES_SEVENTH}h ${T.transpose(M.RES_SEVENTH, '-m2')}h`, bpm: 60 } });
    const xN = 6;
    const up = movers(vA, tr, xN, 2, "上方声部"), sv = movers(sA, tr, xN, 1, "七音"), bm = movers(vA, bs, xN, 1, "低音");
    const others = M.RES_FROM.up.filter(n => n !== M.RES_SEVENTH), othersTo = others.map(n => M.RES_TO.up[M.RES_FROM.up.indexOf(n)]);
    const sTo = M.RES_TO.up[M.RES_FROM.up.indexOf(M.RES_SEVENTH)];
    const all = [...up.vs, ...sv.vs, ...bm.vs];
    let r = M.resAt({ c: 0 });
    labels.push(live(() => r.show > 0.5 ? tr.NP(xN + 2, M.RES_SEVENTH, 0.3).lerp(tr.NP(xN + 2, sTo, 0.3), r.t) : null, () => `<span style="color:${COLOR.red}">七音 ${sh(M.RES_SEVENTH)} → ${sh(sTo)}</span>`, 'board'),
      live(() => r.show > 0.5 ? tr.NP(xN + 2, M.RES_LT, 0.3).lerp(tr.NP(xN + 2, othersTo[others.indexOf(M.RES_LT)], 0.3), r.t) : null, () => `<span style="color:${COLOR.blue}">导音 ${sh(M.RES_LT)} → ${sh(othersTo[others.indexOf(M.RES_LT)])}</span>`, 'board'),
      live(() => bs.P(xN + 0.6, -4.5, 0.3), () => rnText(r.t < 0.5 ? M.RES_NUM[0] : M.RES_NUM[1]), "vec red"));
    ups.push(s => {
      r = M.resAt(s);
      up.set(others.map((n, i) => lerp(dia(n), dia(othersTo[i]), r.t)), null, others.map(n => n === M.RES_LT ? 'blue' : 'ink'));
      sv.set([lerp(dia(M.RES_SEVENTH), dia(sTo), r.t)], null, ['red']);
      bm.set([lerp(dia(M.RES_FROM.bass), dia(M.RES_TO.bass), r.t)], null, ['ink']);
      for (const v of all) { v.h.scale.setScalar(Math.max(r.show, 0.01)); v.h.visible = r.show > 0.01; v.led.forEach(m => { m.visible &&= v.h.visible; }); }
    });
  }

  return {
    labels,
    update(s) { now = s.c; red = s.reduced; for (const f of ups) f(s); sounds(E); },
  };
}
