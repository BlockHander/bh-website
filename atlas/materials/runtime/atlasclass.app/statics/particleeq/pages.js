// Chapter 2 of Statics, page by page: equilibrium of a particle (the free-body diagram, springs, cables and pulleys,
// coplanar force systems, a design load, and three-dimensional systems). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const R = M.RING, S = M.SPR, P = M.PUL, D = M.D3;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Equilibrium of a particle', sub: 'ΣF = 0',
    body: `
      <p class="lede">A body is in <b>equilibrium</b> when it is at rest, or moving at constant velocity. By Newton's first law, that happens exactly when the forces on it add to zero: <b>ΣF</b> = <b>0</b>.</p>
      <p>When all the forces meet at one point, the body can be treated as a <b>particle</b>. Here a ${R.m} kg crate hangs from a ring held by two cables. Three forces act on the ring: the two cable tensions and the crate's weight, <i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N.</p>
      <p>The first step in every statics problem is the <b>free-body diagram</b>: draw the body alone, cut free from everything touching it, and draw every force those things put on it. Nothing else. In the figure the ring's three forces grow out of it.</p>
      <p>A cable can only pull, along its own length. So each tension's direction is known before any arithmetic; only its size is unknown. Two unknowns, and in a plane, two equations: ΣF<sub>x</sub> = 0 and ΣF<sub>y</sub> = 0.</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: 'A ring and its free-body diagram',
  },
  {
    kicker: '2.1', title: 'Springs', sub: 'F = ks',
    body: `
      <p class="lede">A linear elastic spring pulls back with a force proportional to how far it is stretched (or pushes, if compressed): <i>F</i> = <i>ks</i>.</p>
      <p><i>k</i> is the <b>stiffness</b> in N/m, and <i>s</i> = <i>l</i> − <i>l</i><sub>0</sub> is the <b>deformation</b>: the spring's length now minus its unstretched length.</p>
      <p>A ${S.m} kg load is hung on a spring with <i>k</i> = ${S.k} N/m and <i>l</i><sub>0</sub> = ${S.l0} m. At rest the spring carries the whole weight:</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>so it hangs ${f(S.l, 3)} m long. In the figure the load is lowered on by hand: while the hand still carries part of it (blue), the spring is stretched less. A spring's stretch measures its force, which is how a spring scale works.</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: 'A spring taking up a load',
  },
  {
    kicker: '2.2', title: 'Cables and pulleys', sub: 'a pulley turns a force, it doesn’t change it',
    body: `
      <p class="lede">Statics treats cables as weightless and inextensible, and pulleys as frictionless. Then a cable carries the <b>same tension</b> everywhere along it, even as it bends over a pulley.</p>
      <p>A ${P.m} kg block hangs from a cable over a pulley, so the tension is <i>T</i> = ${f(P.W)} N on both sides, whatever angle the free end leaves at.</p>
      <p>The pulley's axle, though, feels both tensions. With the free end at θ from the vertical, the two add to</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', 'axle load'], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>A pulley that turns a rope straight back on itself carries twice the load. That is what its bracket must be designed for.</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: 'A cable over a frictionless pulley',
  },
  {
    kicker: '2.3', title: 'Coplanar force systems', sub: 'two equations, two unknowns',
    body: `
      <p class="lede">Back to the ring. With <i>x</i> to the right and <i>y</i> up, write each force's components and set both sums to zero.</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>The first gives <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub>; put that in the second:</p>
      ${tbl(['', 'tension'], [['<i>T</i><sub>1</sub> (30° cable)', `${f(R.T1)} N`], ['<i>T</i><sub>2</sub> (45° cable)', `${f(R.T2)} N`]])}
      <p>Both tensions come out positive, so both cables really pull: the guessed directions were right. A negative answer would mean a cable must push, which it can't.</p>
      <p>Drawn tip to tail, three forces in equilibrium close a triangle (right of the rig). Each tension is less than the weight here, but flatten the cables and they climb past it.</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: 'The ring’s force triangle',
  },
  {
    kicker: '2.4', title: 'The largest safe load', sub: 'which cable fails first',
    body: `
      <p class="lede">Design turns the question around: given what each cable can carry, how heavy a crate can hang?</p>
      <p>The equations of 2.3 are linear, so each tension is a fixed fraction of the weight: <i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i> and <i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i>. If either cable breaks at ${M.CAP} N, the 45° cable reaches it first:</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>At that load cable 1 carries only ${f(M.K1 * M.WMAX, 0)} N. In the figure the crate grows from 100 kg to 260 kg; past ${f(M.MMAX, 0)} kg the 45° cable turns red.</p>
      <p>Always check every member against its own limit: the one that governs is not always the one that looks steepest.</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: 'The rig loaded until a cable gives',
  },
  {
    kicker: '2.5', title: 'Three-dimensional systems', sub: 'three equations, three unknowns',
    body: `
      <p class="lede">In space ΣF = 0 gives three equations, ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0, enough for three unknown tensions.</p>
      <p>A ${D.m} kg crate (<i>W</i> = ${f(D.W, 0)} N) hangs from ring O on cables to A (${D.A.join(', ')}) m, B (${D.B.join(', ')}) m and C (${D.C.join(', ')}) m. Write each tension as <i>T</i> times its unit vector (chapter 1.5): OA and OB are 3 m long, OC 5 m.</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>So <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub>, then <i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>, and (20/9)<i>T</i><sub>A</sub> = 981 N:</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: 'A crate hung from three cables',
  },
];

export const PLATES = {
  ring: { text: 'The ring, cut free: two cable tensions along the cables and the weight hanging below. Their sum is zero.',
    facts: () => [['<i>W</i> = <i>mg</i>', `${f(R.W, 0)} N`], ['<i>T</i><sub>1</sub>', `${f(R.T1)} N`], ['<i>T</i><sub>2</sub>', `${f(R.T2)} N`]] },
  spring: { text: 'The spring force is k times the stretch. While a hand helps hold the load, the spring stretches less.',
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [['stretch <i>s</i>', `${f(p.s, 3)} m`], ['spring force <i>ks</i>', `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: 'The tension is the same on both sides. The axle carries their vector sum.',
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [['<i>T</i>', `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ['axle load', `${f(M.axleOf(th))} N`]]; } },
  solve: { text: 'Three forces in equilibrium, slid tip to tail, make a closed triangle.',
    facts: () => [['<i>W</i>', `${f(R.W, 0)} N`], ['<i>T</i><sub>1</sub>', `${f(R.T1)} N`], ['<i>T</i><sub>2</sub>', `${f(R.T2)} N`]] },
  maxload: { text: `Each tension grows in step with the load. The 45° cable reaches ${M.CAP} N first.`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ['<i>T</i><sub>1</sub>', `${f(M.K1 * W, 0)} N`], ['<i>T</i><sub>2</sub>', `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: 'Three cables in space hold the ring. Each tension acts along its own cable.',
    facts: () => [['<i>T</i><sub>A</sub>', `${f(D.TA, 2)} N`], ['<i>T</i><sub>B</sub>', `${f(D.TB, 2)} N`], ['<i>T</i><sub>C</sub>', `${f(D.TC, 2)} N`]] },
};
