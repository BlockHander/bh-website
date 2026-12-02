// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a tug
// of war, a ball turned by a push, a swing keeping its beat, two bar magnets, and a cabinet door with a magnet latch.
// Colour code: red for the force the page is about (the push, the extra pull, the flag that shows which way the rope
// goes, a magnet's north pole, the swinging bob, the latch magnet); blue for a magnet's south pole and the other team.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, xAxis } from '../engine/parts.js';
import { V, mark, mover, ends, pawn, ground, ball } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { tug: 0, push: 30, swing: 60, magnets: 90, latch: 120 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 1.2: a tug of war, 4 against 4, then a fifth child joins the right ----------
  {
    const x0 = ST.tug, gap = 0.9;
    const fl = asm('floor1', root, { title: "O fundo", sub: "uma linha marca o meio" });
    ground(fl, x0, 16, 4, { name: "Solo" });
    part(fl, box(0.06, 0.02, 3.6, 0.005), { pal: 'ink', tone: 'mid', pos: [x0, 0.01, 0], name: "Linha do meio" });
    const rp = asm('rope1', root, { title: "A corda", sub: "ela se move para o lado que puxa com mais força" });
    const rope = new THREE.Group(); rp.add(rope);
    part(rope, xAxis(cyl(0.05, 13, 12)), { pal: 'base', tone: 'mid', pos: [0, 1.0, 0], name: "Corda" });
    const flag = part(rope, box(0.08, 0.6, 0.5, 0.01), { pal: 'red', tone: 'hi', pos: [0, 0.68, 0], name: "Bandeira" });
    flag.userData.home = null;
    const lt = asm('left1', root, { title: "Time da esquerda", sub: `${M.LEFT} crianças puxando para a esquerda` });
    const rt = asm('right1', root, { title: "Time da direita", sub: `${M.RIGHT} crianças, depois ${M.RIGHT2}, puxando para a direita` });
    const left = [...Array(M.LEFT)].map((_, i) => pawn(lt, { pal: 'paper', pos: [-1.6 - i * gap, 0, 0], name: "Time da esquerda" }));
    const right = [...Array(M.RIGHT2)].map((_, i) => pawn(rt, { pal: i < M.RIGHT ? 'blue' : 'red', pos: [1.6 + i * gap, 0, 0], name: i < M.RIGHT ? "Time da direita" : "A quinta criança" }));
    const fs = asm('forces1', root, { title: "Os dois puxões", sub: "puxões iguais se equilibram; puxões diferentes movem a corda" });
    const aL = arrow(fs, 'dark', { r: 0.05, head: 0.3, headR: 0.14, name: "Puxão da esquerda" }), aR = arrow(fs, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "Puxão da direita" });
    const net = arrow(fs, 'red', { r: 0.06, head: 0.34, headR: 0.16, name: "Desequilibradas: a corda se move" });
    let s = 0;
    ups.push(c => {
      s = M.shift(c); const j = M.joined(c), [pl, pr] = M.pullsAt(c);
      rope.position.set(x0 + s, 0, 0);
      left.forEach((p, i) => p.position.set(x0 - 1.6 - i * gap + s, 0, 0));
      right.forEach((p, i) => { p.position.set(x0 + 1.6 + i * gap + s, 0, 0); if (i >= M.RIGHT) p.scale.setScalar(Math.max(j, 0.001)); });
      setArrow(aL, V(x0 + s, 2.4, 0), V(-0.45 * M.LEFT, 0, 0)); setArrow(aR, V(x0 + s, 2.4, 0), V(0.45 * (M.RIGHT + j * M.JOIN), 0, 0));
      setArrow(net, V(x0 + s, 3.1, 0), V(0.45 * (pr - pl), 0, 0), pr > pl ? 1 : 0);
    });
    labels.push(mark('balanced', () => M.pullsAt(now)[1] === M.LEFT ? V(x0 + s, 3.2, 0) : null, 'vec'),
      mark('unbalanced', () => M.pullsAt(now)[1] > M.LEFT ? V(x0 + s + 0.4, 3.7, 0) : null, "vec red"),
      mark('middle', () => V(x0, -0.3, 1.8), 'tick'));
  }

  // ---------- 1.1 a push from the side turns a rolling ball ----------
  {
    const x0 = ST.push;
    const fl = asm('floor2', root, { title: "O piso", sub: "plano, para a bola rolar em linha reta" });
    part(fl, box(16, 0.2, 9, 0.02), { pal: 'base', tone: 'lo', pos: [x0, -0.1, -1.5], name: "Chão" });
    const bg = asm('ball2', root, { title: "A bola", sub: "rolando em linha reta até que um empurrão a desvie" });
    const b = mover(bg, ball, { pal: 'paper', tone: 'hi', name: "Bola" });
    // its path: in along x, then off at 45° after the push
    const pg = asm('path2', root, { title: "Seu caminho", sub: "reta, uma curva no empurrão, reta de novo" });
    const t1 = M.KICK * M.RUN * M.SPEED, rad = M.TURN * Math.PI / 180, t2 = (1 - M.KICK) * M.RUN * M.SPEED;
    part(pg, xAxis(cyl(0.03, t1, 8)), { pal: 'dark', tone: 'lo', pos: [x0 - t1 / 2, 0.01, 0], name: "Caminho antes do empurrão" });
    const after = part(pg, xAxis(cyl(0.03, t2, 8)), { pal: 'dark', tone: 'lo', pos: [x0 + t2 / 2 * Math.cos(rad), 0.01, -t2 / 2 * Math.sin(rad)], name: "Caminho depois do empurrão" });
    after.rotation.y = rad;
    part(pg, xAxis(cyl(0.02, 4, 8)), { pal: 'dark', tone: 'faint', pos: [x0 + 2, 0.01, 0], name: "Para onde ela teria ido" });
    const kg = asm('push2', root, { title: "O empurrão", sub: "de lado: muda a direção da bola" });
    const kick = arrow(kg, 'red', { r: 0.07, head: 0.36, headR: 0.18, name: "Empurrão" });
    const mv = asm('motion2', root, { title: "O movimento dela", sub: "para onde e com que rapidez" });
    const go = arrow(mv, 'blue', { r: 0.04, head: 0.24, headR: 0.1, name: "Direção do movimento" });
    ups.push(c => {
      const [x, z] = M.ball1(c), u = M.U(c), k = ends(u, 0.05);
      b.position.set(x0 + x, 0.5, z); b.scale.setScalar(0.5 * k + 0.001);
      const after = u > M.KICK, d = after ? V(Math.cos(rad), 0, -Math.sin(rad)) : V(1, 0, 0);
      setArrow(go, V(x0 + x, 1.25, z), d.multiplyScalar(1.4), k);
      setArrow(kick, V(x0 + 0.1, 0.5, 2.6), V(0, 0, -2.0), M.pushing(c) ? 1 : 0);
    });
    labels.push(mark('push', () => M.pushing(now) ? V(x0 + 0.1, 1.0, 2.8) : null, "vec red"),
      mark('before', () => V(x0 - 3.5, 0, 0.6), 'tick'), mark('after', () => V(x0 + 3.4, 0, -2.4), 'tick'),
      mark("sem empurrão: segue em frente", () => V(x0 + 3.4, 0, 0.6), 'tick'));
  }

  // ---------- 1.3 a swing keeps its beat ----------
  {
    const x0 = ST.swing, top = 4.6, L = 3.6;
    const fr = asm('frame3', root, { title: "A moldura", sub: "segura o balanço parado no alto" });
    part(fr, xAxis(cyl(0.08, 4, 16)), { pal: 'dark', tone: 'mid', pos: [x0, top, 0], name: "Barra de cima" });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const leg = part(fr, cyl(0.07, 4.7, 12), { pal: 'dark', tone: 'mid', pos: [x0 + sx * 1.9, top / 2, sz * 0.9], name: "Perna" }); leg.rotation.x = -sz * 0.2; }
    ground(fr, x0, 9, 4);
    const sw = asm('bob3', root, { title: "O balanço", sub: `vai e volta mais ou menos a cada ${M.PERIOD} segundos` });
    const pivot = new THREE.Group(); pivot.position.set(x0, top, 0); sw.add(pivot);
    part(pivot, cyl(0.025, L, 8), { pal: 'ink', tone: 'mid', pos: [0, -L / 2, 0], name: "Cadeia" });
    part(pivot, box(0.9, 0.12, 0.6, 0.03), { pal: 'red', tone: 'hi', pos: [0, -L, 0], name: "Assento" });
    const gh = asm('ends3', root, { title: "Os dois extremos", sub: "ele para por um instante em cada ponta e depois volta" });
    for (const sgn of [-1, 1]) { const a = sgn * M.AMP * Math.PI / 180; part(gh, box(0.9, 0.12, 0.6, 0.03), { pal: 'paper', tone: 'faint', pos: [x0 + L * Math.sin(a), top - L * Math.cos(a), 0], rot: [0, 0, a], name: "Uma ponta do balanço" }); }
    ups.push(c => { pivot.rotation.z = M.angle(c) * Math.PI / 180; });
    labels.push(mark("reto para baixo", () => V(x0, top - L - 0.6, 0.4), 'tick'));
  }

  // ---------- 1.4 two bar magnets: opposite poles pull together, the same poles push apart ----------
  {
    const x0 = ST.magnets, W = 2.4, Hh = 0.5, D = 0.7;
    const tb = asm('table4', root, { title: "A tabela", sub: "liso, para o ímã poder deslizar" });
    ground(tb, x0 + 1, 10, 3, { name: "Mesa" });
    const A = asm('magA4', root, { title: "Um ímã em barra segurado parado", sub: "o polo norte (vermelho) fica virado para a direita" });
    part(A, box(W / 2, Hh, D, 0.02), { pal: 'blue', tone: 'mid', pos: [x0 - 3 * W / 4, Hh / 2, 0], name: "Polo sul" });
    part(A, box(W / 2, Hh, D, 0.02), { pal: 'red', tone: 'hi', pos: [x0 - W / 4, Hh / 2, 0], name: "Polo norte" });
    const B = asm('magB4', root, { title: "Um ímã livre para deslizar", sub: "puxado para perto, ou empurrado para longe, sem tocar" });
    const bm = new THREE.Group(); B.add(bm);
    part(bm, box(W / 2, Hh, D, 0.02), { pal: 'blue', tone: 'mid', pos: [-W / 4, 0, 0], name: "Polo sul" });
    part(bm, box(W / 2, Hh, D, 0.02), { pal: 'red', tone: 'hi', pos: [W / 4, 0, 0], name: "Polo norte" });
    const fg = asm('force4', root, { title: "A força magnética", sub: "mais forte quando os ímãs estão mais perto" });
    const f = arrow(fg, 'red', { r: 0.06, head: 0.3, headR: 0.15, name: "Força magnética" });
    let gx = 0;
    ups.push(c => {
      const g = M.gap(c), t = M.turned(c);
      gx = x0 + g + W / 2;
      bm.position.set(gx, Hh / 2 + 0.6 * Math.sin(Math.PI * t), 0); bm.rotation.y = Math.PI * t;
      const len = Math.min(2.2, 0.9 / (g + 0.6) ** 2 + 0.25), dir = M.attracts(c) ? -1 : 1;
      setArrow(f, V(gx + (dir < 0 ? -W / 2 + 0.2 : W / 2 + 0.1) * 1, Hh + 0.75, 0), V(dir * len, 0, 0), t > 0.05 && t < 0.95 ? 0 : 1);
    });
    const poleL = i => () => { const t = M.turned(now), flip = t > 0.5; const side = (i === 0) !== flip ? -1 : 1; return V(gx + side * W / 4, Hh + 0.9 + 0.6 * Math.sin(Math.PI * t), 0.4); };
    labels.push(mark('S', () => V(x0 - 3 * W / 4, Hh + 0.35, 0.4), "vec blue"), mark('N', () => V(x0 - W / 4, Hh + 0.35, 0.4), "vec red"),
      mark('S', poleL(0), "vec blue"), mark('N', poleL(1), "vec red"),
      mark("puxam um ao outro", () => M.attracts(now) && M.turned(now) < 0.05 ? V(x0 + 1.5, 2.2, 0) : null, 'mark'),
      mark("empurram um ao outro", () => !M.attracts(now) && M.turned(now) > 0.95 ? V(x0 + 1.5, 2.2, 0) : null, 'mark'));
  }

  // ---------- 1.5 a cabinet door with a magnet latch ----------
  {
    const x0 = ST.latch, W = 2.4, H = 3, D = 1.6;
    const cb = asm('cabinet5', root, { title: "O armário", sub: "uma caixa com uma porta em uma dobradiça" });
    ground(cb, x0, 8, 4);
    part(cb, box(0.1, H, D, 0.01), { pal: 'paper', tone: 'mid', pos: [x0 - W / 2, H / 2, 0], name: "Lado" });
    part(cb, box(0.1, H, D, 0.01), { pal: 'paper', tone: 'mid', pos: [x0 + W / 2, H / 2, 0], name: "Lado" });
    part(cb, box(W, 0.1, D, 0.01), { pal: 'paper', tone: 'mid', pos: [x0, H, 0], name: "Topo" });
    part(cb, box(W, 0.1, D, 0.01), { pal: 'paper', tone: 'mid', pos: [x0, 0.05, 0], name: "Base" });
    part(cb, box(W, H, 0.08, 0.01), { pal: 'base', tone: 'lo', pos: [x0, H / 2, -D / 2], name: "Encosto" });
    const lm = asm('magnet5', root, { title: "O ímã do fecho", sub: "no armário, ao lado da borda da porta" });
    part(lm, box(0.24, 0.5, 0.2, 0.02), { pal: 'red', tone: 'hi', pos: [x0 + W / 2 - 0.2, H / 2, D / 2 - 0.12], name: "Ímã do fecho" });
    const dr = asm('door5', root, { title: "A porta", sub: "uma placa de aço na borda é puxada pelo ímã" });
    const hinge = new THREE.Group(); hinge.position.set(x0 - W / 2, 0, D / 2 + 0.05); dr.add(hinge);
    part(hinge, box(W, H, 0.1, 0.02), { pal: 'paper', tone: 'mid', pos: [W / 2, H / 2, 0], name: "Porta" });
    part(hinge, box(0.2, 0.44, 0.06, 0.01), { pal: 'dark', tone: 'mid', pos: [W - 0.2, H / 2, -0.08], name: "Placa de aço" });
    part(hinge, cyl(0.07, 0.3, 12), { pal: 'ink', tone: 'mid', pos: [W - 0.35, H / 2 - 0.5, 0.12], rot: [Math.PI / 2, 0, 0], name: "Botão" });
    ups.push(c => { hinge.rotation.y = -M.doorOpen(c) * M.DOOR_DEG * Math.PI / 180; });
    labels.push(mark('magnet', () => V(x0 + W / 2 + 0.4, H / 2 + 0.6, D / 2), 'mark'), mark('hinge', () => V(x0 - W / 2 - 0.4, H + 0.3, D / 2), 'tick'),
      mark('shut', () => M.doorOpen(now) < 0.02 ? V(x0, H + 0.6, D / 2) : null, "vec red"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
