// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Faster than sound', sub: 'the Mach cone',
    body: `
      <p class="lede">Every bit of air an airplane disturbs sends out a pressure wave at the speed of sound <i>a</i>. Below Mach 1 the waves run ahead and warn the air in front, which starts moving aside before the wing arrives.</p>
      <p>Above Mach 1 the airplane outruns its own waves. They pile up on a cone trailing back from the nose, the <b>Mach cone</b>, and the air ahead gets no warning at all. In the time the airplane flies <i>V t</i>, a wave spreads <i>a t</i>, so the cone’s half-angle is the <b>Mach angle</b>:</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>At Mach 2, μ = ${f(M.machAngle(2) / M.DEG, 0)}°. Chapter 1 sorted flows by <i>M</i>; this chapter is the part above about 0.3, where air’s density changes as it moves.</p>
      <p class="hintline">Blue rings: the waves, each sent out half a second after the last. The airplane speeds up from Mach ${f(M.CONE.lo, 1)} to ${f(M.CONE.hi, 1)} and back.</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: 'Waves from a moving source',
  },
  {
    kicker: '5.1', title: 'Stagnation and the isentropic relations', sub: 'how much the air squeezes',
    body: `
      <p class="lede">Bring moving air smoothly to rest and its kinetic energy goes into heat. The temperature it reaches is the <b>stagnation temperature</b> <i>T</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>If no heat is lost and there is no friction (an <b>isentropic</b> process), pressure and density follow with powers of that ratio, with γ = 1.4 for air:</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p>At <i>M</i> = 0.3 the density is within ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% of its stagnation value, which is why slower flow is treated as incompressible. At <i>M</i> = 1, <i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}.</p>
      <p>At Mach 2 at 11 km, where the air is ${f(NS.T, 0)} K, the air brought to rest on the nose is at ${f(NS.T0, 0)} K (${f(NS.T0 - 273.15, 0)} °C). That heating is why Concorde’s nose grew warm in cruise.</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: 'Static over stagnation, against Mach number',
  },
  {
    kicker: '5.2', title: 'The normal shock', sub: 'supersonic to subsonic in one step',
    body: `
      <p class="lede">When supersonic air must slow down and has no warning, it does it all at once, in a <b>shock wave</b> a few molecular mean free paths thick (under a micrometer at sea level).</p>
      <p>Mass, momentum and energy carry straight through a <b>normal shock</b> (square to the flow). Solving those three balances gives everything behind it from <i>M</i><sub>1</sub> alone:</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>The flow behind is always subsonic. The last column is the cost: stagnation pressure is lost, and a shock is a source of <b>wave drag</b>. A weak shock loses little; at Mach 3 more than two-thirds is gone.</p>
      <p class="hintline">Dots drawn ${f(1 / N.k, 0)} times slower than the air: at Mach 2 it arrives at ${f(N.u1, 0)} m/s and leave at ${f(N.u2, 0)} m/s, packed ${f(N.s.r, 2)} times closer.</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: 'A normal shock at Mach 2',
  },
  {
    kicker: '5.3', title: 'The converging–diverging nozzle', sub: 'how a rocket goes supersonic',
    body: `
      <p class="lede">In subsonic flow a narrowing duct speeds the air up, as in <a href="/atlas/atlas/physics/fluids/">Fluids</a>. In supersonic flow it is the other way round: the air is now expanding so fast that a widening duct speeds it up.</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>So to go supersonic, air must squeeze through a narrowest point, the <b>throat</b> <i>A</i>*, at exactly Mach 1, then widen. The Mach number at each place depends only on the area there:</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>Each area ratio has two answers, one subsonic and one supersonic. This nozzle opens to ${f(Z.exit, 1)} <i>A</i>* at the exit: air from a ${Z.T0} K reservoir leaves at Mach ${f(Z.Me, 2)} and ${f(Z.ue, 0)} m/s, cooled to ${f(Z.Te, 0)} K, at ${f(Z.pe * 100, 1)}% of the reservoir pressure. Rocket engines and supersonic wind tunnels work this way.</p>
      <p class="hintline">Dots are slowed 400 times. Blue: subsonic; red: supersonic.</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: 'Subsonic in, sonic at the throat, supersonic out',
  },
  {
    kicker: '5.4', title: 'Oblique shocks', sub: 'turning a supersonic flow',
    body: `
      <p class="lede">A supersonic stream that meets a wedge turns through the wedge angle θ at a shock leaning back at the <b>wave angle</b> β. Only the part of the flow square to the shock, <i>M</i><sub>1</sub> sin β, goes through a normal shock; the part along it carries through unchanged.</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>, θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>The flow behind stays supersonic and loses far less than through a normal shock. Faster flow gives a shock leaning closer to the Mach angle. Turn the flow too far (more than ${f(14.65, 1)}° at Mach 1.6) and no attached shock fits: it stands off the nose as a curved <b>bow shock</b>. That is why supersonic airplanes have sharp noses and thin wings.</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: 'An oblique shock on a 10° wedge',
  },
];

export const PLATES = {
  cone: { text: `Each ring is a pressure wave, spreading at the speed of sound and carried back by the air streaming past. Below Mach 1 the rings nest inside one another; above it they overlap along two lines, the cone, and outside it the air has heard nothing yet.`,
    facts: s => { const Mn = M.coneM(s.c); return [['Mach number', f(Mn, 2)], ['Mach angle μ = asin(1/M)', Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : 'none (subsonic)'], ['at Mach 2', '30°']]; } },
  isentropic: { text: `Each curve is static over stagnation: what the moving air has, as a share of what it would have if brought smoothly to rest. Temperature falls least, density more, pressure most.`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `The shock is a jump: the air is squeezed, heated and slowed in a layer far thinner than drawn. Mass carries through, so ρu is the same on both sides and the dots bunch up by the density ratio.`,
    facts: () => [['M₁ → M₂', `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ['ρ₂/ρ₁ = u₁/u₂', f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ['stagnation pressure kept', `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `The area alone sets the Mach number at every station, once the throat is sonic. The board shows both branches of the area–Mach relation; the nozzle follows the subsonic one in and the supersonic one out.`,
    facts: () => [['inlet', `3 A*, M ${f(Z.Mi, 3)}`], ['throat', 'A*, M 1'], ['exit', `${f(Z.exit, 1)} A*, M ${f(Z.Me, 3)}`], ['exit speed', `${f(Z.ue, 0)} m/s`], ['exit temperature', `${f(Z.Te, 1)} K`]] },
  oblique: { text: `Upstream of the shock the air knows nothing of the wedge; at the shock it turns through θ all at once and runs parallel to the surface.`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ['Mach angle', `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
