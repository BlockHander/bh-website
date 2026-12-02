// The figure for art across cultures and time: one scene per idea along +x, the camera flying between them.
// The worked example is a paper model of the composition of Hokusai's Great Wave (a simplified cut-out, not a copy):
// the wave a blue cut-out with paper foam, three paper boats, a small paper Mount Fuji. The method is four paper
// boards; context is cards sorted into two trays; criteria are bars; history is a timeline of paper markers.
// Colour code: red is what the page is about (Fuji, the eye's path, the step or work in focus, a relevant card); blue
// is the wave itself (the print's own Prussian blue) and the ratings. Every motion runs on its scene's loop.
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { V, mark, live, slab, cut, block, place, paint, rod, setRod, ribbon, ends, smooth, lerp } from '../arts.js';
import * as M from './model.js';

export const ST = { steps: 0, wave: 40, path: 80, context: 120, judge: 160, time: 200 };

// the wave's outline (x, y), drawn once; the eye's path runs along its crest to Fuji
const WAVE = [[-7, 0], [-6.5, 1.5], [-5.5, 3.4], [-4, 5], [-2, 6.1], [0, 6.4], [1.8, 6], [3, 5], [3.4, 4], [3, 3.3], [2.3, 3.2], [1.9, 3.7], [1.2, 3.9],
  [0.6, 3.5], [0.4, 2.6], [0.8, 1.6], [1.6, 0.9], [2.6, 0.5], [4, 0.3], [6, 0.5], [7, 0]];
const FUJI = [2.4, 0, -0.9];
// the Great Wave as paper: returns the groups it built
function greatWave(asm, root, X, k) {
  const wv = asm(`wave${k}`, root, { title: "Sóng", sub: "một con sóng cao ngất, ngọn sóng vỡ thành những móng vuốt bọt trắng" });
  const wg = new THREE.Group(); wg.position.set(X, 0, 0); wv.add(wg);
  part(wg, cut(WAVE, 1.0), { pal: 'blue', tone: 'mid', name: "Con sóng lớn" });
  [[3.3, 4.3], [3.0, 5.1], [2.2, 5.8], [1.2, 6.25], [3.35, 3.6], [2.7, 3.2]].forEach(([x, y], i) => part(wg, new THREE.ConeGeometry(0.22, 0.7, 10).rotateZ(-1.2 - 0.25 * i), { pal: 'paper', tone: 'mid', name: "Bọt như móng vuốt", pos: [x, y, 0.4] }));
  part(wg, cut([[-7, 0], [-5, 1.1], [-3.4, 0.4], [-2.6, 1.4], [-1.2, 0.2], [-7, -0.2]], 0.6), { pal: 'blue', tone: 'lo', name: "Một con sóng nhỏ hơn ở phía trước", pos: [0, 0, 1.2] });
  const bt = asm(`boats${k}`, root, { title: `${M.BOATS} chiếc thuyền`, sub: "những chiếc thuyền chèo dài, người chèo cúi thấp" });
  const boats = [[-4.4, 2.6, 0.8, 0.55], [-1.4, 1.2, 0.9, 0.2], [4.6, 0.8, 0.7, -0.25]].map(([x, y, z, r]) => { const m = part(bt, box(3.2, 0.32, 0.6, 0.12), { pal: 'paper', tone: 'mid', name: "Một chiếc thuyền", pos: [X + x, y, z], rot: [0, 0, r] }); m.userData.home = null; return { m, x, y, r }; });
  const fu = asm(`fuji${k}`, root, { title: "Núi Phú Sĩ", sub: "chủ đề của cả loạt tranh, được vẽ nhỏ nhất trong tất cả" });
  part(fu, new THREE.ConeGeometry(1.5, 1.7, 32), { pal: 'red', tone: 'hi', name: "Núi Phú Sĩ", pos: [X + FUJI[0], FUJI[1] + 0.85, FUJI[2]] });
  part(fu, new THREE.ConeGeometry(0.5, 0.56, 24), { pal: 'paper', tone: 'hi', name: "Tuyết trên núi Phú Sĩ", pos: [X + FUJI[0], FUJI[1] + 1.43, FUJI[2] + 0.02] });
  slab(root, 16, 0.1, 6, [X, -0.06, 0], { pal: 'base', tone: 'faint', name: "Mặt đất" });
  return { wg, boats, at: (x, y, z = 0.6) => V(X + x, y, z) };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: four boards, the four steps; a marker climbs from describing to judging ----------
  {
    const X = ST.steps;
    const boards = M.STEPS.map(([k, q], i) => { const a = asm(`step_${k}`, root, { title: `${i + 1}. ${k[0].toUpperCase() + k.slice(1)}`, sub: q }); const m = part(a, box(4.4, 2.2, 0.25, 0.06), { pal: 'paper', tone: 'mid', name: `Bước ${i + 1}: ${k}` }); m.userData.home = null; m.position.set(X - 6 + i * 4, 1.4 + i * 1.8, 0); return { a, m }; });
    const marker = part(root, new THREE.SphereGeometry(0.35, 20, 14), { pal: 'ink', tone: 'hi', name: "Bạn" }); marker.userData.home = null;
    labels.push(...M.STEPS.map(([k, q], i) => mark(`${i + 1}. ${k}<br><i>${q}</i>`, () => V(X - 7.8 + i * 4, 1.4 + i * 1.8, 0.4), 'board')));
    ups.push(s => {
      const c = M.stepAt(s), p = boards[c.k].m.position, h = Math.sin(Math.PI * smooth(0, 0.3, c.u));
      boards.forEach((b, i) => { b.m.position.z = i === c.k ? 0.5 : 0; paint(b.a, i === c.k ? 'red' : 'paper'); });
      marker.position.set(p.x + 1.4, p.y + 1.45 + 0.8 * h, 0.2);
    });
  }

  // ---------- 4.1 describe: the paper Great Wave, one fact named at a time ----------
  {
    const X = ST.wave, W = greatWave(asm, root, X, 1);
    const spots = [[-1, 6.9], [-1.4, 2.0], [2.6, 1.5], [-4.6, 5.4], [5, 4.6]];
    let c = { k: 0, u: 0 };
    labels.push(live(() => W.at(...spots[c.k]), () => ends(c.u, 0.1) > 0.3 ? `${M.SEE[c.k][0]}` : '', "vec red"));
    ups.push(s => {
      c = M.seeAt(s); const u = M.U(s, 'wave');
      W.wg.scale.y = 1 + 0.03 * Math.sin(2 * Math.PI * 2 * u);
      W.boats.forEach((b, i) => { b.m.position.y = b.y + 0.15 * Math.sin(2 * Math.PI * (2 * u + i / 3)); b.m.rotation.z = b.r + 0.06 * Math.sin(2 * Math.PI * (2 * u + i / 3)); });
    });
  }

  // ---------- 4.2 analyze: the eye's path up the crest, around the claws, down to Fuji ----------
  {
    const X = ST.path, W = greatWave(asm, root, X, 2);
    const pa = asm('eyepath', root, { title: "Đường dẫn mắt", sub: "lên theo con sóng, vòng quanh ngọn sóng cuộn, xuống núi Phú Sĩ" });
    const P = [[-6.6, 1.6], [-5.2, 4], [-3, 5.9], [0, 6.8], [2.4, 6.2], [3.6, 4.6], [3.3, 3.2], [2.6, 2.6], [2.6, 1.4]].map(([x, y]) => W.at(x, y, 0.75));
    P.push(W.at(FUJI[0], 1.9, FUJI[2] + 0.6));
    const r = ribbon(pa, { n: M.PATH_N, r: 0.1, pal: 'red', name: "Đường dẫn mắt" });
    const frame = asm('frame', root, { title: "Khung bên trong bức tranh", sub: "khoảng trống dưới ngọn sóng cuộn, với núi Phú Sĩ ở trong đó" });
    const ring = ribbon(frame, { n: 40, r: 0.04, pal: 'ink', tone: 'lo', name: "Khoảng trống dưới ngọn sóng cuộn" });
    ring.set(Array.from({ length: 13 }, (_, i) => { const a = Math.PI * 2 * i / 12; return W.at(1.9 + 1.6 * Math.cos(a), 1.6 + 1.3 * Math.sin(a), 1.0); }));
    labels.push(mark("Phú Sĩ: nhỏ, nhưng được đóng khung", W.at(4.4, -0.8, 1.2), "vec red"));
    ups.push(s => {
      const g = M.pathAt(s), n = Math.max(2, Math.round(g * (P.length - 1)) + 1), f = g * (P.length - 1) - Math.floor(g * (P.length - 1));
      const pts = P.slice(0, n); if (n < P.length && n >= 2) pts[n - 1] = P[n - 2].clone().lerp(P[n - 1], Math.max(0.05, f));
      r.set(pts);
    });
  }

  // ---------- 4.3 interpret: facts about the work sorted into relevant and not relevant ----------
  {
    const X = ST.context, Y = 2;
    const tr = asm('trays', root, { title: "Hai khay", sub: "bối cảnh giúp giải thích tác phẩm, và bối cảnh không giúp được" });
    part(tr, box(7, 0.4, 3, 0.06), { pal: 'base', tone: 'lo', name: "Liên quan: giúp giải thích nó", pos: [X - 5, Y - 2, 0] });
    part(tr, box(7, 0.4, 3, 0.06), { pal: 'base', tone: 'lo', name: "Không liên quan", pos: [X + 5, Y - 2, 0] });
    const ca = asm('cards', root, { title: "Các sự việc về tác phẩm", sub: "mỗi sự việc được phân loại theo việc nó có giúp giải thích ý nghĩa hay không" });
    const cards = M.CONTEXT.map(([t], i) => { const m = part(ca, box(5.6, 1.1, 0.12, 0.04), { pal: 'paper', tone: 'mid', name: t }); m.userData.home = null; return m; });
    const stackY = i => Y + 4.4 + 0.15 * i;
    let c = { k: 0, u: 0 };
    labels.push(mark('relevant', V(X - 7.4, Y - 3.0, 1.6), 'board'), mark("không liên quan", V(X + 2.6, Y - 3.0, 1.6), 'board'),
      live(() => V(X - 6, Y + 7.4, 0), () => `“${M.CONTEXT[c.k][0]}”`, 'board'));
    ups.push(s => {
      c = M.contextAt(s); const done = c.k + smooth(0.25, 0.85, c.u), all = M.U(s, 'context');
      const reset = smooth(0.96, 1, all);
      cards.forEach((m, i) => {
        const rel = M.CONTEXT[i][1], dest = V(X + (rel ? -5 : 5), Y - 1.6 + 0.14 * (M.CONTEXT.slice(0, i).filter(x => x[1] === rel).length), 0);
        const t = Math.min(1, Math.max(0, done - i)) * (1 - reset), start = V(X, stackY(M.CONTEXT.length - 1 - i), 0);
        m.position.copy(start).lerp(dest, t); m.position.y += Math.sin(Math.PI * t) * 2.2; m.rotation.x = -Math.PI / 2 * t;
        paint(m, i === c.k && t < 1 && t > 0 ? (rel ? 'red' : 'ink') : 'paper');
      });
    });
  }

  // ---------- 4.4 judge: four criteria, rated out of 4 (one viewer's example) ----------
  {
    const X = ST.judge;
    const cr = asm('criteria', root, { title: "Tiêu chí", sub: "một tác phẩm thành công được đánh giá dựa trên điều gì" });
    const ra = asm('ratings', root, { title: "Điểm đánh giá của một người xem", sub: `một ví dụ, mỗi tiêu chí trên ${M.MAXR}` });
    M.CRITERIA.forEach((_, i) => part(cr, box(1.4, M.MAXR * 1.2, 0.6, 0.04), { pal: 'base', tone: 'faint', name: "Cái thang", pos: [X - 4.5 + i * 3, M.MAXR * 0.6, -0.4], mat: undefined }));
    const bars = M.CRITERIA.map(([n]) => block(ra, 'blue', `Rating: ${n}`, { tone: 'hi' }));
    labels.push(...M.CRITERIA.map(([n], i) => mark(n, V(X - 5.2 + i * 3, -0.7, 0.6), 'tick')),
      ...M.CRITERIA.map(([, v], i) => mark(`${v}`, V(X - 4.5 + i * 3, v * 1.2 + 0.6, 0.6), "vec blue")));
    ups.push(s => {
      const g = M.judgeAt(s) * (1 - smooth(0.92, 1, M.U(s, 'judge')));
      bars.forEach((b, i) => place(b, X - 4.5 + i * 3 - 0.5, X - 4.5 + i * 3 + 0.5, 0, Math.max(0.01, g * M.CRITERIA[i][1] * 1.2), -0.2, 0.3));
    });
  }

  // ---------- 4.5 across cultures and time: a timeline of works, one lit at a time ----------
  {
    const X = ST.time, W = 22, xOf = y => X - W / 2 + W * M.TIMELINE.findIndex(t => t[0] === y) / (M.TIMELINE.length - 1);   // in order, not to scale
    const ln = asm('timeline', root, { title: "Một dòng thời gian", sub: "các tác phẩm theo thứ tự, từ cũ nhất đến mới nhất (không theo tỉ lệ)" });
    part(ln, box(W + 1, 0.2, 0.6, 0.04), { pal: 'ink', tone: 'mid', name: "Thời gian", pos: [X, 0, 0] });
    const wk = asm('works', root, { title: "Các tác phẩm", sub: "từ nhiều nơi và nhiều thời đại" });
    const posts = M.TIMELINE.map(([y, n], i) => { const m = part(wk, box(0.7, 1, 0.7, 0.04), { pal: 'paper', tone: 'mid', name: n }); m.userData.home = null; m.position.set(xOf(y), 0, 0); return m; });
    let c = { k: 0, u: 0 };
    labels.push(...M.TIMELINE.map(([y, n, p, d], i) => mark(`${n}<br><i>${p}, ${d}</i>`, V(xOf(y), 3.4 + (i % 2) * 1.8, 0.4), 'mark')),
      mark('older', V(X - W / 2 - 0.4, -1, 0.4), 'tick'), mark('newer', V(X + W / 2 + 1.6, -1, 0.4), 'tick'));
    ups.push(s => {
      c = M.timeAt(s); const h = Math.sin(Math.PI * smooth(0, 0.5, c.u)) * 0.7 + 0.3;
      posts.forEach((m, i) => { const t = i === c.k ? 1 + 1.6 * h : 1; m.scale.y = t * 2; m.position.y = t; paint(m, i === c.k ? 'red' : 'paper'); });
    });
  }

  return { labels, update: (s, look) => { for (const fn of ups) fn(s, look); } };
}
