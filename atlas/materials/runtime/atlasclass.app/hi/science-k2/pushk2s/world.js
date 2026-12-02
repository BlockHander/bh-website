// The figure: one scene per idea along +x, the camera flying between them page by page. A cart pushed away and pulled
// back, a ball started and stopped, a soft and a hard push side by side, a ball turned around by a wall, a ball bumping
// a block, and a ramp tested at three heights. Floors are marked in steps. Colour code: red is the push or pull the
// page is about (the arrow, the string, the goal line); blue a second push (the one that stops, the push back).
// Every number comes from model.js.
import * as THREE from 'three';
import { ball, block, ground, slab, stroke, setStroke, cart, arrow, setArrow, mark, live, lines, pop, V, COLOR } from '../k2s.js';
import { part, box } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, startstop: 40, strength: 80, direction: 120, bump: 160, ramp: 200 };
const R = 0.35;                                   // every ball's radius

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const S = M.STEP, X = V(1, 0, 0);
  // a floor from x0 marked every step from 0 to n, its top at y
  const floor = (parent, x0, n, y = 0, name = "फ़र्श") => {
    ground(parent, x0 - 1.4, x0 + n * S + 1.4, { y, d: 2.4, name });
    const seg = []; for (let k = 0; k <= n; k++) seg.push(x0 + k * S, y + 0.004, 1.2, x0 + k * S, y + 0.004, 0.75);
    lines(parent, seg, COLOR.axis);
    for (let k = 0; k <= n; k += 1) labels.push({ cls: 'tick k2', html: String(k), at: () => V(x0 + k * S, y - 0.3, 1.2) });
  };

  // ---------- opener: you push the cart away, then pull it back with a string ----------
  {
    const ox = ST.open, x0 = ox - 3;
    floor(root, x0, M.AWAY0 + 1);
    const yg = asm('you0', root, { title: "आप", sub: "धक्का और खिंचाव लगाने वाला" });
    part(yg, box(0.5, 2.4, 0.5, 0.06), { pal: 'dark', tone: 'mid', name: "आप", pos: [x0 - 2.0, 1.2, 0] });
    labels.push(mark('you', V(x0 - 2.0, 2.8, 0)));
    const cg = asm('cart0', root, { title: "एक गाड़ी", sub: "वह तभी हिलती है जब कोई उसे धकेले या खींचे" });
    const c = cart(cg, { w: 1.8 }); c.children.forEach(m => { m.userData.home = null; });
    const fg = asm('force0', root, { title: "पहले धक्का, फिर खिंचाव", sub: "धक्का उसे तुमसे दूर ले जाता है, खिंचाव उसे तुम्हारी ओर लाता है" });
    const a = arrow(fg, 'red', { r: 0.06, head: 0.36, headR: 0.18, name: "धक्का या खिंचाव" });
    const str = stroke(fg, { r: 0.025, pal: 'red', tone: 'hi', name: "डोरी" });
    labels.push(live(() => V(ox + 0.4, 3.4, 0), () => ({ push: "धक्का: तुमसे दूर", pull: "खिंचाव: तुम्हारी ओर", still: 'still' })[M.phase0(now)], 'num'));
    ups.push(t => {
      const x = x0 + 0.9 + M.cart0(t) * S, ph = M.phase0(t);
      c.position.set(x, 0, 0); c.roll(M.cart0(t) * S);
      if (ph === 'push') setArrow(a, V(x - 0.9 - 1.6, 0.95, 0.6), V(1.5, 0, 0)); else if (ph === 'pull') setArrow(a, V(x - 0.95, 0.95, 0.6), V(-1.5, 0, 0)); else a.visible = false;
      str.visible = ph === 'pull'; if (str.visible) setStroke(str, V(x0 - 1.75, 0.95, 0), V(x - 0.9, 0.95, 0));
    });
  }

  // ---------- 1.1 a push starts the ball; a push the other way stops it ----------
  {
    const ox = ST.startstop, x0 = ox - 2.6;
    floor(root, x0, M.STOP1 + 2);
    const bg = asm('ball1', root, { title: "एक गेंद", sub: "धक्का लगने तक रुकी रहती है; फिर धक्का लगने तक लुढ़कती रहती है" });
    const b = ball(bg, R, { pal: 'paper', name: "गेंद" });
    const pg = asm('push1', root, { title: "वह धक्का जो उसे शुरू करता है", sub: "गेंद जिस ओर जाती है उसी ओर" });
    const a = arrow(pg, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: "शुरू करने वाला धक्का" });
    const sg = asm('stop1', root, { title: "वह धक्का जो उसे रोकता है", sub: "गेंद के लुढ़कने की दिशा के उलटा" });
    const s = arrow(sg, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "रोकने वाला धक्का" });
    labels.push(live(() => V(ox + 0.2, 2.4, 0), () => M.moving1(now) ? 'rolling' : 'still', 'num'));
    ups.push(t => {
      const x = x0 + M.ball1(t) * S; b.position.set(x, R, 0); b.rotation.z = -M.ball1(t) * S / R;
      const k = M.start1(t) * (1 - M.smooth(0.16, 0.22, M.U(t))); if (k > 0.05) setArrow(a, V(x - R - 1.3, R, 0.5), V(1.2 * k, 0, 0)); else a.visible = false;
      const q = M.stop1(t); if (q > 0.05) setArrow(s, V(x + R + 1.3, R, 0.5), V(-1.2 * q, 0, 0)); else s.visible = false;
    });
  }

  // ---------- 1.2 a soft push and a hard push: the hard one rolls farther ----------
  {
    const ox = ST.strength, x0 = ox - 3.4, n = M.HARD2 + 1, yS = 2.2, yH = -0.6;
    floor(root, x0, n, yS, "ऊपर की मंज़िल"); floor(root, x0, n, yH, "नीचे की मंज़िल");
    const lane = (key, y, steps, len, title, sub) => {
      const g = asm(key, root, { title, sub });
      const b = ball(g, R, { pal: key === 'hard2' ? 'red' : 'paper', name: `${title}, गेंद` });
      const a = arrow(g, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: title });
      ups.push(t => {
        const d = steps * M.roll2(t) * S; b.position.set(x0 + d, y + R, 0); b.rotation.z = -d / R;
        const k = M.kick2(t); if (k > 0.05) setArrow(a, V(x0 - R - 0.2 - len, y + R, 0.5), V(len * k, 0, 0)); else a.visible = false;
      });
      labels.push(mark(title.toLowerCase(), V(x0 - 2.2, y + 1.1, 0)));
      labels.push(live(() => V(x0 + steps * S, y + 1.1, 0), () => M.roll2(now) > 0.97 ? `${steps} steps` : '', "num sm"));
    };
    lane('soft2', yS, M.SOFT2, 0.6, "हल्का धक्का", `गेंद ${M.SOFT2} क़दम लुढ़कती है`);
    lane('hard2', yH, M.HARD2, 1.6, "ज़ोरदार धक्का", `गेंद ${M.HARD2} क़दम लुढ़कती है`);
  }

  // ---------- 1.3 the ball rolls to a wall, the wall pushes it back the other way ----------
  {
    const ox = ST.direction, x0 = ox - 2.8, xw = x0 + M.WALL3 * S + R + 0.15;
    floor(root, x0, M.WALL3);
    const bg = asm('ball3', root, { title: "एक लुढ़कती गेंद", sub: "वही गेंद पहले जाती है, फिर लौट आती है" });
    const b = ball(bg, R, { pal: 'paper', name: "गेंद" });
    const v = arrow(bg, 'blue', { r: 0.04, head: 0.26, headR: 0.12, name: "वह किस ओर लुढ़कती है" });
    const wg = asm('wall3', root, { title: "एक दीवार", sub: "वह गेंद को वापस धकेलती है और उसे मोड़ देती है" });
    part(wg, box(0.3, 2.0, 2.2, 0.04), { pal: 'dark', tone: 'mid', name: "दीवार", pos: [xw + 0.15, 1.0, 0] });
    const p = arrow(wg, 'red', { r: 0.06, head: 0.34, headR: 0.17, name: "दीवार का धक्का" });
    labels.push(live(() => V(ox + 0.2, 2.8, 0), () => M.goingOut3(now) ? "दीवार की ओर लुढ़कती हुई" : "वापस लुढ़कती हुई", 'num'));
    ups.push(t => {
      const d = M.ball3(t) * S, x = x0 + d; b.position.set(x, R, 0); b.rotation.z = -d / R;
      setArrow(v, V(x, R * 2 + 0.35, 0), V(M.goingOut3(t) ? 1 : -1, 0, 0));
      const k = M.hit3(t); if (k > 0.05) setArrow(p, V(xw - 0.05, R + 0.2, 0.5), V(-1.3 * k, 0, 0)); else p.visible = false;
    });
  }

  // ---------- 1.4 a rolling ball bumps a block: they push on each other ----------
  {
    const ox = ST.bump, x0 = ox - 3.4, bw = 1.0;
    floor(root, x0, M.GAP4 + M.SLIDE4 + 1);
    const bg = asm('ball4', root, { title: "एक लुढ़कती गेंद", sub: "गुटके से टकराकर वह रुक जाती है" });
    const b = ball(bg, R, { pal: 'paper', name: "गेंद" });
    const back = arrow(bg, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "गुटका गेंद को धकेलता है" });
    const kg = asm('block4', root, { title: "एक गुटका", sub: `वह रुका हुआ था; टक्कर उसे ${M.SLIDE4} क़दम धकेलती है` });
    const k = block(kg, [bw, bw, bw], { pal: 'red', name: "गुटका", moving: true });
    const fwd = arrow(kg, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: "गेंद गुटके को धकेलती है" });
    const xb = x0 + M.GAP4 * S + R + bw / 2;
    labels.push(live(() => V(ox + 0.4, 2.6, 0), () => M.U(now) < M.HIT4 ? "गेंद लुढ़कती है" : M.U(now) < 0.88 ? "टक्कर! गुटका हिलता है" : '', 'num'));
    ups.push(t => {
      const d = M.ball4(t) * S; b.position.set(x0 + d, R, 0); b.rotation.z = -d / R;
      const xk = xb + M.block4(t) * S; k.position.set(xk, bw / 2, 0);
      const q = M.bump4(t);
      if (q > 0.05) { setArrow(fwd, V(xk - bw / 2, bw + 0.6, 0.5), V(1.3 * q, 0, 0)); setArrow(back, V(x0 + d, bw + 0.6, 0.5), V(-1.3 * q, 0, 0)); } else fwd.visible = back.visible = false;
    });
  }

  // ---------- 1.5 testing a design: ramps of 1, 2 and 3 blocks; which one gets the ball past the goal? ----------
  {
    const ox = ST.ramp, foot = ox - 3.6, L = 2.6, BH = 0.55, n = M.dist5(3) + 1;
    floor(root, foot, n);
    const rg = asm('ramp5', root, { title: "आनत तल", sub: `${M.HEIGHTS5.join(', ')} ब्लॉक ऊँची, एक बार में एक परीक्षण` });
    const wedge = slab(rg, [[-L, 0], [0, 0], [-L, 1]], { depth: 1.2, pal: 'paper', name: "ढलान", z: -0.6 }); wedge.userData.home = null; wedge.position.x = foot;
    const blocks = M.HEIGHTS5.map((_, i) => block(rg, [0.7, BH * 0.96, 1.2], { pal: 'base', name: `ब्लॉक ${i + 1}`, pos: [foot - L - 0.35, BH * (i + 0.5), 0], moving: true }));
    const bg = asm('ball5', root, { title: "गेंद", sub: "हर बार ढलान के ऊपर से छोड़ो" });
    const b = ball(bg, R, { pal: 'paper', name: "गेंद" });
    const gg = asm('goal5', root, { title: "लक्ष्य-रेखा", sub: `ढलान के नीचे से ${M.GOAL5} क़दम` });
    const goal = part(gg, box(0.1, 0.03, 2.4, 0.01), { pal: 'red', tone: 'hi', name: "लक्ष्य-रेखा", pos: [foot + M.GOAL5 * S, 0.02, 0] });
    labels.push(mark('goal', goal.position.clone().add(V(0, 1.5, 0)), "num red"));
    const flags = M.HEIGHTS5.map(h => { const m = ball(bg, R * 0.5, { pal: 'blue', name: `${h} ब्लॉक वाली ढलान की गेंद जहाँ रुकी` }); m.position.set(foot + M.dist5(h) * S, R * 0.5, 0.6); return m; });
    labels.push(live(() => V(ox + 0.6, 3.6, 0), () => { const h = M.HEIGHTS5[M.trial5(now)], r = M.roll5(now) > 0.97; return `${h} ब्लॉक${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''} ऊँची${r ? `: ${M.dist5(h)} क़दम, ${M.reaches5(h) ? "लक्ष्य के पार" : "लक्ष्य से पहले"}` : ''}`; }, 'num'));
    const top = V(), tmp = V();
    ups.push(t => {
      const i = M.trial5(t), h = M.HEIGHTS5[i], H = h * BH;
      wedge.scale.y = H; blocks.forEach((m, j) => { m.visible = j < h; });
      top.set(foot - L + 0.25, H * (1 - 0.25 / L) + R * 1.1, 0);
      const dn = M.down5(t), r = M.roll5(t);
      if (r <= 0.001) tmp.lerpVectors(top, V(foot, R, 0), dn); else tmp.set(foot + r * M.dist5(h) * S, R, 0);
      b.position.copy(tmp); b.rotation.z = -(tmp.x - top.x) / R;
      flags.forEach((m, j) => pop(m, j < i || (j === i && r > 0.97) ? 1 : 0, R * 0.5));
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
