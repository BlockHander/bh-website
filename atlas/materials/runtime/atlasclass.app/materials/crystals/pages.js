// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Atoms and crystals', sub: 'how atoms bond, and how they stack',
    body: `
      <p class="lede">A copper wire, a steel beam and a silicon chip are all crystals: atoms stacked in a pattern that repeats billions of times in every direction. The pattern, more than the atoms themselves, decides much of how the material behaves.</p>
      <p>The figure is the smallest repeating piece of copper, its <b>unit cell</b>: a cube with an atom on each corner and one in the middle of each face (red). Shrink the atoms to dots and the cube shows; grow them back to their real size and they touch.</p>
      <p>This chapter starts with the bonds that hold atoms together, then builds the common crystal structures of metals, counts how tightly they pack, predicts a metal’s density from its cell alone, names planes and directions inside a crystal, and shows how X-rays measure all of it. It ends with real solids: many crystals grown together, or no crystal at all.</p>`,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: 'The unit cell of copper',
  },
  {
    kicker: '1.1', title: 'Bonding in solids', sub: 'attraction, repulsion, and the bottom of the well',
    body: `
      <p class="lede">Two atoms far apart barely notice each other. Brought closer, they attract; pressed too close, their electron clouds overlap and they repel. The separation where the two balance is the bond length.</p>
      <p>The figure is a model ion pair: Na<sup>+</sup> (blue) fixed, Cl<sup>−</sup> (red) moving. Its energy is an attraction plus a repulsion,</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p>with <i>A</i> = ${M.PAIR.A} eV·nm and <i>n</i> = ${M.PAIR.n}. The net force is zero where the curve is flat: at <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm, the bottom of the well, at <i>E</i><sub>0</sub> = ${f(M.E0)} eV. The depth of the well is the <b>bonding energy</b>: deep wells mean high melting points and stiff materials; a narrow, steep well means a high elastic modulus.</p>
      <table class="data">
        <tr><th>bond</th><th>how</th><th>examples</th><th>energy, direction</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Each class of material leans on one kind: metals on metallic bonds, ceramics on ionic and covalent ones, polymers on covalent bonds along each chain and secondary bonds between chains.</p>`,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: 'An ion pair and its energy',
  },
  {
    kicker: '1.2', title: 'Unit cells', sub: 'three cubes that build most metals',
    body: `
      <p class="lede">A <b>crystal</b> is atoms on a <b>lattice</b>, a pattern that repeats in three dimensions. The <b>unit cell</b> is the smallest box that, stacked face to face, rebuilds the whole crystal. Most metals take one of three simple structures.</p>
      <table class="data">
        <tr><th>structure</th><th>atoms per cell</th><th>coordination number</th><th>examples</th></tr>
        <tr><td>simple cubic (SC)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>polonium only</td></tr>
        <tr><td>body-centered cubic (BCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>iron (α), chromium, tungsten</td></tr>
        <tr><td>face-centered cubic (FCC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>copper, aluminum, nickel, gold</td></tr>
      </table>
      <p>Counting atoms per cell: a corner atom is shared by 8 cells, so it counts <sup>1</sup>⁄<sub>8</sub>; a face atom (red) by 2, so <sup>1</sup>⁄<sub>2</sub>; a body-center atom (blue) belongs to one cell alone.</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p>The <b>coordination number</b> is how many nearest neighbors each atom touches. More neighbors, closer packing.</p>`,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: 'Simple, body-centered and face-centered cubic',
  },
  {
    kicker: '1.3', title: 'How tightly atoms pack', sub: 'the cell edge from the radius, and the packing factor',
    body: `
      <p class="lede">Treat atoms as hard spheres of radius <i>R</i>. In each cell they touch along one line, and that fixes the cell edge <i>a</i>.</p>
      <p>In BCC the atoms touch along the <b>body diagonal</b> (red, left), which runs corner, center, corner: <span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>. In FCC they touch along a <b>face diagonal</b> (right), corner, face center, corner: <span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>.</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p>The <b>atomic packing factor</b> is the fraction of the cell filled by atoms:</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>Simple cubic gives ${f(M.APF('sc'))}, BCC ${f(M.APF('bcc'))}, FCC ${f(M.APF('fcc'))}. No arrangement of equal spheres beats ${f(M.APF('fcc'))}: FCC is a <b>close-packed</b> structure. The packing matters beyond geometry: close-packed planes are the ones that slide when a metal bends (Chapter 4).</p>`,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: 'Spheres touching along the diagonals',
  },
  {
    kicker: '1.4', title: 'Density from the unit cell', sub: 'one cell’s mass over one cell’s volume',
    body: `
      <p class="lede">A crystal is its unit cell repeated, so the crystal’s density is the cell’s: the mass of the atoms in one cell over the cell’s volume.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p><i>n</i> atoms per cell, <i>A</i> the atomic weight, <i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>, <i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> atoms/mol.</p>
      <p><b>Example: copper.</b> FCC, <i>R</i> = ${cu[2]} nm, <i>A</i> = ${cu[3]} g/mol. Then <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm, and</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>The measured density is ${cu[4]} g/cm<sup>3</sup>.</p>
      <table class="data">
        <tr><th>metal</th><th>structure</th><th><i>R</i> (nm)</th><th>predicted ρ</th><th>measured ρ</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>The small gaps are real: a real crystal has vacancies and impurities (Chapter 2), and the hard-sphere radius is itself an average.</p>`,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: 'A crystal is one cell repeated',
  },
  {
    kicker: '1.5', title: 'Close-packed stacking', sub: 'HCP and FCC from the same layers',
    body: `
      <p class="lede">Lay equal spheres as tightly as they go on a table and each touches six others: a <b>close-packed layer</b>, A. The next layer, B (blue), sits in half of A’s hollows. The third layer has a choice.</p>
      <p>Over A again: <b>A B A B …</b>, the <b>hexagonal close-packed</b> (HCP) structure (left), with ${M.HCP.n} atoms per hexagonal cell and an ideal height-to-width ratio <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}. Magnesium, titanium, zinc and cobalt are HCP.</p>
      <p>Over the hollows A didn’t cover: <b>A B C A B C …</b> (C in red, right). That is FCC, seen down its body diagonal: its close-packed layers are the {111} planes.</p>
      <p>Both stackings fill the same fraction of space, ${f(M.HCP_APF)}, and both give every atom ${M.HCP.cn} neighbors. They differ in how many ways the close-packed layers can slide: FCC has four sets of close-packed planes, HCP only one. That is much of why FCC copper and aluminum bend easily at room temperature and HCP magnesium is harder to form.</p>`,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: 'Stacking close-packed layers',
  },
  {
    kicker: '1.6', title: 'Directions and planes', sub: 'Miller indices',
    body: `
      <p class="lede">Slip, diffraction and growth all happen along particular directions and on particular planes, so crystals need an address for each. The addresses are <b>Miller indices</b>, measured in units of the cell edge.</p>
      <p><b>A direction</b> [<i>uvw</i>] (blue): subtract the tail’s coordinates from the head’s and clear fractions. From (1, 0, 0) to (0, 1, ½) is (−1, 1, ½), so the direction is [2̄21]: a bar marks a negative index.</p>
      <p><b>A plane</b> (<i>hkl</i>) (red): read where it cuts the three axes, take reciprocals, and clear fractions. A plane parallel to an axis cuts it at ∞, giving an index of 0.</p>
      <table class="data">
        <tr><th>intercepts</th><th>reciprocals</th><th>plane</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>If a plane passes through the origin, shift the origin to a neighboring corner first. Parallel planes share indices: (100) is every plane one cell edge apart. A family of equivalent planes is written in braces, {111}; of equivalent directions, in angle brackets, ⟨110⟩.</p>`,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: 'Planes and directions in a cubic cell',
  },
  {
    kicker: '1.7', title: 'X-ray diffraction', sub: 'measuring the spacing of planes',
    body: `
      <p class="lede">X-rays have wavelengths near the spacing of atomic planes, a tenth of a nanometer, so a crystal scatters them like a grating. Rays reflecting off successive planes come out in phase only at certain angles.</p>
      <p>The lower ray travels farther, by the red segments: 2<i>d</i> sin θ. When that is a whole number of wavelengths the rays add and the detector sees a peak. That is <b>Bragg’s law</b>:</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>Example.</b> α-iron (BCC, <i>a</i> = ${X.a} nm), cobalt X-rays λ = ${X.lambda} nm, the (220) planes, first order:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>A diffractometer sweeps 2θ and records the peaks; their angles give the plane spacings, and from them the structure and the cell edge. Not every plane diffracts: in BCC only planes with <i>h</i> + <i>k</i> + <i>l</i> even do; in FCC, only those with <i>h</i>, <i>k</i>, <i>l</i> all odd or all even.</p>`,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: 'Bragg reflection',
  },
  {
    kicker: '1.8', title: 'Grains and glass', sub: 'polycrystals and noncrystalline solids',
    body: `
      <p class="lede">A metal casting is not one crystal. As it solidifies, crystals start at many points (<b>nuclei</b>) and grow, each with its own orientation, until they run into each other. Each finished crystal is a <b>grain</b>; where two meet is a <b>grain boundary</b>.</p>
      <p>Most engineering metals and ceramics are <b>polycrystalline</b>. Grains are typically micrometers to millimeters across, and their size matters: smaller grains make a stronger metal (Chapter 4). A <b>single crystal</b>, grown with no boundaries at all, is used where boundaries would hurt: silicon wafers, and the turbine blades of jet engines.</p>
      <p>A polycrystal of randomly oriented grains is <b>isotropic</b>: the same properties in every direction, even though each grain alone is <b>anisotropic</b>.</p>
      <p>Some solids never crystallize. Cooled fast enough, or made of molecules too awkward to order, they keep a liquid’s disorder: no long-range pattern at all (right). These are <b>noncrystalline</b> or <b>amorphous</b> solids: window glass, most polymers in part, and metallic glasses.</p>`,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: 'Grains growing, and glass',
  },
];

export const PLATES = {
  fcccell: { text: 'Copper’s unit cell: face-centered cubic. Eight corner atoms, each shared by eight cells, and six face atoms (red), each shared by two: four atoms per cell.', facts: () => [['structure', 'FCC'], ['cell edge a', `${aCu.toFixed(4)} nm`], ['atoms per cell', `${C.fcc.n}`]] },
  ecurve: { text: 'The pair’s potential energy against separation: the attraction (−A/r) wins far out, the repulsion (B/rⁿ) wins close in. The force is minus the slope.', facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: 'The minimum: zero net force, the equilibrium separation. Its depth is the bonding energy.', facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: 'Na⁺ (blue) fixed and Cl⁻ (red) moving. The arrow is the net force on Cl⁻: inward while the attraction wins, outward when they are squeezed.', facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: 'Simple cubic: an atom on each corner only. Each touches 6 neighbors. Loosely packed; only polonium has it.', facts: () => [['atoms per cell', `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: 'Body-centered cubic: corners plus one atom in the center (blue), which touches all eight corners.', facts: () => [['atoms per cell', `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: 'Face-centered cubic: corners plus one atom in each face (red). Each atom touches 12 others: close-packed.', facts: () => [['atoms per cell', `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: 'BCC with full-size spheres: the corner atoms do not touch each other, only the center one.', facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: 'The body diagonal holds corner, center, corner: four radii, √3·a long.', facts: () => [['√3·a', '4R']] },
  fcchard: { text: 'FCC with full-size spheres: every face atom touches its face’s four corners.', facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: 'A face diagonal holds corner, face center, corner: four radii, √2·a long.', facts: () => [['√2·a', '4R']] },
  block: { text: `A small crystal of copper: ${4 ** 3} unit cells. A real crystal a millimeter across has about 10¹⁹ of them.`, facts: () => [['cells shown', `${4 ** 3}`], ['ρ predicted', `${f(rhoCu)} g/cm³`]] },
  onecell: { text: 'One unit cell: four atoms’ worth of mass in a³ of volume. Moved by whole cell edges, it lands on an identical spot: that is what makes it a crystal.', facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: 'Hexagonal close-packed: A B A B …, the third layer straight over the first.', facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ['ideal c/a', M.HCP.ca.toFixed(3)]] },
  fccstack: { text: 'The same layers stacked A B C (C in red): face-centered cubic, viewed down a body diagonal.', facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: 'The reference cell: the origin at a corner, axes along the edges, every length in units of the cell edge a.', facts: () => [['units', 'a']] },
  plane: { text: 'A plane: intercepts → reciprocals → clear fractions. Parallel to an axis means intercept ∞, index 0.', facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: 'A direction: head minus tail, scaled to the smallest integers, in square brackets.', facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: 'Parallel planes of atoms, a distance d apart. In a cubic crystal d depends only on a and the indices.', facts: () => [['d (cubic)', 'a/√(h²+k²+l²)']] },
  rays: { text: 'X-rays come in at θ and leave at θ, as if reflected. Each plane sends back a little; together they cancel unless they are in phase.', facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: 'The lower ray’s extra path, 2d sin θ. A whole number of wavelengths: a diffraction peak.', facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [['2d sin θ', `${M.pathDiff(th).toFixed(2)} λ`], ['Bragg angle here', `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: 'What a detector records as the angle sweeps: almost nothing, then a sharp peak where Bragg’s law holds.', facts: () => [['peak at', `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: 'A polycrystal solidifying: crystals grow from separate nuclei, each lattice turned its own way, until they meet at grain boundaries.', facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: 'One grain: a single crystal. Its boundary is where its lattice meets a neighbor’s at a mismatch.', facts: () => [['inside', 'one orientation']] },
  glass: { text: 'An amorphous solid: atoms at about the right spacing from their neighbors, but no repeating pattern.', facts: () => [['long-range order', 'none']] },
};
