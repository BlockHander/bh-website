// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const L = k => M.LATTICE.find(x => x.f === k);
const NaF = L('NaF'), MgO = L('MgO'), RATIO = M.coulomb(MgO) / M.coulomb(NaF);
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Compound structure and properties', sub: 'bonds and the shapes they make',
    body: `
      <p class="lede">Atoms bond because electrons attracted to two nuclei at once have less energy than electrons held by one. How the electrons sit decides the rest: the kind of bond, the shape of the molecule, and how the substance behaves.</p>
      <p>Electrons can be shared equally, shared unequally, handed from one atom to another, or pooled among a whole piece of metal. Those are covalent, polar covalent, ionic and metallic bonding.</p>
      <p>In a molecule, the electron pairs around each atom push apart as far as they can. That sets the shape. The figure runs a central atom through ${M.SHAPES.length} molecules: as bonds and lone pairs (red) are added or swapped, the shape changes.</p>
      <p>This chapter covers the bond types, the energy curve that gives a bond its length, ionic and metallic solids, Lewis diagrams, resonance and formal charge, and the shapes, polarity and hybridization that follow from them.</p>`,
    cam: { target: [ST.vsepr, -0.6, 0], az: 18, el: 14, dist: 15 }, lit: 'lone', look: {}, scene: 'vsepr',
    fig: 'Electron domains and molecular shape',
  },
  {
    kicker: '2.1', title: 'Types of chemical bonds', sub: 'shared, pulled aside, handed over',
    body: `
      <p class="lede">A bond is two nuclei attracting the same electrons. What kind of bond forms depends on how hard each atom pulls on them.</p>
      <p><b>Electronegativity</b> is an atom’s pull on the electrons in a bond. It rises across a period and falls down a group; fluorine has the highest. Values on the Pauling scale:</p>
      <table class="data">
        <tr>${['H', 'C', 'N', 'O', 'F', 'Na', 'Cl'].map(e => `<th>${e}</th>`).join('')}</tr>
        <tr>${['H', 'C', 'N', 'O', 'F', 'Na', 'Cl'].map(e => `<td>${M.EN[e].toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>Two identical atoms share the pair equally: a <b>nonpolar covalent</b> bond. Between two different nonmetals the pair sits closer to the more electronegative atom, which carries a partial negative charge, δ−; the other is δ+. That is a <b>polar covalent</b> bond. Between a metal and a nonmetal the electron is in effect transferred, leaving a cation and an anion held by their attraction: an <b>ionic</b> bond.</p>
      <table class="data">
        <tr><th>bond</th><th>ΔEN</th><th>type</th></tr>
        ${M.BONDS.map(B => `<tr><td>${B.a}–${B.b}</td><td>${f(M.dEN(B.a, B.b))}</td><td>${B.kind}</td></tr>`).join('')}
      </table>
      <p>Bigger difference, more polar bond; there is no sharp line between polar covalent and ionic. As a working rule, metal with nonmetal is ionic and nonmetal with nonmetal is covalent, but the best evidence is the substance’s properties. Metal atoms bonded to each other share their valence electrons across the whole piece: <b>metallic</b> bonding (2.4).</p>`,
    cam: { target: [ST.types, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'cloud', look: {}, scene: 'types',
    fig: 'Where the bonding pair sits',
  },
  {
    kicker: '2.2', title: 'Intramolecular force and potential energy', sub: 'why a bond has a length',
    body: `
      <p class="lede">As two hydrogen atoms approach, each electron is drawn to both nuclei, and the energy falls. Pushed closer still, the two nuclei repel, and it climbs steeply.</p>
      <p>The graph plots potential energy against the distance <i>r</i> between the nuclei; zero is the two atoms far apart. The bottom of the well is where attraction and repulsion balance:</p>
      <ul>
        <li>its distance is the <b>bond length</b>, ${M.H2.re} pm for H<sub>2</sub>;</li>
        <li>its depth is the <b>bond energy</b>, ${M.H2.De} kJ/mol: the energy needed to pull the atoms apart.</li>
      </ul>
      <p>The red arrows on the atoms show the net force: inward beyond ${M.H2.re} pm, outward inside it.</p>
      <p><b>Per bond.</b> ${tex.inline(String.raw`\dfrac{${M.H2.De}\,000\ \text{J/mol}}{6.022\times10^{23}\ \text{mol}^{-1}} = ${(M.perBond(M.H2.De) * 1e19).toFixed(2)}\times10^{-19}\ \text{J}`)} for one H–H bond.</p>
      <p>Cl<sub>2</sub> (blue) has larger atoms: its well is farther out, at ${M.CL2.re} pm, and shallower, ${M.CL2.De} kJ/mol. More shared pairs between the same two atoms make a shorter, stronger bond:</p>
      <table class="data">
        <tr><th>bond</th><th>order</th><th>length (pm)</th><th>energy (kJ/mol)</th></tr>
        ${M.ORDER.map(b => `<tr><td>${b.name}</td><td>${b.order}</td><td>${b.len}</td><td>${b.E}</td></tr>`).join('')}
      </table>
      <p>Between ions the attraction follows Coulomb’s law, ${tex.inline(String.raw`F \propto \dfrac{q_1 q_2}{r^2}`)}: larger charges and smaller ions attract more strongly.</p>`,
    cam: { target: [ST.pe + 0.3, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'h2curve', look: {}, scene: 'pe',
    fig: 'Energy of two H atoms against distance',
  },
  {
    kicker: '2.3', title: 'Structure of ionic solids', sub: 'a lattice of alternating charges',
    body: `
      <p class="lede">An ionic solid has no molecules. Cations and anions stack in a repeating three-dimensional <b>lattice</b>, arranged so each ion is surrounded by ions of the opposite charge.</p>
      <p>In sodium chloride each Na<sup>+</sup> has six Cl<sup>−</sup> neighbors and each Cl<sup>−</sup> six Na<sup>+</sup>, ${M.NACL_D} pm apart. The arrangement keeps attraction as high and repulsion as low as possible. Cl<sup>−</sup> (${M.ION['Cl−']} pm) is much larger than Na<sup>+</sup> (${M.ION['Na+']} pm): adding an electron makes an anion larger than its atom, removing one makes a cation smaller.</p>
      <p>The strength of the lattice follows Coulomb’s law in the ion charges and the distance between ion centers:</p>
      <table class="data">
        <tr><th>solid</th><th>charges</th><th><i>d</i> (pm)</th><th>lattice energy (kJ/mol)</th></tr>
        ${M.LATTICE.map(x => `<tr><td>${sub(x.f)}</td><td>±${x.q}</td><td>${M.dIon(x)}</td><td>${x.U}</td></tr>`).join('')}
      </table>
      <p><b>Example.</b> MgO against NaF: the distances are close (${M.dIon(MgO)} and ${M.dIon(NaF)} pm), but the charges are doubled:</p>
      <div class="eq">${tex(String.raw`\frac{F_\text{MgO}}{F_\text{NaF}} = \frac{2\cdot2/${M.dIon(MgO)}^2}{1\cdot1/${M.dIon(NaF)}^2} = ${RATIO.toFixed(1)}`)}</div>
      <p>So MgO melts far higher (${MgO.mp} °C against NaF’s ${NaF.mp} °C). Charge matters more than size.</p>
      <p>The same picture explains the properties. Ionic solids are hard, with high melting points. They are <b>brittle</b>: shift one layer by one ion and like charges sit on like, repel, and the crystal cleaves. They do not conduct as solids, since the ions are fixed; melted or dissolved, the ions move and carry current.</p>`,
    cam: { target: [ST.ionic, 0.3, 0], az: 24, el: 18, dist: 28 }, lit: 'cations', look: {}, scene: 'ionic',
    fig: 'Sodium chloride, sheared',
  },
  {
    kicker: '2.4', title: 'Structure of metals and alloys', sub: 'cations in a sea of electrons',
    body: `
      <p class="lede">In a metal the valence electrons leave their atoms and move through the whole solid. The metal is a lattice of cations held together by this <b>sea of delocalized electrons</b>.</p>
      <p>That explains the properties of metals. They <b>conduct</b> electricity and heat, because the electrons are free to move. They are <b>malleable</b> and <b>ductile</b>: a layer of cations can slide past the next without breaking anything, since the electrons go with it and no like charges are ever brought face to face. Compare the ionic crystal in 2.3.</p>
      <p>An <b>alloy</b> is a mixture of a metal with other elements, and it keeps metallic properties.</p>
      <ul>
        <li>In a <b>substitutional alloy</b> the atoms are of similar size, and one replaces the other at lattice sites. Brass: zinc (${M.RAD.Zn} pm) in copper (${M.RAD.Cu} pm), radii ${(M.radiusDiff('Cu', 'Zn') * 100).toFixed(1)}% apart. Its density lies between those of the two metals.</li>
        <li>In an <b>interstitial alloy</b> much smaller atoms fill the holes between the larger ones. Steel: carbon (${M.RAD.C} pm) in iron (${M.RAD.Fe} pm). The small atoms bond into the lattice and jam the layers, so steel is more rigid, and less malleable and ductile, than iron.</li>
      </ul>
      <p>In the figure the top rows are pushed one atom sideways: copper and brass slide; steel sticks.</p>`,
    cam: { target: [ST.metal, 0.2, 0], az: 0, el: 8, dist: 41 }, lit: 'sea', look: {}, scene: 'metal',
    fig: 'Copper, brass and steel',
  },
  {
    kicker: '2.5', title: 'Lewis diagrams', sub: 'placing the valence electrons',
    body: `
      <p class="lede">A <b>Lewis diagram</b> shows every valence electron in a molecule or ion, as bonding pairs (lines) between atoms and lone pairs (dots) on one atom.</p>
      <p>Drawing CO<sub>2</sub>, step by step:</p>
      <ol>
        <li><b>Count</b> the valence electrons: ${tex.inline(String.raw`4 + 2\times6 = ${M.CO2_E}`)}. Add one for each negative charge on an ion; take one away for each positive.</li>
        <li><b>Connect</b> the atoms with single bonds. The least electronegative atom goes in the middle; H is never central. ${4} electrons used.</li>
        <li><b>Fill</b> the outer atoms to eight with lone pairs. All ${M.CO2_E} are used, but carbon has only four.</li>
        <li>If the central atom is short, <b>move</b> lone pairs from outer atoms into bonds. Two moves give O=C=O, and every atom has an octet.</li>
      </ol>
      <p>An octet counts the bonding pairs as belonging to both atoms. Hydrogen holds two electrons, not eight.</p>
      <p><b>Example.</b> NH<sub>3</sub> has ${tex.inline(String.raw`5 + 3\times1 = ${M.NH3_E}`)} valence electrons: three N–H bonds use six, and the last two are a lone pair on N.</p>
      <p>Not every molecule obeys the octet rule. Boron in BF<sub>3</sub> has six electrons. NO has an odd number, 11, so one atom must be short. Atoms in period 3 and beyond can hold more than eight, as S does in SF<sub>6</sub> (twelve) and P in PCl<sub>5</sub> (ten).</p>`,
    cam: { target: [ST.lewis, 0.1, 0], az: 0, el: 6, dist: 19 }, lit: 'moved', look: {}, scene: 'lewis',
    fig: 'Drawing CO₂',
  },
  {
    kicker: '2.6', title: 'Resonance and formal charge', sub: 'choosing and combining Lewis diagrams',
    body: `
      <p class="lede">Some molecules and ions have more than one valid Lewis diagram. Formal charge picks the best; resonance combines equivalent ones.</p>
      <p><b>Formal charge</b> is the charge an atom would carry if every bonding pair were shared exactly equally:</p>
      <div class="eq">${tex(String.raw`\text{FC} = V - L - \tfrac12 B`)}</div>
      <p>with <i>V</i> the atom’s valence electrons, <i>L</i> its lone-pair electrons, <i>B</i> its bonding electrons. The formal charges add up to the charge on the species. The best diagram has formal charges as close to zero as possible, and puts any negative formal charge on the more electronegative atom.</p>
      <table class="data">
        <tr><th>CO<sub>2</sub></th><th>O</th><th>C</th><th>O</th></tr>
        <tr><td>O=C=O</td>${M.CO2_FC.double.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
        <tr><td>O≡C–O</td>${M.CO2_FC.triple.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
      </table>
      <p>O=C=O wins: all zeros.</p>
      <p><b>Resonance.</b> Nitrate, NO<sub>3</sub><sup>−</sup>, has ${M.NO3_E} valence electrons. Three diagrams fit, the same except for which O holds the double bond. In each, N has formal charge ${sgn(M.FC_NO3.N)}, the double-bonded O ${sgn(M.FC_NO3.Od)}, the single-bonded O’s ${sgn(M.FC_NO3.Os)}: total −1.</p>
      <p>The ion is none of these. It is the <b>resonance hybrid</b>, the average: the π pair is <b>delocalized</b> over all three bonds. Each N–O bond has order (2 + 1 + 1)/3 = 4/3, all three are the same length, between a single and a double bond, and each O carries −⅔. The ion does not flip between the structures.</p>`,
    cam: { target: [ST.res, -0.1, 0], az: 0, el: 5, dist: 19 }, lit: 'pis', look: {}, scene: 'res',
    fig: 'Nitrate: three structures, one hybrid',
  },
  {
    kicker: '2.7', title: 'VSEPR and molecular shape', sub: 'electron domains spread out',
    body: `
      <p class="lede">The electron pairs around a central atom repel each other and spread as far apart as they can. That is <b>valence shell electron pair repulsion</b>, VSEPR.</p>
      <p>Count <b>electron domains</b> on the central atom: each lone pair is one, and each bond is one, whether single, double or triple. The number of domains fixes their arrangement; the <b>molecular shape</b> is named from the atoms alone.</p>
      <table class="data">
        <tr><th></th><th>domains</th><th>lone pairs</th><th>shape</th><th>angle</th></tr>
        ${M.SHAPES.map(S => `<tr><td>${S.f}</td><td>${S.n}</td><td>${S.lone.length}</td><td>${S.shape}</td><td>${S.angle}</td></tr>`).join('')}
      </table>
      <p>A lone pair is held by one nucleus only and spreads wider than a bonding pair, so it squeezes the bonds together: CH<sub>4</sub>, NH<sub>3</sub> and H<sub>2</sub>O all have four domains, but their angles fall from 109.5° to 107° to 104.5°.</p>
      <p>With five domains, lone pairs take the equatorial positions, where they have the most room. With six, two lone pairs sit opposite each other.</p>`,
    cam: { target: [ST.vsepr, -0.3, 0], az: 10, el: 12, dist: 20 }, lit: 'bonded', look: {}, scene: 'vsepr',
    fig: 'The VSEPR shapes',
  },
  {
    kicker: '2.7', title: 'Molecular polarity', sub: 'bond dipoles add up, or cancel',
    body: `
      <p class="lede">A molecule is <b>polar</b> if its charge is lopsided: one end δ+, the other δ−. That takes polar bonds and a shape in which they do not cancel.</p>
      <p>Each polar bond has a <b>bond dipole</b>, drawn as an arrow toward the more electronegative atom. The molecule’s <b>net dipole</b> is their sum as vectors.</p>
      <ul>
        <li>CO<sub>2</sub> is linear. Its two C=O dipoles are equal and opposite, so it is <b>nonpolar</b>, though both bonds are polar. BF<sub>3</sub> (trigonal planar) and CH<sub>4</sub> and CCl<sub>4</sub> (tetrahedral) cancel the same way.</li>
        <li>H<sub>2</sub>O is bent. Its two O–H dipoles point partly the same way and add to a net dipole toward O: it is <b>polar</b>. So is NH<sub>3</sub>, a pyramid with its lone pair at the top.</li>
        <li>Any atom swapped in a symmetric shape breaks the balance: CH<sub>2</sub>Cl<sub>2</sub> is polar.</li>
      </ul>
      <p>Between charged plates, a polar molecule feels a turning force. Water swings to point its O end at the positive plate and its H end at the negative one. CO<sub>2</sub> feels no net turning force and keeps tumbling freely.</p>
      <p>A lone pair on the central atom usually means a polar molecule, unless the shape stays symmetric, as in XeF<sub>2</sub> (linear) and XeF<sub>4</sub> (square planar).</p>`,
    cam: { target: [ST.polar, 0, 0], az: 0, el: 6, dist: 22 }, lit: 'dipole', look: {}, scene: 'polar',
    fig: 'Polar and nonpolar in a field',
  },
  {
    kicker: '2.7', title: 'Hybridization, σ and π bonds', sub: 'what a double bond is made of',
    body: `
      <p class="lede">The first bond between two atoms is a <b>σ (sigma) bond</b>: orbitals overlap end to end, on the line between the nuclei. A second or third bond is a <b>π (pi) bond</b>: p orbitals overlap side by side, above and below that line.</p>
      <table class="data">
        <tr><th></th><th>C–C</th><th>σ</th><th>π</th><th>each C</th><th>angle</th></tr>
        ${M.SIGMA.map(m => `<tr><td>${m.f}</td><td>${m.cc}</td><td>${m.sigma}</td><td>${m.pi}</td><td>${m.hyb}</td><td>${m.angle}</td></tr>`).join('')}
      </table>
      <p>A single bond is one σ; a double bond is one σ and one π; a triple bond is one σ and two π. Every C–H bond is σ.</p>
      <p>A σ bond is symmetric around its axis, so ethane’s two ends turn freely. A π bond needs its two p orbitals parallel: twisting one end would break it, so ethene is held flat, the reason a C=C bond does not rotate.</p>
      <p><b>Hybridization</b> labels the central atom by its number of electron domains: two domains <b>sp</b> (linear, 180°), three <b>sp²</b> (trigonal planar, 120°), four <b>sp³</b> (tetrahedral, 109.5°). In nitrate (2.6) the N has three domains: sp². The AP exam asks only for sp, sp² and sp³, not how hybrid orbitals are derived.</p>`,
    cam: { target: [ST.sigma, 0, 0], az: 20, el: 12, dist: 27 }, lit: 'pi', look: {}, scene: 'sigma',
    fig: 'σ bonds turn; π bonds hold',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now21 = s => M.typesNow(M.tOf(s, 'types'));
const nowS = s => M.vseprNow(M.tOf(s, 'vsepr'));
export const PLATES = {
  pair: { text: 'Two atoms joined by one bonding pair. The left one has the lower electronegativity; the pair is drawn toward the right one.', facts: s => { const B = now21(s); return [['bond', `${B.a}–${B.b}`], [`EN of ${B.a}`, M.EN[B.a].toFixed(2)], [`EN of ${B.b}`, M.EN[B.b].toFixed(2)]]; } },
  cloud: { text: 'The two bonding electrons and the region where they are likely to be found. Equal pull keeps it centered; unequal pull shifts it, giving partial charges; with a large difference between a metal and a nonmetal it moves onto one atom: ions.', facts: s => { const B = now21(s); return [['ΔEN', f(M.dEN(B.a, B.b))], ['type', B.kind]]; } },
  scale: { text: 'Electronegativity difference, from 0 (identical atoms) up. It is a continuum: polar covalent shades into ionic with no sharp line.', facts: s => [['this bond', f(M.dEN(now21(s).a, now21(s).b))]] },
  h2curve: { text: 'Potential energy of two hydrogen atoms against the distance between their nuclei. Far apart, zero; closer, lower as both nuclei attract both electrons; too close, steeply higher as the nuclei repel.', facts: () => [['bond length', `${M.H2.re} pm`], ['bond energy', `${M.H2.De} kJ/mol`]] },
  cl2curve: { text: 'The same curve for Cl₂. Larger atoms: a longer bond and a shallower well.', facts: () => [['bond length', `${M.CL2.re} pm`], ['bond energy', `${M.CL2.De} kJ/mol`]] },
  well: { text: 'The minimum: its distance is the bond length, its depth below zero the bond energy, the energy needed to separate the atoms.', facts: () => [['r at minimum', `${M.H2.re} pm`], ['depth', `${M.H2.De} kJ/mol`], ['per bond', `${(M.perBond(M.H2.De) * 1e19).toFixed(2)} × 10⁻¹⁹ J`]] },
  ball: { text: 'The energy of the pair at its present distance.', facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['E', `${f(M.EH2(r), 0)} kJ/mol`]]; } },
  atoms: { text: 'Two H atoms, each a nucleus (one proton) and one electron. The red arrows show the net force on each nucleus: together beyond the bond length, apart inside it.', facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['net force', Math.abs(r - M.H2.re) < 3 ? 'none: balanced' : r > M.H2.re ? 'attraction' : 'repulsion']]; } },
  anions: { text: 'Chloride ions, Cl⁻. Each is surrounded by six Na⁺.', facts: () => [['radius', `${M.ION['Cl−']} pm`], ['nearest neighbors', '6 Na⁺'], ['Na–Cl distance', `${M.NACL_D} pm`]] },
  cations: { text: 'Sodium ions, Na⁺. Smaller than the Na atom (it has lost its outer shell), each surrounded by six Cl⁻.', facts: () => [['radius', `${M.ION['Na+']} pm`], ['nearest neighbors', '6 Cl⁻']] },
  slip: { text: 'Slide the top layers one ion over and each ion sits above one of the same charge. The repulsion splits the crystal: why ionic solids are brittle.', facts: s => { const h = M.shearAt(M.tOf(s, 'ionic')); return [['slip', `${h.s.toFixed(2)} ion`], ['like charges facing', h.s > 0.95 ? 'yes' : 'no']]; } },
  sea: { text: 'Valence electrons that belong to the whole metal, moving among the cations. They carry current and heat, and hold the cations together whatever their arrangement.', facts: () => [['in', 'copper, brass and steel alike']] },
  cu: { text: 'Pure copper: one size of cation. A row pushed one atom over lands in an identical arrangement, so the metal bends instead of breaking.', facts: () => [['Cu radius', `${M.RAD.Cu} pm`]] },
  brass: { text: 'Brass: zinc atoms replace copper atoms at lattice sites. The sizes are close, so the lattice barely changes.', facts: () => [['Zn radius', `${M.RAD.Zn} pm`], ['difference from Cu', `${(M.radiusDiff('Cu', 'Zn') * 100).toFixed(1)}%`]] },
  steel: { text: 'Steel: carbon atoms in the holes between iron atoms. They lock the layers, so the row cannot slide: steel is stronger and harder than iron, and less malleable.', facts: () => [['C radius', `${M.RAD.C} pm`], ['Fe radius', `${M.RAD.Fe} pm`]] },
  atomsL: { text: 'O, C, O. Carbon is the least electronegative, so it goes in the middle.', facts: () => [['valence electrons', `4 + 6 + 6 = ${M.CO2_E}`]] },
  bondpairs: { text: 'Bonding pairs: each counts toward the octets of both atoms it joins. A line in a Lewis diagram.', facts: () => [['in CO₂', '4 pairs: two double bonds']] },
  lonepairs: { text: 'Lone pairs: electrons on one atom only.', facts: () => [['on each O, finally', '2 pairs']] },
  moved: { text: 'After the lone pairs are placed, carbon has only four electrons. One lone pair from each oxygen becomes a second bond, and every atom has eight.', facts: s => [['step', `${M.lewisAt(M.tOf(s, 'lewis')).i + 1} of ${M.LEWIS.steps}`]] },
  nitrogen: { text: 'The nitrogen: one double and two single bonds in every structure, eight bonding electrons and no lone pairs.', facts: () => [['formal charge', `5 − 0 − 8/2 = ${sgn(M.FC_NO3.N)}`]] },
  oxygens: { text: 'The three oxygens. Formal charge 0 when double bonded, −1 when single; in the hybrid, −⅔ each.', facts: () => [['double bonded', `6 − 4 − 4/2 = ${sgn(M.FC_NO3.Od)}`], ['single bonded', `6 − 6 − 2/2 = ${sgn(M.FC_NO3.Os)}`]] },
  sigmas: { text: 'The three N–O σ bonds, present in every resonance structure.', facts: () => [['σ bonds', '3']] },
  pis: { text: 'One π pair. In each structure it sits on one N–O bond; in the real ion it is spread over all three, a third on each.', facts: s => { const c = M.tOf(s, 'res'); return [0, 1, 2].map(k => [`bond ${k + 1} order`, (1 + M.piWeight(c, k)).toFixed(2)]); } },
  centre: { text: 'The central atom. Its electron domains, bonds and lone pairs alike, spread out as far as they can.', facts: s => { const S = nowS(s); return [['molecule', M.plain(S.f)], ['domains', `${S.n}`], ['hybridization', S.hyb || 'beyond sp³: not on the exam']]; } },
  bonded: { text: 'The atoms bonded to the center. The shape is named from where these are; lone pairs are invisible to the name.', facts: s => { const S = nowS(s); return [['bonded atoms', `${S.n - S.lone.length}`], ['shape', S.shape], ['angle', S.angle]]; } },
  lone: { text: 'Lone pairs on the central atom. Each takes a domain, and more room than a bonding pair, pressing the bonds closer.', facts: s => { const S = nowS(s); return [['lone pairs', `${S.lone.length}`], ['molecule', M.plain(S.f)]]; } },
  plates: { text: 'Two oppositely charged plates: an electric field between them, from + to −.', facts: () => [] },
  water: { text: 'Water: bent, 104.5°. Its O–H bond dipoles add to a net dipole, so the field turns it until O faces the positive plate.', facts: s => [['tilt from the field', `${(M.waterTilt(M.tOf(s, 'polar')) * 180 / Math.PI).toFixed(0)}°`]] },
  dipole: { text: 'Water’s net dipole, toward the δ− oxygen. A polar molecule lines up against the field direction this way.', facts: () => [['polar', 'yes']] },
  co2: { text: 'Carbon dioxide: linear. Its two polar bonds cancel; with no net dipole, the field cannot turn it.', facts: () => [['polar', 'no']] },
  bonddip: { text: 'CO₂’s two bond dipoles, each toward O. Equal and opposite: they sum to zero whatever way the molecule faces.', facts: () => [['net dipole', '0']] },
  pi: { text: 'π bonds: two p orbitals overlapping side by side, one lobe above and one below the σ bond. They only overlap while the orbitals stay parallel.', facts: s => { const tw = M.etheneTwist(M.tOf(s, 'sigma')); return [['ethene twist', `${(tw * 180 / Math.PI).toFixed(0)}°`], ['π overlap, cos θ', Math.cos(tw).toFixed(2)]]; } },
  ethane: { text: 'Ethane: every bond a σ bond. The two CH₃ ends turn freely about the C–C bond.', facts: () => [['σ', '7'], ['π', '0'], ['each C', 'sp³']] },
  ethene: { text: 'Ethene: C=C, one σ and one π. Flat, 120° at each C; the π bond resists twisting.', facts: () => [['σ', '5'], ['π', '1'], ['each C', 'sp²']] },
  ethyne: { text: 'Ethyne: C≡C, one σ and two π at right angles. Linear.', facts: () => [['σ', '3'], ['π', '2'], ['each C', 'sp']] },
};
