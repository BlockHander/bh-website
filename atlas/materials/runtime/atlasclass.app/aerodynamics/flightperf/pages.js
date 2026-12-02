// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Airplane performance', sub: 'the four forces',
    body: `
      <p class="lede">Everything so far comes together in four forces on the whole airplane: <b>lift</b>, <b>weight</b>, <b>thrust</b> and <b>drag</b>. In steady, level flight they balance in pairs:</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>This chapter follows one hypothetical four-seat airplane: ${f(A.W / 1000, 0)} kN, on the ${A.b} m by ${f(A.S / A.b, 1)} m wing of Chapter 4 (<i>S</i> = ${A.S} m², <i>AR</i> = ${f(A.AR, 2)}). Cruising at ${A.Vcr} m/s at sea level it needs only ${f(A.Dcr, 0)} N of thrust to hold up ${f(A.W / 1000, 0)} kN: a lift-to-drag ratio of ${f(A.W / A.Dcr, 1)}.</p>
      <p>Performance asks what follows from those balances: how slowly it can fly, how far it glides, how tightly it turns.</p>
      <p class="hintline">Thrust and drag are drawn 5 times larger than lift and weight.</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: 'Level cruise at 50 m/s',
  },
  {
    kicker: '6.1', title: 'The drag polar', sub: 'the best lift-to-drag ratio',
    body: `
      <p class="lede">The whole airplane’s drag coefficient is a part that doesn’t depend on lift (skin friction and pressure drag, Chapter 3) plus the induced drag of Chapter 4:</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>For the whole airplane the efficiency <i>e</i> is lower than the wing’s alone, because the fuselage and tail spoil the lift distribution. Here <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0} and <i>e</i> = ${A.e}, values typical of a fixed-gear trainer, so <i>K</i> = ${f(A.K, 4)}.</p>
      <p>A line from the origin to a point on the polar has slope <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>. The steepest one just touches the curve, where the two parts of the drag are equal:</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>For this airplane that is <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)} and (<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)}. Airliners reach 17 to 20, and the best gliders 50 or more.</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: 'The drag polar and its tangent',
  },
  {
    kicker: '6.2', title: 'Drag against speed', sub: 'the minimum-drag speed',
    body: `
      <p class="lede">In level flight the lift must equal the weight at every speed. Fly slower and the wing needs a higher <i>C<sub>L</sub></i>, so the induced drag climbs; fly faster and the parasite drag climbs with the dynamic pressure:</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>The first part grows as <i>V</i>², the second falls as 1/<i>V</i>². Their sum is least where they are equal, at the best <i>L</i>/<i>D</i>:</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>For this airplane at sea level, <i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s and the drag there is ${f(A.Dmin, 0)} N, the weight over ${f(A.LDmax, 1)}. Below that speed, flying slower takes <i>more</i> thrust: the <b>region of reversed command</b>, which pilots meet on a slow final approach.</p>
      <p class="hintline">The airplane stalls at ${f(A.Vs, 1)} m/s, the left edge of the curve (6.4).</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: 'Parasite, induced and total drag',
  },
  {
    kicker: '6.3', title: 'Gliding', sub: 'how far, engine off',
    body: `
      <p class="lede">With the engine off, the airplane trades height for speed. Gravity’s pull along the path balances the drag, and the rest of the weight is held by the lift:</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>The glide angle depends only on <i>L</i>/<i>D</i>, not on the weight. The flattest glide is at (<i>L</i>/<i>D</i>)<sub>max</sub>: γ = ${f(A.gamma / M.DEG, 1)}°, so from ${f(G.h / 1000, 0)} km up this airplane can glide ${f(G.dist / 1000, 1)} km, flown at about ${f(A.Vmd, 0)} m/s and sinking ${f(A.sink, 1)} m/s.</p>
      <p>A heavier airplane glides at the same angle, only faster. In 2001 an Airbus A330 that ran out of fuel over the Atlantic (Air Transat 236) glided about 120 km to a landing in the Azores.</p>
      <p class="hintline">Drawn at the true angle. Drag is drawn 5 times larger.</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: 'A glide at the best lift-to-drag ratio',
  },
  {
    kicker: '6.4', title: 'Stall speed and turns', sub: 'why a steep turn stalls sooner',
    body: `
      <p class="lede">The slowest the airplane can fly is where the wing reaches <i>C<sub>L,</sub></i><sub>max</sub> (Chapter 2). With <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax} clean:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>which is ${f(A.Vs, 1)} m/s (${f(kt(A.Vs), 0)} knots) at sea level. Flaps raise <i>C<sub>L,</sub></i><sub>max</sub> to land slower.</p>
      <p>To turn, the airplane banks by φ. Lift tilts inward; its vertical part must still hold the weight, so lift grows to <i>n</i> times the weight, the <b>load factor</b>, and the stall speed grows with it:</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>bank φ</th><th><i>n</i></th><th>stall speed</th><th>radius at ${M.TURN.V} m/s</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>At 60° the wing carries twice the weight and stalls ${f((Math.SQRT2 - 1) * 100, 0)}% faster, which is why a steep turn at low speed is dangerous.</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: 'A banked turn',
  },
];

export const PLATES = {
  forces: { text: `Lift and weight are about ${f(A.W / A.Dcr, 0)} times larger than thrust and drag. That ratio, L/D, is what the rest of the chapter turns on.`,
    facts: () => [['weight = lift', `${f(A.W, 0)} N`], ['thrust = drag at 50 m/s', `${f(A.Dcr, 0)} N`], ['C_L in cruise', f(M.CLat(A.Vcr), 3)], ['L/D in cruise', f(A.W / A.Dcr, 1)]] },
  polar: { text: `Each point on the curve is the airplane at one lift coefficient, so at one speed. The red line runs from the origin to it; its slope is L/D. The blue line is the steepest that still touches the curve.`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ['best L/D', `${f(A.LDmax, 2)} at C_L ${f(A.CLmd, 3)}`]]; } },
  drag: { text: `Parasite drag rises as V²; induced drag falls as 1/V². The red total has its minimum where they cross.`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `With no thrust, the weight leaning along the path is what pulls the airplane forward against its drag.`,
    facts: () => [['best L/D', f(A.LDmax, 2)], ['glide angle γ', `${f(A.gamma / M.DEG, 2)}°`], ['best-glide speed', `${f(A.Vmd, 1)} m/s`], ['sink rate', `${f(A.sink, 2)} m/s`], [`from ${f(G.h, 0)} m`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `The red lift tilts with the wings. Its vertical part balances the ink weight; its inward part, in blue, is the force that turns the airplane.`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [['bank φ', `${f(phi / M.DEG, 1)}°`], ['load factor n', f(n, 3)], ['stall speed', `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ['radius at 50 m/s', `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
