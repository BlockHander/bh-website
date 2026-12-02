// Chapter 4 of Statics, page by page: equilibrium of a rigid body (conditions, supports and their reactions, free-body
// diagrams and the three equations in 2D, two- and three-force members, equilibrium in 3D, and constraints and
// statical determinacy). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const SB = M.SB, BR = M.BR, PT = M.PLT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 15 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Equilibrium of a rigid body', sub: 'forces and moments both balance',
    body: `
      <p class="lede">A particle only needs its forces to balance. A real body can also turn, so it needs one more condition: the moments must balance too.</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>In a plane that is three equations: Σ<i>F</i><sub>x</sub> = 0, Σ<i>F</i><sub>y</sub> = 0 and Σ<i>M</i><sub>O</sub> = 0 about any point O you like.</p>
      <p>A ${M.BM.P} kN load sits on a ${M.BM.L} m beam with a pin at A and a roller at B. Take moments about A, so A's own unknowns drop out:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>With the load ${M.A_TEXT} m from A, <i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN and Σ<i>F</i><sub>y</sub> = 0 leaves <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN. Roll the load along, as in the figure, and the support nearer to it always carries more.</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: 'A load rolling along a beam',
  },
  {
    kicker: '4.1', title: 'Supports and reactions', sub: 'a support pushes back in the ways it stops motion',
    body: `
      <p class="lede">A support exerts a force in each direction it prevents the body from moving, and a moment if it prevents turning. Those are the <b>reactions</b>, the unknowns of the free-body diagram.</p>
      ${tbl(['support', 'unknowns', 'what it can exert'], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p>A <b>roller</b> stops motion into its surface only, so it gives one force normal to it. A <b>pin</b> stops sliding every way but lets the member rotate: two force components. A <b>fixed support</b> stops rotation too, so it adds a moment. A <b>cable</b> or a pin-ended link pulls along its own line.</p>
      <p>The direction you draw an unknown in doesn't matter: a negative answer just means it acts the other way. What matters is drawing every reaction the support can give, and none it can't.</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: 'Four supports and their reactions',
  },
  {
    kicker: '4.2', title: 'Solving in two dimensions', sub: 'free body, then three equations',
    body: `
      <p class="lede">The recipe: cut the body free, replace every support by its reactions, resolve every load, then write the three equations, choosing a moment point that kills as many unknowns as it can.</p>
      <p>This beam carries a ${SB.P} kN load on a 3-4-5 slope at ${SB.xP} m (<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN, <i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN) and ${SB.w} kN/m over its last 3 m, which acts as ${f(SB.W, 0)} kN at ${SB.xW} m (3.6).</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [['<i>B</i><sub>y</sub>', `${f(SB.By, 0)} kN up`], ['<i>A</i><sub>y</sub>', `${f(SB.Ay, 0)} kN up`], ['<i>A</i><sub>x</sub>', `${f(SB.Ax, 0)} kN right`]])}
      <p>Check with a fourth equation, moments about B: −11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0. It balances.</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: 'A beam cut free and its reactions',
  },
  {
    kicker: '4.3', title: 'Two-force members', sub: 'equal, opposite, along the member',
    body: `
      <p class="lede">A member loaded only at two points, with no load between, is a <b>two-force member</b>. For it to balance, the two forces must be equal, opposite and along the line through the two points.</p>
      <p>So its direction is known without any arithmetic, and only one unknown remains: its size. Struts, links and truss bars are two-force members.</p>
      <p>The strut CD props a ${BR.L} m bracket beam that carries ${BR.P} kN at its end. The strut runs at 45°, so it pushes the beam at D along that line. Moments about the pin A on the beam:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>gives <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN, in compression. The strut carries more than twice the load because it is attached closer to the wall than the load is.</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: 'A bracket propped by a two-force strut',
  },
  {
    kicker: '4.4', title: 'Three-force members', sub: 'three forces meet at a point',
    body: `
      <p class="lede">If a body balances under exactly three forces, their lines of action must all pass through one point (or all be parallel). Otherwise the third force would have a moment about the meeting point of the other two.</p>
      <p>The bracket beam AB is a three-force member: the ${BR.P} kN load, the strut force at D, and the pin force at A. The load's line (<i>x</i> = 3 m) and the strut's line (<i>y</i> = <i>x</i> − 2) meet at K (${BR.K.map(v => f(v, 0)).join(', ')}) m. So the pin force at A must point along AK, a 1-in-3 slope.</p>
      <p>The equations agree: on the beam, Σ<i>F</i><sub>x</sub> = 0 gives <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN and Σ<i>F</i><sub>y</sub> = 0 gives <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN. That is ${f(BR.A, 2)} kN, pulling A in and down, along the 3-to-1 line through K.</p>
      <p>The pin pulls down because the strut pushes up harder than the load pushes down.</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: 'Three lines of action meeting at K',
  },
  {
    kicker: '4.5', title: 'Equilibrium in three dimensions', sub: 'six equations',
    body: `
      <p class="lede">In space, ΣF = 0 and ΣM = 0 are each three equations: six in all. A body supported by more general supports (ball-and-socket joints, journal bearings, hinges) can need all six.</p>
      <p>A ${PT.a} m × ${PT.b} m slab rests on columns at A (0, 0), B (${PT.a}, 0) and C (0, ${PT.b}) m, and carries ${PT.P} kN at (${PT.x}, ${PT.y}) m. All the forces are vertical, so only three equations are useful: Σ<i>F</i><sub>z</sub>, and moments about the <i>x</i> and <i>y</i> axes, which run through A.</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>Move the load past the line BC and <i>A</i><sub>z</sub> would come out negative: column A would have to pull the slab down, and a column that only pushes would let it tip.</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: 'A slab on three columns',
  },
  {
    kicker: '4.6', title: 'Constraints and determinacy', sub: 'enough supports, and the right ones',
    body: `
      <p class="lede">Three equations can find three unknowns. Whether the reactions can be found by statics alone depends on how many there are, and how they are arranged.</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>Statically indeterminate</b>: more reactions than equations. The extra supports are <b>redundant</b>; finding their share needs the beam's stiffness (mechanics of materials), not statics.</p>
      <p><b>Improperly constrained</b>: enough reactions, but all parallel (or all through one point), so they can't resist every motion. Three rollers on a flat surface give three vertical forces and nothing to stop the beam rolling sideways, as the nudge in the figure shows.</p>
      <p>Before solving, count the unknowns and check their lines can resist sliding both ways and turning.</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: 'Three beams, three kinds of support',
  },
];

export const PLATES = {
  beam: { text: 'The beam cut free: the load and the two support reactions. Their forces and their moments both balance.',
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [['load at', `${f(a, 2)} m`], ['<i>A</i><sub>y</sub>', `${f(r.Ay, 2)} kN`], ['<i>B</i><sub>y</sub>', `${f(r.By, 2)} kN`]]; } },
  supports: { text: 'Roller, pin, fixed support and cable, each with the reactions it can give.',
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: 'The supports replaced by their reactions: three unknowns, three equations.',
    facts: () => [['<i>A</i><sub>x</sub>', `${f(SB.Ax, 0)} kN`], ['<i>A</i><sub>y</sub>', `${f(SB.Ay, 0)} kN`], ['<i>B</i><sub>y</sub>', `${f(SB.By, 0)} kN`]] },
  twoforce: { text: 'The strut pulled out: one force at each pin, equal and opposite, along CD.',
    facts: () => [['<i>F</i><sub>CD</sub>', `${f(BR.F, 2)} kN (compression)`], ['angle', '45°']] },
  threeforce: { text: 'The beam’s three forces: the load, the strut’s push and the pin’s pull all pass through K.',
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ['<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>', `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ['|<i>F</i><sub>A</sub>|', `${f(BR.A, 2)} kN`]] },
  plate: { text: 'A slab with one load and three column reactions, all vertical.',
    facts: () => [['<i>A</i><sub>z</sub>', `${f(PT.A, 0)} kN`], ['<i>B</i><sub>z</sub>', `${f(PT.B, 0)} kN`], ['<i>C</i><sub>z</sub>', `${f(PT.C, 0)} kN`]] },
  determinacy: { text: 'Three beams: three reactions arranged well, five reactions, and three reactions that are all parallel.',
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};
