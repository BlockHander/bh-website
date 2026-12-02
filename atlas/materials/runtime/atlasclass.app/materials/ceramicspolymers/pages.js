// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Ceramics, polymers and composites', sub: 'beyond metals',
    body: `
      <p class="lede">A fishing rod is glass, but it bends double without breaking. The trick is a composite: glass fibers (red) in a plastic.</p>
      <p>Metals are only one of the main classes of materials. <b>Ceramics</b> (oxides, nitrides, carbides, glass) are compounds of metals and nonmetals, held by ionic and covalent bonds: hard, stiff, heat-resistant, and brittle. <b>Polymers</b> (plastics and rubbers) are long chains of carbon atoms: light, easy to shape, and soft compared with metals. <b>Composites</b> combine two materials to get properties neither has alone.</p>
      <p>This chapter takes each in turn: how ions pack in a ceramic crystal and why ceramics break the way they do; what a polymer chain is, how its structure decides whether it melts, and how polymers behave under load; and how the stiffness of a fiber composite follows from its parts.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: 'A glass-fiber composite',
  },
  {
    kicker: '6.1', title: 'Ceramic crystal structures', sub: 'charge balance and the radius ratio',
    body: `
      <p class="lede">A ceramic crystal is built from ions: positive <b>cations</b> (usually the metal, and smaller) and negative <b>anions</b>. Two things decide how they pack.</p>
      <p>First, the crystal must be electrically neutral: NaCl has one Na<sup>+</sup> per Cl<sup>−</sup>, CaF<sub>2</sub> one Ca<sup>2+</sup> per two F<sup>−</sup>. Second, sizes. A cation is stable when it touches all the anions around it, so how many anions can surround it, its <b>coordination number</b>, depends on the ratio of radii <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>:</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>coordination</th><th>geometry</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>For sodium chloride, ${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}: each Na<sup>+</sup> sits in an octahedron of six Cl<sup>−</sup>, the <b>rock salt</b> structure (left in the figure; MgO and FeO share it). Cesium is bigger: ${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)}, coordination 8, and CsCl takes a simple cubic arrangement of Cl<sup>−</sup> with Cs<sup>+</sup> at the center (right).</p>
      <p>The density follows from the cell. In rock salt the ions touch along the cube edge, so <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm, and each cell holds four NaCl units:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>The measured value is ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>.</p>`,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: 'Rock salt and cesium chloride',
  },
  {
    kicker: '6.2', title: 'Mechanical behavior of ceramics', sub: 'strong, stiff and brittle',
    body: `
      <p class="lede">At room temperature ceramics almost always break before they deform plastically. In ionic crystals few slip systems work, because slip would push ions of like charge next to each other.</p>
      <p>Tensile tests on ceramics are hard to do (they break in the grips, and any misalignment bends them), so strength is measured in <b>bending</b>. A bar of rectangular section rests on two supports and is loaded at the middle until it breaks. The bottom face is stretched (red), and the crack starts there, at a flaw. The <b>flexural strength</b> is</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>Example.</b> A hypothetical alumina bar, <i>b</i> = ${Bd.b} mm wide and <i>d</i> = ${Bd.d} mm deep, on supports ${Bd.L} mm apart, breaks at ${Bd.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>Measured strengths scatter widely, because each specimen breaks at its own worst flaw. Ceramics are about ten times stronger in compression than in tension: compression closes cracks instead of opening them.</p>
      <p>Pores are flaws too, and they lower the stiffness. For alumina (<i>E</i><sub>0</sub> = ${M.POR.E0} GPa) with a fraction <i>P</i> = ${M.POR.P} of pores, <i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa.</p>`,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: 'A three-point bend test',
  },
  {
    kicker: '6.3', title: 'Polymer molecules', sub: 'repeat units and molecular weight',
    body: `
      <p class="lede">A polymer is a molecule made of thousands of small identical units in a chain. Polyethylene, the commonest plastic, is ethylene, C<sub>2</sub>H<sub>4</sub>, joined end to end.</p>
      <p>Each carbon bonds covalently to two carbons in the chain and two hydrogens. The chain’s smallest repeating piece is the <b>repeat unit</b> (red), —CH<sub>2</sub>—CH<sub>2</sub>— for polyethylene. Replace one hydrogen with chlorine and the chain is poly(vinyl chloride), PVC; all four with fluorine and it is Teflon, PTFE.</p>
      <p>Chains in a sample are not all the same length, so molecular weight is an average. The <b>number-average</b> weights each size range by how many chains are in it; the <b>weight-average</b> by the mass in it:</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>For one sample’s distribution in seven ranges, these give ${r0(M.MN)} and ${r0(M.MWW)} g/mol. The <b>degree of polymerization</b> is the average number of repeat units in a chain:</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>Example.</b> A hypothetical polyethylene with <i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol. The repeat unit is 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol, so <i>DP</i> = ${r0(M.PE_DP)}. Longer chains tangle more, which raises the melting point and the strength.</p>`,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: 'A polyethylene chain',
  },
  {
    kicker: '6.4', title: 'Molecular structure', sub: 'thermoplastics and thermosets',
    body: `
      <p class="lede">What the chains are joined to matters as much as what they are made of.</p>
      <ul><li><b>Linear</b> chains are joined end to end only. Neighbors are held by weak van der Waals forces and hydrogen bonds, so they can slide (the figure jostles them).</li>
        <li><b>Branched</b> chains have side chains that keep them apart, lowering the density: low-density polyethylene is branched, high-density is nearly linear.</li>
        <li><b>Crosslinked</b> chains are tied to their neighbors by covalent bonds (red). Rubber is crosslinked with sulfur when it is <b>vulcanized</b>.</li>
        <li><b>Network</b> polymers have units with three or more active bonds and form one 3D web, like epoxies and phenol-formaldehyde.</li></ul>
      <p>This splits polymers by how they respond to heat. <b>Thermoplastics</b> (linear or branched) soften when heated and harden when cooled, again and again, so they can be molded and recycled. <b>Thermosets</b> (heavily crosslinked or network) are set for good when they cure: heating them does not soften them, and too much heat breaks the bonds and chars them. Thermosets are generally harder, stronger and more stable at temperature.</p>`,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: 'Linear, branched, crosslinked and network',
  },
  {
    kicker: '6.5', title: 'Crystallinity, melting and the glass transition', sub: 'T_g and T_m',
    body: `
      <p class="lede">Polymer chains can line up and fold into ordered crystals, but a long tangled chain rarely manages it everywhere. Most polymers are <b>semicrystalline</b>: crystalline regions in an amorphous one.</p>
      <p>Linear chains with small, regular side groups crystallize most easily; branched, crosslinked or irregular chains least. More crystallinity means higher density, stiffness and strength.</p>
      <p>Heat a polymer and watch its <b>specific volume</b> (volume per gram). A crystal melts at a <b>melting temperature</b> <i>T<sub>m</sub></i>, with a jump. An amorphous polymer has no jump; at its <b>glass transition temperature</b> <i>T<sub>g</sub></i> its slope changes as it turns from a rigid glass into a rubbery solid. A semicrystalline polymer (red) shows both. (The curves are hypothetical.)</p>
      <table class="data"><tr><th>polymer</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>That is why polyethylene is flexible at room temperature (above its <i>T<sub>g</sub></i>) and polystyrene is glassy and brittle (below it). Stiff chains, bulky side groups and polar groups raise both temperatures.</p>`,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: 'Specific volume against temperature',
  },
  {
    kicker: '6.6', title: 'Mechanical behavior of polymers', sub: 'brittle, plastic and elastomeric',
    body: `
      <p class="lede">Polymers are tested like metals, but their curves come in three shapes, and all of them change strongly with temperature and how fast they are pulled.</p>
      <ul><li><b>Brittle</b> polymers (blue) behave like ceramics: nearly linear to fracture.</li>
        <li><b>Plastic</b> polymers (red) yield, then form a neck. In a metal the neck keeps narrowing; in a polymer the chains in the neck line up and strengthen, so the neck spreads along the specimen, and the stress rises again before fracture.</li>
        <li><b>Elastomers</b> (black) are lightly crosslinked chains above their <i>T<sub>g</sub></i>. Pulling uncoils the chains; the crosslinks pull them back. They stretch several times their length and recover.</li></ul>
      <p>Polymer moduli run from about 7 MPa to 4 GPa (metals: 48 to 410 GPa) and tensile strengths from about 10 to 100 MPa. Warming a polymer, or pulling it more slowly, lowers its modulus and strength and raises its ductility. (The three curves are hypothetical.)</p>`,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: 'Three kinds of polymer stress–strain curve',
  },
  {
    kicker: '6.7', title: 'Fiber-reinforced composites', sub: 'the rule of mixtures',
    body: `
      <p class="lede">A <b>composite</b> is two or more materials combined: a continuous <b>matrix</b> and a <b>dispersed phase</b> in it. Concrete is gravel in cement; fiberglass is glass fibers in a polymer.</p>
      <p>Pull a composite along continuous aligned fibers and fibers and matrix stretch together (<b>isostrain</b>). Each carries stress in proportion to its modulus, and the composite’s modulus is the volume-weighted average, the <b>rule of mixtures</b>:</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>Example.</b> Glass fibers (<i>E<sub>f</sub></i> = ${C.Ef} GPa) at ${C.Vf * 100} vol% in polyester (<i>E<sub>m</sub></i> = ${C.Em} GPa):</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>The fibers carry ${f(M.LOAD_RATIO, 1)} times the load the matrix does. Pulled across the fibers, both carry the same stress (<b>isostress</b>) and the modulus is far lower:</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>The two lines on the graph bound the modulus for any loading direction. Aligned fiber composites are very stiff one way and weak the other, so parts are made of layers laid at different angles.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: 'Longitudinal and transverse moduli',
  },
  {
    kicker: '6.8', title: 'Fiber length and the matrix', sub: 'why fibers must be long enough',
    body: `
      <p class="lede">The load gets into a fiber through the matrix, by shear along the fiber’s surface. Near each end of a fiber, there is not enough length to build up the full stress.</p>
      <p>A fiber reaches its full strength only if it is longer than a <b>critical length</b>:</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* is the fiber’s strength, <i>d</i> its diameter and τ<sub><i>c</i></sub> the shear strength of the bond between fiber and matrix (or of the matrix, if lower). For a hypothetical glass fiber with σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa and <i>d</i> = ${M.LC.d * 1000} µm in a matrix with τ<sub><i>c</i></sub> = ${M.LC.tau} MPa,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p>Fibers much longer than <i>l<sub>c</sub></i> (more than about 15 times) count as <b>continuous</b> and carry almost their full share; much shorter ones barely reinforce at all. Within a composite the matrix also binds the fibers, shields their surfaces from scratches that would start cracks, and stops a crack in one fiber from running into the next.</p>
      <p>Choosing among all these classes is a trade: metals for toughness, ceramics for hardness and heat, polymers for lightness and ease of shaping, and composites to get more than one.</p>`,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: 'The matrix carries load into the fibers',
  },
];

export const PLATES = {
  nacl: { text: 'Rock salt: Cl⁻ anions (paper) on a face-centered cubic lattice, Na⁺ in the octahedral gaps between them.', facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ['NaCl per cell', '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: 'Sodium ions: each touches six chloride ions, at the corners of an octahedron.', facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: 'Cesium chloride: Cl⁻ at the corners of a cube, Cs⁺ at its center. It is not BCC: the two sites hold different ions.', facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: 'The cesium ion: large enough to touch eight chloride ions.', facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: 'A rectangular ceramic bar, loaded in three-point bending.', facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: 'Two rollers under the bar, a span L apart.', facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: 'The load, pressed down at the middle of the span.', facts: () => [['F at fracture', `${Bd.F} N`]] },
  tensionface: { text: 'The bottom face, in tension. The stress is highest here, at mid-span, and the crack starts at a flaw on this face.', facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: 'The carbon backbone, a zigzag: the C–C–C angle is about 109°.', facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: 'Two hydrogen atoms on each carbon.', facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: 'One repeat unit of polyethylene: two carbons and four hydrogens.', facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ['DP at 100 000 g/mol', r0(M.PE_DP)]] },
  linear: { text: 'Linear chains: only weak forces between them.', facts: () => [['examples', 'HDPE, PVC, nylon']] },
  branched: { text: 'Branched chains: side branches keep them from packing tightly.', facts: () => [['example', 'LDPE']] },
  crosslinked: { text: 'Crosslinked chains: covalent links (red) between neighbors stop them from sliding.', facts: () => [['example', 'vulcanized rubber']] },
  network: { text: 'A network: every unit bonded in three dimensions.', facts: () => [['examples', 'epoxies, phenolics']] },
  amorphous: { text: 'An amorphous polymer: no melting jump, only a change of slope at the glass transition.', facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: 'A semicrystalline polymer: a kink at T_g, then a gradual jump around T_m as its crystals melt. Hypothetical.', facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? 'rubbery, part crystalline' : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: 'An idealized fully crystalline polymer: a sharp jump at the melting point.', facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: 'A brittle polymer: stiff, nearly linear, breaks at a few percent strain. Hypothetical.', facts: () => [['fracture', `${M.PSS.brittle.at(-1)[1]} MPa at ${M.PSS.brittle.at(-1)[0] * 100}%`]] },
  plastic: { text: 'A plastic polymer: yields, necks, the neck spreads as the chains align, then it breaks. Hypothetical.', facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ['fracture strain', `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: 'An elastomer: soft and stretchy, recovering when let go. Hypothetical.', facts: () => [['fracture strain', `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: 'The matrix: it holds the fibers in place, passes load into them by shear, and protects them.', facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: 'Continuous, aligned glass fibers: much stiffer and stronger than the matrix.', facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ['l_c (6.8)', `${f(M.LC_L, 3)} mm`]] },
  fload: { text: 'The load, along the fibers and then across them.', facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: 'Longitudinal modulus: the rule of mixtures. Fibers and matrix share the strain.', facts: () => [['E_cl at V_f = 0.4', `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: 'Transverse modulus: fibers and matrix share the stress, and the soft matrix dominates.', facts: () => [['E_ct at V_f = 0.4', `${f(M.E_CT)} GPa`]] },
};
