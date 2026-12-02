// The figure: one scene per idea, spread along +x. Earth's energy budget (sunlight in, a share reflected, heat out,
// some of it sent back down by the air); the carbon stores drawn to scale with fossil carbon moving into them; Earth's
// orbit and axis slowly changing shape and direction; the Keeling curve drawing itself; and warming to 2100 under
// three futures.
// Colour code: red for what the page is about (heat leaving, fossil carbon, the tilted axis, the CO₂ record, the
// high-emissions future), blue for a second quantity (heat sent back down, the low-emissions future).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, D2R, mark, mover, ends, ring, tube, path, guide, prng } from '../es.js';
import * as M from './model.js';

export const ST = { budget: 0, carbon: 28, milank: 56, keeling: 84, forecast: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 32, 20);

  // ---------- 7.1 the energy budget: sunlight in, 30% reflected, infrared out, some sent back down ----------
  {
    const x0 = ST.budget, ex = x0 + 2, R = 1.8, A = 2.5;
    const ea = asm('earth', root, { title: 'Earth', sub: `absorbs ${Math.round(M.ABSORBED)} W/m² on average, and must shed as much` });
    part(ea, ball, { pal: 'blue', tone: 'mid', pos: [ex, 0, 0], name: 'Earth' }).scale.setScalar(R);
    const at = asm('atmos', root, { title: 'The atmosphere', sub: 'lets sunlight through, but absorbs much of the infrared' });
    part(at, ball, { pal: 'paper', tone: 'lo', pos: [ex, 0, 0], name: 'Atmosphere', mat: shadeMat('paper', { opacity: 0.22 }) }).scale.setScalar(A);
    const dk = asm('disc', root, { title: 'The disc that catches sunlight', sub: 'area πR², a quarter of the sphere’s 4πR²' });
    part(dk, ring(0, R, 0.04, 72), { pal: 'board', tone: 'mid', pos: [x0 - 4.2, 0, 0], rot: [0, Math.PI / 2, 0], name: 'Shadow disc' });
    const sn = asm('sunlight', root, { title: 'Sunlight', sub: `${M.SOLAR} W/m² at Earth’s distance` });
    const rf = asm('reflected', root, { title: 'Reflected', sub: `${Math.round(100 * M.ALBEDO)}% bounced back by clouds, ice and bright ground` });
    const ir = asm('infrared', root, { title: 'Infrared out', sub: 'heat radiated to space' });
    const bk = asm('backrad', root, { title: 'Sent back down', sub: 'greenhouse gases absorb infrared and re-emit some toward the ground' });
    const ys = [-1.2, -0.4, 0.4, 1.2];
    const inA = ys.map(() => arrow(sn, 'dark', { name: 'Sunlight' })), rfA = ys.map(() => arrow(rf, 'ink', { name: 'Reflected' }));
    const dirs = [40, 80, 120, 160, 200, 240, 280, 320].map(d => V(Math.cos(d * D2R), Math.sin(d * D2R), 0));
    const irA = dirs.map(() => arrow(ir, 'red', { name: 'Infrared' })), bkA = dirs.map(() => arrow(bk, 'blue', { name: 'Back radiation' }));
    // always drawn in full; the infrared and the share sent back pulse gently so the eye follows the heat
    ups.push(s => {
      const w = 0.5 + 0.5 * Math.sin(TAU * s.c / M.BUDGET.run * 2);
      ys.forEach((y, i) => {
        const hit = ex - Math.sqrt(R * R - y * y);
        setArrow(inA[i], V(x0 - 7, y, 0), V(hit - x0 + 7, 0, 0));
        setArrow(rfA[i], V(hit - 0.05, y, 0), V(-2.4, y * 0.3, 0), i === 1 ? 1 : 0);   // one ray in four, roughly 30%
      });
      dirs.forEach((d, i) => {
        setArrow(irA[i], V(ex, 0, 0).addScaledVector(d, R + 0.05), d.clone().multiplyScalar(1.8 + 0.5 * w));
        setArrow(bkA[i], V(ex, 0, 0).addScaledVector(d, A + 0.05), d.clone().multiplyScalar(-0.6));
      });
    });
    labels.push(mark('Sun', () => V(x0 - 7.4, 1.9, 0), 'board'), mark('the disc πR²', () => V(x0 - 4.2, -2.4, 0), 'tick'),
      mark('the sphere 4πR²', () => V(ex, -3.0, 0), 'tick'), mark('infrared', () => V(ex + 3.4, 2.6, 0), 'vec red'));
  }

  // ---------- 7.2 the carbon stores, to scale by mass, with fossil carbon moving between them ----------
  {
    const x0 = ST.carbon, e = g => Math.cbrt(g) / Math.cbrt(37100) * 3.6, r = prng(23);
    const pos = { atm: [x0 - 0.4, 3.2], plants: [x0 - 4.0, 0.9], soils: [x0 - 4.0, -0.9], permafrost: [x0 - 6.4, -0.9], surface: [x0 + 3.6, 0.9], deep: [x0 + 3.6, -2.4], fossil: [x0 - 1.2, -2.6] };
    const pal = { atm: 'board', plants: 'base', soils: 'dark', permafrost: 'paper', surface: 'blue', deep: 'blue', fossil: 'ink' };
    const C = {};
    M.STORES.forEach(S => {
      const g = asm(S.key, root, { title: S.name, sub: `${S.gtc.toLocaleString('en-US')} billion tonnes of carbon` });
      const s = e(S.gtc), [x, y] = pos[S.key];
      part(g, box(s, s, s, 0.02), { pal: pal[S.key], tone: S.key === 'deep' ? 'lo' : 'mid', pos: [x, y, 0], name: S.name });
      C[S.key] = { x, y, s };
      labels.push(mark(S.name.toLowerCase(), () => V(x, y - s / 2 - 0.35, s / 2), 'tick'));
    });
    const top = k => V(C[k].x, C[k].y + C[k].s / 2, 0), side = (k, dx) => V(C[k].x + dx * C[k].s / 2, C[k].y, 0);
    // natural two-way flows: photosynthesis and respiration, the ocean breathing in and out
    const nat = asm('natural', root, { title: 'Natural flows', sub: 'large, but each roughly balanced by a return flow' });
    const loops = [[side('atm', -1), V(x0 - 4.0, 2.6, 0.6), top('plants')], [side('atm', 1), V(x0 + 3.6, 2.6, 0.6), top('surface')]];
    loops.forEach(L => tube(nat, L, { r: 0.025, pal: 'blue', tone: 'lo', name: 'Natural exchange' }));
    const np = loops.map(L => path(L)), nd = [...Array(8)].map((_, i) => ({ i, ph: i / 8, m: mover(nat, ball, { pal: 'blue', tone: 'mid', name: 'Carbon, natural' }) }));
    // human emissions: out of the fossil store into the air; about half stays, the rest goes to ocean and land
    const hu = asm('human', root, { title: 'Fossil carbon released', sub: `${M.HUMAN.fossil} GtC from fossil fuels and ${M.HUMAN.landUse} from clearing land, in 2023` });
    tube(hu, [top('fossil'), V(x0 - 0.6, 1.0, 0), V(C.atm.x, C.atm.y - C.atm.s / 2, 0)], { r: 0.035, pal: 'red', tone: 'lo', name: 'Emissions' });
    const up = [top('fossil'), V(x0 - 0.6, 1.0, 0), V(C.atm.x, C.atm.y, 0)];
    const ends3 = { air: null, ocean: V(C.surface.x, C.surface.y, 0), land: V(C.plants.x, C.plants.y, 0) };
    const hd = [...Array(11)].map((_, i) => {
      const dest = i < 6 ? 'air' : i < 9 ? 'ocean' : 'land', jit = V(0.4 * (r() - 0.5), 0.4 * (r() - 0.5), 0.4 * (r() - 0.5));
      return { ph: i / 11, p: path(dest === 'air' ? up.map(p => p.clone()) : [...up, ends3[dest]]), jit, m: mover(hu, ball, { pal: 'red', tone: 'hi', name: 'Carbon from fossil fuels' }) };
    });
    ups.push(s => {
      const u0 = s.c / M.CARBON.run;
      nd.forEach(d => { const u = M.frac(u0 * 2 + d.ph), L = np[d.i % 2]; L.at(d.i % 4 < 2 ? u : 1 - u, d.m.position); d.m.scale.setScalar(0.09 * ends(u, 0.06)); });
      hd.forEach(d => { const u = M.frac(u0 + d.ph); d.p.at(u, d.m.position); d.m.position.addScaledVector(d.jit, M.smooth(u)); d.m.scale.setScalar(0.13 * ends(u, 0.05)); });
    });
    labels.push(mark('photosynthesis ⇄ respiration', () => V(x0 - 4.2, 3.0, 0.6), 'mark'), mark('ocean ⇄ air', () => V(x0 + 3.8, 3.0, 0.6), 'mark'),
      mark('burning', () => V(x0 + 0.2, 0.2, 0), 'vec red'));
  }

  // ---------- 7.3 Milankovitch: the orbit stretches, the axis nods and swings ----------
  {
    const x0 = ST.milank, a = 4.6, L = 2.0;
    const su = asm('sun3', root, { title: 'The Sun', sub: 'at one focus of Earth’s orbit' });
    part(su, ball, { pal: 'paper', tone: 'mid', pos: [x0, 0, 0], name: 'Sun' }).scale.setScalar(0.7);
    const ob = asm('ecc', root, { title: 'Eccentricity', sub: `the orbit stretches and rounds over about ${M.MILANK[0].period.toLocaleString('en-US')} years (drawn exaggerated)` });
    const orb = mover(ob, new THREE.TorusGeometry(1, 0.012, 6, 160), { pal: 'ink', tone: 'hi', name: 'Orbit' });
    const ea = asm('earth3', root, { title: 'Earth', sub: 'its seasons depend on its tilt and where it is in its orbit' });
    const em = mover(ea, ball, { pal: 'blue', tone: 'mid', name: 'Earth' });
    const tl = asm('tilt', root, { title: 'Obliquity (tilt)', sub: `${M.TILT.lo}° to ${M.TILT.hi}° and back, every ${M.MILANK[1].period.toLocaleString('en-US')} years` });
    const ax = arrow(tl, 'red', { name: 'Axis', r: 0.04 });
    const pr = asm('prec', root, { title: 'Precession', sub: `the axis traces a circle every ${M.MILANK[2].period.toLocaleString('en-US')} years, like a spinning top` });
    const cone = mover(pr, new THREE.TorusGeometry(1, 0.015, 6, 64), { pal: 'blue', tone: 'mid', name: 'Path of the axis' });
    let pos = V();
    ups.push(s => {
      const e = M.eccAt(s.c), b = a * Math.sqrt(1 - e * e);
      orb.position.set(x0 - a * e, 0, 0); orb.rotation.set(Math.PI / 2, 0, 0); orb.scale.set(a, b, 1);
      const th = TAU * s.c / 6; pos = V(x0 - a * e + a * Math.cos(th), 0, -b * Math.sin(th));
      em.position.copy(pos); em.scale.setScalar(0.55);
      // tilt drawn 5× steeper than it changes, so the nod is visible; the readout gives the true angle
      const t = (M.TILT.now + 5 * (M.tiltAt(s.c) - M.TILT.now)) * D2R, ph = M.precAt(s.c);
      const dir = V(Math.sin(t) * Math.cos(ph), Math.cos(t), Math.sin(t) * Math.sin(ph));
      setArrow(ax, pos.clone().addScaledVector(dir, -L / 2), dir.clone().multiplyScalar(L + 0.4));
      cone.position.copy(pos).add(V(0, (L / 2 + 0.4) * Math.cos(t), 0)); cone.rotation.set(Math.PI / 2, 0, 0); cone.scale.setScalar((L / 2 + 0.4) * Math.sin(t));
    });
    labels.push(mark('Sun', () => V(x0, -1.1, 0), 'tick'), mark('tilt', () => pos.clone().add(V(0.6, 1.7, 0)), 'vec red'),
      mark('orbit (shape exaggerated)', () => V(x0, 0, -a - 0.6), 'tick'));
  }

  // ---------- 7.4 the Keeling curve, drawing itself ----------
  {
    const x0 = ST.keeling, base = 300, t0 = 1958, B = graphBoard(root, { at: [x0 - 5.3, -3.6, 0], x: [0, 66], y: [0, 130], unit: [0.16, 0.055], grid: [10, 20], axes: false });
    const X = t => t - t0, Y = p => p - base;
    const tr = asm('trend', root, { title: 'The yearly average', sub: `${M.MLO[0][1]} ppm in ${M.MLO[0][0]}, ${M.MLO[2][1]} ppm in ${M.MLO[2][0]}` });
    curve(B, tr, x => Y(M.trend(x + t0)), X(M.KEEL.t0), X(M.KEEL.t1 + 1), { pal: 'ink', tone: 'lo', r: 0.03, name: 'Trend' });
    const kc = asm('keel', root, { title: 'Carbon dioxide at Mauna Loa', sub: 'the yearly rise, with the seasons’ sawtooth on top' });
    const lc = liveCurve(B, kc, { n: 900, pal: 'red', r: 0.02, name: 'CO₂' });
    const nd = dot(kc, { r: 0.11, pal: 'red', name: 'Now' }); nd.userData.home = null;
    let tNow = M.KEEL.t0;
    ups.push(s => {
      tNow = M.keelT(s.c);
      lc.set(x => Y(M.co2(x + t0)), X(M.KEEL.t0), X(tNow));
      nd.position.copy(B.P(X(tNow), Y(M.co2(tNow)), 0.08));
    });
    labels.push(...[1960, 1980, 2000, 2020].map(t => mark(`${t}`, () => B.P(X(t), 0).add(V(0, -0.35, 0)), 'tick')),
      ...[320, 360, 400].map(p => mark(`${p}`, () => B.P(0, Y(p)).add(V(-0.5, 0, 0)), 'tick')),
      mark('CO₂ (ppm)', () => B.P(0, 130).add(V(0.9, 0.4, 0)), 'axis'),
      { cls: 'vec red', html: '', at: () => B.P(X(tNow), Y(M.co2(tNow))).add(V(0, 0.55, 0.1)), text: () => `${Math.floor(tNow)}: ${M.co2(tNow).toFixed(0)} ppm` });
  }

  // ---------- 7.5 warming to 2100 under three futures ----------
  {
    const x0 = ST.forecast, t0 = M.FORE.t0, B = graphBoard(root, { at: [x0 - 5.6, -3.2, 0], x: [0, 250], y: [-0.2, 5], unit: [0.044, 1.3], grid: [50, 1], axes: false });
    const X = t => t - t0;
    const ob = asm('observed', root, { title: 'Observed warming', sub: `${M.OBS.warm} °C above 1850–1900 by ${M.OBS.span} (smoothed)` });
    const oc = liveCurve(B, ob, { pal: 'ink', r: 0.045, name: 'Observed' });
    const pal = { ssp126: 'blue', ssp245: 'dark', ssp585: 'red' };
    const fc = M.SSP.map(S => { const g = asm(S.key, root, { title: S.name, sub: `${S.what}: about ${S.warm} °C by 2081–2100` }); return { S, lc: liveCurve(B, g, { pal: pal[S.key], r: 0.045, name: S.name }) }; });
    const pa = asm('paris', root, { title: 'The Paris Agreement limits', sub: 'well below 2 °C, aiming for 1.5 °C' });
    [1.5, 2].forEach(w => { const l = guide(pa); l.set(B.P(0, w, 0.02), B.P(250, w, 0.02)); });
    let tNow = t0;
    ups.push(s => {
      tNow = M.foreT(s.c);
      oc.set(x => M.observed(x + t0), 0, X(Math.min(tNow, 2016)));
      fc.forEach(F => { F.lc.visible = tNow > 2017; if (F.lc.visible) F.lc.set(x => M.projected(F.S, x + t0), X(2016), X(tNow)); });
    });
    labels.push(...[1850, 1900, 1950, 2000, 2050, 2100].map(t => mark(`${t}`, () => B.P(X(t), -0.2).add(V(0, -0.35, 0)), 'tick')),
      ...[0, 1, 2, 3, 4].map(w => mark(`${w}`, () => B.P(0, w).add(V(-0.4, 0, 0)), 'tick')),
      mark('warming (°C)', () => B.P(0, 5).add(V(1.0, 0.4, 0)), 'axis'), mark('1.5 °C', () => B.P(20, 1.5).add(V(0, 0.25, 0)), 'tick'), mark('2 °C', () => B.P(20, 2).add(V(0, 0.25, 0)), 'tick'),
      ...M.SSP.map(S => ({ cls: `vec ${pal[S.key] === 'dark' ? '' : pal[S.key]}`.trim(), html: '', at: () => B.P(X(Math.max(2030, tNow)), M.projected(S, Math.max(2030, tNow))).add(V(0.9, 0, 0.1)), text: () => tNow > 2030 ? `${S.name}` : '' })));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
