// The figure: a classroom, the groups around one child, a line at a door, a crosswalk, the people in charge and a
// circle of children sharing a talking stick, one scene per idea along +x, standing on the ground (xz). Colour code:
// red is me (the child the page follows) and the thing a rule is about (the stop sign, the talking stick); blue the
// grown-ups in charge. Every count comes from model.js.
import * as THREE from 'three';
import { person, child, building, road, car, sign, ground, house, tree, pop, V } from '../town.js';
import { part, box, cyl } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, groups: 40, door: 80, street: 120, charge: 160, circle: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'num') => labels.push({ cls, html: '', at, text });

  // ---------- opener: a classroom, desks in rows, the teacher in front, and me ----------
  {
    const ox = ST.open;
    const rg = asm('room0', root, { title: "Minha sala de aula", sub: `${M.KIDS0} crianças e uma professora` });
    ground(rg, 9, 7, [ox, 0], { name: "Chão da sala de aula" });
    part(rg, box(5, 1.6, 0.08, 0.02), { pal: 'dark', tone: 'mid', name: "O tabuleiro", pos: [ox, 1.6, -3.3] });
    part(rg, box(1.6, 0.7, 0.8, 0.02), { pal: 'base', tone: 'mid', name: "A mesa da professora", pos: [ox + 2.6, 0.35, -2.2] });
    const kg = asm('kids0', root, { title: "A classe", sub: "todos em uma carteira" });
    for (let r = 0; r < M.ROWS0; r++) for (let c = 0; c < M.COLS0; c++) {
      const i = r * M.COLS0 + c, x = ox - 2.7 + c * 1.8, z = -0.9 + r * 1.5;
      part(kg, box(1.0, 0.5, 0.6, 0.02), { pal: 'base', tone: 'lo', name: "Uma mesa", pos: [x, 0.25, z] });
      if (i === M.ME0) continue;
      child(kg, { name: "Um colega" }).position.set(x, 0, z + 0.55);
    }
    const mg = asm('me0', root, { title: "Me", sub: "uma criança da turma" });
    const mx = ox - 2.7 + (M.ME0 % M.COLS0) * 1.8, mz = -0.9 + Math.floor(M.ME0 / M.COLS0) * 1.5 + 0.55;
    child(mg, { pal: 'red', name: "Me" }).position.set(mx, 0, mz);
    const sh = new THREE.Group(); sh.position.set(mx + 0.17, 0.42, mz); mg.add(sh);   // the shoulder: the arm turns about it
    part(sh, cyl(0.04, 0.4, 10), { pal: 'red', tone: 'mid', name: "Minha mão", pos: [0, 0.2, 0] });
    mark('me', V(mx, 1.25, mz), "num red");
    const tg = asm('teacher0', root, { title: "O professor", sub: "a pessoa adulta no comando da turma" });
    person(tg, { pal: 'blue', name: "O professor" }).position.set(ox + 1.4, 0, -2.4);
    ups.push(c => { sh.rotation.z = -(1 - M.hand0(c)) * Math.PI * 0.94; });
  }

  // ---------- D2.Civ.2.K-2 groups: rings around me ----------
  {
    const ox = ST.groups;
    const keys = ['me1', 'family1', 'class1', 'school1', 'town1'], subs = ["uma pessoa", "as pessoas com quem eu moro", "meus colegas e a professora", "todas as turmas e os adultos que trabalham lá", "as pessoas que moram e trabalham perto de mim"];
    const rings = M.GROUPS1.map((nm, i) => {
      const g = asm(keys[i], root, { title: nm[0].toUpperCase() + nm.slice(1), sub: subs[i] });
      const d = part(g, cyl(M.RING1[i], 0.08, 72), { pal: i === 0 ? 'red' : i % 2 ? 'board' : 'base', tone: 'lo', name: nm, pos: [ox, 0.04 - i * 0.012, 0] });
      d.userData.home = null;
      const at = V(ox, 0.1, i ? (M.RING1[i] + M.RING1[i - 1]) / 2 : 0.45); mark(nm, () => M.ring1(now) > i ? at.clone() : null, i === 0 ? "num sm red" : 'mark');
      return g;
    });
    child(rings[0], { pal: 'red', name: "Me" }).position.set(ox, 0.08, -0.15);
    [[-0.8, -0.9, 1], [0.9, -0.8, 1], [0.2, -1.25, 0.72]].forEach(([x, z, s]) => person(rings[1], { s, name: "Família" }).position.set(ox + x, 0, z));
    for (let k = 0; k < 7; k++) { const a = Math.PI * (1.1 + k * 0.11); child(rings[2], { name: "Um colega" }).position.set(ox + Math.cos(a) * 2.1, 0, Math.sin(a) * 2.1); }
    building(rings[3], { w: 1.6, d: 0.8, h: 0.9, name: "Minha escola" }).position.set(ox - 0.2, 0, -3.15);
    [[-3.6, -2.2], [3.5, -2.4], [-1.9, -3.9], [2.2, -3.9]].forEach(([x, z], k) => (k % 2 ? tree : house)(rings[4], { name: k % 2 ? "Uma árvore" : "Uma casa", w: 0.8, d: 0.7, h: 0.55 }).position.set(ox + x, 0, z));
    ups.push(c => { const n = M.ring1(c); rings.forEach((g, i) => pop(g, i < n ? 1 : 0.001)); rings.forEach(g => g.position.set(ox - ox * g.scale.x, 0, 0)); });
  }

  // ---------- D2.Civ.3.K-2 a rule: walk in a line, one at a time through the door ----------
  {
    const ox = ST.door, sp = 1.0;
    const wg = asm('door2', root, { title: "A porta", sub: "uma criança de cada vez passa" });
    ground(wg, 11, 4, [ox, 0], { name: "O salão" });
    part(wg, box(0.25, 2, 0.4, 0.02), { pal: 'base', tone: 'mid', name: "Batente da porta", pos: [ox, 1, -0.75] });
    part(wg, box(0.25, 2, 0.4, 0.02), { pal: 'base', tone: 'mid', name: "Batente da porta", pos: [ox, 1, 0.75] });
    part(wg, box(0.25, 0.25, 1.9, 0.02), { pal: 'base', tone: 'mid', name: "Batente da porta", pos: [ox, 2.1, 0] });
    part(wg, box(0.12, 2, 3.2, 0.02), { pal: 'board', tone: 'faint', name: "Parede", pos: [ox, 1, -2.4] });
    part(wg, box(0.12, 2, 3.2, 0.02), { pal: 'board', tone: 'faint', name: "Parede", pos: [ox, 1, 2.4] });
    const lg = asm('line2', root, { title: "O verso", sub: `${M.LINE2} crianças, uma atrás da outra` });
    const kids = Array.from({ length: M.LINE2 }, (_, i) => child(lg, { pal: i === 0 ? 'red' : 'paper', name: i === 0 ? "Eu, primeiro da fila" : "Um colega" }));
    mark('door', V(ox, 2.6, 0));
    ups.push(c => { const w = M.walk2(c), o = M.ends(M.U(c)); kids.forEach((k, i) => { k.position.set(ox + (w - i - 0.5) * sp, 0, 0); pop(k, o); }); });
  }

  // ---------- D2.Civ.12.K-2 a rule outside school: the car stops, the children cross ----------
  {
    const ox = ST.street;
    const sg = asm('road3', root, { title: "A rua", sub: "uma faixa de pedestres, onde as pessoas atravessam" });
    road(sg, [ox - 8, 0], [ox + 8, 0], { w: 3, name: "A rua" });
    for (let k = 0; k < 6; k++) part(sg, box(0.3, 0.05, 2.6, 0.01), { pal: 'paper', tone: 'faint', name: "Faixa de pedestres", pos: [ox - 0.75 + k * 0.3 * (k % 2 ? 1 : 1), 0.05, 0] });
    ground(sg, 16, 2, [ox, -2.6], { name: "Calçada" }); ground(sg, 16, 2, [ox, 2.6], { name: "Calçada" });
    const pg = asm('stop3', root, { title: "A placa de pare", sub: "uma regra para os motoristas: parar aqui" });
    sign(pg, { octagon: true, pal: 'red', w: 0.7, h: 1.5, name: "Placa de pare" }).position.set(ox - 1.9, 0, 1.8);
    mark('STOP', V(ox - 1.9, 1.5, 1.95), "num sm");
    const cg = asm('car3', root, { title: "Um carro", sub: "ele para na placa e espera" });
    const k3 = car(cg, { len: 1.5, name: "Carro" }); k3.position.z = 0.75;
    const wg = asm('walkers3', root, { title: "Crianças atravessando", sub: "elas esperam, olham para os dois lados e depois andam" });
    const ws = Array.from({ length: M.CROSSERS3 }, (_, i) => child(wg, { pal: i === 0 ? 'red' : 'paper', name: "Uma criança atravessando" }));
    ups.push(c => {
      k3.position.x = ox - 9.2 + M.car3(c) * 15;
      const t = M.cross3(c), o = M.ends(M.U(c));
      ws.forEach((w, i) => { w.position.set(ox - 0.2 + i * 0.45, 0, 2.3 - t * 4.6 - i * 0.2); pop(w, o); });
    });
  }

  // ---------- D2.Civ.1.K-2 people in charge, and where ----------
  {
    const ox = ST.charge;
    const tg = asm('teacher4', root, { title: "O professor", sub: "no comando da sala de aula" });
    part(tg, box(2.2, 1.1, 0.08, 0.02), { pal: 'ink', tone: 'mid', name: "O tabuleiro", pos: [ox - 4.2, 1.3, -0.8] });
    person(tg, { pal: 'blue', name: "O professor" }).position.set(ox - 4.2, 0, 0);
    [-0.7, 0, 0.7].forEach(x => child(tg, { name: "Um aluno" }).position.set(ox - 4.2 + x, 0, 1.3));
    const pg = asm('principal4', root, { title: "O diretor", sub: "no comando da escola toda" });
    building(pg, { w: 2.6, d: 1.4, h: 1.5, name: "The school", cols: 5 }).position.set(ox, 0, -1);
    person(pg, { pal: 'blue', name: "O diretor" }).position.set(ox, 0, 0.9);
    const gg = asm('guard4', root, { title: "O guarda de trânsito", sub: "no comando da faixa de pedestres" });
    road(gg, [ox + 2.8, 0.4], [ox + 6.2, 0.4], { w: 1.6, name: "A rua" });
    person(gg, { pal: 'blue', name: "O guarda de trânsito" }).position.set(ox + 4.2, 0, 1.5);
    const pad = sign(gg, { octagon: true, pal: 'red', w: 0.5, h: 0.6, name: "Placa de pare manual" }); pad.position.set(ox + 4.45, 0.45, 1.5);
    pad.traverse(o => { if (o.isMesh) o.userData.home = null; });
    M.LEADERS4.forEach(([who], i) => mark(who, V(ox - 4.2 + i * 4.2, -0.5, 1.9)));
    ups.push(c => { pad.rotation.z = -(1 - M.paddle4(c)) * 1.2; });
  }

  // ---------- D2.Civ.9.K-2 taking turns to talk ----------
  {
    const ox = ST.circle, R = 1.9, at = i => { const a = Math.PI / 2 + i * 2 * Math.PI / M.CIRCLE5; return V(ox + Math.cos(a) * R, 0, Math.sin(a) * R); };
    const cg = asm('circle5', root, { title: "Uma circunferência", sub: `${M.CIRCLE5} crianças; cada uma ouve enquanto uma fala` });
    part(cg, new THREE.CylinderGeometry(R + 0.7, R + 0.7, 0.05, 64), { pal: 'board', tone: 'faint', name: "Tapete", pos: [ox, 0.025, 0] });
    const kids = Array.from({ length: M.CIRCLE5 }, (_, i) => { const k = child(cg, { name: "Uma criança" }); k.position.copy(at(i)); k.traverse(o => { if (o.isMesh) o.userData.home = null; }); return k; });
    const sg = asm('stick5', root, { title: "O bastão da fala", sub: "quem o segura fala; depois ele passa para a próxima criança" });
    const stick = part(sg, cyl(0.05, 0.7, 12), { pal: 'red', tone: 'hi', name: "Bastão da fala" }); stick.userData.home = null;
    ups.push(c => {
      const s = M.speaker5(c), p = M.pass5(c), m = M.smooth(0.75, 1, p), A = at(s), B = at((s + 1) % M.CIRCLE5);
      const Q = A.clone().lerp(B, m).multiplyScalar(1).sub(V(ox, 0, 0)).multiplyScalar(0.8).add(V(ox, 0, 0));
      stick.position.set(Q.x, 0.55 + Math.sin(Math.PI * m) * 0.4, Q.z); stick.rotation.z = 0.5;
      kids.forEach((k, i) => { k.position.y = i === s && p < 0.75 ? Math.abs(Math.sin(p * Math.PI * 6)) * 0.06 : 0; });
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
