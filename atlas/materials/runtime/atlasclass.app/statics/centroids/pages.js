// Chapter 8 of Statics, page by page: centroids and area moments of inertia (center of gravity, centroids by
// integration, composite areas, the second moment of area, the parallel-axis theorem, the radius of gyration).
// Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = (x, n = 2) => `${f(x / 1e6, n)} × 10<sup>6</sup>`;
const LP = M.LP, TS = M.TS, PK = M.PLK, IB = M.IB, SQ = M.SQ;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 6, dist: o.dist ?? 11 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const [WEB, FL] = TS.parts;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Centroids', sub: 'where a body balances',
    body: `
      <p class="lede">Every bit of a body has weight, but for equilibrium we can replace all of it with one force: the total weight, acting at the <b>center of gravity</b> <i>G</i>.</p>
      <p>For a flat plate of even thickness and material, <i>G</i> is the <b>centroid</b> of its area, the average position of the area:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>Hang a plate from a pin and it turns until <i>G</i> is straight below the pin, since anywhere else its weight would have a moment about it. Scribe the vertical line, hang it from a second hole, and the two lines cross at <i>G</i>.</p>
      <p>This L-plate has ${LP.a} m legs ${LP.t} m wide. Split it into the upright (${f(LP.parts[0].A, 2)} m²) and the foot (${f(LP.parts[1].A, 2)} m²):</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>and <i>ȳ</i> = ${f(LP.y, 3)} m by symmetry. That point is in the gap of the corner, off the metal: a centroid doesn't have to lie in the body.</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: 'An L-plate hung from two holes',
  },
  {
    kicker: '8.1', title: 'Centroids by integration', sub: 'add up thin strips',
    body: `
      <p class="lede">For a curved or sloping edge, cut the area into thin strips and let the sums become integrals:</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>For a triangle of base <i>b</i> and height <i>h</i>, a strip at height <i>y</i> is <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i> wide, so d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>A third of the way up, whatever the triangle's shape: the wide strips near the base pull the average down.</p>
      <p>The same integral for a half-disc of radius <i>r</i> gives <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> above its diameter. Engineers rarely integrate twice: tables list the centroids of the standard shapes, and composite areas are built from them.</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: 'A triangle swept by a thin strip',
  },
  {
    kicker: '8.2', title: 'Composite areas', sub: 'shapes you already know',
    body: `
      <p class="lede">Most sections are built from rectangles, triangles and circles. Find each one's area and centroid, then take the weighted average. A hole counts as a <b>negative area</b>.</p>
      <p>This T-section is a ${TS.fw} × ${TS.ft} mm flange on a ${TS.ww} × ${TS.wh} mm web. Measure <i>ỹ</i> from the bottom:</p>
      ${tbl(['part', '<i>A</i> (mm²)', '<i>ỹ</i> (mm)', '<i>ỹA</i> (mm³)'], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>Symmetry gives <i>x̄</i> on the web's center line. The two parts have equal areas, so the centroid is halfway between theirs.</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: 'A T-section taken apart',
  },
  {
    kicker: '8.3', title: 'Moment of inertia of an area', sub: 'how far the area is spread from an axis',
    body: `
      <p class="lede">A beam resists bending by stretching and squeezing its material, and material far from the bending axis does far more. The measure of that is the <b>second moment of area</b>, or area moment of inertia:</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>Each strip counts by the square of its distance <i>y</i> from the axis. For a rectangle <i>b</i> wide and <i>h</i> deep, about the axis through its centroid:</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>Lay a ${PK.b} × ${PK.h} mm plank flat and <i>Ī</i> = ${e6(PK.flat)} mm⁴. Stand it on edge and <i>Ī</i> = ${e6(PK.edge)} mm⁴: ${f(PK.edge / PK.flat, 0)} times as much, the square of 200/50. That is why floor joists stand on edge.</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: 'A plank turned from flat to on edge',
  },
  {
    kicker: '8.4', title: 'The parallel-axis theorem', sub: 'moving a moment of inertia',
    body: `
      <p class="lede">Tables give each shape's <i>Ī</i> about its own centroid axis. To move it to a parallel axis a distance <i>d</i> away:</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p>The <i>Ad</i>² term is never negative, so <i>I</i> is smallest about the centroid axis.</p>
      <p>The T-section from 8.2, about its own centroid axis 80 mm up: each part sits ${f(Math.abs(WEB.d), 0)} mm from it.</p>
      ${tbl(['part', '<i>Ī</i> (mm⁴)', '<i>Ad</i>² (mm⁴)', '<i>I</i> (mm⁴)'], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>The flange's own <i>Ī</i> is tiny, but it sits far from the axis: the <i>Ad</i>² term does almost all the work.</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: 'The T-section, part by part',
  },
  {
    kicker: '8.5', title: 'Radius of gyration', sub: 'and why beams are shaped like an I',
    body: `
      <p class="lede">The <b>radius of gyration</b> squeezes a section into one number: the distance at which all its area, gathered in a thin strip, would have the same <i>I</i>.</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>Take ${IB.A} mm² of steel. As a solid square bar (${f(SQ.s)} mm a side), <i>I</i> = ${e6(SQ.I)} mm⁴ and <i>k</i> = ${f(SQ.k)} mm. Reshaped as an I-beam ${IB.hw + 2 * IB.tf} mm deep, with ${IB.bf} × ${IB.tf} mm flanges and a ${IB.tw} mm web:</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>The same steel is ${f(IB.ratio)} times as hard to bend, with <i>k</i> = ${f(IB.k)} mm. The flanges sit where bending stress is highest; the web just holds them apart.</p>
      <p>In mechanics of materials, <i>k</i> also sets how slender a column is, and so how easily it buckles.</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: 'A square bar reshaped into an I-beam',
  },
];

export const PLATES = {
  cg: { text: 'Hung from either hole, the plate turns until the centroid G is under the pin.',
    facts: () => [['area', `${f(LP.A, 2)} m²`], ['<i>x̄</i>', `${f(LP.x, 3)} m`], ['<i>ȳ</i>', `${f(LP.y, 3)} m`]] },
  integrate: { text: 'One strip dA at height y; summed from base to tip, their average height is h/3.',
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [['<i>y</i>', `${f(Math.min(p.y, M.TRI.h), 2)} m`], ['strip width', `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ['<i>ȳ</i>', `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: 'The T as a web and a flange, each with its own centroid; together, 80 mm up.',
    facts: () => [['web', `${WEB.A} mm² at ${WEB.y} mm`], ['flange', `${FL.A} mm² at ${FL.y} mm`], ['<i>ȳ</i>', `${TS.y} mm`]] },
  inertia: { text: 'The axis stays put; turning the plank moves its area away from it.',
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ['<i>I</i>', `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ['on edge', `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: 'Each part’s own centroid axis, and its distance d from the T’s.',
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ['<i>I</i>', `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: 'The same area of steel, its flanges moved far from the axis.',
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ['<i>I</i>', `${e6(m.I)} mm⁴`], ['<i>k</i>', `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
