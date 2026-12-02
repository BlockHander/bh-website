// Chapter 4, page by page: fluid in motion, described as a field, held together by conservation of mass, and
// traded between pressure, speed and height by Bernoulli. Text on the left page; on the right, the camera, the one
// lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const B = M.BERN, N = M.NOZ, J = M.JET, E = M.EGL;
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Flow fields and Bernoulli', sub: 'fluid in motion',
    body: `
      <p class="lede">A moving fluid is not one object with one velocity. Every point in it has its own, so fluid mechanics describes the flow as a <b>velocity field</b>: a velocity at every point and every instant.</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>The figure is water flowing straight at a wall and turning aside: <i>u</i> = <i>kx</i>, <i>v</i> = −<i>ky</i>, with <i>k</i> = ${M.K} s⁻¹. At the origin the velocity is zero, a <b>stagnation point</b>. Nothing here depends on time, so the flow is <b>steady</b>.</p>
      <p>A <b>streamline</b> is a line everywhere tangent to the velocity. Along one, d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>, which integrates to</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>a family of hyperbolas. In steady flow, streamlines are also the paths particles follow: the blue dots ride them in, slow down near the wall, and speed off sideways.</p>`,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: 'Flow toward a wall',
  },
  {
    kicker: '4.1', title: 'Following a particle', sub: 'Lagrangian and Eulerian views',
    body: `
      <p class="lede">There are two ways to watch a flow. Follow one particle and record what happens to it (the <b>Lagrangian</b> view), or stand at one point and record what passes (the <b>Eulerian</b> view). Fluid mechanics mostly uses the second, because the field is what you can measure.</p>
      <p>The probe at (2, 1) reads the same velocity forever: the flow is steady. Yet the particle released at (${M.P41.x0}, ${M.P41.y0}) slows from ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s, turns and speeds up. It accelerates because it <i>moves</i> to places where the velocity is different. The acceleration of a particle is the <b>material derivative</b> of the field:</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>Here the local part is zero and the convective part is not:</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>At the probe, |<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s². Steady flow does not mean unaccelerated flow.</p>`,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: 'One particle and a probe',
  },
  {
    kicker: '4.2', title: 'Conservation of mass', sub: 'what goes in comes out',
    body: `
      <p class="lede">Mass is neither made nor destroyed, so in steady flow through a pipe, the mass passing every section each second is the same. For a liquid, whose density doesn’t change, the volume rate is the same too:</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>where <i>V</i> is the average velocity across the section. Water enters the nozzle at ${f(N.V1, 0)} m/s through a ${f(N.D1 * 100, 0)} cm pipe:</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>Halving the diameter quarters the area, so the water must go four times as fast. The mass flow rate is ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s, through every section.</p>
      <p>Watch the dots: each slice of water between two of them holds the same volume, so the slices stretch as they enter the narrow end. That is the reason a thumb over a hose makes the water fly.</p>`,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: 'Water through a nozzle',
  },
  {
    kicker: '4.3', title: 'The Bernoulli equation', sub: 'pressure, speed and height, traded',
    body: `
      <p class="lede">Apply Newton’s second law to a particle moving along a streamline, with no friction: the only forces are pressure and weight. Integrate along the streamline, and for steady incompressible flow,</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>along a streamline. Divided by γ, each term is a height, a <b>head</b>: pressure head <i>p</i>/γ, velocity head <i>V</i>²/2<i>g</i> and elevation <i>z</i>. Their sum, the total head, stays the same.</p>
      <p>The pipe narrows from ${f(B.D1 * 100, 0)} cm to ${f(B.D2 * 100, 0)} cm while climbing ${B.z2} m. At 1, <i>p</i> = ${kPa(B.p1, 0)} and <i>V</i> = ${B.V1} m/s; continuity gives <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s, and Bernoulli gives</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>which comes to ${kPa(M.bernP2(), 1)}. In heads:</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>Of the ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa the pressure falls, ${f(M.GAMMA * B.z2 / 1000, 1)} kPa pays for the climb and ${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa for the speed. Bernoulli is only as good as its assumptions: steady, incompressible, frictionless, along one streamline.</p>`,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: 'A pipe narrowing as it climbs',
  },
  {
    kicker: '4.4', title: 'Static, dynamic and stagnation pressure', sub: 'measuring speed with a tube',
    body: `
      <p class="lede">Where a streamline meets the nose of a body, the fluid stops. Bernoulli between a point upstream and that stagnation point, at the same height, gives</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p>A <b>Pitot-static tube</b> measures both: hole 3 at its nose faces the flow and feels stagnation pressure; holes 4 on its side are parallel to the flow and feel static pressure. Their difference gives the speed:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>In air at ${M.PITOT.V} m/s (ρ = ${M.RHO_AIR} kg/m³), ½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa, which lifts a water manometer ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm. The reading goes as <i>V</i>²: at ${f(M.PITOT.V / 2, 1)} m/s it is a quarter as tall. Every airliner carries Pitot tubes for its airspeed.</p>
      ${rows(['airspeed', '½ρV²', 'water column'], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa`, `${f(M.manoH(v) * 1000, 1)} mm`]))}`,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: 'A Pitot-static tube in an air stream',
  },
  {
    kicker: '4.5', title: 'Free jets', sub: 'Torricelli and the vena contracta',
    body: `
      <p class="lede">Water leaving a tank through a small hole, ${J.h} m below the surface: take a streamline from the surface (at rest, atmospheric) to the jet (atmospheric). Pressure drops out and height becomes speed:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>the speed of a stone dropped from the same height (Torricelli, 1643). Once out, the jet is at atmospheric pressure everywhere, so each drop is a projectile. From ${J.yh} m up it falls for ${f(M.jetFlight(), 3)} s and lands ${f(M.jetRange(), 2)} m out: 2√(<i>hy</i>).</p>
      <p>The flow rate is not simply the hole’s area times <i>V</i>. Streamlines can’t turn sharply at a sharp-edged hole, so the jet keeps narrowing just outside it, to the <b>vena contracta</b>, about ${f(J.Cc * 100, 0)}% of the hole’s area. With <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s and <i>C<sub>c</sub></i> = ${J.Cc},</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div>`,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: 'A jet from a tank',
  },
  {
    kicker: '4.6', title: 'Flow meters', sub: 'the Venturi meter',
    body: `
      <p class="lede">Squeeze a pipe smoothly to a throat and open it again. The water speeds up in the throat, so its pressure falls. Measure the drop, and continuity plus Bernoulli give the flow rate, with β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>This meter goes from ${f(M.VEN.D1 * 100, 0)} cm to a ${f(M.VEN.D2 * 100, 1)} cm throat (β = ${f(M.beta(), 1)}). A drop of ${kPa(M.VEN.dp, 0)} means</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>in the throat, so <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s. A mercury U-tube across the meter shows the drop as Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm. The pressure drop goes as <i>Q</i>², so half the flow reads a quarter of the drop.</p>
      <p>A real meter reads slightly high, since friction is ignored; a discharge coefficient near 0.98 corrects it. The smooth diffuser after the throat recovers most of the pressure, which is why a Venturi wastes far less energy than a plain orifice plate.</p>`,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: 'A Venturi meter with a mercury U-tube',
  },
  {
    kicker: '4.7', title: 'Energy and hydraulic grade lines', sub: 'Bernoulli drawn as a picture',
    body: `
      <p class="lede">Plot the total head along a pipe and you get the <b>energy grade line</b> (EGL). Leave out the velocity head and you get the <b>hydraulic grade line</b> (HGL): the height water would rise to in a tube tapped into the pipe.</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>Without friction the EGL is flat at the reservoir surface, ${E.H} m. The nozzle ${f(E.H - E.z, 0)} m below it sets the speed: <i>V</i><sub>jet</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s, so in the ${f(E.D * 100, 0)} cm pipe <i>V</i> = ${f(M.eglVpipe(), 2)} m/s and</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>The tubes along the pipe all fill to that line. At the nozzle exit the pressure is atmospheric, so the HGL drops to the jet itself.</p>
      <p>Where the pipe rises above the HGL, the pressure inside is below atmospheric. Rise high enough and it reaches the vapor pressure (${f(M.PV / 1000, 2)} kPa at 20 °C): the water boils, <b>cavitation</b>. Here that would take a hump ${f(M.liftLimit(), 1)} m above the datum, ${f(M.liftLimit() - M.hglPipe(), 1)} m above the HGL. Chapter 6 adds friction, which tilts both lines down.</p>`,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: 'A reservoir draining through a nozzle',
  },
];

export const PLATES = {
  flow: { text: 'Streamlines of u = kx, v = −ky: the hyperbolas xy = C. Where they crowd together, the flow is fast; near the stagnation point they spread and it slows.', facts: () => [['k', `${M.K} s⁻¹`], ['speed at (2, 1)', `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ['speed at (0, 0)', '0 (stagnation)']] },
  vfield: { text: 'An arrow at every point of the field: its direction is the velocity’s, its length the speed. The field, not any one particle, is the description.', facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', 'k√(x² + y²)']] },
  particle: { text: 'The particle’s velocity (blue) and acceleration (red). Its path is a streamline, because the flow is steady.', facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: 'A fixed point in the field. What passes it changes particle by particle, but its velocity reading never does: ∂V/∂t = 0.', facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s`], ['∂V/∂t', '0'], ['a of what passes', `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: 'The same volume per second through every section, so the speed goes as 1/D². The figure is drawn 6 times life size.', facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: 'The pipe climbs 3 m (drawn true) while its diameter (drawn 3 times) halves. Speed rises 4 times; pressure falls to pay for both.', facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: 'Each bar stacks elevation (dark), pressure head (paper) and velocity head (blue). The bars differ, but their tops sit on one red line.', facts: () => [['total head at 1', `${f(M.head(B.p1, B.V1, 0), 2)} m`], ['total head at 2', `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ['V²/2g at 2', `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: 'Air stops at the nose (red): its pressure is the static pressure plus ½ρV². The side holes see the air sliding past, at static pressure.', facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa`], ['ρ air', `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: 'The manometer is tied to holes 3 and 4. Its water stands h higher on the static side, with γh = p₃ − p₄. The column is drawn 5 times.', facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['p₃ − p₄', `${f(M.dynP(V), 0)} Pa`], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ['V = √(2Δp/ρ)', `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: 'The surface is at rest and at atmospheric pressure. Its total head, h above the hole, is all turned into speed at the hole.', facts: () => [['head h', `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ['hole height', `${J.yh} m`]] },
  jet: { text: 'A free jet: atmospheric pressure inside and out, so gravity alone acts on each drop and the jet is a parabola.', facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ['flight time', `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ['Q (C_c = 0.61)', `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: 'A smooth contraction to a throat and a slow expansion back. The flow speeds up 4 times in the throat (β = 0.5); the pressure there drops.', facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ['p₁ − p₂', kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: 'Mercury (dark) under water: the leg at the throat stands higher, because the throat pressure is lower. Its height is drawn 3 times.', facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['p₁ − p₂', kPa(M.venDp(Q), 1)], ['Δh mercury', `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ['SG mercury', f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `A ${f(E.D * 100, 0)} cm pipe ending in a ${f(E.d * 100, 0)} cm nozzle. The tubes tapped into it are piezometers: each fills to the pipe’s pressure head.`, facts: () => [['V in the pipe', `${f(M.eglVpipe(), 2)} m/s`], ['V at the nozzle', `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: 'The EGL (red) is the total head; the HGL (blue) sits V²/2g below it. Where the pipe speeds up, the gap between them grows.', facts: () => [['EGL', `${E.H} m`], ['HGL in the pipe', `${f(M.hglPipe(), 2)} m`], ['pressure head in the pipe', `${f(M.hglPipe() - E.z, 2)} m`], ['cavitation above', `${f(M.liftLimit(), 1)} m`]] },
};
