// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Pressure and fluid statics', sub: 'the same push in every direction',
    body: `
      <p class="lede">A fluid at rest can’t carry a shear stress (Chapter 1), so the only force one part of it can put on another is a push straight onto the surface between them: <b>pressure</b>, force per area, in pascals (1 Pa = 1 N/m²).</p>
      <p>Cut a tiny wedge out of still water. Three faces carry pressures <i>p<sub>x</sub></i>, <i>p<sub>z</sub></i> and <i>p<sub>s</sub></i>. Its weight is proportional to its volume, δ<i>x</i> δ<i>z</i>, while the pressure forces are proportional to its face areas, δ<i>x</i> and δ<i>z</i>, so as the wedge shrinks to a point the weight drops out and the balance of forces leaves</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>for any angle θ of the slanted face. <b>Pressure at a point is the same in every direction</b> (Pascal’s law). It is a scalar: a single number at each point, which this chapter finds everywhere in a fluid at rest.</p>
      <p class="hintline">Every arrow is the same length: the pressure is the same on every face, whatever the angle.</p>`,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: 'A wedge of still water',
  },
  {
    kicker: '2.1', title: 'Pressure grows with depth', sub: 'the basic equation of fluid statics',
    body: `
      <p class="lede">Follow a small cube of water, ${f(M.ELEM.d * 100, 0)} cm on a side, as it sinks. It stays in balance, so the push up on its bottom face must beat the push down on its top face by exactly its weight.</p>
      <p>Write that for a slab of thickness <i>dz</i> and area <i>A</i>, with <i>z</i> up: <i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0, so</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>Pressure falls going up, at a rate equal to the specific weight. Sideways it doesn’t change at all: the horizontal forces on a fluid at rest have nothing to balance but each other, so <b>points at the same depth in the same connected fluid have the same pressure</b>.</p>
      ${rows(['depth', 'push down on top', 'push up on bottom', 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>At every depth the difference is the cube’s weight, ${f(M.elemForces(1).W, 2)} N, though both pushes grow.</p>
      <p class="hintline">Gauge pressures, water at 20 °C (γ = ${big(M.GAMMA_W)} N/m³).</p>`,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: 'A cube of water going down',
  },
  {
    kicker: '2.2', title: 'Hydrostatic pressure', sub: 'only the depth matters',
    body: `
      <p class="lede">For a liquid, γ is constant, and integrating <i>dp</i>/<i>dz</i> = −γ down a depth <i>h</i> from a free surface at pressure <i>p</i><sub>0</sub> gives</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>Nothing about the container appears. The three vessels hold very different amounts of water, but they share one channel, so their water stands at one level, and at the bottom of each, ${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m down, the pressure is the same ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)} gauge. This surprised people enough to be called the <b>hydrostatic paradox</b>.</p>
      <p>The rule of thumb for water: about ${f(M.GAMMA_W / 1000, 1)} kPa per meter of depth, or one more atmosphere every ${f(M.P_ATM / M.GAMMA_W, 1)} m.</p>
      <p>The same idea makes a <b>hydraulic jack</b> work: a push on a small piston raises the pressure everywhere in the connected fluid, and a piston with 100 times the area feels 100 times the force.</p>`,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: 'Three vessels, one level',
  },
  {
    kicker: '2.3', title: 'Absolute, gauge and vacuum', sub: 'which zero the pressure is measured from',
    body: `
      <p class="lede"><b>Absolute pressure</b> is measured from a perfect vacuum. Most gauges read the difference from the atmosphere around them instead: <b>gauge pressure</b>. Below atmospheric, the shortfall is often called a <b>vacuum</b>.</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>With the standard atmosphere, ${big(M.P_ATM)} Pa:</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))} (a vacuum of ${kPa(-M.gauge(M.PT_B))})`]])}
      <p>A tire at “32 psi” is at 32 psi gauge, about 47 psi absolute. Absolute pressure can never be negative; gauge pressure can, down to −${f(M.P_ATM / 1000, 1)} kPa at sea level.</p>
      <p>Which to use? The ideal-gas law and vapor pressure need absolute pressures. Forces on walls with air on the other side need gauge pressures, since the atmosphere pushes on both sides and cancels.</p>`,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: 'One pressure, measured from two zeros',
  },
  {
    kicker: '2.4', title: 'The barometer', sub: 'weighing the atmosphere',
    body: `
      <p class="lede">Fill a tube with mercury, seal one end and stand it upside down in a dish. The mercury falls until the column left in the tube is what the atmosphere can hold up. Above it is nearly a vacuum, filled only with mercury vapor at about 0.16 Pa. Evangelista Torricelli did this in 1643.</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>At 20 °C (γ = ${big(M.GAMMA_HG)} N/m³), standard pressure holds up ${f(M.baroHg() * 1000, 0)} mm. The standard 760 mm is for mercury at 0 °C, which is slightly denser.</p>
      <p>A water barometer would need ${f(M.baroW(), 2)} m, and its vapor pressure is no longer negligible: ${f(M.PV_W / 1000, 2)} kPa at 20 °C takes ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm off the column.</p>
      <p>As weather systems pass, the atmosphere’s pressure swings by a few kilopascals, and the mercury follows: a falling column means a low is coming.</p>`,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: 'Mercury and water barometers',
  },
  {
    kicker: '2.5', title: 'The U-tube manometer', sub: 'pressure from liquid columns',
    body: `
      <p class="lede">A U-tube of a heavy liquid reads a pressure without any moving parts. The rule: start at one end, <b>add γ<i>h</i> going down, subtract going up</b>, and finish at the other end.</p>
      <p>From the pipe at A, down through the water to the mercury, then up the mercury to the open end at atmospheric pressure (zero gauge):</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p>With <i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm and <i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>about ${kPa(PA_EX)} gauge. Mercury is used because it is so dense: ${f(M.GAMMA_HG / M.GAMMA_W, 1)} times water, so a big pressure fits in a short tube. For small pressures a lighter liquid gives a longer, more readable column.</p>`,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: 'A U-tube manometer on a water pipe',
  },
  {
    kicker: '2.6', title: 'The inclined manometer', sub: 'stretching a small reading',
    body: `
      <p class="lede">A pressure difference of ${M.inclDp(0.5)} Pa, typical of air ducts and low-speed wind tunnels, lifts water only ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm: hard to read. Tilt the tube to a small angle θ and the liquid has to run a length ℓ along it to rise the same height:</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>At θ = ${M.INCL.theta}°, the reading is stretched by 1/sin θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} times: ${M.inclDp(0.5)} Pa reads as ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm along the tube.</p>
      <p>The reservoir is made much wider than the tube, so its own level barely drops and the reading is taken from the tube alone.</p>
      <p class="hintline">Water in the tube. Readings drawn 10 times their size.</p>`,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: 'An inclined-tube manometer',
  },
  {
    kicker: '2.7', title: 'The standard atmosphere', sub: 'when the fluid itself compresses',
    body: `
      <p class="lede">Air’s density falls with height, so γ in <i>dp</i>/<i>dz</i> = −γ isn’t constant. Put ρ = <i>p</i>/(<i>RT</i>) in it:</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p>The <b>U.S. Standard Atmosphere</b> fixes <i>T</i>(<i>z</i>): ${f(M.ATM.T0 - 273.15, 0)} °C and ${big(M.P_ATM)} Pa at sea level, cooling ${M.ATM.beta * 1000} K per km through the troposphere to 11 km. Integrating gives</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>Treating air as incompressible, at sea-level density, the atmosphere would run out at ${f(M.ZTOP / 1000, 1)} km. Over a few hundred meters, though, the density barely changes, which is why a constant γ is fine for a building or a balloon.</p>`,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: 'Pressure against altitude',
  },
];

export const PLATES = {
  wedge: { text: 'The forces on the wedge, per meter of depth. Horizontally p_x δz balances the slanted face’s share p_s δs sin θ; vertically p_z δx balances p_s δs cos θ. Since δz = δs sin θ and δx = δs cos θ, the pressures are equal.', facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ['p_x = p_z', kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: 'The cube in balance: the push from below beats the push from above by exactly its weight, at every depth.', facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [['depth (center)', `${f(h, 2)} m`], ['from above', `${f(F.top, 1)} N`], ['from below', `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: 'The column of water above the cube’s top face. Its weight, plus the atmosphere on top, is the push on that face.', facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ['weight per m²', `${f(M.GAMMA_W * h / 1000, 2)} kN`], ['gauge p', kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: 'The vessels share one body of water, so the free surfaces are at one level and the pressure on each floor is γh, whatever the vessel holds.', facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [['depth h', `${f(h, 2)} m`], ['p = γh', kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: 'Absolute pressure counts from zero, a perfect vacuum. The local atmosphere is one point on that scale.', facts: () => [['standard atmosphere', `${big(M.P_ATM)} Pa`], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: 'Gauge pressure counts from the atmosphere: positive above it, a vacuum below.', facts: s => { const p = M.scaleAt(ph('scales', s)); return [['reading, absolute', kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: 'The mercury column. Its weight per area is what the atmosphere pushes onto the dish, and it rises and falls with the weather.', facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ['h = p/γ', `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: 'Water, drawn at a tenth of its height. Its vapor pressure fills the top and takes about 24 cm off the column.', facts: s => { const p = M.weather(ph('baro', s)); return [['h = (p − p_v)/γ', `${f(M.baroW(p), 2)} m`], ['p_v at 20 °C', `${M.PV_W} Pa`]]; } },
  utube: { text: 'Work around the tube: from A add γ_w h₁ down to the interface, subtract γ_Hg h₂ up to the open surface, and the total is zero gauge.', facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ['γ_Hg h₂ − γ_w h₁', kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: 'The water pipe. Its pressure at A pushes the water down the left leg until the mercury’s extra height balances it.', facts: s => [['p_A gauge', kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: 'The tube tilted at 10°. The liquid rises a height Δh = Δp/γ, but runs a length ℓ = Δh/sin θ along the tube, which is what is read.', facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [['Δp', `${f(dp, 0)} Pa`], ['Δh', `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: 'The standard atmosphere: a model of the average atmosphere, used to rate aircraft and calibrate altimeters.', facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: 'Two simpler atmospheres for comparison. At constant density the pressure falls in a straight line; at constant temperature it falls exponentially, p = p₀e^(−gz/RT).', facts: () => [['constant density: runs out at', `${f(M.ZTOP / 1000, 2)} km`], ['constant 15 °C: p at 11 km', kPa(M.pIsoT(11000))], ['standard: p at 11 km', kPa(M.pStd(11000))]] },
};
