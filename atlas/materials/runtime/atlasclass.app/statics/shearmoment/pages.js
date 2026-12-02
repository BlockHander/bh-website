// Chapter 6 of Statics, page by page: internal forces (internal loadings at a section, shear and bending-moment
// equations and diagrams, the relations between load, shear and moment, the cantilever, and cables). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const PB = M.PB, UB = M.UB, CB = M.CB, CL = M.CBL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 6, dist: o.dist ?? 18 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Internal forces', sub: 'what holds a beam together inside',
    body: `
      <p class="lede">Support reactions keep a beam in place. To design it, we need what each part of the beam does to the next: the <b>internal loadings</b>.</p>
      <p>Cut the beam at any section. Each segment is a body in equilibrium, so the cut face must carry whatever balances it: a <b>normal force</b> <i>N</i> along the beam, a <b>shear force</b> <i>V</i> across it, and a <b>bending moment</b> <i>M</i>. On the other face they are equal and opposite (Newton's third law).</p>
      <p>This is chapter 4's beam: ${PB.P} kN at ${PB.a} m, so <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN and <i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN. Cut it at <i>x</i> left of the load, and the left segment gives</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>There are no horizontal loads, so <i>N</i> = 0. The usual <b>sign convention</b>: on the left segment's right face, positive <i>V</i> points down and positive <i>M</i> turns counterclockwise. A positive moment sags the beam, squeezing its top and stretching its bottom.</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: 'A beam cut at a travelling section',
  },
  {
    kicker: '6.1', title: 'Shear and moment diagrams', sub: 'V(x) and M(x), drawn',
    body: `
      <p class="lede">Repeat the cut at every <i>x</i> and plot the answers. The <b>shear diagram</b> and <b>moment diagram</b> show at a glance where the beam works hardest.</p>
      ${tbl(['region', '<i>V</i> (kN)', '<i>M</i> (kN·m)'], [['0 < <i>x</i> < 2 m', f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ['2 < <i>x</i> < 6 m', f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>A point load makes the shear <b>jump</b> by the load: from +${f(PB.Ay, 0)} to ${f(PB.Ay - PB.P, 0)} kN. The moment rises in a straight line to its peak, ${f(PB.Mmax, 0)} kN·m, right under the load, and falls back to zero at the roller.</p>
      <p>The peak is where the shear changes sign. That isn't luck; the next page shows why.</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: 'The beam over its V and M diagrams',
  },
  {
    kicker: '6.2', title: 'Load, shear and moment', sub: 'each diagram is the slope of the next',
    body: `
      <p class="lede">Balance a thin slice d<i>x</i> of beam under a distributed load <i>w</i> (down positive) and two relations fall out:</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>The slope of the shear diagram is minus the load; the slope of the moment diagram is the shear. Integrated: the change in <i>M</i> between two points is the area under the <i>V</i> diagram between them.</p>
      <p>A ${UB.w} kN/m load on the ${UB.L} m beam: each support takes ${f(UB.R, 0)} kN, and</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>The shear falls in a straight line and crosses zero at mid-span, so there the moment's slope is zero: the peak, <i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m. Check by area: the <i>V</i> triangle from 0 to 3 m is ½(12)(3) = 18. Uniform loads make parabolic moment diagrams.</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: 'A uniformly loaded beam and its diagrams',
  },
  {
    kicker: '6.3', title: 'Cantilevers', sub: 'hogging, and a fixed end',
    body: `
      <p class="lede">A <b>cantilever</b> is held only at one end, by a fixed support (4.1). Diving boards, balconies and airplane wings are cantilevers.</p>
      <p>Cut this ${CB.L} m cantilever at <i>x</i> and keep the <i>right</i> segment: then the wall's reactions never enter. Only the ${CB.P} kN tip load acts on it:</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>The moment is negative all along: the beam <b>hogs</b>, stretching its top. It is largest at the wall, ${f(-CB.MA, 0)} kN·m, which is exactly the moment the wall must supply, and zero at the free tip.</p>
      <p>That is why cantilevers are deepest at their root, and why a wing is thickest where it meets the body.</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: 'A cantilever and its diagrams',
  },
  {
    kicker: '6.4', title: 'Cables', sub: 'only tension, so the shape carries the load',
    body: `
      <p class="lede">A cable can't carry shear or moment. It takes up whatever shape lets pure tension balance the load. Under a load spread evenly along the span, that shape is a <b>parabola</b>.</p>
      <p>Cut the cable at its lowest point: the tension there is horizontal, <i>T</i><sub>0</sub>. Moments about a tower for half the span give</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>The horizontal part of the tension is the same all along the cable; the vertical part grows toward the towers, where it carries half the deck each.</p>
      ${tbl(['', 'value'], [['span <i>L</i>, sag <i>h</i>', `${CL.L} m, ${CL.h} m`], ['deck load <i>w</i>', `${CL.w} kN/m`], ['<i>T</i><sub>0</sub> = 20(60²)/(8·6)', `${f(CL.T0, 0)} kN`], ['vertical at each tower, <i>wL</i>/2', `${f(CL.V, 0)} kN`], ['<i>T</i><sub>max</sub> = √(1500² + 600²)', `${f(CL.Tmax)} kN`]])}
      <p>Halve the sag and the horizontal pull doubles: a cable pulled nearly straight needs enormous tension, as chapter 2's ring showed.</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: 'A suspension cable carrying a deck',
  },
];

export const PLATES = {
  cut: { text: 'The two segments and the shear and moment on their cut faces: equal and opposite.',
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [['<i>x</i>', `${f(x, 2)} m`], ['<i>V</i>', `${f(v.V)} kN`], ['<i>M</i>', `${f(v.M)} kN·m`]]; } },
  diagram: { text: 'Shear jumps at the point load; the moment peaks there.',
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [['<i>x</i>', `${f(x, 2)} m`], ['<i>V</i>', `${f(v.V)} kN`], ['<i>M</i>', `${f(v.M)} kN·m`], ['largest <i>M</i>', `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: 'A straight shear line and a parabolic moment, peaking where the shear is zero.',
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [['<i>x</i>', `${f(x, 2)} m`], ['<i>V</i>', `${f(v.V)} kN`], ['<i>M</i>', `${f(v.M)} kN·m`], ['largest <i>M</i>', `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: 'Constant shear; a moment that grows from the tip to the wall.',
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [['<i>x</i>', `${f(x, 2)} m`], ['<i>V</i>', `${f(v.V)} kN`], ['<i>M</i>', `${f(v.M)} kN·m`]]; } },
  cable: { text: 'The main cable, its hangers and the deck. The horizontal pull is the same everywhere along the cable.',
    facts: () => [['<i>T</i><sub>0</sub>', `${f(CL.T0, 0)} kN`], ['<i>T</i><sub>max</sub>', `${f(CL.Tmax)} kN`], ['angle at the tower', `${f(CL.ang)}°`]] },
};
