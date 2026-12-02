// Chapter 3, page by page: the forces still water puts on walls, gates and floating things, and water that moves
// as a solid. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 5 });
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;
const ph = (k, s) => M.phase(k, s);
const Q = M.GATE, R = M.ARC.R;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Forces on surfaces and buoyancy', sub: 'adding up the pressure',
    body: `
      <p class="lede">Chapter 2 gave the pressure at every point in still water. An engineer designing a dam, a gate or a hull needs the total: one force, how big, and where it acts.</p>
      <p>On a vertical wall ${M.WALL.b} m wide holding water ${M.WALL.H} m deep, the pressure grows from zero at the surface to γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa at the bottom. Drawn as arrows, it makes a triangle: the <b>pressure prism</b>. Its volume is the force, and the force acts through its centroid:</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>The centroid of a triangle is a third of the way up from its wide end, so <i>F<sub>R</sub></i> acts ${f(M.WALL.H / 3, 0)} m above the bottom, ${f(M.wallYR(M.WALL.H), 0)} m below the surface. The force grows with the <i>square</i> of the depth: double the water, four times the force, which is why dams are thickest at the base.</p>
      <p>The atmosphere is left out because it pushes on both sides of the wall and cancels: all pressures in this chapter are gauge.</p>`,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: 'A wall and its pressure prism',
  },
  {
    kicker: '3.1', title: 'Force on a plane surface', sub: 'F = γ h_c A',
    body: `
      <p class="lede">For any flat surface, at any angle, add up <i>p dA</i> = γ<i>h dA</i> over it. The integral of <i>h dA</i> is the area times the depth of its centroid, so the answer is simple:</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>The magnitude is the pressure at the centroid times the area, whatever the shape or tilt. The direction is normal to the surface.</p>
      <p>The gate is ${Q.L} m by ${Q.b} m in a wall sloping at ${Q.theta}°, its top edge ${Q.y1} m down the slope. Its centroid is ${f(M.gateYc(), 2)} m down the slope, so</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>As the water level rises and falls, <i>h<sub>c</sub></i> follows it one for one, and so does the force.</p>`,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: 'An inclined gate',
  },
  {
    kicker: '3.2', title: 'The center of pressure', sub: 'where the force acts',
    body: `
      <p class="lede">The force is not at the centroid. Pressure grows with depth, so the lower part of a surface is pushed harder, and the resultant acts lower down, at the <b>center of pressure</b>. Balancing moments about the surface line gives</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>where <i>y</i> is measured along the plane of the surface from the free surface and <i>I<sub>xc</sub></i> is the area’s second moment about a horizontal axis through its centroid (<i>bh</i>³/12 for a rectangle).</p>
      ${rows(['top of the gate', 'y_c', 'y_R', 'y_R − y_c'], [0, 0.5, 1.5, 3].map(d => [`${f(d, 1)} m down`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>A ${M.COP.h} m gate at the surface has its center of pressure two-thirds of the way down. Lower it, and the pressure across it becomes more nearly uniform: the gap closes, as 1/<i>y<sub>c</sub></i>. For the inclined gate of 3.1, <i>y<sub>R</sub></i> = ${f(M.gateYR(), 3)} m down the slope, ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm below its centroid.</p>`,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: 'A gate going deeper',
  },
  {
    kicker: '3.3', title: 'Curved surfaces', sub: 'split the force into two parts',
    body: `
      <p class="lede">On a curved surface the pressure arrows point every which way, so add them up in parts. Draw a free body of the water touching the surface and balance it:</p>
      <ul>
        <li>The <b>horizontal part</b> <i>F<sub>H</sub></i> equals the force on the surface’s vertical projection: a flat ${R} m × ${M.ARC.b} m rectangle, ${kN(M.arcFH(), 2)}.</li>
        <li>The <b>vertical part</b> <i>F<sub>V</sub></i> equals the weight of the water above the surface, up to the free surface: a quarter circle of water, γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>For a circular gate there is a shortcut to where it acts: every pressure arrow points along a radius, so the resultant passes through the center of the circle. That is why curved (Tainter) gates on spillways turn on a pin at their center: the water’s push makes no moment about it.</p>`,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: 'A quarter-circle gate',
  },
  {
    kicker: '3.4', title: 'Buoyancy', sub: 'Archimedes’ principle',
    body: `
      <p class="lede">Every surface of a submerged body is pushed by pressure, and the bottom is deeper than the top, so the total push is up. Its size is exactly the weight of the fluid the body displaces:</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>and it acts through the centroid of the displaced volume, the <b>center of buoyancy</b>. (Imagine the body replaced by water: that water would float in place, so the surrounding pressure must hold up exactly its weight.)</p>
      <p>The concrete ball is ${f(M.BALL.r * 200, 0)} cm across: ${f(M.ballV(), 4)} m³, weighing ${f(M.ballW(), 0)} N. Fully under, it displaces ${f(M.ballV() * M.RHO_W, 1)} kg of water, so <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N and the cable carries only ${f(M.tension(2 * M.BALL.r), 0)} N, ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}% of its weight.</p>
      <p>Partly under, the displaced volume is a spherical cap, π<i>s</i>²(3<i>r</i> − <i>s</i>)/3 for a depth <i>s</i>, and the buoyant force grows slowly, then quickly, then slowly again. Once fully under, it stops growing: depth doesn’t matter.</p>`,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: 'A ball lowered into water',
  },
  {
    kicker: '3.5', title: 'Stability', sub: 'why some things float upright',
    body: `
      <p class="lede">A floating body is in balance when its weight, through the center of gravity G, and the buoyant force, through the center of buoyancy B, are equal and in one vertical line. Whether it is <i>stable</i> depends on what happens when it tips.</p>
      <p>Heel the box and the water it displaces changes shape: more on the low side, less on the high side, so B moves toward the low side. The buoyant force’s line now crosses the centerline at the <b>metacenter</b> M. If M is above G, the weight and buoyancy make a couple that rolls the box back upright.</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>where <i>I</i> is the second moment of the waterline area about the roll axis and <i>V</i> the displaced volume. For this box, ${M.BARGE.B} m wide floating ${f(M.draft(), 1)} m deep: <i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m, <i>KB</i> = ${f(M.KB(), 2)} m, <i>KG</i> = ${f(M.KG(), 2)} m, so <i>GM</i> = ${f(M.GM(), 3)} m: stable.</p>
      <p>A wide waterline makes <i>I</i> large: that is why a raft is hard to tip and a log rolls easily.</p>`,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: 'A floating box, rolling',
  },
  {
    kicker: '3.6', title: 'Rigid-body motion: acceleration', sub: 'a tilted free surface',
    body: `
      <p class="lede">Fluid statics also covers fluid that moves without shearing: every particle with the same acceleration, as if frozen solid. Then Newton’s second law for a fluid element replaces the hydrostatic balance:</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>Lines of constant pressure, including the free surface, tilt so they are perpendicular to the effective gravity <b>g</b> − <b>a</b>:</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p>At <i>a<sub>x</sub></i> = ${M.CART.a} m/s² the surface tilts ${f(M.surfDeg(M.CART.a), 1)}°, and in a ${M.CART.w} m tank the water climbs ${f(M.rearRise(M.CART.a) * 100, 1)} cm up the back wall. That is how much freeboard a tanker truck needs to brake without spilling.</p>`,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: 'A tank on an accelerating cart',
  },
  {
    kicker: '3.7', title: 'Rigid-body motion: rotation', sub: 'a paraboloid free surface',
    body: `
      <p class="lede">Spin a can of water steadily and, once the walls have dragged it all up to speed, it turns as a solid: every particle on a circle, accelerating toward the axis at <i>rω</i>². The pressure must rise outward to supply that, ∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>², and the free surface becomes a paraboloid:</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>At ${M.SPIN.w} rad/s (${f(M.rpm(M.SPIN.w), 0)} rpm) in a can of radius ${f(M.SPIN.R * 100, 0)} cm, the water at the wall stands ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm above the water at the center. A paraboloid holds exactly half the volume of the cylinder around it, so the center drops by half of that, ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm, and the wall rises by the other half.</p>
      <p>Spin a tub of molten glass or mercury and the surface is a perfect parabolic mirror: liquid-mirror telescopes are made this way.</p>`,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: 'A spinning can of water',
  },
];

export const PLATES = {
  wall: { text: 'The wall carries the whole pressure prism. Its bending moment at the base is F_R times H/3, which grows with the cube of the depth.', facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ['F_R = γh²b/2', kN(M.wallF(h))], ['moment at the base', `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: 'The pressure prism: γh at each depth, drawn as arrows. Its volume is the force; its centroid, a third of the way up, is where it acts.', facts: s => { const h = M.wallLevel(ph('prism', s)); return [['bottom pressure γh', `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ['acts at depth', `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: 'The gate: pressure normal to it everywhere, growing down the slope. The total is the pressure at its centroid times its area.', facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `${f(M.gateYR(q), 3)} m down the slope`]]; } },
  gate2: { text: 'The centroid (ink) and the center of pressure (red). The gap between them is I/(y_c A), shrinking as the gate goes deeper.', facts: s => { const d = M.copTop(ph('cop', s)); return [['top edge depth', `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: 'The gate’s pressure, every arrow along a radius. They add to a single force through the center of the circle.', facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ['pressure at the bottom', `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: 'F_H is the force on the vertical projection; F_V is the weight of the quarter circle of water above the gate. Their resultant runs through the center.', facts: () => [['F_H = γ(R/2)(Rb)', kN(M.arcFH(), 2)], ['F_V = γ(πR²/4)b', kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ['angle below horizontal', `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: 'The forces on the ball: weight down, tension and buoyancy up. They balance at every depth, so the cable’s tension is the weight less the buoyant force.', facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm of ${f(M.BALL.r * 200, 0)}`], ['V displaced', `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ['T = W − F_B', `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: 'G stays put in the box; B moves to the low side as it heels; the buoyant force’s line crosses the centerline at M, above G, so the couple rights the box.', facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ['B moved sideways', `${f(M.bShift(t).y * 100, 1)} cm`], ['righting arm GZ', `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: 'The free surface is perpendicular to g − a, the gravity the water feels in the accelerating tank.', facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ['tan θ = a/g', f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ['rise at the back', `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: 'Each particle moves on a circle; pressure rising outward supplies its centripetal acceleration, and the free surface follows the pressure.', facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ['wall above center', `${f(M.paraRise(w) * 100, 1)} cm`], ['center depth', `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ['wall depth', `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};
