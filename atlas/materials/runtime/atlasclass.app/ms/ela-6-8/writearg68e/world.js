// The figure: one scene per idea, spread along +x, the camera flying between them page by page. An essay's parts are
// paper slabs and tiles; ideas move as small solids. Colour code: red is what the page is about (the claim, the part
// being written, the rebuttal, the transition just added, the formal version); blue is the second thing (the idea
// being narrowed, evidence, the counterclaim). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, arrow, setArrow, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { slab, tile, mover, mark, live, smooth, red, blue, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { funnel: 0, body: 30, counter: 60, transitions: 90, style: 120 };
const T1 = V(), T2 = V();

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 6.1: a topic narrowed, step by step, to a claim ----------
  {
    const X = ST.funnel, ws = [12, 9, 6, 13], ys = [3.6, 1.8, 0, -2.6];
    const sg = asm('topics', root, { title: "Daripada topik kepada dakwaan", sub: "setiap langkah lebih sempit daripada yang sebelumnya" });
    M.FUNNEL.slice(0, 3).forEach((t, i) => slab(sg, ws[i], 0.7, 2, [X, ys[i], 0], { pal: 'paper', name: t }));
    const cg = asm('claim', root, { title: "Tuntutan", sub: "boleh dihujahkan, khusus, dan disokong oleh satu sebab" });
    slab(cg, ws[3], 1.1, 2, [X, ys[3], 0], { pal: 'red', name: M.CLAIM });
    const ig = asm('idea', root, { title: "Idea penulis", sub: "menjadi lebih sempit semasa ia jatuh" });
    const ball = part(ig, new THREE.SphereGeometry(0.4, 24, 16), { pal: 'blue', tone: 'hi', name: "Idea itu" }); ball.userData.home = null;
    labels.push(...M.FUNNEL.map((t, i) => mark(ink(i === 3 ? `“${t}”` : t), () => V(X, ys[i], 1.2), 'mark')),
      ...M.TESTS.map((t, i) => mark(`bukan dakwaan: “${t.not}” (${t.why})`, () => V(X, -4.2 - 0.6 * i, 0.4), 'mark')));
    ups.push(s => {
      const f = M.funnelAt(M.U(s, 'funnel')), k = Math.min(3, Math.floor(f)), t = f - k;
      // the idea rests on each step, then drops to the next, shrinking as the steps narrow
      const y = (k < 3 ? ys[k] + (ys[k + 1] - ys[k]) * smooth(0.6, 1, t) : ys[3]) + 0.8;
      ball.position.set(X, y, 0); ball.scale.setScalar(1 - 0.12 * f);
    });
  }

  // ---------- 6.2 a body paragraph: point, evidence, explanation, each part lit as it is written ----------
  {
    const X = ST.body, ys = [2.4, 0.4, -1.6];
    const pg = asm('paragraph', root, { title: "Satu perenggan isi", sub: "isi, bukti, penerangan" });
    const plain = M.BODY.map((b, i) => tile(pg, 15, [X, ys[i], 0], { pal: i === 1 ? 'blue' : 'paper', name: `${b.part}: ${b.text}`, h: 1.4, d: 0.8 }));
    const wg = asm('writing', root, { title: "Bahagian yang sedang ditulis", sub: "masing-masing melakukan tugas yang berbeza" });
    const hot = mover(wg, 15.2, { pal: 'red', name: "Bahagian yang sedang ditulis", h: 1.5, d: 0.85 });
    const lg = asm('link', root, { title: "Pautan penerangan", sub: "ia mengaitkan semula bukti dengan isi" });
    const tie = rod(lg, { pal: 'ink', r: 0.06, name: "Pautan daripada bukti kepada isi" });
    let k = 0;
    labels.push(...M.BODY.map((b, i) => mark(ink(`<b>${b.part}</b>: ${b.text}`), () => V(X, ys[i], 0.9), 'mark')));
    ups.push(s => {
      const f = M.bodyAt(M.U(s, 'body')); k = Math.min(2, Math.floor(f));
      hot.position.set(X, ys[k], -0.05); hot.visible = f > 0.02;
      plain.forEach((m, i) => { m.visible = !(hot.visible && i === k); });
      const e = smooth(2.2, 2.8, f);
      setRod(tie, V(X - 8.2, ys[1], 0), V(X - 8.2, ys[1] + (ys[0] - ys[1]) * e + 0.01, 0)); tie.visible = e > 0.02;
    });
  }

  // ---------- 6.3 a counterclaim pushes against the claim; the rebuttal drives it back ----------
  {
    const X = ST.counter;
    const cg = asm('own', root, { title: "Dakwaan anda", sub: M.CLAIM });
    slab(cg, 4, 2.6, 2, [X - 5, 0, 0], { pal: 'paper', name: "Dakwaan anda" });
    const og = asm('counterclaim', root, { title: "Dakwaan balas", sub: "isi terkuat pihak lain" });
    const opp = mover(og, 4, { pal: 'blue', name: M.COUNTER, h: 2.6, d: 2 });
    const rg = asm('rebuttal', root, { title: "Sangkalan", sub: "jawapan anda kepada dakwaan balas" });
    const reb = arrow(rg, 'red', { r: 0.12, head: 0.7, headR: 0.32, name: M.REBUT });
    let p = 0, r = 0;
    labels.push(mark("dakwaan anda", () => V(X - 5, 1.9, 0.6), 'mark'), live(() => opp.position.clone().add(V(0, 1.9, 0.6)), () => blue('counterclaim'), 'mark'),
      mark(`“${M.COUNTER}”`, () => V(X, -2.6, 0.4), 'mark'), live(() => r > 0.2 ? V(X, -3.3, 0.4) : null, () => red(`“${M.REBUT}”`), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'counter'); p = M.push(u); r = smooth(0.4, 0.5, u) * (1 - smooth(0.72, 0.82, u));
      opp.position.set(X + 4.5 - 2.2 * p, 0, 0);
      setArrow(reb, T1.set(X - 2.8, 0, 1.4), T2.set(opp.position.x - 2.2 - (X - 2.8), 0, 0).add(V(0.01, 0, 0)), r);
    });
  }

  // ---------- 6.4 transitions: the essay's parts, joined one by one ----------
  {
    const X = ST.transitions, ys = i => 4 - 1.7 * i;
    const pg = asm('parts', root, { title: "Bahagian esei", sub: M.PARTS.join(', ') });
    M.PARTS.forEach((t, i) => tile(pg, 6.4, [X - 2.6, ys(i), 0], { pal: 'paper', name: t, h: 1.1, d: 0.6 }));
    const jg = asm('joins', root, { title: "Peralihan", sub: "perkataan yang menunjukkan bagaimana satu bahagian membawa kepada yang seterusnya" });
    const joins = M.JOINS.map(j => { const m = rod(jg, { pal: 'red', r: 0.12, name: `“${j}”` }); return m; });
    let f = 0;
    labels.push(...M.PARTS.map((t, i) => mark(t, () => V(X - 2.6, ys(i), 0.5), 'mark')),
      ...M.JOINS.map((j, i) => live(() => f > i + 0.5 ? V(X + 2.2, (ys(i) + ys(i + 1)) / 2, 0.3) : null, () => `${red(`“${j}”`)} ${M.JOIN_KIND[i]}`, 'mark')));
    ups.push(s => {
      f = M.joinAt(M.U(s, 'transitions'));
      joins.forEach((m, i) => { const g = smooth(i, i + 0.6, f); setRod(m, V(X + 1, ys(i) - 0.3, 0), V(X + 1, ys(i) - 0.3 - (1.7 - 0.6) * g - 0.001, 0)); m.visible = g > 0.02; });
    });
  }

  // ---------- 6.5 style: one idea on three steps, from casual to formal ----------
  {
    const X = ST.style, xs = i => X - 5 + 5 * i;
    const sg = asm('steps', root, { title: "Daripada tidak formal kepada formal", sub: "idea yang sama, dalam tiga cara" });
    M.STYLES.forEach((st, i) => slab(sg, 4.8, 0.5 + 1.8 * i, 2.4, [xs(i), -3.2 + (0.5 + 1.8 * i) / 2, 0], { pal: i === 2 ? 'blue' : 'paper', name: `${st.level}: ${st.text}` }));
    const bg = asm('version', root, { title: "Versi yang anda tulis", sub: "formal: tiada slanga, perkataan yang tepat, nada yang tenang" });
    const blk = part(bg, new THREE.BoxGeometry(1, 1, 1), { pal: 'red', tone: 'hi', name: "Ayat anda" }); blk.userData.home = null;
    let c = 0;
    labels.push(...M.STYLES.map((st, i) => mark(`<b>${st.level}</b>: “${st.text}”`, () => V(xs(i), -3.8 - 0.7 * i, 1.5), 'mark')));
    ups.push(s => {
      c = M.climb(M.U(s, 'style'));
      const i = Math.min(2, Math.floor(c)), t = c - i, x = xs(i) + 5 * smooth(0.3, 1, t), hop = Math.sin(Math.PI * smooth(0.3, 1, t));
      const top = j => -3.2 + 0.5 + 1.8 * j;
      blk.position.set(x, (i < 2 ? top(i) + (top(i + 1) - top(i)) * smooth(0.3, 1, t) : top(2)) + 0.5 + 1.2 * (i < 2 ? hop : 0), 0);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
