// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Dimensional analysis and pipe flow', sub: 'laminar or turbulent',
    body: `
      <p class="lede">In 1883 Osborne Reynolds ran water from a tank through a glass pipe and fed a thin streak of dye into it. At low speed the streak ran straight down the pipe like a thread. Faster, it wavered. Faster still, it broke up and the whole pipe turned colored.</p>
      <p>He found that what decides it is not the speed alone but one dimensionless group, now called the <b>Reynolds number</b>:</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>the ratio of inertia to viscous forces. In a round pipe the flow is usually</p>
      <ul>
        <li><b>laminar</b> below Re ≈ ${big(M.DYE.lam)}: smooth layers sliding past one another;</li>
        <li><b>transitional</b> from ${big(M.DYE.lam)} to ${big(M.DYE.turb)}: bursts of turbulence that come and go;</li>
        <li><b>turbulent</b> above Re ≈ ${big(M.DYE.turb)}: chaotic eddies that mix everything.</li>
      </ul>
      <p>For water in this ${f(M.DYE.D * 100, 0)} cm pipe, Re = ${big(M.DYE.lam)} at only ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s. Nearly all water and air flows in engineering are turbulent.</p>`,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: 'Reynolds’ dye experiment',
  },
  {
    kicker: '6.1', title: 'Dimensional analysis', sub: 'the Buckingham Pi theorem',
    body: `
      <p class="lede">The pressure drop along a pipe depends on six things: the diameter <i>D</i>, the length ℓ, the wall roughness ε, the mean speed <i>V</i>, and the fluid’s ρ and μ. Mapping Δ<i>p</i> against all six by experiment would take millions of runs.</p>
      <p>The <b>Buckingham Pi theorem</b> cuts that down. An equation among <i>k</i> variables built from <i>r</i> basic dimensions can be rewritten among <i>k</i> − <i>r</i> dimensionless groups. Here <i>k</i> = ${M.PI.vars} (Δ<i>p</i> and its six) and <i>r</i> = ${M.PI.dims} (mass, length, time), so ${M.piGroups()} groups:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [['Δp', 'M L⁻¹ T⁻²'], ['D, ℓ, ε', 'L'], ['V', 'L T⁻¹'], ['ρ', 'M L⁻³'], ['μ', 'M L⁻¹ T⁻¹']])}
      <p>To find a group, pick <i>r</i> repeating variables (here ρ, <i>V</i>, <i>D</i>) and multiply each other variable by powers of them until every dimension cancels. Δ<i>p</i> becomes Δ<i>p</i>/ρ<i>V</i>², μ becomes Re, and the lengths become ratios. And since Δ<i>p</i> must grow in proportion to ℓ in a long pipe, this reduces to one function of two groups: the friction factor <i>f</i>(Re, ε/<i>D</i>), which the rest of the chapter finds.</p>`,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: 'A pipe and what Δp depends on',
  },
  {
    kicker: '6.2', title: 'Models and similitude', sub: 'testing a ship in a tank',
    body: `
      <p class="lede">The groups are what make model tests possible. If every Pi group of the model equals the prototype’s, its results scale up exactly: <b>similitude</b>. That needs the same shape (geometric similarity) and the same dimensionless numbers.</p>
      <p>For a ship, the waves it makes matter most, and they are governed by the <b>Froude number</b>, the ratio of inertia to gravity:</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>A ${S.L} m ship at ${S.V} m/s has Fr = ${f(M.Fr(S.V, S.L), 3)}. A 1:${S.scale} model, ${f(M.modelL(), 0)} m long, matches it at <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s. Drawn the same size, the two make the same wave pattern: the waves are ${f(M.waveL(S.V), 0)} m and ${f(M.waveL(M.modelVFr()), 1)} m long, in the same ratio, 1:${S.scale}.</p>
      <p>But the Reynolds numbers don’t match: ${sci(M.shipRe(), 1)} for the ship, ${sci(M.modelRe(), 1)} for the model. Matching Re in water would need the model at ${f(M.modelVRe(), 0)} m/s. Both can’t be met at once, so naval architects match Fr and correct the friction drag separately. Most model tests live with such a compromise.</p>`,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: 'A ship and its model, drawn the same size',
  },
  {
    kicker: '6.3', title: 'The entrance region', sub: 'until the flow is fully developed',
    body: `
      <p class="lede">Water enters a pipe from a tank with nearly the same speed all across. At the wall it must stop (no slip), so a <b>boundary layer</b> of slowed fluid grows inward from the wall. The core speeds up to keep <i>Q</i> the same.</p>
      <p>Where the boundary layers meet in the middle, the profile stops changing: the flow is <b>fully developed</b>. The distance it takes, the <b>entrance length</b>, depends on Re:</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(['Re', 'flow', 'ℓ_e / D'], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>A laminar entrance can be over a hundred diameters long. A turbulent one is 20 to 45 diameters, and barely grows with Re. Beyond it, in a straight pipe, the profile and the pressure gradient stay the same: the case the next pages work out.</p>`,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: 'Flow developing from a pipe entrance',
  },
  {
    kicker: '6.4', title: 'Laminar pipe flow', sub: 'Hagen–Poiseuille',
    body: `
      <p class="lede">In fully developed laminar flow every layer slides along at its own steady speed. Balance the pressure on a cylinder of fluid against the shear on its side, and the profile is a parabola:</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>The center moves at twice the mean speed. Integrating gives the flow rate, the <b>Hagen–Poiseuille</b> law, and with it the friction factor:</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> goes as <i>D</i>⁴: halve a tube’s diameter and, at the same pressure drop, a sixteenth as much flows. That is why narrowed arteries matter so much.</p>
      <p>SAE 30 oil at ${P.V} m/s through a ${f(P.D * 100, 0)} cm tube ${P.L} m long: Re = ${f(M.poiRe(), 1)}, laminar. Then <i>f</i> = 64/Re = ${f(M.poiF(), 3)} and Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa, or a head loss of ${f(M.poiHL(), 1)} m of oil.</p>`,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: 'Laminar flow in a tube',
  },
  {
    kicker: '6.5', title: 'Turbulent pipe flow', sub: 'the Darcy–Weisbach equation',
    body: `
      <p class="lede">In turbulent flow, eddies carry fast fluid toward the wall and slow fluid away from it. Averaged over time, the profile is much flatter than a parabola, with a steep drop in a thin layer at the wall. A good fit is the one-seventh power law, <i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>, whose center speed is only ${f(M.uTurb(0), 2)} <i>V</i>.</p>
      <p>The steep wall gradient means high shear and high losses. Whatever the regime, the head loss in a straight pipe is written with the <b>Darcy friction factor</b> <i>f</i>:</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>Water at ${T.V} m/s in a ${f(T.D * 100, 0)} cm commercial steel pipe (ε = ${f(T.eps * 1000, 3)} mm): Re = ${big(M.turbRe(), 0)}, ε/<i>D</i> = ${sci(T.eps / T.D, 1)}, and the Colebrook equation (next page) gives <i>f</i> = ${f(M.turbF(), 4)}. Over ${T.L} m,</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>a pressure drop of ${f(M.turbDp() / 1000, 1)} kPa. In turbulent flow, <i>h<sub>L</sub></i> grows nearly as <i>V</i>²; in laminar, only as <i>V</i>.</p>`,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: 'Turbulent flow in a pipe',
  },
  {
    kicker: '6.6', title: 'The Moody chart', sub: 'friction factor from Re and roughness',
    body: `
      <p class="lede">For turbulent flow there is no exact formula for <i>f</i>. The standard fit to the experiments, by Colebrook (1939), is</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>It has <i>f</i> on both sides, so it is solved by iteration, or read off its plot, the <b>Moody chart</b> (1944). The Haaland formula gives <i>f</i> directly, within about 2%: for the steel pipe of 6.5 it gives ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)} against ${f(M.turbF(), 4)}.</p>
      <p>The chart shows three things. At low Re, the laminar line <i>f</i> = 64/Re. In turbulent flow, every curve falls with Re, while the wall’s bumps are buried in the thin viscous layer. At high Re that layer thins below the bumps, and <i>f</i> levels off to a constant set by ε/<i>D</i> alone: <b>wholly rough</b> flow.</p>
      ${rows(['pipe', 'ε (mm)'], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))}`,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: 'The Moody chart',
  },
  {
    kicker: '6.7', title: 'Minor losses', sub: 'entrances, bends, valves and exits',
    body: `
      <p class="lede">Every fitting stirs the flow up and wastes some energy, written as a <b>loss coefficient</b> <i>K</i> times the velocity head:</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>The exit loses a whole velocity head: the jet’s kinetic energy is stirred away into the tank. Water at ${N.V} m/s (<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m) through ${N.L} m of ${f(N.D * 100, 0)} cm steel pipe (<i>f</i> = ${f(M.minorF(), 4)}):</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>The fittings cost ${f(M.minorMinor(), 2)} m, ${f(M.minorMinor() / M.minorTotal() * 100, 0)}% of the total. "Minor" losses are minor only in long pipes; in a short run full of fittings, as in a building, they can dominate. For gravity to drive ${f(M.minorQ() * 1000, 1)} L/s here, the upper tank’s surface must stand ${f(M.minorTotal(), 2)} m above the lower one’s.</p>`,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: 'A pipe between two tanks',
  },
];

export const PLATES = {
  glass: { text: 'Reynolds’ apparatus: water from a still tank into a glass pipe, the speed set by a valve downstream.', facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ['ν (water, 20 °C)', `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: 'The dye streak shows the regime: a straight thread when laminar, a waving one in transition, a cloud when turbulent.', facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [['Re', big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: 'Everything the pressure drop can depend on: the pipe’s D, ℓ and ε; the flow’s V; the fluid’s ρ and μ.', facts: () => [['variables (with Δp)', `${M.PI.vars}`], ['dimensions', `${M.PI.dims}: M, L, T`], ['Pi groups', `${M.piGroups()}`]] },
  taps: { text: 'Two piezometers ℓ apart: the difference in their water levels is the head lost between them.', facts: () => [['Δp/ρV²', 'φ(Re, ℓ/D, ε/D)'], ['h_L', 'f (ℓ/D) V²/2g']] },
  ship: { text: `The full-size ship, drawn at 1:${f(S.L / 2.4, 0)}.`, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ['Fr', f(M.Fr(S.V, S.L), 3)], ['Re', sci(M.shipRe(), 1)]] },
  shipmodel: { text: 'The model, drawn at 1:2 so it matches the ship’s drawing. Same Fr, same waves; its water also moves past √20 times faster in this drawing, so a film of it is slowed by √20 to look right.', facts: () => [['length', `${f(M.modelL(), 0)} m`], ['speed (Fr matched)', `${f(M.modelVFr(), 2)} m/s`], ['Re', sci(M.modelRe(), 1)], ['speed for equal Re', `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: 'A pipe fed from a tank: the flow enters with a flat profile and develops along the pipe.', facts: () => [['Re', big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: 'The edges of the boundary layers (red): inside them the wall’s drag has slowed the flow. They meet at the entrance length.', facts: () => [['laminar ℓ_e/D', '0.06 Re'], ['turbulent ℓ_e/D', '4.4 Re^(1/6)']] },
  profiles: { text: 'Velocity profiles along the pipe (schematic): flat at the inlet, then a growing slow layer near the wall, then the parabola.', facts: () => [['at the inlet', 'flat'], ['fully developed', 'u_max = 2V']] },
  lpipe: { text: 'SAE 30 oil in a 2 cm tube: viscous enough to stay laminar.', facts: () => [['Re', f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ['Δp over 10 m', `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: 'The parabola: zero at the wall, twice the mean at the center.', facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: 'A flat sheet of dye, carried by the parabolic profile: the center races ahead, the edge stays put.', facts: () => [['f = 64/Re', f(M.poiF(), 3)], ['h_L', `${f(M.poiHL(), 1)} m of oil`]] },
  tpipe: { text: 'Water at 2 m/s in a 10 cm commercial steel pipe: firmly turbulent.', facts: () => [['Re', big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: 'The time-averaged turbulent profile (blue), flatter than the laminar parabola (gray) with the same mean speed.', facts: () => [['u_max / V (1/7 law)', f(M.uTurb(0), 3)], ['u_max / V (laminar)', '2']] },
  ghost: { text: 'The laminar parabola with the same mean speed, for comparison.', facts: () => [['u_max / V', '2']] },
  tdye: { text: 'A dye sheet in turbulent flow: carried along nearly flat, its edges torn ragged by eddies that mix it across the pipe.', facts: () => [['h_L over 100 m', `${f(M.turbHL(), 2)} m`], ['Δp', `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: 'f against Re (log scale) for smooth pipes and for ε/D from 0.0001 to 0.05, from Colebrook; the laminar line on the left.', facts: () => [['smooth, Re = 10⁵', f(M.colebrook(1e5, 0), 4)], ['ε/D = 0.001, Re = 10⁶', f(M.colebrook(1e6, 1e-3), 4)], ['ε/D = 0.05, wholly rough', f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: 'A pipe with ε/D = 0.001: laminar at first, then turbulent, f falling until the flow is wholly rough.', facts: s => { const re = M.moodyRe(ph('moody', s)); return [['Re', sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: 'The difference in the surfaces is the total head lost between them.', facts: () => [['Δz', `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: 'A sharp entrance (K = 0.5), two bends (0.3 each), an open gate valve (0.15) and the exit (1.0).', facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ['minor losses', `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: 'The EGL steps down at each fitting and slopes down along the pipe for friction (drawn at 0.6 scale).', facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};
