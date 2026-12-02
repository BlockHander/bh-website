// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The story is a leaf
// whose bars are its real lines; its details are tokens; people are pawns. Colour code: red is what the page is about
// (the theme and the details that carry it, the summary, the narrator, the secret the reader knows); blue is the second
// thing (a detail that does not carry the theme, what is cut, what a narrator can see, the character who does not know).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, V } from '../engine/parts.js';
import { leaf, pawn, slab, block, place, fader, setFade, mark, live, mover, arcAt, smooth, red, blue, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { theme: 0, develop: 30, summary: 60, pov: 90, irony: 120 };
const leafOf = (parent, lines, o) => leaf(parent, lines.map(l => l.length), { lineName: i => lines[i], ...o });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.1: the details rise from the story and stack into the theme ----------
  {
    const X = ST.theme;
    const tx = asm('story', root, { title: "“The Seed Jars”", sub: "keseluruhan cerita, baris demi baris" });
    const lf = leafOf(tx, M.STORY, { pos: [X - 4.5, -4.2, 0], width: 7.5, gap: 0.6 });
    const tg = asm('theme', root, { title: "Tema", sub: "mesej cerita tentang kehidupan, sebagai satu ayat" });
    slab(tg, 14, 1.3, 0.6, [X + 1, 5.2, 0], { pal: 'red', name: "Tema" });
    const dg = asm('details', root, { title: "Butiran", sub: "apa yang berlaku dan apa yang dikatakan" });
    const tok = M.DETAILS.map(d => mover(dg, 3.2, { pal: d.theme ? 'paper' : 'base', name: d.text, h: 0.6, d: 0.2 }));
    let u = 0;
    labels.push(...M.DETAILS.map((d, i) => live(() => tok[i].visible ? tok[i].position.clone().add(V(0, 0, 0.3)) : null, () => ink(d.theme && M.riseU(u, i) > 0.95 ? red(d.text) : d.text), 'mark')),
      mark(`“${M.THEME}”`, () => V(X + 1, 5.2, 0.5), 'mark'),
      live(() => V(X + 1, 6.4, 0), () => `topic: ${M.TOPIC}`, 'mark'));
    ups.push(s => {
      u = M.U(s, 'theme');
      M.DETAILS.forEach((d, i) => {
        const r = M.riseU(u, i), A = lf.at(d.line).add(V(1.4, 0, 0.4));
        const B = d.theme ? V(X - 4.1 + 3.4 * M.DETAILS.slice(0, i).filter(x => x.theme).length, 3.6, 0.3) : V(X + 7.2, 0.6, 0.3);
        arcAt(A, B, d.theme ? 1.2 : 0.4, 0.8, r, tok[i].position);
        tok[i].visible = r > 0.01; lf.mark(d.line, r > 0.01 && r < 0.99 ? (d.theme ? 'red' : 'blue') : 'paper');
      });
    });
  }

  // ---------- 2.2 the theme develops: beginning, middle and end each add to it ----------
  {
    const X = ST.develop, xs = [-6, 0, 6];
    const pg = asm('parts', root, { title: "Cerita dalam tiga bahagian", sub: "permulaan, pertengahan dan pengakhiran" });
    const leaves = M.PARTS.map((p, i) => leafOf(pg, p.lines.map(l => M.STORY[l]), { pos: [X + xs[i], -3.2, 0], width: 4.6, gap: 0.5, name: `${p.name}` }));
    const bg = asm('growth', root, { title: "Tema, berkembang", sub: "betapa sempurnanya cerita menyampaikan maksudnya (satu pembacaan)" });
    const bars = M.DEVELOP.map(d => block(bg, 'red', `Tema selepas ${d.part}`));
    let p = 0;
    labels.push(...M.DEVELOP.map((d, i) => mark(d.part, () => V(X + xs[i], -3.8, 0.4), 'mark')),
      ...M.DEVELOP.map((d, i) => live(() => p > i + 0.5 ? V(X + xs[i], -3.2 + leaves[i].height + 0.42 * d.level + 0.5, 0.6) : null, () => d.adds, 'mark')));
    ups.push(s => {
      p = M.developAt(M.U(s, 'develop'));
      M.DEVELOP.forEach((d, i) => { const g = smooth(i, i + 0.8, p), y0 = -3.2 + leaves[i].height; place(bars[i], X + xs[i] - 0.5, X + xs[i] + 0.5, y0, y0 + Math.max(0.42 * d.level * g, 0.01), -0.3, 0.3); bars[i].visible = g > 0.01; });
      leaves.forEach((lf, i) => [0, 1].forEach(k => lf.mark(k, p > i && p < i + 1 ? 'red' : 'paper')));
    });
  }

  // ---------- 2.3 an objective summary: key events go in; opinions and small details are cut ----------
  {
    const X = ST.summary;
    const sg = asm('sumtray', root, { title: "Ringkasan", sub: "peristiwa penting, mengikut turutan, dengan perkataan anda sendiri" });
    slab(sg, 6.4, 0.3, 2.2, [X + 3.8, -3.4, 0], { pal: 'red', name: "Ringkasan" });
    const cg = asm('cutbin', root, { title: "Potong", sub: "pendapat dan butiran kecil" });
    slab(cg, 6.4, 0.3, 2.2, [X - 3.8, -3.4, 0], { pal: 'blue', name: "Dibuang daripada ringkasan" });
    const ig = asm('items', root, { title: "Pernyataan tentang cerita", sub: "masing-masing disusun bergilir-gilir" });
    const tiles = M.SORT.map(d => mover(ig, 5.2, { pal: 'paper', name: d.text, h: 0.55, d: 0.2 }));
    let u = 0;
    const dest = i => { const d = M.SORT[i], k = M.SORT.slice(0, i).filter(x => x.keep === d.keep).length; return V(X + (d.keep ? 3.8 : -3.8), -3.0 + 0.62 * k, 0); };
    labels.push(...M.SORT.map((d, i) => live(() => tiles[i].visible ? tiles[i].position.clone().add(V(0, 0, 0.3)) : null, () => ink(d.text), 'mark')),
      mark('summary', () => V(X + 3.8, -4.2, 1.2), 'mark'), mark('cut', () => V(X - 3.8, -4.2, 1.2), 'mark'),
      live(() => V(X, 4.4, 0), () => { const d = M.SORT[M.sortAt(u)]; return d.keep ? red(d.why) : blue(d.why); }, 'mark'));
    ups.push(s => {
      u = M.U(s, 'summary');
      M.SORT.forEach((d, i) => { const r = M.sortU(u, i); tiles[i].visible = r > 0.01; arcAt(V(X, 3.2, 0.4), dest(i), 1.2, 1, r, tiles[i].position); });
    });
  }

  // ---------- 2.4 point of view: a narrator, and what its view takes in ----------
  {
    const X = ST.pov, C = V(X + 1.5, -2, 0), at = i => C.clone().add(V(-2.6 + 2.6 * i, 0, 0));
    const cg = asm('cast', root, { title: "Watak-watak", sub: M.CAST.join(', ') });
    const cast = M.CAST.map((c, i) => pawn(cg, { name: c, pos: at(i).toArray(), s: 2 }));
    const ng = asm('narrator', root, { title: "Pencerita", sub: "suara yang menceritakan cerita" });
    const nar = pawn(ng, { pal: 'red', name: "Pencerita", pos: [X - 7, 2, 0], s: 2, tone: 'hi' }); nar.userData.home = null;
    const vg = asm('view', root, { title: "Apa yang dapat dilihat oleh pencerita", sub: "fikiran siapa yang boleh dimasuki oleh penceritaan" });
    const cone = part(vg, new THREE.ConeGeometry(1, 1, 40, 1, true), { pal: 'blue', tone: 'lo', name: "Pandangan pencerita", mat: fader('blue', 0.18) });
    cone.userData.home = null;
    const minds = M.CAST.map((c, i) => { const m = part(vg, new THREE.SphereGeometry(0.35, 20, 14), { pal: 'blue', tone: 'hi', name: `Fikiran ${c}` }); m.userData.home = null; return m; });
    let k = 0;
    labels.push(...M.CAST.map((c, i) => mark(c, () => at(i).add(V(0, -0.6, 0.6)), 'mark')),
      live(() => V(X + 1.5, 5.4, 0), () => M.POVS[k].name, 'mark'), live(() => V(X + 1.5, 4.6, 0), () => M.POVS[k].who, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'pov'); k = M.povAt(u); const P = M.POVS[k], f = u * 3 - k, g = smooth(0.05, 0.3, f) * (1 - smooth(0.9, 0.99, f));
      // first person: the narrator is a character (stands in for Mr. Abara); third person: above and outside
      const N = k === 0 ? at(0).add(V(0, 0, 1.2)) : V(X - 6, 3.2, 0);
      nar.position.copy(N); cast[0].visible = k !== 0;
      const ends = P.sees.map(i => at(i).add(V(0, 1.1, 0))), mid = ends.reduce((a, b) => a.add(b), V()).multiplyScalar(1 / ends.length);
      const top = N.clone().add(V(0, 1.1 * 2, 0)), dir = mid.clone().sub(top), len = dir.length(), r = k === 2 ? 3.6 : 0.8;
      cone.position.copy(top).addScaledVector(dir, 0.5); cone.quaternion.setFromUnitVectors(V(0, -1, 0), dir.normalize()); cone.scale.set(r, len, r);
      setFade(cone, 0.2 * g);
      minds.forEach((m, i) => { m.visible = P.sees.includes(i) && g > 0.2; m.position.copy(at(i)).add(V(0, 1.75, 0)); });
    });
  }

  // ---------- 2.5 dramatic irony: the reader sees over the wall; the character does not ----------
  {
    const X = ST.irony;
    const wg = asm('wall', root, { title: "Apa yang tidak dapat dilihat oleh watak", sub: "dinding antara dia dengan kebenaran" });
    slab(wg, 0.4, 3.6, 6, [X, -0.4, 0], { pal: 'base', name: "Dinding" });
    const sg = asm('secret', root, { title: "Rahsia", sub: M.IRONY.secret });
    const box = part(sg, box3(), { pal: 'red', tone: 'hi', name: "Benih simpanan jiran" }); box.position.set(X + 3, -1.6, 0); box.userData.home = null;
    const cg = asm('character', root, { title: "Mr. Abara", sub: M.IRONY.thinks });
    pawn(cg, { pal: 'blue', name: "Mr. Abara", pos: [X - 3, -2.2, 0], s: 2.2 });
    const rg = asm('reader', root, { title: "Pembaca", sub: "melihat apa yang tidak dapat dilihat oleh watak" });
    pawn(rg, { name: "Pembaca", pos: [X - 1, 4.2, -3], s: 1.8 });
    let r = 0;
    labels.push(mark("pembaca", () => V(X - 1, 3.8, -2.4), 'mark'), mark("Mr. Abara", () => V(X - 3, -2.8, 0.6), 'mark'),
      live(() => r > 0.3 ? V(X + 3, 0.2, 0.6) : null, () => red(M.IRONY.secret), 'mark'),
      live(() => V(X - 3, 0.9, 0.6), () => r > 0.3 ? `dia berfikir: ${M.IRONY.thinks.replace('Mr. Abara thinks ', '')}` : '', 'mark'));
    ups.push(s => { r = M.revealU(M.U(s, 'irony')); box.scale.setScalar(Math.max(r, 0.01)); box.visible = r > 0.01; });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
const box3 = () => box(2.2, 1.6, 1.6, 0.1);
