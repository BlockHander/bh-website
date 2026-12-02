// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a
// flowering plant with its roots, an animal body with its organs, a lamp, an apple and an eye, and a child catching a ball.
// Colour code: red for what the page is about (the flower, the beating heart, the light that reaches the eye, the
// message along the nerves); blue for water and air (the water climbing the stem, the breathing lungs, the iris).
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import '../engine/colors.js';   // sets PALETTE.glow for the lit bulb
import { V, mark, mover, ends, pawn, ground, ball, ghost, tube, path } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { plant: 0, body: 30, see: 60, react: 90 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const leaf = new THREE.SphereGeometry(1, 20, 10);

  // ---------- opener and 6.1: a plant, from roots to flower ----------
  {
    const x0 = ST.plant, H = 4.2;
    const sl = asm('soil1', root, { title: "土壤", sub: "留住水分和植物的根" });
    ground(sl, x0, 10, 4, { name: "地面" });
    part(sl, box(10, 2.4, 4, 0.02), { pal: 'base', tone: 'faint', pos: [x0, -1.4, 0], name: "土壤", mat: ghost('base', 0.35) });
    const rt = asm('roots1', root, { title: "根", sub: "吸收水分,並把植物固定在土裡" });
    const rootPaths = [[V(0, 0, 0), V(-0.5, -0.8, 0.2), V(-1.4, -1.6, 0.3), V(-1.9, -2.3, 0)], [V(0, 0, 0), V(0.1, -1.0, -0.1), V(0, -2.0, 0.1), V(0.2, -2.5, 0)],
      [V(0, 0, 0), V(0.6, -0.7, -0.2), V(1.4, -1.4, -0.1), V(1.8, -2.1, 0.2)]].map(ps => ps.map(p => p.add(V(x0, 0, 0))));
    rootPaths.forEach(ps => tube(rt, ps, { r: 0.05, pal: 'dark', tone: 'mid', name: "根" }));
    const sm = asm('stem1', root, { title: "莖", sub: "把水往上送,並把葉子托向陽光" });
    part(sm, cyl(0.1, H, 16), { pal: 'paper', tone: 'mid', pos: [x0, H / 2, 0], name: "莖" });
    const th = asm('thorns1', root, { title: "刺", sub: "尖尖的刺,讓動物不去吃莖" });
    for (let i = 0; i < 6; i++) { const y = 0.6 + 0.5 * i, a = i * 2.2; part(th, new THREE.ConeGeometry(0.06, 0.3, 8), { pal: 'ink', tone: 'mid', pos: [x0 + 0.18 * Math.cos(a), y, 0.18 * Math.sin(a)], rot: [Math.sin(a) * 1.5, 0, -Math.cos(a) * 1.5], name: "刺" }); }
    const lv = asm('leaves1', root, { title: "樹葉", sub: "接收陽光,製造植物的養分" });
    for (const [y, s] of [[1.9, 1], [2.9, -1], [3.6, 1]]) { const m = part(lv, leaf, { pal: 'paper', tone: 'mid', pos: [x0 + s * 0.75, y, 0], rot: [0, 0, -s * 0.35], name: "葉" }); m.scale.set(0.75, 0.12, 0.4); }
    const fl = asm('flower1', root, { title: "花", sub: "製造種子,讓新的植物能長出來" });
    for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * Math.PI, m = part(fl, leaf, { pal: 'red', tone: 'hi', pos: [x0 + 0.45 * Math.cos(a), H + 0.05, 0.45 * Math.sin(a)], rot: [0, -a, 0], name: "花瓣" }); m.scale.set(0.45, 0.08, 0.22); }
    part(fl, ball, { pal: 'paper', tone: 'mid', pos: [x0, H + 0.12, 0], name: "花的中心" }).scale.setScalar(0.22);
    // water: in at a root tip, up the stem, out to a leaf
    const wg = asm('water1', root, { title: "水", sub: "來自土壤，經由根和莖往上" });
    const wp = path([...rootPaths[0]].reverse().concat([V(x0, 1.2, 0), V(x0, 2.8, 0), V(x0 - 0.8, 2.95, 0)]));
    const drops = [...Array(M.DROPS)].map((_, i) => ({ i, m: mover(wg, ball, { pal: 'blue', tone: 'hi', name: "水" }) }));
    ups.push(c => drops.forEach(D => { const t = M.dropU(c, D.i); wp.at(t, D.m.position); D.m.position.z += 0.15; D.m.scale.setScalar(0.09 * ends(t, 0.1)); }));
    labels.push(mark('flower', () => V(x0 + 1.2, H + 0.4, 0), 'mark'), mark('leaf', () => V(x0 + 1.9, 1.9, 0), 'mark'), mark('stem', () => V(x0 - 0.7, 1.0, 0.3), 'mark'),
      mark('roots', () => V(x0 + 2.4, -2.0, 0.3), 'mark'), mark('thorn', () => V(x0 + 0.9, 0.6, 0.6), 'tick'));
  }

  // ---------- 6.2 inside an animal: brain, heart, lungs, stomach ----------
  {
    const x0 = ST.body, h = 7;
    const sk = asm('skin2', root, { title: "皮膚", sub: "外面:把細菌擋在外面,把水分留在裡面" });
    const body = pawn(sk, { pal: 'paper', h, name: "皮膚" });
    body.position.set(x0, 0, 0);
    body.children.forEach(m => { m.material = ghost('paper', 0.3); m.userData.tone = m.userData.baseTone = 0.4; });
    const br = asm('brain2', root, { title: "大腦", sub: "控制身體,並理解各種感覺" });
    part(br, ball, { pal: 'base', tone: 'mid', pos: [x0, h * 0.8, 0], name: "大腦" }).scale.set(0.62, 0.48, 0.55);
    const lg = asm('lungs2', root, { title: "肺", sub: "吸進空氣,讓血液能獲得氧氣" });
    const lungs = [-1, 1].map(s => { const m = mover(lg, ball, { pal: 'blue', tone: 'mid', name: "肺" }); m.position.set(x0 + s * 0.42, h * 0.48, -0.05); return m; });
    const ht = asm('heart2', root, { title: "心臟", sub: "把血液打到全身,一下又一下" });
    const heart = mover(ht, ball, { pal: 'red', tone: 'hi', name: "心臟" }); heart.position.set(x0 + 0.12, h * 0.44, 0.38);
    const st = asm('stomach2', root, { title: "胃", sub: "把食物分解" });
    part(st, ball, { pal: 'base', tone: 'mid', pos: [x0 - 0.15, h * 0.3, 0.2], name: "胃" }).scale.set(0.45, 0.32, 0.3);
    ground(sk, x0, 6, 3, { name: "地板" });
    ups.push(c => { const b = M.breath(c), k = M.beat(c);
      lungs.forEach(m => m.scale.set(0.34 + 0.06 * b, 0.6 + 0.1 * b, 0.32 + 0.05 * b));
      heart.scale.setScalar(0.25 * (1 + 0.22 * k)); });
    labels.push(mark('brain', () => V(x0 + 1.4, h * 0.82, 0), 'mark'), mark('lungs', () => V(x0 - 1.6, h * 0.5, 0), 'mark'),
      mark('heart', () => V(x0 + 1.5, h * 0.44, 0.4), 'mark'), mark('stomach', () => V(x0 - 1.5, h * 0.28, 0.2), 'mark'), mark('skin', () => V(x0 + 1.3, h * 0.15, 0), 'tick'));
  }

  // ---------- 6.3 seeing: lamp → apple → eye, then the room goes dark ----------
  {
    const x0 = ST.see, LAMP = V(x0 - 4.5, 4, 0), APPLE = V(x0, 1.0, 0), EYE = V(x0 + 4.5, 2.6, 0);
    const tb = asm('table3', root, { title: "數值表", sub: "蘋果放在它上面" });
    ground(tb, x0, 12, 4, { name: "桌面" });
    const lp = asm('lamp3', root, { title: "燈", sub: "自己發光" });
    part(lp, cyl(0.06, 4, 10), { pal: 'dark', tone: 'mid', pos: [LAMP.x, 2, 0], name: "燈座" });
    part(lp, cyl(0.5, 0.1, 24), { pal: 'dark', tone: 'mid', pos: [LAMP.x, 0.05, 0], name: "燈底" });
    const bulb = part(lp, ball, { pal: 'paper', tone: 'mid', pos: [LAMP.x, LAMP.y, 0], name: "燈泡" }); bulb.scale.setScalar(0.4);
    const ON = shadeMat('glow'), OFF = shadeMat('paper');
    const ap = asm('apple3', root, { title: "蘋果", sub: "不會發光:光從它身上反射" });
    part(ap, ball, { pal: 'paper', tone: 'mid', pos: [APPLE.x, APPLE.y, 0], name: "蘋果" }).scale.setScalar(0.9);
    part(ap, cyl(0.04, 0.4, 8), { pal: 'ink', tone: 'mid', pos: [APPLE.x, APPLE.y + 1, 0], name: "蘋果梗" });
    const ey = asm('eye3', root, { title: "眼睛", sub: "光進入眼睛時,看見蘋果" });
    part(ey, ball, { pal: 'paper', tone: 'mid', pos: [EYE.x, EYE.y, 0], name: "眼睛" }).scale.setScalar(0.7);
    part(ey, cyl(0.3, 0.06, 24), { pal: 'blue', tone: 'mid', pos: [EYE.x - 0.68, EYE.y, 0], rot: [0, 0, Math.PI / 2], name: "虹膜" });
    part(ey, cyl(0.13, 0.08, 20), { pal: 'ink', tone: 'mid', pos: [EYE.x - 0.7, EYE.y, 0], rot: [0, 0, Math.PI / 2], name: "學生" });
    const lt = asm('light3', root, { title: "光", sub: "從燈出發,在蘋果上反射,進入眼睛" });
    const legs = [[LAMP.clone(), APPLE.clone().add(V(-0.5, 0.6, 0))], [APPLE.clone().add(V(0.6, 0.6, 0)), EYE.clone().add(V(-0.75, 0, 0))]].map(([a, b]) => path([a, b]));
    legs.forEach(L => tube(lt, L.pts, { r: 0.02, pal: 'dark', tone: 'faint', name: "光的路徑" }));
    const dots = legs.flatMap((L, k) => [...Array(M.DOTS)].map((_, i) => ({ L, k, i, m: mover(lt, ball, { pal: 'red', tone: 'hi', name: "光" }) })));
    const dk = asm('dark3', root, { title: "黑暗的房間", sub: "沒有光:沒有東西從蘋果反射出來,所以眼睛什麼也看不見" });
    const shade = mover(dk, box(14, 7, 5, 0.05), { pal: 'ink', tone: 'faint', name: "黑暗", mat: ghost('ink', 0.22) }); shade.position.set(x0, 3.4, 0);
    ups.push(c => { const on = M.lampOn(c);
      bulb.material = on ? ON : OFF; shade.visible = !on;
      // each leg's light only once light has had time to reach it, after the lamp comes on
      dots.forEach(D => { const t = M.lightU(c, D.i); D.L.at(t, D.m.position); D.m.scale.setScalar(on && M.U(c) > 0.02 + D.k * 0.05 ? 0.1 : 0.001); }); });
    labels.push(mark('lamp', () => V(LAMP.x, LAMP.y + 0.9, 0), 'mark'), mark('apple', () => V(APPLE.x, APPLE.y - 1.3, 1), 'mark'), mark('eye', () => V(EYE.x, EYE.y + 1.1, 0), 'mark'),
      mark("黑暗:什麼也看不見", () => M.lampOn(now) ? null : V(x0, 5.2, 0), "vec red"));
  }

  // ---------- 6.4 senses, brain, response: catching a ball ----------
  {
    const x0 = ST.react, h = 4.4, P = V(x0 + 3, 0, 0);
    const kid = asm('kid4', root, { title: "一個孩子", sub: "感覺、思考,然後行動" });
    pawn(kid, { pal: 'paper', h, pos: [P.x, 0, 0], name: "小孩" }).children.forEach(m => { m.material = ghost('paper', 0.45); });   // see-through, to show the message inside
    ground(kid, x0, 12, 4);
    const eyes = asm('eyes4', root, { title: "眼睛", sub: "感覺到球飛過來" });
    for (const z of [-0.2, 0.2]) part(eyes, ball, { pal: 'blue', tone: 'mid', pos: [P.x - h * 0.14, h * 0.8, z], name: "眼睛" }).scale.setScalar(0.1);
    const arms = asm('arms4', root, { title: "手臂和雙手", sub: "大腦叫它們動,它們就動" });
    const shoulders = [-0.45, 0.45].map(z => { const g = new THREE.Group(); g.position.set(P.x, h * 0.58, z); arms.add(g);
      part(g, box(0.18, 1.4, 0.18, 0.04), { pal: 'paper', tone: 'mid', pos: [0, -0.7, 0], name: "手臂" }); return g; });
    const bt = asm('ball4', root, { title: "球", sub: "朝小孩丟過來" });
    const b = mover(bt, ball, { pal: 'paper', tone: 'hi', name: "球" });
    const ng = asm('nerves4', root, { title: "訊息", sub: "從眼睛到大腦,再從大腦到手臂" });
    const nerve = path([V(P.x - h * 0.13, h * 0.8, 0), V(P.x, h * 0.85, 0), V(P.x, h * 0.62, 0), V(P.x, h * 0.58, 0.45), V(P.x - 0.4, h * 0.45, 0.45)]);
    tube(ng, nerve.pts, { r: 0.025, pal: 'red', tone: 'lo', name: "神經路徑" });
    const sig = mover(ng, ball, { pal: 'red', tone: 'hi', name: "訊息" });
    const HAND = V(P.x - 1.3, h * 0.6, 0), START = V(x0 - 5, 1.5, 0);
    ups.push(c => {
      const up = M.handsUp(c); shoulders.forEach(g => { g.rotation.z = -1.4 * up; });
      const u = M.ballU(c); b.position.lerpVectors(START, HAND, u); b.position.y += 2.2 * Math.sin(Math.PI * u); b.scale.setScalar(0.35 * ends(M.U(c), 0.04) + 0.001);
      const s = M.signal(c); sig.visible = s >= 0; if (s >= 0) nerve.at(s, sig.position); sig.scale.setScalar(0.12);
    });
    labels.push(mark('brain', () => V(P.x + 0.9, h * 0.95, 0), 'mark'), mark('eyes', () => V(P.x - 1.2, h * 0.95, 0), 'mark'),
      mark('message', () => M.signal(now) >= 0 ? V(P.x + 0.9, h * 0.62, 0.5) : null, "vec red"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
