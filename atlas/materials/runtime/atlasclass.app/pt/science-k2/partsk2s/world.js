// The figure: one scene per idea along +x, the camera flying between them page by page. A plant growing with its
// parts named, water riding up from the roots, an animal walking beside a turtle that hides in its shell, a burr's
// hooks catching on fur beside hook-and-loop tape, a parent bird feeding its chicks, and a parent with three young.
// Colour code: red is the part or helper the page is about (the flower, the burr's hooks, the food, the young being
// compared); blue is water. Every number comes from model.js.
import * as THREE from 'three';
import { ball, ground, plant, animal, bird, tube, stroke, setStroke, swarm, mark, live, mover, pop, rng, ghost, V, TAU, DROP } from '../k2s.js';
import { part, box, cyl, zAxis } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, plant: 40, animal: 80, burr: 120, nest: 160, family: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  // soil cut open in front: a see-through slab under the ground line, roots drawn inside it
  const soil = (parent, x0, x1, depth = 1.8) => part(parent, box(x1 - x0, depth, 1.6, 0.04), { pal: 'dark', tone: 'lo', name: "Solo", pos: [(x0 + x1) / 2, -depth / 2, 0], mat: ghost('dark', 0.25) });
  const ROOTS = [[[0, 0], [-0.3, -0.6], [-0.8, -1.3]], [[0, 0], [0.1, -0.7], [0.0, -1.5]], [[0, 0], [0.35, -0.55], [0.85, -1.2]], [[-0.3, -0.6], [-0.1, -1.0], [-0.35, -1.45]]];
  const roots = (parent, x, s = 1) => ROOTS.map(p => tube(parent, p.map(([a, b]) => V(x + a * s, b * s, 0)), { r: 0.04, pal: 'dark', tone: 'mid', name: "Raízes" }));

  // ---------- opener: a plant grows, its parts named one at a time ----------
  {
    const ox = ST.open, H = 3.2;
    const sg = asm('soil0', root, { title: "A terra", sub: "as raízes crescem para baixo, dentro dele" });
    ground(sg, ox - 3, ox + 3, { d: 1.6 }); soil(sg, ox - 3, ox + 3); roots(sg, ox, 1);
    const pg = asm('plant0', root, { title: "Uma planta", sub: M.PARTS.map(p => p.name.toLowerCase()).join(', ') });
    const p = plant(pg, { h: H, leaves: 3, pot: false, name: "Planta" }); p.position.set(ox, 0, 0);
    const at = { roots: V(ox + 1.6, -1.0, 0), stem: V(ox - 1.4, H * 0.35, 0), leaves: V(ox + 1.6, H * 0.6, 0), flower: V(ox + 1.2, H + 0.4, 0) };
    M.PARTS.forEach((q, i) => labels.push(mark(q.name.toLowerCase(), () => (M.showPart0(now) >= i && (q.key !== 'flower' || M.grow0(now) > 0.86) ? at[q.key] : null))));
    ups.push(t => p.grow(M.grow0(t)));
  }

  // ---------- 5.1 what each part does: water rides up from the roots to the leaves ----------
  {
    const ox = ST.plant, H = 3.4;
    const sg = asm('roots1', root, { title: "Raízes", sub: M.PARTS[0].job });
    ground(sg, ox - 3.2, ox + 3.2, { d: 1.6 }); soil(sg, ox - 3.2, ox + 3.2); roots(sg, ox, 1.1);
    const pg = asm('plant1', root, { title: "Caule, folhas e flor", sub: M.PARTS.slice(1).map(q => `${q.name.toLowerCase()}: ${q.job}`).join(' · ') });
    const p = plant(pg, { h: H, leaves: 3, pot: false, name: "Planta" }); p.position.set(ox, 0, 0);
    const wg = asm('water1', root, { title: "Água", sub: "absorvida pelas raízes, levada para cima pelo caule" });
    const drops = swarm(wg, DROP, M.DROPS1, { pal: 'blue', name: "Água" });
    const path = [V(ox - 0.85, -1.4, 0.15), V(ox - 0.3, -0.66, 0.15), V(ox, 0, 0.15), V(ox, H * 0.5, 0.15), V(ox + 0.4, H * 0.6, 0.15)];
    const along = (k, out) => { const f = k * (path.length - 1), i = Math.min(Math.floor(f), path.length - 2); return out.lerpVectors(path[i], path[i + 1], f - i); };
    M.PARTS.forEach((q, i) => labels.push(mark(`<b>${q.name.toLowerCase()}</b>`, [V(ox + 1.7, -1.0, 0), V(ox - 1.5, H * 0.3, 0), V(ox + 1.9, H * 0.62, 0), V(ox + 1.3, H + 0.45, 0)][i])));
    const tmp = V();
    ups.push(t => { for (let i = 0; i < M.DROPS1; i++) { const k = M.drop1(t, i); along(k, tmp); drops.place(i, tmp.x, tmp.y, tmp.z, Math.min(1, 6 * k, 6 * (1 - k))); } drops.done(); });
  }

  // ---------- 5.2 animal parts: an animal walks; a turtle hides in its shell ----------
  {
    const ox = ST.animal;
    ground(root, ox - 5, ox + 5, { d: 2.4 });
    const ag = asm('animal2', root, { title: "Um coelho", sub: "pernas para pular e correr, olhos para ver, orelhas compridas para ouvir" });
    const a = animal(ag, { s: 1.2, name: "Coelho" }); a.position.set(ox - 2.4, 0, 0);
    const tg = asm('turtle2', root, { title: "Uma tartaruga", sub: "o casco duro a protege" });
    const tu = new THREE.Group(); tu.position.set(ox + 2.4, 0, 0); tg.add(tu);
    part(tu, new THREE.SphereGeometry(1, 36, 18, 0, TAU, 0, Math.PI / 2), { pal: 'red', tone: 'hi', name: "Casca", pos: [0, 0.3, 0] }).scale.set(1.2, 0.85, 0.9);
    part(tu, cyl(1.15, 0.12, 36), { pal: 'dark', tone: 'mid', name: "Borda do casco", pos: [0, 0.3, 0] }).scale.set(1, 1, 0.78);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) part(tu, cyl(0.14, 0.4, 10), { pal: 'paper', tone: 'mid', name: "Pata da tartaruga", pos: [sx * 0.7, 0.18, sz * 0.5] });
    const head = mover(tu, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'paper', tone: 'mid', name: "Cabeça da tartaruga" });
    labels.push(mark('legs', V(ox - 2.4, -0.5, 1.0))); labels.push(mark('ears', V(ox - 1.2, 2.6, 0))); labels.push(mark('eye', V(ox - 0.6, 1.6, 0.6)));
    labels.push(live(() => V(ox + 2.4, 2.2, 0), () => M.hide2(now) > 0.5 ? "cabeça dentro do casco: em segurança" : 'shell', 'mark'));
    ups.push(t => { a.step(M.walk2(t)); const h = M.hide2(t); head.position.set(1.45 - 0.9 * h, 0.4, 0); head.visible = h < 0.95; });
  }

  // ---------- 5.3 a burr's hooks catch on fur; hook-and-loop tape copies the idea ----------
  {
    const ox = ST.burr, r = rng(3);
    const fg = asm('fur3', root, { title: "Pelo", sub: "o pelo de um cachorro: muitos fios macios" });
    part(fg, box(3.2, 0.3, 1.6, 0.05), { pal: 'paper', tone: 'mid', name: "Pelo", pos: [ox - 2.6, 0, 0] });
    const hairs = swarm(fg, cyl(0.02, 0.5, 5).translate(0, 0.25, 0), 60, { pal: 'dark', name: "Fios de pelo" });
    for (let i = 0; i < 60; i++) hairs.place(i, ox - 4.1 + r() * 3.0, 0.12, -0.7 + r() * 1.4, 0.8 + r() * 0.5); hairs.done();
    const bg = asm('burr3', root, { title: "Um carrapicho", sub: "uma casca de semente coberta de ganchinhos" });
    const burr = new THREE.Group(); bg.add(burr);
    ball(burr, 0.45, { pal: 'red', tone: 'hi', name: "Burr", moving: false });
    for (let k = 0; k < 26; k++) { const z = 1 - 2 * (k + 0.5) / 26, ph = k * 2.4, rr = Math.sqrt(1 - z * z), d = V(rr * Math.cos(ph), z, rr * Math.sin(ph)); const m = part(burr, new THREE.ConeGeometry(0.05, 0.3, 6), { pal: 'red', tone: 'hi', name: "Gancho" }); m.position.copy(d).multiplyScalar(0.55); m.quaternion.setFromUnitVectors(V(0, 1, 0), d); }
    const tg = asm('tape3', root, { title: "Fita de gancho e argola", sub: `copiada dos carrapichos; a ideia veio em ${M.IDEA_YEAR3}` });
    part(tg, box(3.0, 0.16, 1.2, 0.04), { pal: 'base', tone: 'mid', name: "Lado das argolas", pos: [ox + 2.6, 0, 0] });
    for (let i = 0; i < 8; i++) for (const z of [-0.3, 0.3]) part(tg, new THREE.TorusGeometry(0.1, 0.025, 6, 16), { pal: 'dark', tone: 'mid', name: "Espira", pos: [ox + 1.4 + i * 0.34, 0.18, z] });
    const top = new THREE.Group(); tg.add(top);
    part(top, box(3.0, 0.16, 1.2, 0.04), { pal: 'paper', tone: 'mid', name: "Lado dos ganchos" }).userData.home = null;
    for (let i = 0; i < 8; i++) for (const z of [-0.3, 0.3]) { const m = part(top, new THREE.ConeGeometry(0.05, 0.22, 6), { pal: 'red', tone: 'hi', name: "Gancho", pos: [-1.2 + i * 0.34, -0.18, z] }); m.rotation.x = Math.PI; m.userData.home = null; }
    labels.push(mark('nature', V(ox - 2.6, 2.6, 0))); labels.push(mark("as pessoas a copiam", V(ox + 2.6, 2.6, 0)));
    labels.push(live(() => V(ox, -1.2, 0), () => M.close3(now) > 0.9 ? "os ganchos prendem nas argolas: ela segura" : M.stick3(now) > 0.9 ? "os ganchos prendem nos fios de pelo: ela gruda" : '', 'num'));
    ups.push(t => { const s = M.stick3(t); burr.position.set(ox - 2.4, 0.75 + (1 - s) * 1.8, 0.1); burr.rotation.z = (1 - s) * 2; top.position.set(ox + 2.6, 0.36 + (1 - M.close3(t)) * 1.4, 0); });
  }

  // ---------- 5.4 a parent bird brings food to its calling chicks ----------
  {
    const ox = ST.nest, nx = ox - 1.6, ny = 1.4;
    const ng = asm('nest4', root, { title: "Um ninho", sub: `${M.CHICKS4} filhotes que ainda não conseguem pegar comida` });
    part(ng, box(4.4, 0.2, 0.3, 0.05), { pal: 'dark', tone: 'mid', name: "Galho", pos: [nx + 0.4, ny - 0.5, 0] });
    part(ng, new THREE.SphereGeometry(1.1, 32, 16, 0, TAU, Math.PI / 2, Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Ninho", pos: [nx, ny + 0.1, 0] }).scale.set(1, 0.6, 0.8);
    const cg = asm('chicks4', root, { title: "Os filhotes", sub: "eles abrem o bico e piam: “me alimente!”" });
    const beaks = [];
    for (let i = 0; i < M.CHICKS4; i++) {
      const x = nx - 0.6 + i * 0.6; ball(cg, 0.28, { pal: 'paper', name: `Filhote ${i + 1}`, moving: false }).position.set(x, ny + 0.3, 0);
      const up = part(cg, new THREE.ConeGeometry(0.08, 0.26, 8), { pal: 'red', tone: 'hi', name: "Bico aberto", pos: [x, ny + 0.66, 0.05] }); up.userData.home = null; beaks.push(up);
    }
    const pg = asm('parent4', root, { title: "O adulto", sub: "ele traz comida para os filhotes" });
    const b = bird(pg, { s: 1.4, name: "Ave adulta" });
    const food = stroke(pg, { r: 0.05, pal: 'red', tone: 'hi', name: "Comida: uma minhoca" });
    labels.push(live(() => V(ox, ny + 3.2, 0), () => M.beg4(now) ? "os filhotes pedem comida" : 'fed!', 'num'));
    ups.push(t => {
      const k = M.fly4(t), u = M.U(t);
      b.position.set(ox + 3.4 - 4.0 * k, ny + 2.3 - 1.0 * k + Math.sin(Math.PI * k) * 0.4, 0); b.rotation.y = u > 0.5 ? Math.PI : 0; b.flap(u * M.FLAPS4);
      food.visible = u < 0.45; if (food.visible) { const tip = b.position.clone().add(V(u > 0.5 ? -1.1 : 1.1, 0.25, 0)); setStroke(food, tip, tip.clone().add(V(0.05, -0.35, 0))); }
      beaks.forEach(m => { m.rotation.z = 0; pop(m, M.beg4(t) ? 1 : 0.5); });
    });
  }

  // ---------- 5.5 a parent and three young: alike, but not exactly ----------
  {
    const ox = ST.family;
    ground(root, ox - 5, ox + 5, { d: 2.6 });
    const pg = asm('parent5', root, { title: "O adulto", sub: "adulto" });
    animal(pg, { s: 1.3, name: "Progenitor", ears: 'up' }).position.set(ox - 2.8, 0, 0);
    const yg = asm('young5', root, { title: "Os filhotes", sub: `${M.PUPS5} dos mesmos pais: parecidos na forma, diferentes no pelo e nas orelhas` });
    const xs = M.LITTER5.map((_, i) => ox + 0.2 + i * 1.6);
    M.LITTER5.forEach((p, i) => animal(yg, { s: 1.3 * M.PUP_SIZE5, pal: p.coat, ears: p.ears, name: `Filhote ${i + 1}` }).position.set(xs[i], 0, 0));
    const ring = mover(root, new THREE.TorusGeometry(0.75, 0.05, 8, 48), { pal: 'red', tone: 'hi', name: "Olhe aqui" }); ring.rotation.x = Math.PI / 2;
    labels.push(live(() => V(ox, 3.0, 0), () => { const k = M.look5(now); if (!k) return "o adulto"; const p = M.LITTER5[k - 1]; return `filhote ${k}: pelo ${p.coat === 'dark' ? 'dark' : 'light'}, orelhas ${p.ears === 'up' ? 'up' : 'flopped'}`; }, 'num'));
    ups.push(t => { const k = M.look5(t); ring.position.set(k ? xs[k - 1] + 0.2 : ox - 2.6, 0.04, 0); ring.scale.setScalar(k ? 0.8 : 1.6); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
