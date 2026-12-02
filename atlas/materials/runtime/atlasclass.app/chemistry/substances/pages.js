// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Properties of substances and mixtures', sub: 'the forces between particles',
    body: `
      <p class="lede">Water boils at 100 °C; hydrogen sulfide, a heavier molecule of the same shape, boils at ${f(M.BP[4].bp, 0)} °C. The difference is not in the bonds inside the molecules but in the attractions between them.</p>
      <p>The figure is liquid water. Each molecule tumbles; the red links are <b>hydrogen bonds</b>, forming and breaking as hydrogens on one molecule swing toward the oxygen of the next. Those attractions hold the liquid together.</p>
      <p>This chapter names the forces between particles and ranks them, then follows them through the properties they decide: whether a solid melts at 114 °C or 3550 °C, how a gas presses on its container and when it stops obeying <i>PV</i> = <i>nRT</i>, what dissolves in what, and how mixtures are separated. It ends with light: how molecules absorb it, and how absorbance measures concentration.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: 'Liquid water',
  },
  {
    kicker: '3.1', title: 'Intermolecular forces', sub: 'the attractions between molecules',
    body: `
      <p class="lede">An <b>intermolecular force</b> is an attraction between separate particles. Every one is Coulombic: partial or full charges on one particle attracting opposite charges on another. They are far weaker than the covalent bonds inside molecules, which is why boiling water makes steam, not hydrogen and oxygen.</p>
      <p><b>London dispersion forces</b> act between all molecules. Electrons shift for an instant, making a temporary dipole that induces one in a neighbor. They grow with the number of electrons (a larger, more <b>polarizable</b> electron cloud) and with the contact area between molecules.</p>
      <p><b>Dipole–dipole forces</b> add to these between polar molecules: the δ+ end of one attracts the δ− end of the next. <b>Hydrogen bonding</b> is the strongest case: an H bonded to N, O or F, attracted to a lone pair on an N, O or F of another molecule. An ion attracts the oppositely charged end of a polar molecule: an <b>ion–dipole</b> force.</p>
      <table class="data">
        <tr><th></th><th>electrons</th><th>strongest force</th><th>b.p. (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>Down the halogens, only dispersion acts, and it grows with the electron count. Water has the fewest electrons in the table, yet boils ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C above H<sub>2</sub>S: hydrogen bonds. The isomers ${M.ISOMERS[0].f} (b.p. ${f(M.ISOMERS[0].bp, 0)} °C) and ${M.ISOMERS[1].f} (${f(M.ISOMERS[1].bp, 1)} °C) have the same electrons; only ethanol has an O–H to hydrogen-bond with.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: 'Dipoles and hydrogen bonds',
  },
  {
    kicker: '3.2', title: 'Properties of solids', sub: 'what holds the particles decides how the solid behaves',
    body: `
      <p class="lede">A solid’s properties follow from what its particles are and what holds them in place.</p>
      <table class="data">
        <tr><th>solid</th><th>particles</th><th>held by</th><th>example, m.p.</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}, ${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p><b>Ionic solids</b> are hard and brittle: shifting a layer brings like charges side by side, and they repel. They conduct only when melted or dissolved, when the ions can move.</p>
      <p><b>Covalent network solids</b> (diamond, SiO<sub>2</sub>) are one huge molecule. Melting means breaking covalent bonds, so melting points are very high. Graphite is the exception that conducts: its electrons are delocalized within each layer.</p>
      <p><b>Molecular solids</b> melt low, because melting overcomes only intermolecular forces. <b>Metallic solids</b> conduct as solids and are malleable: their valence electrons are delocalized, free to move, and the cations can slide without breaking the bonding.</p>
      <p>Most of these are <b>crystalline</b>, with particles in a repeating lattice. An <b>amorphous</b> solid, like glass, has no long-range order.</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: 'Four kinds of solid',
  },
  {
    kicker: '3.3', title: 'Solids, liquids and gases', sub: 'the same particles, held more or less tightly',
    body: `
      <p class="lede">The three phases differ in how close the particles are and how freely they move. The figure shows the same particles all three ways.</p>
      <p>In a <b>solid</b>, particles touch and stay in fixed positions, vibrating about them. In a <b>liquid</b>, they still touch, so a liquid is about as dense as its solid, but they slide past one another: a liquid flows and takes its container’s shape. In a <b>gas</b>, particles are far apart and fly in straight lines between collisions, so a gas fills its container and is easy to compress.</p>
      <p>Which phase a substance is in at a given temperature depends on how its intermolecular forces compare with the particles’ kinetic energy. Melting and boiling add energy to overcome attractions; the temperature holds steady while a phase change goes on.</p>
      <p>The weaker the forces, the more readily molecules escape the liquid: a higher <b>vapor pressure</b> and a lower boiling point. That is the table on the last page read another way.</p>`,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: 'Solid, liquid, gas',
  },
  {
    kicker: '3.4', title: 'The ideal gas law', sub: 'pressure, volume, temperature and amount',
    body: `
      <p class="lede">A gas’s pressure is the force of its particles hitting the walls, per unit area. For an ideal gas it depends on the amount, the temperature and the volume in one equation:</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> must be in kelvins. In the figure ${G.n.toFixed(4)} mol of gas sits under a piston. Halve the volume at constant temperature and the particles hit the walls twice as often: the pressure doubles. Heat the gas at constant volume and they hit harder and more often: <i>P</i> rises in proportion to <i>T</i>.</p>
      <p><b>Example.</b> ${E4.n.toFixed(3)} mol of gas at ${E4.t} °C in ${E4.V.toFixed(2)} L:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>In a mixture each gas behaves as if alone. <b>Dalton’s law</b>: the total pressure is the sum of the <b>partial pressures</b>, and each is its mole fraction of the total, <i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>. With ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')} at ${D.P.toFixed(2)} atm total, <i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)} and <i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm.</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: 'A gas under a piston',
  },
  {
    kicker: '3.5', title: 'Kinetic molecular theory', sub: 'temperature is average kinetic energy',
    body: `
      <p class="lede">The <b>kinetic molecular theory</b> explains the gas laws with a picture: particles of negligible size, in constant random motion, colliding elastically, with no attractions between them.</p>
      <p>The particles of a gas do not share one speed. The <b>Maxwell–Boltzmann distribution</b> shows what fraction has each speed. Its key fact: the average kinetic energy of the particles is proportional to the kelvin temperature.</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>Heat the gas and the curve spreads to the right and flattens: more fast molecules, a higher most probable speed (red: N<sub>2</sub> from 300 K to ${M.MB.T[1]} K, the peak moving from ${M.vPeak(M.MB.M, 300).toFixed(0)} to ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s). The area under each curve stays the same: it is all the molecules.</p>
      <p>At one temperature, all gases have the same average kinetic energy. Lighter particles must then move faster: He at 300 K (blue) peaks at ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s, N<sub>2</sub> at ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s, with a wider spread.</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: 'Speeds in a gas',
  },
  {
    kicker: '3.6', title: 'Deviation from ideal behavior', sub: 'when particle size and attractions show',
    body: `
      <p class="lede">Real particles take up space and attract one another. The ideal gas law ignores both, and works well when neither matters: at low pressure and high temperature.</p>
      <p>The figure plots <i>PV</i>/<i>nRT</i>, which is exactly 1 for an ideal gas. Two effects pull it away:</p>
      <p><b>Attractions</b>, at moderate pressure and low temperature, when particles are close and slow enough to tug on each other. They soften collisions with the walls, so the real pressure is <i>less</i> than ideal and <i>PV</i>/<i>nRT</i> drops below 1. CO<sub>2</sub> at ${M.REAL.T} K reaches ${f(zmin[0])} near ${zmin[1]} atm.</p>
      <p><b>Particle volume</b>, at high pressure, when the particles fill a real share of the container. The space left to move in is less than <i>V</i>, so the real volume is <i>more</i> than ideal and <i>PV</i>/<i>nRT</i> rises above 1.</p>
      <p>Gases with stronger intermolecular forces (larger, more polarizable, or polar molecules) deviate more. He, with almost no attraction, shows only the volume effect.</p>
      <p>The curves come from the van der Waals equation; the AP exam asks for the reasoning, not that calculation.</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: 'Real gases: PV/nRT against P',
  },
  {
    kicker: '3.7–3.8', title: 'Solutions and their particles', sub: 'molarity, and what a solution looks like up close',
    body: `
      <p class="lede">A <b>solution</b> is a homogeneous mixture: the same composition throughout, its particles too small to settle or be filtered out. The substance in greater amount is the <b>solvent</b>; what is dissolved in it is the <b>solute</b>.</p>
      <p><b>Molarity</b> is moles of solute per liter of solution:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>NaCl separates into ions as it dissolves, so this solution is ${M.EX7M.toFixed(3)} <i>M</i> in Na<sup>+</sup> and ${M.EX7M.toFixed(3)} <i>M</i> in Cl<sup>−</sup>. Diluting ${M.DIL.V1.toFixed(1)} mL of it to ${M.DIL.V2.toFixed(1)} mL keeps the moles of solute: <i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> gives ${M.DILM.toFixed(3)} <i>M</i>.</p>
      <p>A particle drawing of a solution must get two things right. The <b>ratio</b>: CaCl<sub>2</sub>(<i>aq</i>) has two Cl<sup>−</sup> for each Ca<sup>2+</sup>, and no CaCl<sub>2</sub> units. The <b>orientation</b>: water turns its partially negative oxygen toward a cation and a partially positive hydrogen toward an anion. Those ion–dipole attractions are what hold each ion in its shell of water, as in the figure.</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: 'NaCl in water',
  },
  {
    kicker: '3.9', title: 'Separating mixtures', sub: 'chromatography and distillation',
    body: `
      <p class="lede">The parts of a mixture can be separated by the differences in their intermolecular forces.</p>
      <p>In <b>paper chromatography</b> a solvent, the <b>mobile phase</b>, climbs the paper, the <b>stationary phase</b>, carrying the mixture spotted on the baseline. Each component spends time stuck to the paper and time moving with the solvent; the one more strongly attracted to the paper moves less. Each is measured by its <b>retention factor</b>:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>Here the front has moved ${CHR.front.toFixed(1)} cm, spot A ${pA.toFixed(1)} cm and spot B ${pB.toFixed(1)} cm: <i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} and ${(pB / CHR.front).toFixed(2)}. B is held more strongly by the paper. Pure A, run alongside, rises to the same height as the mixture’s A, which identifies it. Column chromatography works the same way, with a packed column for the paper.</p>
      <p><b>Distillation</b> separates liquids by boiling point. Heated, a mixture of ${M.DISTIL[0][0]} (b.p. ${M.DISTIL[0][1]} °C) and ${M.DISTIL[1][0]} (b.p. ${M.DISTIL[1][1].toFixed(0)} °C) gives a vapor richer in ethanol, the component with the weaker intermolecular forces; condensed, it is collected apart.</p>
      <p>Filtration cannot separate a solution: its solute particles pass through any filter.</p>`,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: 'A chromatogram developing',
  },
  {
    kicker: '3.10', title: 'Solubility', sub: 'like dissolves like',
    body: `
      <p class="lede">A substance dissolves well in a solvent when the attractions it can form with the solvent are comparable to the ones it breaks.</p>
      <p>Dissolving breaks solute–solute attractions and solvent–solvent attractions, and forms solute–solvent attractions. If the new ones are much weaker, the solute stays out.</p>
      <p>In the figure, water and hexane are shaken with iodine and salt and left to settle. Water and hexane do not mix: water molecules hold to each other by hydrogen bonds, and hexane cannot replace those. Hexane, less dense, floats.</p>
      <p>I<sub>2</sub>, nonpolar, ends in the hexane, where dispersion forces with hexane replace those it had with other I<sub>2</sub>. Na<sup>+</sup> and Cl<sup>−</sup> stay in the water, where ion–dipole forces can pay for breaking the lattice; hexane has no dipoles to offer them.</p>
      <p>The rule: <b>like dissolves like</b>. Polar and ionic solutes dissolve in polar solvents, nonpolar in nonpolar. Ethanol mixes with water in all proportions because it can hydrogen-bond with it.</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: 'Shaken, then settled',
  },
  {
    kicker: '3.11–3.12', title: 'Light, spectra and photons', sub: 'what each kind of light does to a molecule',
    body: `
      <p class="lede">Light comes in <b>photons</b>, each carrying an energy set by its frequency. A molecule absorbs a photon only if that energy matches a change it can make.</p>
      <table class="data">
        <tr><th>region</th><th>wavelength</th><th>excites</th></tr>
        <tr><td>microwave</td><td>1 mm–1 m</td><td>molecular rotations</td></tr>
        <tr><td>infrared</td><td>700 nm–1 mm</td><td>molecular vibrations</td></tr>
        <tr><td>visible, ultraviolet</td><td>10–700 nm</td><td>electronic transitions</td></tr>
      </table>
      <p>Wavelength and frequency are tied by the speed of light, and energy follows the frequency:</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>Example.</b> Green light, λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>Per mole of photons, ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol, the size of a bond energy: why UV light can break bonds.</p>
      <p>Shorter wavelength means higher frequency and more energy per photon. That light delivers energy in packets, one photon to one electron, is shown by the <b>photoelectric effect</b>: below a threshold frequency, no electrons leave a metal, however bright the light.</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: 'The spectrum, and what it excites',
  },
  {
    kicker: '3.13', title: 'The Beer–Lambert law', sub: 'absorbance measures concentration',
    body: `
      <p class="lede">Shine light of one wavelength through a solution and some is absorbed. The <b>absorbance</b> <i>A</i> is proportional to the concentration of the absorbing species:</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> is the path length through the cuvette (cm), <i>c</i> the molar concentration, and ε the <b>molar absorptivity</b> (M<sup>−1</sup> cm<sup>−1</sup>), a property of the substance at that wavelength. The wavelength chosen is usually the one of maximum absorbance, λ<sub>max</sub>, where a change in <i>c</i> changes <i>A</i> most.</p>
      <p>To find an unknown, measure standards of known concentration and plot <i>A</i> against <i>c</i>: a straight line through the origin, slope ε<i>b</i>. Here ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup> and <i>b</i> = ${BE.b.toFixed(2)} cm.</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>An unknown reads <i>A</i> = ${BE.unk.toFixed(3)}, so <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M.</p>
      <p>Anything else that absorbs or scatters light, such as fingerprints on the cuvette, raises <i>A</i> and so the concentration calculated from it.</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: 'Absorbance against concentration',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: 'Water molecules: bent, with a δ− oxygen and two δ+ hydrogens. In the liquid they tumble and slide but stay in contact.', facts: () => [['O–H bond', `${M.WATER.oh} Å`], ['H–O–H angle', `${M.WATER.angle}°`], ['b.p.', '100.0 °C']] },
  dipole: { text: 'One water molecule. Oxygen is more electronegative, so electron density shifts toward it: δ− on O, δ+ on each H. The bent shape keeps the dipoles from canceling: the molecule is polar.', facts: () => [['δ−', 'O, with two lone pairs'], ['δ+', 'each H']] },
  hbond: { text: 'A hydrogen bond: an H bonded to O, attracted to a lone pair on the O of another molecule. Each lasts only a moment in the liquid; there are always many.', facts: s => [['hydrogen bonds now', `${M.hbonds(s.c).length / 3}`], ['drawn when H···O <', `${M.WATER.cut} Å`]] },
  ionic: { text: 'Sodium chloride: Na⁺ (blue) and Cl⁻ (white) alternating in a cube lattice, each ion surrounded by six of the other. Strong Coulomb attractions: high melting point, brittle.', facts: () => [['m.p.', '801 °C'], ['conducts', 'only melted or dissolved']] },
  network: { text: 'Diamond: each carbon covalently bonded to four others, through the whole crystal. Melting would break covalent bonds.', facts: () => [['m.p.', '≈ 3550 °C'], ['conducts', 'no']] },
  molecular: { text: 'Solid iodine: I₂ molecules held in place only by dispersion forces. The I–I bonds are untouched when it melts.', facts: () => [['m.p.', '114 °C'], ['conducts', 'no']] },
  metallic: { text: 'Copper: a lattice of cations. Layers can slide without breaking the bonding, so metals are malleable and ductile.', facts: () => [['m.p.', '1085 °C'], ['conducts', 'yes, as a solid']] },
  electrons: { text: 'The valence electrons belong to no one atom. Delocalized and mobile, they carry current and hold the cations together.', facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: 'A solid: particles touch and keep their places, vibrating about them. Fixed shape, fixed volume.', facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: 'A liquid: particles still touch, about as close as in the solid, but move past one another. Fixed volume, no fixed shape.', facts: () => [['spacing', 'touching'], ['motion', 'sliding, tumbling']] },
  gasbox: { text: 'A gas: particles far apart, moving in straight lines until they hit each other or a wall. It fills the box and compresses easily.', facts: () => [['spacing', 'far apart'], ['motion', 'free flight']] },
  cylinder: { text: `The cylinder holds ${G.n.toFixed(4)} mol of gas: n is fixed, so P depends on T and V alone.`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: 'The piston sets the volume. Pushing it in at constant T crowds the particles: more hits per second on each square centimeter.', facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: 'The gas. Each hit on a wall is a small push; the pressure is their total force per area. The particles speed up as T rises.', facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ['P = nRT/V', `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: 'Nitrogen at 300 K. The peak is the most probable speed; the long tail to the right is the few very fast molecules.', facts: () => [['most probable speed', `${n0(M.vPeak(M.MB.M, 300))} m/s`], ['average KE', `${sci(M.keAvg(300))} J`]] },
  hot: { text: 'The same nitrogen, heated. The curve flattens and shifts right: more molecules at high speed, the average kinetic energy proportional to T.', facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ['most probable speed', `${n0(M.vPeak(M.MB.M, T))} m/s`], ['average KE', `${sci(M.keAvg(T))} J`]]; } },
  light: { text: 'Helium at 300 K: the same average kinetic energy as the nitrogen, carried by particles seven times lighter, so faster.', facts: () => [['molar mass', `${M.MB.He} g/mol`], ['most probable speed', `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: 'An ideal gas: PV/nRT = 1 at every pressure.', facts: () => [['PV/nRT', '1']] },
  co2: { text: 'CO₂: polarizable, with strong dispersion forces. Attractions win first and Z falls; at high pressure the molecules’ own volume wins and Z climbs.', facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: 'Helium: two electrons, almost no attraction. Only the volume of its atoms shows, and Z rises steadily above 1.', facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: 'A sodium ion in water, with its oxygens turned toward it: the δ− end of each water to the positive ion. Ion–dipole attraction.', facts: () => [['ion', 'Na⁺'], ['water faces it with', 'O (δ−)']] },
  anion: { text: 'A chloride ion in water, each neighbor pointing one hydrogen at it: the δ+ end to the negative ion.', facts: () => [['ion', 'Cl⁻'], ['water faces it with', 'H (δ+)']] },
  solvent: { text: `The solvent. In ${E7.mL.toFixed(1)} mL of solution holding ${M.EX7mol.toFixed(4)} mol NaCl, the concentration is ${M.EX7M.toFixed(3)} M.`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: 'The mobile phase, climbing by capillary action. The solvent front marks how far it has gone.', facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: 'The stationary phase: chromatography paper, polar cellulose. The pencil baseline marks where the mixture was spotted.', facts: () => [['baseline', 'above the solvent level']] },
  spotA: { text: 'Component A: less strongly held by the paper, it keeps up with the solvent.', facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: 'Component B: more strongly attracted to the paper, it lags.', facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: 'Pure A on its own lane: the same R_f as the mixture’s A spot, so A is in the mixture.', facts: () => [['R_f', '0.75']] },
  waterlayer: { text: 'Water: polar, hydrogen-bonded, density 1.00 g/mL. It stays apart from hexane.', facts: () => [['IMFs', 'H-bonds, dipole, dispersion']] },
  hexane: { text: 'Hexane, C₆H₁₄: nonpolar, density 0.66 g/mL, so it floats on water.', facts: () => [['IMFs', 'dispersion only']] },
  iodine: { text: 'I₂: nonpolar. Dispersion attractions to hexane are like those it had in the solid; to water they cannot replace water’s hydrogen bonds.', facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: 'Na⁺ and Cl⁻: held in the water by ion–dipole forces. Hexane, with no dipoles, cannot pay for pulling them out of the lattice.', facts: () => [['solvent', 'water']] },
  spectrum: { text: 'The electromagnetic spectrum on a log scale of wavelength. Each step left is ten times the frequency and ten times the energy per photon.', facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: 'The light, its wavelength sweeping across the spectrum (drawn to a compressed scale). E = hc/λ.', facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ['E per photon', `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: 'HCl answering the light: microwaves set it rotating, infrared makes the bond vibrate, visible and UV promote an electron.', facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `The solution in a cuvette, path length ${BE.b.toFixed(2)} cm. Darker means more concentrated, more light absorbed.`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: 'The lamp’s light in, the transmitted light out. The fraction transmitted is 10^(−A).', facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ['% transmitted', `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: 'Five standards and the line through them: A = εbc, a straight line through the origin with slope εb.', facts: () => [['slope εb', `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: 'The unknown: read its absorbance across to the line and down to the concentration, or divide by εb.', facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs
