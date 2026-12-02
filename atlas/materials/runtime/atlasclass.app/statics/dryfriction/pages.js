// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Friction', sub: 'a force that only pushes back as hard as it must',
    body: `
      <p class="lede">Rest a block on a board and tilt the board. For a while nothing happens: the surface pushes back along the slope just hard enough to hold the block. Then, all at once, it slips.</p>
      <p>That is <b>dry friction</b>. While the block holds, the friction force <i>F</i> is whatever equilibrium needs, up to a limit set by the normal force <i>N</i>:</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> is the <b>coefficient of static friction</b>; <i>μ</i><sub>k</sub>, for a surface already sliding, is usually about a quarter smaller. Neither depends on how much area is touching. Wood on wood runs about 0.3 to 0.7.</p>
      <p>On the plane, <i>F</i> = <i>W</i> sin <i>θ</i> and <i>N</i> = <i>W</i> cos <i>θ</i>. Slipping starts when <i>F</i> = <i>μ</i><sub>s</sub><i>N</i>, at the <b>angle of static friction</b>:</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>This ${TI.m} kg block (<i>W</i> = ${f(TI.W)} N) has <i>μ</i><sub>s</sub> = ${TI.mus}, so it slips at ${f(TI.phi, 1)}°, whatever it weighs. There <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N and <i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N, exactly the limit.</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: 'A block on a plane tilting to the angle of friction',
  },
  {
    kicker: '7.1', title: 'Slip or tip', sub: 'two ways to lose equilibrium',
    body: `
      <p class="lede">Push a crate from the side and it can fail in two ways: it can <b>slide</b>, or it can <b>tip</b> over its front corner. Find the push for each, and the smaller one happens.</p>
      <p>This crate weighs ${TP.W} N, is ${TP.b} m wide, and is pushed ${TP.h} m up its side, with <i>μ</i><sub>s</sub> = ${TP.mus}.</p>
      <p><b>Slipping:</b> <i>N</i> = <i>W</i>, and friction reaches its limit when</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>Tipping:</b> on the point of tipping, the floor touches only at the front corner, so <i>N</i> and <i>F</i> act there. Moments about that corner:</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N comes first, so it slides. Watch <i>N</i>: as the push grows, its line moves toward the front by <i>x</i> = <i>Ph</i>/<i>W</i>, reaching ${f(TP.Pslip * TP.h / TP.W, 2)} m at 200 N, still inside the half-width of 0.5 m.</p>
      <p>Push higher than ${TP.hEq} m and the tipping push drops below 200 N: then it tips first. That is why you push a tall box low.</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: 'A crate pushed from the side',
  },
  {
    kicker: '7.2', title: 'A leaning ladder', sub: 'how flat before it slips?',
    body: `
      <p class="lede">A ${LA.L} m ladder weighing ${LA.W} N leans against a smooth wall. The wall can only push straight out, so the floor's friction alone keeps the foot from sliding out.</p>
      <p>Three equations, three unknowns: <i>N</i><sub>A</sub> and <i>F</i><sub>A</sub> at the foot, <i>N</i><sub>B</sub> at the wall.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>At 75° the foot needs only ${f(at75.F)} N of the ${f(at75.Fmax, 0)} N the floor can give (<i>μ</i> = ${LA.mu}). Lean it flatter and the need grows. It equals the limit when</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>The length and weight cancel: only <i>μ</i> sets the angle. Real ladders are set near 75° (a 4-to-1 rise to run), well clear of it.</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: 'A ladder leaning flatter until it slips',
  },
  {
    kicker: '7.3', title: 'Wedges', sub: 'a small push, a big lift',
    body: `
      <p class="lede">A <b>wedge</b> turns a sideways push into a large lift. Here a ${WE.a}° wedge is driven under an ${WE.W} kN block held in a smooth vertical guide, with <i>μ</i><sub>s</sub> = ${WE.mu} on both of the wedge's faces.</p>
      <p>Draw the block and the wedge apart. Friction on each face opposes the slip about to happen. The block alone, vertically:</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>The wedge, vertically, gives the floor's <i>N</i><sub>3</sub> = ${f(WE.N3, 0)} kN; horizontally, the push it takes:</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>With smooth faces it would take only ${f(WE.P0, 2)} kN; friction costs most of the effort. But it pays it back: pull the push away and the wedge stays put. Getting it out takes a pull of ${f(-WE.Pout, 2)} kN. The wedge is <b>self-locking</b>, which is why a doorstop works.</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: 'A wedge driven under a block in a guide',
  },
  {
    kicker: '7.4', title: 'Belt friction', sub: 'each turn multiplies the grip',
    body: `
      <p class="lede">Wrap a rope round a post and pull. The tension changes along the wrap, because friction holds a little at every point. Summing those bits gives</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> is the larger tension, on the side the rope is about to slip toward, and <i>β</i> is the wrap angle <b>in radians</b>. The post's radius doesn't appear.</p>
      ${tbl(['wrap', '<i>β</i>', 'hold <i>T</i><sub>1</sub>'], [['half a turn', 'π', `${f(M.holdOf(Math.PI))} N`], ['one turn', '2π', `${f(M.BELT_1)} N`], ['one and a half', '3π', `${f(M.BELT_15)} N`]])}
      <p>With a ${BE.T2} N load and <i>μ</i> = ${BE.mu}, each half turn divides the hold by <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}. A few turns and a hand holds a ship: that is how a sailor's cleat or a dockside bollard works. The same law sets how hard a belt can drive a pulley before it slips.</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: 'A rope wound round a post',
  },
];

export const PLATES = {
  tilt: { text: 'Friction (red) grows with the tilt until it meets its limit μsN, at the angle of friction.',
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [['<i>θ</i>', `${f(p.th)}°`], ['<i>F</i> needed', `${f(p.F)} N`], ['<i>μ</i><sub>s</sub><i>N</i>', `${f(p.Fmax)} N`], ['slips at', `${f(TI.phi)}°`]]; } },
  tip: { text: 'As the push grows, the normal force moves toward the front corner. Friction runs out first.',
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [['<i>P</i>', `${f(p.P)} N`], ['<i>x</i>', `${f(p.x, 2)} m`], ['slips at', `${f(TP.Pslip, 0)} N`], ['tips at', `${f(TP.Ptip)} N`]]; } },
  ladder: { text: 'The friction the foot needs (red) against the limit μN (the mark). They meet at 59°.',
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [['<i>θ</i>', `${f(th)}°`], ['<i>F</i><sub>A</sub> needed', `${f(r.F)} N`], ['<i>μN</i><sub>A</sub>', `${f(r.Fmax, 0)} N`], ['<i>θ</i><sub>min</sub>', `${f(LA.thMin)}°`]]; } },
  wedge: { text: 'The block and the wedge, with friction on all three sliding faces opposing the motion.',
    facts: () => [['<i>N</i><sub>2</sub>', `${f(WE.N2, 2)} kN`], ['<i>P</i>', `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ['to pull out', `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: 'The rope, the post and the load. Each radian of wrap cuts the holding force by e^(−0.3).',
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [['<i>β</i>', `${f(b / Math.PI, 2)}π`], ['<i>T</i><sub>2</sub>', `${BE.T2} N`], ['<i>T</i><sub>1</sub>', `${f(M.holdOf(b))} N`]]; } },
};
