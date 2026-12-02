// The figure: four scenes along +x, the camera flying between them page by page.
// The Bill of Rights as ten tablets, read one at a time (each rises in turn); the page's group of amendments is red.
// The First Amendment as five columns holding up one beam. Amending the Constitution: two-thirds of each house of
// Congress, then three-fourths of the states. Becoming a citizen: a path of steps walked to the oath.
// Colour code: red is what the page is about (its amendments, the freedom being read, the votes for an amendment, the
// new citizen); blue the second thing (the Senate, a citizen by birth).
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { tablet, tally, bar, strip, pawn, own, grow, mark, live, smooth, V } from '../ush.js';
import * as M from './model.js';

export const ST = { ten: 0, five: 36, amend: 70, citizen: 106 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- the ten tablets ----------
  {
    const X = ST.ten, gap = 1.9, x0 = X - 4.5 * gap;
    strip(root, 10 * gap + 1.4, 4, [X, 0, 0.6], "La página");
    const G = { first: asm('first', root, { title: "La Primera Enmienda", sub: "cinco libertades" }),
      accused: asm('accused', root, { title: "Derechos de los acusados", sub: "Enmiendas IV, V, VI y VIII" }),
      other: asm('other', root, { title: "Los demás derechos", sub: "Enmiendas II, III, VII, IX y X" }) };
    const mats = { red: shadeMat('red'), paper: shadeMat('paper') };
    const tabs = M.TEN.map(([n, what, g], i) => {
      const m = tablet(G[g], { w: 1.5, h: 2.6, d: 0.3, name: `Enmienda ${n}: ${what}`, pos: [x0 + i * gap, 0.06, 0] });
      m.userData.home = null; m.base = m.position.clone();
      labels.push(mark(`<b>${n}</b>`, () => m.position.clone().add(V(0, 0.5, 0.2))));
      return { m, g, i };
    });
    labels.push(live(V(X, 5.0, 0), () => { const [n, w] = M.TEN[M.readAt(now)]; return `${n}: ${w}`; }, 'board'));
    ups.push((s, look) => {
      const k = M.readAt(s.c), w = M.readW(s.c);
      for (const t of tabs) {
        t.m.material = (look[t.g] ?? 0) > 0.5 ? mats.red : mats.paper;
        t.m.position.copy(t.m.base).setY(t.m.base.y + (t.i === k ? 0.7 * Math.sin(Math.PI * smooth(0, 1, w)) : 0));
      }
    });
  }

  // ---------- the First Amendment: five columns under one beam ----------
  {
    const X = ST.five, gap = 2.4, x0 = X - 2 * gap;
    const bg = asm('beam', root, { title: "La Primera Enmienda", sub: "“Congress shall make no law …”" });
    part(bg, box(5 * gap + 0.8, 0.5, 1.4, 0.04), { pal: 'paper', tone: 'mid', name: "La Primera Enmienda", pos: [X, 4.25, 0] });
    part(bg, box(5 * gap + 1.2, 0.3, 1.8, 0.04), { pal: 'base', tone: 'mid', name: "Base", pos: [X, 0.15, 0] });
    const cg = asm('freedoms', root, { title: "Cinco libertades", sub: M.FIVE.join(', ') });
    const red = shadeMat('red'), paper = shadeMat('paper');
    const cols = M.FIVE.map((f, i) => {
      const m = part(cg, cyl(0.38, 3.7, 28), { pal: 'paper', tone: 'mid', name: `Libertad de ${f}`, pos: [x0 + i * gap, 2.15, 0] });
      labels.push(mark(f, V(x0 + i * gap, -0.4, 1.0)));
      return m;
    });
    labels.push(mark("PRIMERA ENMIENDA", V(X - 2.6, 4.3, 0.75), 'board'));
    ups.push(s => { const k = M.fiveAt(s.c); cols.forEach((m, i) => { m.material = i === k ? red : paper; }); });
  }

  // ---------- amending: two-thirds of each house, then three-fourths of the states ----------
  {
    const X = ST.amend, H = 6;
    strip(root, 24, 6, [X, 0, 0], "La página");
    const cg = asm('congress', root, { title: "El Congreso propone", sub: `dos tercios de cada cámara: ${M.NEED.house} de ${M.AMEND.house} representantes, ${M.NEED.senate} de ${M.AMEND.senate} senadores` });
    const frame = (x, name) => { part(cg, box(1.5, H, 0.08, 0.02), { pal: 'board', tone: 'faint', name, pos: [x, H / 2 + 0.06, -0.5] }); part(cg, box(1.7, 0.05, 0.3, 0.01), { pal: 'ink', tone: 'hi', name: `${name}: dos tercios`, pos: [x, 0.06 + H * 2 / 3, -0.3] }); };
    frame(X - 9, "La Cámara de Representantes"); frame(X - 6.5, "El Senado");
    const hb = bar(cg, { w: 1.1, d: 0.8, pal: 'red', name: "Votos en la Cámara de Representantes", x: X - 9, y: 0.06 }), sb = bar(cg, { w: 1.1, d: 0.8, pal: 'blue', name: "Votos en el Senado", x: X - 6.5, y: 0.06 });
    labels.push(mark("Cámara de Representantes", V(X - 9, -0.4, 1.0)), mark("Senado", V(X - 6.5, -0.4, 1.0)), mark('two-thirds', V(X - 10.1, 0.06 + H * 2 / 3, 0), 'tick'),
      live(V(X - 7.8, H + 1.0, 0), () => `Cámara ${Math.round(M.NEED.house * M.congressK(now))} · Senado ${Math.round(M.NEED.senate * M.congressK(now))}`, 'mark'));
    const sg = asm('states50', root, { title: "Los estados ratifican", sub: `tres cuartas partes de los estados: ${M.NEED.states} de ${M.AMEND.states}` });
    const all = tally(sg, M.AMEND.states, { at: [X - 3, 0.06, 0], per: 10, s: 0.62, gap: 0.14, pal: 'paper', name: "Un estado", tone: 'lo' });
    const yes = tally(sg, M.AMEND.states, { at: [X - 3, 0.06, 0.05], per: 10, s: 0.64, gap: 0.12, pal: 'red', name: "Un estado que ratificó" });
    labels.push(live(V(X + 1, 5.0, 0), () => `se necesitan ${M.statesN(now)} de ${M.NEED.states} estados`, 'mark'));
    ups.push(s => { const k = M.congressK(s.c); hb.set(H * 2 / 3 * k + 0.02 * k); sb.set(H * 2 / 3 * k + 0.02 * k); all.show(M.AMEND.states); yes.show(M.statesN(s.c)); });
  }

  // ---------- becoming a citizen ----------
  {
    const X = ST.citizen, L = 16, x0 = X - L / 2;
    const pg = asm('path', root, { title: "Naturalización", sub: "los pasos para hacerse ciudadano" });
    strip(pg, L + 2, 6, [X, 0, 0], "La trayectoria");
    part(pg, box(L, 0.04, 0.5, 0.02), { pal: 'base', tone: 'lo', name: "La trayectoria", pos: [X, 0.08, 0.6] });
    M.STEPS.forEach((t, i) => {
      const x = x0 + (i + 1) * L / (M.STEPS.length + 1);
      tablet(pg, { w: 1.1, h: 1.4, d: 0.2, name: t, pos: [x, 0.06, -0.6] });
      labels.push(mark(t, V(x, 2.0 + 0.7 * (i % 2), -0.6)));
    });
    const wg = asm('newcitizen', root, { title: "Un nuevo ciudadano", sub: `${M.NAT.age} o más, después del juramento` });
    const red = shadeMat('red'), paper = shadeMat('paper');
    const p = own(pawn(wg, { pal: 'paper', s: 3.2, name: "Un inmigrante que se hace ciudadano" }));
    const bg = asm('born', root, { title: "Ciudadanos por nacimiento", sub: "toda persona nacida en Estados Unidos (Decimocuarta Enmienda)" });
    for (let i = 0; i < 5; i++) { const q = pawn(bg, { pal: 'blue', s: 3.2, name: "Un ciudadano por nacimiento" }); q.position.set(X + L / 2 + 0.2 + (i % 3) * 0.9, 0.06, -2.2 + Math.floor(i / 3) * 1.0); }
    labels.push(mark('citizens', V(X + L / 2 + 1.2, 1.9, -2.0)));
    ups.push(s => {
      const w = M.walker(s.c), u = M.natU(s.c);
      p.position.set(x0 + 0.3 + (L - 0.3) * w, 0.1 + 0.08 * Math.abs(Math.sin(Math.PI * 24 * w)), 0.6);
      const done = w > 0.97;
      p.traverse(m => { if (m.isMesh) m.material = done ? red : paper; });
      grow(p, smooth(0, 0.03, u) * (1 - smooth(0.95, 1, u)));
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
