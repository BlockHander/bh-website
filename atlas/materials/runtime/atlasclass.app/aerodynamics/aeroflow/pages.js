// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Air in flight', sub: 'the relative wind',
    body: `
      <p class="lede"><b>Aerodynamics</b> is the study of the forces air makes on a body moving through it: the lift that holds an airplane up, the drag that holds it back.</p>
      <p>Only the <i>relative</i> motion matters. A wing flying at ${M.AIRSPEED} m/s through still air feels exactly the forces of a still wing with air blowing past it at ${M.AIRSPEED} m/s. So aerodynamicists sit on the wing and watch the air come by: the oncoming air is the <b>relative wind</b>, or <b>freestream</b>, at speed <i>V</i><sub>∞</sub>. A wind tunnel is this idea built in steel.</p>
      <p>The tools are the ones from <a href="/atlas/atlas/physics/fluids/">Fluids</a>: pressure, continuity and Bernoulli’s equation along a streamline. This book applies them to wings, and adds what air does that water hardly does: its density changes with altitude, and near the speed of sound it squeezes.</p>
      <p>A wing section is drawn with its <b>chord line</b>, nose to tail; the angle between the chord and the relative wind is the <b>angle of attack</b> α, here ${f(M.WIND.alpha * 180 / Math.PI, 0)}°.</p>
      <p class="hintline">Each blue dot is a parcel of air, moving along an exact streamline of the flow. Click the section to see what it is.</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: 'A wing section held in the wind',
  },
  {
    kicker: '1.1', title: 'The standard atmosphere', sub: 'thinner and colder with height',
    body: `
      <p class="lede">An airplane’s forces scale with the density of the air it flies in, and that density falls by more than half on the way to cruise. Engineers design to an agreed average: the <b>standard atmosphere</b> (U.S. Standard Atmosphere, 1976).</p>
      <p>Air is an ideal gas, and each layer holds up the weight of the air above it:</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>with <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K) for air. In the <b>troposphere</b> the temperature falls ${f(M.LAPSE * 1000, 1)} K per km up to the tropopause at ${M.TROPO / 1000} km; above it, to 20 km, it holds at ${f(M.T11, 2)} K.</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>Density halves by about ${f(M.RHO_HALF / 1000, 1)} km. At 11 km an airliner’s wing meets air ${f(A11.rho / A0.rho * 100, 0)}% as dense as at the runway, so it must fly faster for the same lift.</p>
      <p class="hintline">Left: temperature. Right: density (blue) and pressure (gray), as fractions of sea level’s.</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: 'The standard atmosphere to 20 km',
  },
  {
    kicker: '1.2', title: 'Dynamic pressure', sub: 'what a pitot tube measures',
    body: `
      <p class="lede">Bring the air to a stop and its pressure rises by ½ρ<i>V</i>². That quantity has a name, the <b>dynamic pressure</b>, and nearly every aerodynamic force is written as a coefficient times it:</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p>A <b>pitot-static tube</b> reads it directly. The hole in its nose faces the wind: the air there is stopped (the <b>stagnation point</b>) and the hole feels the <b>total pressure</b> <i>p</i><sub>0</sub>. Holes in its side feel the undisturbed <b>static pressure</b> <i>p</i>. The difference is <i>q</i>, so (at low speed)</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>At sea level, ${M.PITOT.vMin} m/s gives <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm of water); ${M.PITOT.vMax} m/s gives ${g(M.qAt(M.PITOT.vMax))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm). Four times the speed, sixteen times the pressure.</p>
      <p>An airspeed indicator turns <i>q</i> into a speed using sea-level density. Up high it reads low: an indicated ${M.EAS} m/s at 10 km is a true ${f(M.tasFor(M.EAS, 10000), 0)} m/s. But it is <i>q</i> the wing feels, which is why pilots fly by it.</p>
      <p class="hintline">The total-pressure leg is pushed down, the static leg rises. Click the tube to see the readings.</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: 'A pitot-static tube and its manometer',
  },
  {
    kicker: '1.3', title: 'Mach number', sub: 'speed against the speed of sound',
    body: `
      <p class="lede">Air can be squeezed, and how much a flow squeezes it depends on how its speed compares with the speed at which pressure news travels: the <b>speed of sound</b>,</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>with γ = ${M.GAMMA} for air. It depends only on temperature: ${f(A0.a, 1)} m/s at sea level, ${f(A11.a, 1)} m/s in the cold air above 11 km.</p>
      <p>So the same speed is a higher <b>Mach number</b> up high. A jet holding ${M.MACH.V} m/s climbs from <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} on the runway to <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)} above the tropopause.</p>
      <table class="data">
        <tr><th>regime</th><th><i>M</i></th></tr>
        <tr><td>incompressible, nearly</td><td>below 0.3</td></tr>
        <tr><td>subsonic</td><td>0.3 to about 0.8</td></tr>
        <tr><td>transonic</td><td>about 0.8 to 1.2</td></tr>
        <tr><td>supersonic</td><td>1.2 to 5</td></tr>
        <tr><td>hypersonic</td><td>above about 5</td></tr>
      </table>
      <p>Chapter 5 takes up what happens beyond <i>M</i> = 1.</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: 'The speed of sound falls with altitude',
  },
  {
    kicker: '1.4', title: 'Reynolds number', sub: 'why a model is not a small airplane',
    body: `
      <p class="lede">Air is also slightly sticky. How much the stickiness matters is measured by the <b>Reynolds number</b>, the ratio of the air’s inertia to its viscous forces:</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>For a wing, <i>L</i> is the chord. At sea level the viscosity is μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s, so a ${M.RE.chord} m chord at ${M.RE.V} m/s has <i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} million. Two flows with the same shape, the same <i>Re</i> and the same <i>M</i> are the same flow, scaled: that is what makes wind tunnels work.</p>
      <p>The catch: a 1:10 model at the same speed has <i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} million, ten times too small, and the thin layer of air on its surface behaves differently (Chapter 3). Matching <i>Re</i> by speed means ${M.V_MATCH} m/s, Mach ${f(M.M_MATCH, 2)}: wrong Mach. The way out is denser air: at ${M.P_MATCH} atmospheres (the same temperature) ρ is ${M.P_MATCH} times larger and <i>Re</i> matches. Large research tunnels pressurize their air or chill it to raise its density.</p>
      <p class="hintline">The model’s air (right) runs ten times as fast round a body ten times as small: the same pattern, but not the same viscous flow.</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: 'A wing and its 1:10 model',
  },
];

export const PLATES = {
  wing: { text: `The section is a Joukowski airfoil, a shape whose ideal flow can be written exactly; its air is drawn from that exact solution. Far ahead the air moves at <i>V</i><sub>∞</sub> in straight lines; near the section the streamlines bend and bunch. The forces come from how the pressure changes where they do.`,
    facts: () => [['freestream speed', `${M.AIRSPEED} m/s`], ['angle of attack', `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', 'the wing’s: air moves, wing still']] },
  isa: { text: `Temperature falls linearly through the troposphere and holds steady above 11 km. Pressure falls because each layer carries the weight of the air above it; density follows from <i>p</i> = ρ<i>RT</i>.`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa`], ['ρ', `${f(a.rho, 4)} kg/m³ = ${f(a.rho / M.SL.rho * 100, 1)}% of sea level`]]; } },
  pitot: { text: `The nose hole sees the air brought to rest: total pressure. The side holes see the stream’s own pressure. The manometer between them holds a water column whose weight balances the difference, ½ρ<i>V</i>².`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [['airspeed V', `${f(v, 1)} m/s`], ['q = ½ρV²', `${g(qq)} Pa`], ['water column Δh = q/(ρ_w g)', `${f(M.dhWater(qq) * 100, 2)} cm`], ['back to speed √(2q/ρ)', `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `The speed of sound follows the temperature: it falls with it through the troposphere and stays put above. The jet’s speed is fixed, so its Mach number climbs with it.`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['a = √(γRT)', `${f(a.a, 1)} m/s`], ['M = V/a', f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `Same shape, same air, same speed; only the size differs, so <i>Re</i> differs tenfold. To make the model’s flow truly the wing’s, raise ρ (or lower μ) tenfold, not the speed, which would change the Mach number.`,
    facts: () => [['full size: ρVc/μ', `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ['model: ρVc/μ', `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ['speed to match', `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ['density to match', `${M.P_MATCH} × sea level`]] },
};
