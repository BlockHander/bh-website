// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Fluid properties', sub: 'what makes a fluid a fluid',
    body: `
      <p class="lede">Push sideways on the top of a block of gel and it leans over to an angle and stops. Push the same way on a layer of water and it never stops: it keeps deforming for as long as you push. That is the definition. A <b>fluid</b> is a substance that deforms continuously under a shear stress, however small.</p>
      <p>Liquids and gases are both fluids. A liquid keeps its volume and makes a free surface; a gas expands to fill its container. Neither can resist a shear by standing still, which is why a fluid at rest has no shear stress in it at all, only pressure.</p>
      <p>Fluid mechanics treats a fluid as a <b>continuum</b>: smooth fields of density, pressure and velocity defined at every point, even though the fluid is made of molecules. A cubic micrometer of air holds about 2.5 × 10<sup>7</sup> molecules, so averages are steady at any scale an engineer cares about.</p>
      <p>This chapter is the fluid’s data sheet: how heavy it is (density), how hard it is to shear (viscosity), how hard it is to squeeze (bulk modulus), how its surface pulls (surface tension) and when it boils (vapor pressure).</p>`,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: 'The same shear on a solid and a fluid',
  },
  {
    kicker: '1.1', title: 'Density and specific weight', sub: 'mass and weight per volume',
    body: `
      <p class="lede">A fluid’s <b>density</b> is its mass per volume, ρ = <i>m</i>/<i>V</i>. Its <b>specific weight</b> is its weight per volume, and its <b>specific gravity</b> compares its density with water’s at 4 °C:</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(['20 °C', 'ρ (kg/m³)', 'γ (N/m³)', 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>A liter of mercury has a mass of ${f(M.fluid('mercury').mass, 2)} kg; a liter of air, ${f(M.fluid('air').mass * 1000, 2)} g. Liquids barely change density with pressure, so in most liquid problems ρ is a constant. A gas’s density follows the ideal-gas law, ρ = <i>p</i>/(<i>RT</i>), with <i>R</i> = ${M.R_AIR} J/(kg·K) for air.</p>
      <p>Specific weight is the number hydrostatics runs on: the pressure under a column of fluid grows by γ for every meter of depth.</p>`,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: 'One liter each of six fluids',
  },
  {
    kicker: '1.2', title: 'Viscosity', sub: 'resistance to being sheared',
    body: `
      <p class="lede">Oil fills a ${f(C.h * 1000, 0)} mm gap between a fixed plate and a plate pulled at <i>U</i> = ${f(C.U, 1)} m/s. The oil touching each plate moves with it (the <b>no-slip condition</b>), and in between the speed grows in a straight line, <i>u</i> = <i>Uy</i>/<i>h</i>.</p>
      <p>The force needed is proportional to the rate the oil is sheared, <i>du</i>/<i>dy</i>. The constant is the <b>dynamic viscosity</b> μ (Pa·s):</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>For SAE 30 oil at 20 °C, μ = ${f(C.mu, 2)} Pa·s, so τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa. On a ${f(C.A, 1)} m² plate that is a force of ${f(M.couetteF(), 1)} N, and pulling at ${f(C.U, 1)} m/s turns ${f(M.couettePower(), 0)} W into heat in the oil.</p>
      <p>The red dye line drawn straight across the gap tilts, and keeps tilting: the oil’s angle grows at <i>U</i>/<i>h</i> per second. Viscosity sets the stress for a rate of deformation, not for an amount of it.</p>`,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: 'Oil sheared between two plates',
  },
  {
    kicker: '1.3', title: 'Viscosity and temperature', sub: 'liquids thin out; gases thicken',
    body: `
      <p class="lede">Heat water from 0 to 100 °C and its viscosity falls by a factor of ${f(M.muWater(0) / M.muWater(100), 1)}. Heat air the same way and its viscosity rises by ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}%. The two have different causes.</p>
      <p>In a liquid, molecules are packed close and cohesion between them resists sliding; heat loosens it. In a gas, the resistance comes from molecules carrying momentum from one layer to the next; heat makes them move faster and carry more.</p>
      ${rows(['T (°C)', 'μ water (Pa·s)', 'μ air (Pa·s)', 'ν water (m²/s)', 'ν air (m²/s)'], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>The ratio μ/ρ comes up so often it has its own name, the <b>kinematic viscosity</b> ν (m²/s). Air’s μ is about 55 times smaller than water’s, but it is about 830 times less dense, so air’s ν is about 15 times <i>larger</i>.</p>
      <p class="hintline">Water from Vogel’s equation and air from Sutherland’s law, both within about 2% of the tables.</p>`,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: 'μ against temperature, scaled to 20 °C',
  },
  {
    kicker: '1.4', title: 'Newtonian and non-Newtonian fluids', sub: 'when the viscosity isn’t a constant',
    body: `
      <p class="lede">A <b>Newtonian fluid</b> has a single viscosity: double the rate of shear and the stress doubles. Water, air, gasoline and oils are Newtonian, and every result in this book assumes it.</p>
      <p>Many everyday fluids are not. Their <b>apparent viscosity</b>, τ divided by <i>du</i>/<i>dy</i> (the slope of the red line from the origin), changes with the rate:</p>
      <ul>
        <li><b>Shear-thinning</b>: thinner the faster it is sheared. Paint, ketchup, blood.</li>
        <li><b>Shear-thickening</b>: thicker the faster it is sheared. Cornstarch in water.</li>
        <li><b>Bingham plastic</b>: doesn’t flow at all until the stress passes a yield stress τ<sub>y</sub>, then flows like a Newtonian fluid. Toothpaste, mayonnaise.</li>
      </ul>
      <p>A common model for the first two is the power law τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>: <i>n</i> &lt; 1 thins, <i>n</i> &gt; 1 thickens, <i>n</i> = 1 is Newtonian with μ = <i>K</i>.</p>
      <p class="hintline">The four curves are hypothetical, with round-number constants.</p>`,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: 'Shear stress against rate of shear',
  },
  {
    kicker: '1.5', title: 'Compressibility', sub: 'how hard it is to squeeze',
    body: `
      <p class="lede">Push down on a column of fluid with an extra pressure <i>dp</i> and its volume shrinks by <i>dV</i>. The <b>bulk modulus</b> is the pressure it takes per fractional change in volume:</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>Water’s is ${f(M.EV_WATER / 1e9, 1)} GPa. An extra atmosphere (${f(M.BULK.dp / 1000, 1)} kPa) shrinks it by ${f(M.waterStrain() * 1e6, 0)} parts per million. The same push on air (held at constant temperature) halves its volume: for an ideal gas at constant temperature, <i>E<sub>v</sub></i> = <i>p</i>.</p>
      <p>That is why liquids are treated as <b>incompressible</b>. Gases can be too, as long as they move slowly compared with sound: below a Mach number of about 0.3 their density changes by less than about 5%.</p>
      <p>The bulk modulus also sets the speed of sound, ${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}: ${f(M.cWater(), 0)} m/s in water. For an ideal gas it is ${tex.inline(String.raw`c = \sqrt{kRT}`)}, ${f(M.cAir(20), 0)} m/s in air at 20 °C (<i>k</i> = ${M.K_AIR}).</p>`,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: 'The same push on water and on air',
  },
  {
    kicker: '1.6', title: 'Surface tension', sub: 'the pull along a liquid’s surface',
    body: `
      <p class="lede">Molecules at a liquid’s surface have neighbors only on one side, so the surface behaves like a stretched skin. The pull along it, per length of edge, is the <b>surface tension</b> σ (N/m): ${M.SIGMA_W} N/m for water against air at 20 °C.</p>
      <p>It raises the pressure inside a drop by Δ<i>p</i> = 2σ/<i>R</i> (${f(M.dropDp(0.001), 0)} Pa in a 1 mm raindrop), and it lifts water up a narrow glass tube. Balance the surface’s pull around the rim, 2π<i>R</i>σ cos θ, against the weight of the raised column, γπ<i>R</i>²<i>h</i>:</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(['tube radius', '0.5 mm', '1 mm', '2 mm'], [['water rises', ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>Halve the radius and the rise doubles. Water wets clean glass (contact angle θ ≈ 0°). Mercury doesn’t (θ ≈ ${M.THETA_HG}°), so cos θ is negative and the mercury is pushed ${f(-M.hgRise(0.001) * 1000, 1)} mm <i>down</i> a 1 mm tube.</p>
      <p class="hintline">Not to scale: radii drawn 60 times, heights 40 times.</p>`,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: 'Capillary rise in three tubes',
  },
  {
    kicker: '1.7', title: 'Vapor pressure', sub: 'boiling, and cavitation',
    body: `
      <p class="lede">Molecules escape a liquid’s surface until the vapor above pushes back as hard as they leave. That pressure is the <b>vapor pressure</b> <i>p<sub>v</sub></i>, and it climbs steeply with temperature: ${f(M.pVap(20) / 1000, 2)} kPa for water at 20 °C, ${f(M.pVap(60) / 1000, 1)} kPa at 60 °C, ${f(M.pVap(100) / 1000, 1)} kPa at 100 °C.</p>
      <p>A liquid <b>boils</b> when the pressure on it falls to its vapor pressure. At sea level that is 100 °C. At about 1600 m, where the air pressure is about ${f(M.DENVER / 1000, 0)} kPa, water boils at ${f(M.boilAt(M.DENVER), 0)} °C.</p>
      <p>Boiling doesn’t need heat, only low pressure. In a fast flow the pressure can drop below <i>p<sub>v</sub></i> (Chapter 4 shows why), and vapor bubbles form in cold water and then collapse violently where the pressure recovers. That is <b>cavitation</b>: it pits ship propellers and pump impellers, and it caps how low any pressure in a liquid flow can go.</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: 'T (°C)', ylabel: 'p_v (kPa), log scale', label: 'Water vapor pressure on a log scale against temperature: nearly a straight line', h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">From Antoine’s equation for water, within about 0.5% of steam tables from 1 to 100 °C.</p>`,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: 'Water’s vapor pressure against temperature',
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: 'A block of soft gel glued to two plates. The shear stress τ leans it to an angle γ = τ/G, where G is its shear modulus, and it stops there. Remove the push and it springs back.', facts: () => [['shear stress τ', `${M.SHEAR.tau} Pa`], ['shear modulus G', `${M.SHEAR.Gs} Pa`], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°, held`]] },
  fluid: { text: 'A fluid layer under the same stress. The plate keeps moving, and the dye line keeps tilting: the fluid deforms at a rate, not by an amount. Remove the push and the dye stays where it got to.', facts: s => { const t = M.shearTime(ph('shear', s)); return [['time sheared', `${f(t, 1)} s`], ['top moved', `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°, growing`]]; } },
  cubes: { text: 'Each cube is one liter, 10 cm on a side. Its mass in kilograms is its density in kg/m³ divided by 1000; its weight is γ × 0.001 m³.', facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N`]) },
  plates: { text: 'The plates. Each one drags on the oil, and the oil drags back on it with τ = μU/h. The pull F on the top plate balances that drag, so the plate moves at a steady speed.', facts: () => [['U', `${f(C.U, 1)} m/s`], ['gap h', `${f(C.h * 1000, 0)} mm`], ['τ = μU/h', `${f(M.couetteTau(), 0)} Pa`], ['F = τA', `${f(M.couetteF(), 1)} N`]] },
  profile: { text: 'The oil. No slip at either plate, so the speed runs from 0 at the bottom to U at the top in a straight line. Every layer is sheared at the same rate, du/dy = U/h.', facts: () => [['du/dy = U/h', `${f(C.U / C.h, 0)} s⁻¹`], ['μ (SAE 30, 20 °C)', `${C.mu} Pa·s`], ['u at mid-gap', `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: 'Water’s viscosity falls by about 2% for every degree near room temperature, and by a factor of six from freezing to boiling.', facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ['μ/μ(20 °C)', f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: 'Air’s viscosity rises with temperature, about as the square root of the absolute temperature at high temperatures (Sutherland’s law).', facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ['μ/μ(20 °C)', f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: 'A Newtonian fluid: a straight line through the origin. Its slope is the viscosity, the same at every rate of shear.', facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa`], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: 'The non-Newtonian curves. The red line from the origin to the shear-thinning point has the apparent viscosity as its slope; watch it fall as the rate grows.', facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ['thinning: τ/(du/dy)', `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ['thickening: τ/(du/dy)', `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ['Bingham yield τ_y', `${M.RHEO.bingham.ty} Pa`]]; } },
  wcol: { text: 'One meter of water. The extra pressure shortens it by ΔV/V = Δp/E_v, a few hundredths of a millimeter: far too small to see.', facts: s => { const p = M.pushAt(ph('bulk', s)); return [['extra pressure', `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ['shorter by', `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: 'One meter of air at 1 atm. Held at constant temperature, pV is constant, so doubling the pressure halves the volume.', facts: s => { const p = M.pushAt(ph('bulk', s)); return [['extra pressure', `${f(p / 1000, 1)} kPa`], ['V/V₀ = p₀/p', f(M.airRatio(p), 3)], ['E_v = p', `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: 'Three clean glass tubes in water. The surface pulls up around the rim with 2πRσ; the column stops where its weight γπR²h matches it, so h ∝ 1/R.', facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm`, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `Mercury in a 1 mm glass tube. Its contact angle is about ${M.THETA_HG}°, so the surface pulls down and the column sits below the level outside.`, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: 'The curve is where water and its vapor coexist. Below it (higher pressure) the water stays liquid; drop the pressure to the curve and it boils.', facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ['boils at 84 kPa', `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};
