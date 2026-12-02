// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Imperfections and diffusion', sub: 'no crystal is perfect, and atoms move',
    body: `
      <p class="lede">The perfect crystals of Chapter 1 do not exist. Every real crystal has missing atoms, extra atoms, foreign atoms and misplaced planes, and those flaws decide much of how it behaves.</p>
      <p>The figure shows two of them at work. On the left, a lattice site is empty: a <b>vacancy</b>. Again and again a neighbor (red) jumps into it, and the vacancy wanders the other way. On the right, a small atom (blue) sits in the gaps between larger ones and hops from gap to gap.</p>
      <p>Both are <b>diffusion</b>: atoms moving through a solid. It is how steel is case-hardened, how dopants get into silicon, and why hot metals slowly change.</p>
      <p>This chapter catalogs the imperfections, point, line and boundary, then measures diffusion: Fick’s laws, and the steep way diffusion speeds up with temperature.</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: 'A vacancy and an interstitial on the move',
  },
  {
    kicker: '2.1', title: 'Vacancies', sub: 'how many sites are empty',
    body: `
      <p class="lede">A <b>vacancy</b> is a lattice site with no atom. Vacancies are not mistakes of manufacture: every crystal above absolute zero must have some, because the disorder they add lowers its free energy. Their equilibrium number rises steeply with temperature:</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> is the number of atomic sites, <i>Q<sub>v</sub></i> the energy to form one vacancy, <i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(atom·K) is Boltzmann’s constant, and <i>T</i> in kelvins.</p>
      <p><b>Example: copper at ${V.tC} °C.</b> <i>Q<sub>v</sub></i> = ${V.Qv} eV/atom; at this temperature ρ = ${V.rho} g/cm<sup>3</sup>, <i>A</i> = ${V.A} g/mol. The number of sites per cubic meter:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>About ${sci(M.VAC_FR)} of sites are empty, roughly one in ${Math.round(1 / M.VAC_FR / 100) * 100}. At room temperature the equilibrium fraction is near ${sci(M.VAC_RT, 1)}. An atom can also be squeezed into a gap between sites: a <b>self-interstitial</b>, far rarer in metals because it distorts the lattice so much.</p>`,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: 'Vacancies against temperature',
  },
  {
    kicker: '2.2', title: 'Impurities in solids', sub: 'solid solutions, and how composition is counted',
    body: `
      <p class="lede">Pure metals are rare in use; most are <b>alloys</b>, with other elements dissolved on purpose. When the added atoms fit into the host’s crystal without forming a new structure, the result is a <b>solid solution</b>.</p>
      <p>In a <b>substitutional</b> solid solution, solute atoms (red, left) take the place of host atoms. The <b>Hume-Rothery rules</b> say when that works over a wide range: atomic radii within about ±${M.HR.size}%, the same crystal structure, similar electronegativities, and similar valences.</p>
      <table class="data">
        <tr><th>host, solute</th><th>radius difference</th><th>structures</th><th>electroneg.</th><th>result</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>In an <b>interstitial</b> solid solution, small atoms (red, right) sit in the gaps between host atoms. Carbon in iron is the key case: it strains the lattice, so little dissolves, and that little is what makes steel.</p>
      <p>Composition is given in <b>weight percent</b> or <b>atom percent</b>. To convert from weight to atom percent,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>For ${M.ALCU.C} wt% copper in aluminum: ${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} at% Cu: fewer atoms than the weight suggests, because copper atoms are heavier.</p>`,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: 'Substitutional and interstitial solid solutions',
  },
  {
    kicker: '2.3', title: 'Dislocations', sub: 'line defects, and how metals bend',
    body: `
      <p class="lede">A <b>dislocation</b> is a line defect: a row of atoms around which the lattice is out of register. In an <b>edge dislocation</b>, an extra half-plane of atoms (red) is wedged into the crystal, ending at the dislocation line, marked ⊥.</p>
      <p>Push the top of the crystal one way and the bottom the other (blue). The dislocation does not need the whole top half to slide at once. Instead the bonds next to the extra half-plane switch partners one row at a time, and the dislocation glides along the <b>slip plane</b>. When it leaves the crystal, the top has moved by one atomic spacing.</p>
      <p>That spacing is the <b>Burgers vector</b> <b><i>b</i></b>: the size and direction of the lattice distortion. In an edge dislocation <b><i>b</i></b> is perpendicular to the line; in a <b>screw dislocation</b> it is parallel, and the planes spiral around the line like a ramp. Most real dislocations are <b>mixed</b>. In FCC copper, <b><i>b</i></b> is half a face diagonal: <i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm.</p>
      <p>Moving a row at a time takes a small fraction of the force needed to slide whole planes, which is why real metals yield at stresses hundreds to thousands of times lower than a perfect crystal would need. Plastic deformation <i>is</i> dislocation motion (Chapter 4).</p>`,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: 'An edge dislocation gliding',
  },
  {
    kicker: '2.4', title: 'Grain boundaries and grain size', sub: 'interfacial defects, and how they are seen',
    body: `
      <p class="lede">Planes of imperfection come in several kinds: the free <b>surface</b>, where atoms lack neighbors on one side; <b>grain boundaries</b>, where two grains of different orientation meet; and <b>twin boundaries</b>, where the lattice on one side mirrors the other.</p>
      <p>Atoms at a grain boundary are less tightly bonded, so a boundary has an energy and is more reactive than the grain inside. Polish a metal and etch it with acid and the boundaries are attacked first: under a microscope they show as dark lines (the figure), each enclosed shape a grain.</p>
      <p>Grain size is reported as an <b>ASTM grain-size number</b> <i>G</i>: at 100× magnification there are <i>n</i> grains per square inch of image, where</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p>A larger <i>G</i> means more, smaller grains. For <i>G</i> = ${M.ASTM.G}, <i>n</i> = ${M.ASTM_N} grains/in<sup>2</sup> at 100×. At another magnification <i>M</i>, scale by (100/<i>M</i>)<sup>2</sup>: at ${M.ASTM.mag}×, ${f(M.ASTM_NM, 1)} grains/in<sup>2</sup>.</p>`,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: 'Grain boundaries in a micrograph',
  },
  {
    kicker: '2.5', title: 'Diffusion mechanisms', sub: 'how an atom gets from one site to the next',
    body: `
      <p class="lede">An atom vibrates about its site billions of times a second. Now and then it gains enough energy to break its bonds and jump. Two mechanisms carry most diffusion in metals.</p>
      <p><b>Vacancy diffusion</b> (left): an atom swaps places with a neighboring vacancy. Atoms and vacancies flow in opposite directions. It is how host atoms move (<b>self-diffusion</b>) and how substitutional solutes move, so its rate depends on how many vacancies there are, which climbs with temperature (2.1).</p>
      <p><b>Interstitial diffusion</b> (right): a small atom (blue) such as carbon, hydrogen or nitrogen hops from one interstitial gap to the next. There are always empty gaps to hop into, and small atoms squeeze through more easily, so interstitial diffusion is usually much faster than vacancy diffusion.</p>
      <p>Both need an <b>activation energy</b>: the energy to squeeze past the neighbors on the way. That one fact is why diffusion depends so steeply on temperature (2.8).</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: 'Vacancy and interstitial diffusion',
  },
  {
    kicker: '2.6', title: 'Steady-state diffusion', sub: 'Fick’s first law',
    body: `
      <p class="lede">Atoms jump in every direction, but where there are more of them on one side, more jump away from that side than toward it. The net flow runs down the concentration gradient.</p>
      <p>The <b>diffusion flux</b> <i>J</i> is the mass (or number of atoms) crossing a unit area per unit time. When the profile does not change with time, <b>steady state</b>, <b>Fick’s first law</b> holds:</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> is the <b>diffusion coefficient</b> (m<sup>2</sup>/s). The minus sign: atoms flow toward lower concentration.</p>
      <p><b>Example.</b> Carbon diffuses through a steel plate at 700 °C, where <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s. At ${F1.x[0] * 1e3} and ${F1.x[1] * 1e3} mm below the carbon-rich surface, the concentrations are ${F1.C[0]} and ${F1.C[1]} kg/m<sup>3</sup>:</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>Hydrogen purification works this way: hydrogen alone diffuses quickly through a thin palladium sheet, so gas on the far side is pure.</p>`,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: 'Steady-state diffusion through a plate',
  },
  {
    kicker: '2.7', title: 'Nonsteady-state diffusion', sub: 'Fick’s second law, and case hardening',
    body: `
      <p class="lede">Most diffusion in practice is not steady: the profile changes with time. Then <b>Fick’s second law</b> governs it,</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>For a thick solid starting at <i>C</i><sub>0</sub>, its surface held at <i>C<sub>s</sub></i>, the solution uses the <b>error function</b>, erf:</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p><b>Carburizing</b> hardens a steel surface by soaking it in a carbon-rich gas. <b>Example.</b> A ${CB.C0} wt% C steel at ${CB.tC} °C, surface held at ${CB.Cs} wt% C. How long until ${CB.Cx} wt% C at ${CB.x * 1e3} mm? With carbon in FCC iron at ${CB.tC} °C, <i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s (from 2.8):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>The figure runs the clock: the red profile sinks in, and passes ${CB.Cx} wt% at ${CB.x * 1e3} mm (blue) at ${f(M.CARB_T / 3600, 1)} h. Depth grows as √(<i>Dt</i>): twice the depth takes four times as long.</p>`,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: 'Carbon diffusing into steel',
  },
  {
    kicker: '2.8', title: 'Temperature and the diffusion coefficient', sub: 'D = D₀ exp(−Q_d/RT)',
    body: `
      <p class="lede">Every jump needs an activation energy, so the diffusion coefficient climbs exponentially with temperature:</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>Plot log <i>D</i> against 1/<i>T</i> and each pair gives a straight line whose slope is −<i>Q<sub>d</sub></i>/2.3<i>R</i>: steeper lines, larger activation energies.</p>
      <table class="data">
        <tr><th>species</th><th>host</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th><i>D</i> at 900 °C</th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>Carbon, interstitial, diffuses many orders of magnitude faster than iron does in its own lattice. And carbon moves faster through BCC iron than FCC: the BCC lattice is less tightly packed. (At 900 °C iron is FCC; the BCC rows at that temperature are extrapolations of their lines.)</p>
      <p><b>Example.</b> Carbon in FCC iron at ${CB.tC} °C:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>`,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: 'An Arrhenius plot of diffusion',
  },
];

export const PLATES = {
  vacancy: { text: 'A lattice of identical atoms with one site empty. The empty site moves each time a neighbor jumps into it.', facts: () => [['vacancy fraction, Cu at 1000 °C', sci(M.VAC_FR)]] },
  jumper: { text: 'The atom jumping now: it breaks its bonds, squeezes between two neighbors, and lands in the vacancy.', facts: () => [['mechanism', 'vacancy diffusion']] },
  interstitial: { text: 'A small atom in the gaps of a lattice of larger ones, hopping from gap to gap. No vacancy is needed.', facts: () => [['mechanism', 'interstitial diffusion'], ['examples', 'C, H, N in metals']] },
  vcurve: { text: 'The equilibrium vacancy fraction, exp(−Q_v/kT), for copper (Q_v = 0.9 eV), on a log scale.', facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: 'The worked example: copper at 1000 °C.', facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: 'Nickel in copper: similar size, both FCC, similar electronegativity and valence. They mix in any proportion.', facts: () => [['radius difference', `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: 'Carbon in BCC iron: carbon atoms in the gaps. The gaps are smaller than a carbon atom, so very little dissolves.', facts: () => [['max solubility', '0.022 wt% C']] },
  crystal: { text: 'A crystal seen end-on along the dislocation line: each dot a column of atoms.', facts: () => [] },
  halfplane: { text: 'The extra half-plane of atoms. Where it ends is the dislocation line; the lattice around it is compressed above and stretched below.', facts: () => [['Burgers vector', '⊥ to the line (edge)'], ['b, copper', `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: 'A shear stress on the crystal. It drives the dislocation along the slip plane, one row of bonds at a time.', facts: () => [] },
  micro: { text: 'An etched metal surface under a microscope. The boundaries etch faster, so they show as dark lines.', facts: () => [['ASTM G', 'n = 2^(G−1) per in² at 100×']] },
  onegrain: { text: 'One grain: a single crystal, cut off on every side by grains of other orientations.', facts: () => [] },
  plate: { text: 'A steel plate with a carbon-rich gas on one side and a carbon-poor gas on the other, held there until the profile stops changing.', facts: () => [['T', '700 °C'], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: 'Carbon atoms in the plate, more on the left. Each moves at random; the net flow is to the right.', facts: () => [] },
  profile: { text: 'At steady state the concentration falls in a straight line across the plate. The two dots are the measured points.', facts: () => [['dC/dx', `${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³ per mm`]] },
  flux: { text: 'The flux: the same at every depth in steady state.', facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: 'Carbon going into steel from a surface held at 1.20 wt% C. The profile is an error function that stretches as √(Dt).', facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ['C at 0.5 mm', `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: 'The goal: 0.80 wt% C at 0.5 mm. The blue curve is the profile at the moment it is reached.', facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ['D at 950 °C', `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[0]} diffusing in ${d[1]}: ${d[4] ? 'interstitial' : 'by vacancies'}.`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ['D at 900 °C', `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
