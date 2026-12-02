// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A story's events are
// paper blocks standing on graph paper as tall as their tension; people are pawns; ideas are tiles. Colour code: red
// is Nadia, the main character, and what the page is about (the climax, the line of dialogue doing its work); blue is
// what presses on her or moves through the story (the reader's place, the forces of a conflict). Every moving thing
// runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, arrow, setArrow, V } from '../engine/parts.js';
import { graphBoard, curve, dot } from '../kit.js';
import { pawn, slab, block, place, leaf, fader, setFade, mark, live, link, tile, smooth, red, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { arc: 0, conflict: 30, interact: 60, change: 90, dialogue: 120 };
const T1 = V(), T2 = V();

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 1.1: the plot arc, events standing as tall as their tension ----------
  {
    const X = ST.arc, ux = 1.3, uy = 0.62;
    const gb = asm('board', root, { title: "Đường cong cốt truyện", sub: "độ căng thẳng (một cách đọc) xuyên suốt câu chuyện" });
    const B = graphBoard(gb, { at: [X - 6.5, -3, 0], x: [0, 10], y: [0, 10], unit: [ux, uy], grid: [1, 2] });
    curve(B, gb, M.tension, 0, 10, { name: "Đường cong căng thẳng", r: 0.04 });
    const eg = asm('events', root, { title: "Các sự kiện", sub: "theo thứ tự câu chuyện kể" });
    const cg = asm('climax', root, { title: "Cao trào", sub: "bước ngoặt, nơi độ căng thẳng lên đến đỉnh" });
    const blocks = M.EVENTS.map((e, i) => block(i === M.CLIMAX ? cg : eg, i === M.CLIMAX ? 'red' : 'paper', `${e.part}: ${e.what}`, { tone: 'mid' }));
    const rg = asm('reader', root, { title: "Người đọc", sub: "nơi việc đọc đã đến" });
    const me = dot(rg, { r: 0.22, pal: 'blue', name: "Vị trí của người đọc" }); me.userData.home = null;
    let x = 0;
    labels.push(mark("vị trí trong câu chuyện →", () => B.P(10, 0).add(V(-1.2, -0.55, 0)), 'axis'), mark('tension', () => B.P(0, 10).add(V(0.2, 0.35, 0)), 'axis'),
      ...M.EVENTS.map((e, i) => live(() => x >= e.x - 0.05 ? B.P(e.x, e.t).add(V(0, 0.55, 0.2)) : null, () => i === M.CLIMAX ? red(e.part) : e.part, 'mark')));
    ups.push(s => {
      x = M.readAt(M.U(s, 'arc'));
      M.EVENTS.forEach((e, i) => place(blocks[i], B.P(e.x, 0).x - 0.26, B.P(e.x, 0).x + 0.26, B.P(0, 0).y, B.P(0, 0).y + e.t * uy, -0.3, 0.3));
      me.position.copy(B.P(x, M.tension(x), 0.4));
    });
  }

  // ---------- 1.2 conflict: four kinds of force press on Nadia, one at a time ----------
  {
    const X = ST.conflict, C = V(X, 0, 0);
    const ng = asm('nadia', root, { title: "Nadia", sub: "nhân vật chính: các xung đột đè lên cô" });
    pawn(ng, { pal: 'red', name: "Nadia", pos: [X, -1, 0], s: 2.4, tone: 'hi' });
    const cc = asm('cc', root, { title: "Theo", sub: "nhân vật với nhân vật: một người khác" });
    pawn(cc, { name: "Theo", pos: [X - 5.5, -1, 0], s: 2.2 });
    const cs = asm('cs', root, { title: "Sự nghi ngờ của cô", sub: "nhân vật với chính mình: cuộc đấu tranh bên trong cô" });
    const ghost = [part(cs, new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), { pal: 'red', tone: 'lo', name: "Sự nghi ngờ của cô", pos: [X, -1 + 0.22 * 3.4, -2.2], mat: fader('red', 0.25) }),
      part(cs, new THREE.SphereGeometry(0.13, 16, 12), { pal: 'red', tone: 'lo', name: "Sự nghi ngờ của cô", pos: [X, -1 + 0.56 * 3.4, -2.2], mat: fader('red', 0.25) })];
    ghost.forEach(m => m.scale.setScalar(3.4));
    const cn = asm('cn', root, { title: "Gió", sub: "nhân vật với thiên nhiên: một lực của thế giới tự nhiên" });
    const gusts = [0, 1, 2].map(k => { const a = arrow(cn, 'blue', { r: 0.06, head: 0.5, headR: 0.2, name: "Một cơn gió giật" }); a.userData.k = k; return a; });
    const cy = asm('cy', root, { title: "Quy định của lễ hội", sub: "nhân vật với xã hội: một luật lệ, tập quán hoặc nhóm người" });
    slab(cy, 6, 2.2, 0.3, [X, 0.1, -5], { pal: 'base', name: "Quy định: trẻ dưới 14 tuổi chỉ được thả diều ở sân nhỏ" });
    for (let k = 0; k < 5; k++) pawn(cy, { name: "Đám đông lễ hội", pos: [X - 2.4 + 1.2 * k, 1.2, -5.6], s: 1.3, tone: 'lo' });
    const force = arrow(root, 'blue', { r: 0.07, head: 0.55, headR: 0.22, name: "Sức mạnh của xung đột" });
    const FROM = [V(X - 4.6, 0.3, 0), V(X, 1.1, -1.6), V(X + 4.6, 0.6, 0), V(X, 0.6, -4.4)];
    let k = 0, p = 0;
    labels.push(mark("Nadia", () => V(X, -1.6, 0.6)), live(() => V(X, 3.6, 0), () => p > 0.3 ? M.CONFLICTS[k].kind : '', 'mark'),
      live(() => V(X, -2.4, 0.6), () => p > 0.3 ? M.CONFLICTS[k].what : '', 'mark'));
    ups.push(s => {
      const u = M.U(s, 'conflict'); k = M.conflictAt(u); p = M.push(u);
      setFade(ghost[0], k === 1 ? 0.15 + 0.5 * p : 0.12); setFade(ghost[1], k === 1 ? 0.15 + 0.5 * p : 0.12);
      gusts.forEach(a => { const y = 1.8 - 0.9 * a.userData.k, run = (u * 8 + a.userData.k / 3) % 1; setArrow(a, T1.set(X + 9 - 3 * run, y, 0), T2.set(-1.6, 0, 0), k === 2 ? 1 : 0.4); });
      const A = FROM[k], to = T2.subVectors(C.clone().add(V(0, 0.4, 0)), A).multiplyScalar(0.72 * p);
      setArrow(force, A, to, p);
    });
  }

  // ---------- 1.3 setting, character and plot: each shapes the others ----------
  {
    const X = ST.interact, AT = { setting: V(X - 5, -2.2, 0), character: V(X, 3, 0), plot: V(X + 5, -2.2, 0) };
    const els = asm('elements', root, { title: "Các yếu tố của truyện", sub: "bối cảnh, nhân vật và cốt truyện" });
    slab(els, 4.2, 1.6, 1.2, AT.setting.toArray(), { pal: 'base', name: "Bối cảnh: một ngọn đồi lộng gió phía trên hồ" });
    slab(els, 4.2, 1.6, 1.2, AT.plot.toArray(), { pal: 'base', name: "Cốt truyện: con diều lao xuống, rồi bay lên" });
    const cg = asm('who', root, { title: "Nadia", sub: "nhân vật chịu áp lực từ bối cảnh và cốt truyện" });
    slab(cg, 4.2, 1.6, 1.2, AT.character.toArray(), { pal: 'red', name: "Nhân vật: Nadia" });
    const lg = asm('links', root, { title: "Chúng tác động lẫn nhau như thế nào", sub: "một yếu tố gây ra sự thay đổi ở yếu tố khác" });
    const ln = link(lg, "Một yếu tố định hình yếu tố khác như thế nào", { pal: 'blue', r: 0.07 });
    let k = 0, g = 0;
    labels.push(...Object.entries(M.ELEMENTS).map(([key, v]) => mark(`<b>${key}</b><br>${v}`, () => AT[key].clone().add(V(0, -1.45, 0.7)), 'mark')),
      live(() => g > 0.2 ? V(X, -0.4, 1.2) : null, () => M.LINKS[k].how, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'interact'); k = M.linkAt(u); const f = u * 3 - k; g = smooth(0.1, 0.5, f) * (1 - smooth(0.88, 0.99, f));
      const L = M.LINKS[k];
      ln.set(AT[L.from].clone().add(V(0, 0.9, 0.7)), AT[L.to].clone().add(V(0, 0.9, 0.7)), 1.6, 1.4, g);
    });
  }

  // ---------- 1.4 dynamic and static: two characters' confidence through the story ----------
  {
    const X = ST.change, x0 = X - 7, x1 = X + 7, n = M.EVENTS.length, xs = i => x0 + (x1 - x0) * i / (n - 1);
    const YN = -3.4, YO = 1.0, H = 0.3;   // the two rails (Nadia below, Mrs. Ortiz above); world height per point of the trait
    const tl = asm('timeline', root, { title: "Câu chuyện, từ đầu đến cuối", sub: "mỗi sự kiện một điểm dừng" });
    for (const y of [YN, YO]) {
      slab(tl, x1 - x0 + 1.2, 0.18, 0.8, [X, y - 0.1, 0], { pal: 'base', tone: 'lo', name: "Câu chuyện" });
      for (let i = 0; i < n; i++) slab(tl, 0.12, 0.4, 0.82, [xs(i), y + 0.1, 0], { pal: 'dark', tone: 'lo', name: M.EVENTS[i].what });
    }
    const ng = asm('nadia2', root, { title: "Nadia: một nhân vật thay đổi", sub: "cô thay đổi trong suốt câu chuyện" });
    const nP = pawn(ng, { pal: 'red', name: "Nadia", pos: [x0, YN, 0.6], s: 1.6, tone: 'hi' }); nP.userData.home = null;
    const nBar = block(ng, 'red', "Sự tự tin của Nadia");
    const og = asm('ortiz', root, { title: "Cô Ortiz: một nhân vật không đổi", sub: "vị giám khảo nghiêm khắc, trước sau như một" });
    const oP = pawn(og, { name: "Cô Ortiz", pos: [x0, YO, 0.6], s: 1.6 }); oP.userData.home = null;
    const oBar = block(og, 'paper', "Sự nghiêm khắc của cô Ortiz");
    let p = 0;
    labels.push(live(() => nP.position.clone().add(V(0.75, H * M.level(M.NADIA, p) + 0.4, 0)), () => `confidence ${M.level(M.NADIA, p).toFixed(1)}`, 'mark'),
      live(() => oP.position.clone().add(V(0.75, H * M.level(M.ORTIZ, p) + 0.4, 0)), () => `strictness ${M.level(M.ORTIZ, p).toFixed(1)}`, 'mark'),
      mark("Nadia: thay đổi", () => V(x0 - 2.6, YN + 0.4, 0), 'mark'), mark("Cô Ortiz: không đổi", () => V(x0 - 2.8, YO + 0.4, 0), 'mark'),
      mark('start', () => V(x0, YN - 0.8, 0.6), 'mark'), mark('end', () => V(x1, YN - 0.8, 0.6), 'mark'));
    ups.push(s => {
      p = M.changeAt(M.U(s, 'change'));
      const x = x0 + (x1 - x0) * p / (n - 1);
      nP.position.set(x, YN, 0.6); oP.position.set(x, YO, 0.6);
      const hn = H * M.level(M.NADIA, p), ho = H * M.level(M.ORTIZ, p);
      place(nBar, x + 0.55, x + 0.95, YN, YN + hn, 0.4, 0.8); place(oBar, x + 0.55, x + 0.95, YO, YO + ho, 0.4, 0.8);
    });
  }

  // ---------- 1.5 lines of dialogue at work: each marked line does one job ----------
  {
    const X = ST.dialogue;
    const tx = asm('passage', root, { title: "“The Kite”", sub: "cú lao xuống, trong đối thoại" });
    const lf = leaf(tx, M.DIALOGUE.map(l => l.length), { pos: [X - 5.5, -2.4, 0], width: 7, gap: 0.62, lineName: i => M.DIALOGUE[i] });
    const rg = asm('roles', root, { title: "Đối thoại có thể làm gì", sub: "thúc đẩy hành động, bộc lộ nhân vật, dẫn đến một quyết định" });
    const R = M.ROLES.map((r, i) => { const at = V(X + 5.4, 2.4 - 2.2 * i, 0); tile(rg, 4.4, at.toArray(), { pal: 'base', name: r.role, h: 1.2, d: 0.6 }); return at; });
    const ln = link(rg, "Dòng này làm gì", { pal: 'red', r: 0.06 });
    let k = 0, g = 0;
    labels.push(...M.ROLES.map((r, i) => live(() => R[i].clone().add(V(0, 0, 0.5)), () => ink(i === k && g > 0.5 ? red(r.role) : r.role), 'mark')),
      live(() => g > 0.4 ? V(X + 0.5, -4.2, 0.4) : null, () => M.ROLES[k].why, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'dialogue'); k = M.roleAt(u); const f = u * 3 - k; g = smooth(0.08, 0.5, f) * (1 - smooth(0.88, 0.99, f));
      M.DIALOGUE.forEach((_, i) => lf.mark(i, i === M.ROLES[k].line && g > 0.05 ? 'red' : 'paper'));
      ln.set(lf.at(M.ROLES[k].line), R[k].clone().add(V(-2.3, 0, 0.3)), 1.2, 1.2, g);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
