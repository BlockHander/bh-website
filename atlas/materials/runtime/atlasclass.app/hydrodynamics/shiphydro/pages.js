// Chapter 3, page by page: bodies moving through water (ship waves, resistance, model tests, cavitation). Every
// number comes from model.js; the boundary layer and drag themselves are Fluids' and are only used here.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const deg = r => f(r * 180 / Math.PI, 2);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Bodies in water', sub: 'ships, models and propellers',
    body: `
      <p class="lede">A body moving through water pays twice. Like a body in air it drags a boundary layer along its skin (Fluids). But at the surface it also makes <b>waves</b>, and every wave it leaves behind carries energy the engine had to supply.</p>
      <p>The figure looks down on a boat doing ${K.V} m/s, in the boat’s own frame: the water streams past, and the wake stands still. Its crests are ${f(K.L, 1)} m apart and all lie inside a wedge whose half-angle is ${deg(K.half)}°, whatever the boat’s speed.</p>
      <p>This chapter explains that wedge, why a displacement hull hits a wall at “hull speed”, how a 40 cm model in a tank can predict a ship’s resistance, and why fast propellers fizz.</p>`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: 'A boat’s wake, seen from above',
  },
  {
    kicker: '3.1', title: 'The Kelvin wake', sub: 'one angle for every boat',
    body: `
      <p class="lede">The boat disturbs the water continuously, launching deep-water waves in every direction. Only waves that keep pace with it survive as a steady pattern: a wave traveling at angle θ to the course must have phase speed <i>V</i> cos θ.</p>
      <p>Straight behind (θ = 0) that is the <b>transverse</b> wave, with <i>c</i> = <i>V</i>, so from Chapter 2</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>Waves traveling at larger θ are shorter and form the <b>diverging</b> waves at the sides. Because energy moves at the group velocity, half the phase speed in deep water, the pattern fills a wedge of half-angle</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>Lord Kelvin found it in 1887. A duck and a cargo ship make the same angle; only the wavelength changes, with <i>V</i>².</p>`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: 'Transverse and diverging crests inside the wedge',
  },
  {
    kicker: '3.2', title: 'Hull speed', sub: 'trapped in its own wave',
    body: `
      <p class="lede">A displacement hull makes a crest at its bow and the transverse wave behind it. As it speeds up the wave lengthens, as <i>V</i>². When the wave is as long as the hull, the stern sits in the next crest and the hull rides in the trough between: that speed is the <b>hull speed</b>,</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>For a ${HL.L} m waterline, <i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} knots (the sailors’ rule 1.34√<i>L</i><sub>ft</sub> gives ${f(HL.rule, 1)}). Going faster means climbing the bow wave: the wave-making resistance rises steeply, which is why such boats rarely exceed it, and why planing hulls lift out of the water instead.</p>
      <p>The ratio <i>V</i>/√(<i>gL</i>) is the <b>Froude number</b> again, now with the hull’s length.</p>`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: 'A hull and its own wave',
  },
  {
    kicker: '3.3', title: 'Resistance', sub: 'friction and wave-making',
    body: `
      <p class="lede">A ship’s resistance is split, following William Froude, into <b>skin friction</b>, which depends on the Reynolds number, and a <b>residuary</b> part (mostly wave-making), which depends on the Froude number:</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i> is the wetted surface. For <i>C</i><sub>F</sub> naval architects use the ITTC 1957 correlation line, a flat-plate law with a margin:</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>For this ${SP.L} m hull at ${SP.V} m/s in sea water, Re = ${sci(SP.Re)}, <i>C</i><sub>F</sub> = ${f(SP.CF, 5)} and, with <i>S</i> = ${SP.S} m², the friction is ${f(SP.RF, 0)} N, about ${f(SP.PF / 1000, 2)} kW of thrust power. Friction grows a little slower than <i>V</i>²; the wave-making part, small at low speed, overtakes it near hull speed.</p>`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: 'Skin friction against speed',
  },
  {
    kicker: '3.4', title: 'Model tests', sub: 'Froude scaling in a towing tank',
    body: `
      <p class="lede">To predict a ship’s waves, tow a model at the same Froude number: its waves then have the same shape, just smaller. At 1 : ${MD.scale}, the ${SP.L} m ship becomes a ${f(MD.L * 100, 0)} cm model, and</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>The ship’s wave is ${f(MD.Lw, 2)} m long, the model’s ${f(MD.Lwm * 100, 1)} cm: exactly 1/${MD.scale}. The wave-making force scales with the displacement, ${MD.scale}³ = ${MD.force.toLocaleString('en-US')} times.</p>
      <p>The catch: the Reynolds number cannot match at the same time. The model’s is ${sci(MD.Re)}, about ${f(MD.reRatio, 0)} times smaller than the ship’s, so its skin friction coefficient is larger (${f(MD.CFm, 5)} against ${f(SP.CF, 5)}). <b>Froude’s method</b> handles it: measure the model’s total resistance, subtract its friction from the ITTC line, scale the rest by Froude, then add the ship’s own friction back.</p>`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: 'A ship and its 1 : 25 model, the same wave',
  },
  {
    kicker: '3.5', title: 'Cavitation', sub: 'when the water boils cold',
    body: `
      <p class="lede">Where water speeds up over a propeller blade its pressure falls, as Bernoulli says. If it falls to the <b>vapor pressure</b> (${f(M.P_VAP / 1000, 2)} kPa at 20 °C), the water boils at sea temperature: vapor bubbles form, then collapse violently further along, pitting the metal and roaring.</p>
      <p>The <b>cavitation number</b> compares the margin above vapor pressure with the dynamic pressure:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>Cavitation begins where the pressure coefficient on the blade falls below −σ. For a blade tip ${PR.depth} m down (<i>p</i> = ${f(PR.p / 1000, 1)} kPa) meeting water at ${PR.V} m/s, σ = ${f(PR.sigma, 3)}. On this section’s illustrative pressure curve the suction peak is ${f(M.CP_PEAK, 2)}, so it cavitates above about ${f(PR.Vi, 1)} m/s.</p>
      <p>Deeper water (higher <i>p</i>) or slower tips (lower <i>V</i>) raise σ: big, slow propellers, and propellers well below the surface, stay quiet.</p>`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: 'The suction peak and a falling σ',
  },
];

export const PLATES = {
  crests: { text: `The pattern is steady in the boat’s frame. Each crest line is drawn from Kelvin’s solution: the transverse arcs straight behind, the diverging crests reaching out to the cusps on the wedge.`,
    facts: () => [['V', `${K.V} m/s`], ['transverse λ = 2πV²/g', `${f(K.L, 2)} m`], ['waves along the cusp travel at', `${deg(K.cusp)}° to the course`]] },
  wedge: { text: `The wedge’s half-angle comes from the deep-water group velocity being half the phase velocity. It is the same for every speed.`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ['full wake angle', `${deg(2 * K.half)}°`]] },
  boat: { text: `The boat drawn from above. In its frame the water streams past at its speed.`,
    facts: () => [['V', `${K.V} m/s`], ['k₀ = g/V²', `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `A ${HL.L} m displacement hull. Its bow pushes up a crest; the transverse wave trails behind it.`,
    facts: () => [['L', `${HL.L} m`], ['hull speed √(gL/2π)', `${f(HL.Vh, 2)} m/s`], ['in knots', f(HL.kn, 2)], ['Fn at hull speed', f(HL.Fn, 3)]] },
  ownwave: { text: `The red span is one wavelength of the hull’s wave, 2πV²/g. It matches the hull at hull speed.`,
    facts: () => [['λ at 0.6 V_h', `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ['λ at V_h', `${f(M.waveLen(HL.Vh), 2)} m`], ['λ at 1.25 V_h', `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `Skin friction from the ITTC line. C_F falls slowly as Re grows, so R_F grows a little slower than V².`,
    facts: () => [['at 1 m/s', `${f(M.friction(1), 0)} N`], ['at 3 m/s', `${f(M.friction(3), 0)} N`], ['at 6 m/s', `${f(M.friction(6), 0)} N`], ['C_F at 3 m/s', f(SP.CF, 5)]] },
  hullspeed: { text: `Hull speed for the ${HL.L} m hull. Below it, friction is most of the resistance; above it, wave-making dominates.`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ['Fn', f(HL.Fn, 3)]] },
  ship: { text: `The full-size ship. Its waves depend on Fn; its friction on Re.`,
    facts: () => [['L, V', `${SP.L} m, ${SP.V} m/s`], ['Fn', f(MD.FnShip, 4)], ['Re', `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `The model at the same Froude number. Its wave pattern is the ship’s, scaled down 25 times.`,
    facts: () => [['L, V', `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ['Fn', f(MD.Fn, 4)], ['Re', `${f(MD.Re / 1e5, 3)} × 10⁵`], ['C_F (model, ship)', `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `A blade section (drawn twice as thick as it is). Water speeds up over its curved suction side.`,
    facts: () => [['tip depth', `${PR.depth} m`], ['pressure there', `${f(PR.p / 1000, 1)} kPa`], ['vapor pressure', `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `How far below the free-stream pressure the blade’s surface goes, in units of ½ρV². Illustrative, peaked near the leading edge as on a real section.`,
    facts: () => [['peak −C_p', f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ is the pressure margin the water has before it boils, in units of ½ρV². Where the suction exceeds it, a cavity forms.`,
    facts: () => [['σ at 25 m/s, 3 m', f(PR.sigma, 3)], ['inception speed', `${f(PR.Vi, 1)} m/s`]] },
};
