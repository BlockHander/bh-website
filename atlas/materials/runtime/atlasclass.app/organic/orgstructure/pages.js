// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Structure and bonding', sub: 'carbon, drawn four ways',
    body: `
      <p class="lede">Organic chemistry is the chemistry of carbon compounds. Carbon makes four bonds, to itself as readily as to anything else, so it builds chains, branches and rings of any size.</p>
      <p>Most of a molecule is a skeleton of carbon and hydrogen that does little. The reactive part is the <b>functional group</b>: a double bond, an oxygen, a nitrogen, a halogen. Molecules with the same group react in the same ways, so the course is organized by group.</p>
      <p>The figure runs through ${M.GROUPS.length} small molecules, each with its group in the red cloud.</p>
      <p>This chapter covers how organic molecules are drawn, why carbon’s bonds point the way they do, formal charge and resonance (the first use of curved arrows), the functional groups, and the forces between molecules that set boiling points.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: 'Functional groups, one molecule at a time',
  },
  {
    kicker: '1.1', title: 'Drawing organic molecules', sub: 'Lewis, condensed and skeletal',
    body: `
      <p class="lede">Organic molecules are too big to draw every atom every time. Chemists draw the carbon skeleton and let the reader fill in the hydrogens.</p>
      <p>The molecule is pentan-1-ol, ${M.PENTANOL.formula}. Three ways to draw it:</p>
      <ul>
        <li><b>Lewis structure</b>: every atom, every bond, every lone pair.</li>
        <li><b>Condensed formula</b>: ${M.PENTANOL.condensed}. Each carbon is written with its hydrogens, left to right.</li>
        <li><b>Skeletal (bond-line) structure</b>: a zigzag line. Every corner and every line end is a carbon. Hydrogens on carbon are not drawn; each carbon has as many as it needs to make four bonds. Atoms other than C and H, and the H on them, are always drawn.</li>
      </ul>
      <p>The zigzag is not a drawing convention only: it is the real shape. Each carbon is tetrahedral, 109.5°, so a chain stretched out runs in a zigzag, which the figure shows as the balls fade.</p>
      <p><b>Reading a skeletal structure.</b> A corner with two lines is a CH<sub>2</sub>, a line end is a CH<sub>3</sub>, three lines meet at a CH, four at a C with no hydrogens.</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: 'Pentan-1-ol, ball-and-stick and skeletal',
  },
  {
    kicker: '1.2', title: 'Hybridization and shape', sub: 'sp³, sp², sp',
    body: `
      <p class="lede">Carbon has two kinds of valence orbital, 2s and 2p, yet the four bonds of methane are identical and point to the corners of a tetrahedron. The orbitals mix: they <b>hybridize</b>.</p>
      <p>A carbon with four groups around it uses four <b>sp³</b> orbitals, 109.5° apart. With three groups it uses three <b>sp²</b> orbitals in a plane, 120° apart, and keeps one p orbital at right angles to the plane. With two groups, two <b>sp</b> orbitals, 180° apart, and two p orbitals.</p>
      <p>Hybrid orbitals overlap head-on to make <b>σ bonds</b>. Leftover p orbitals on neighboring atoms overlap side by side to make <b>π bonds</b> (blue and red lobes). A double bond is one σ and one π; a triple bond one σ and two π.</p>
      <table class="data">
        <tr><th>molecule</th><th>carbon</th><th>shape, angle</th><th>C–C bond</th><th>length (pm)</th><th>energy (kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>More bonds between the same two carbons: shorter and stronger. A π bond is weaker than a σ bond, though: ${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol, less than another σ bond would add. The exposed π electrons are what most alkene reactions attack.</p>
      <p>Ethane’s carbons turn freely about their σ bond. Turning ethene would break the π overlap, so its double bond holds it flat.</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: 'Single, double and triple bonds',
  },
  {
    kicker: '1.3', title: 'Formal charge and resonance', sub: 'the first curved arrows',
    body: `
      <p class="lede">Some molecules cannot be drawn with one Lewis structure. Acetate’s two C–O bonds are the same length, ${M.ACETATE_CO.real} pm, between a C–O single bond (${M.ACETATE_CO.single} pm in an alcohol) and a C=O double bond (${M.ACETATE_CO.double} pm in a ketone).</p>
      <p><b>Formal charge</b> keeps the books on electrons:</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>The single-bonded oxygen in acetate: 6 − 6 − 1 = ${sgn(M.FC.Osingle)}. The double-bonded one: 6 − 4 − 2 = ${sgn(M.FC.Odouble)}. Patterns worth knowing: carbon with three bonds and no lone pair is ${sgn(M.FC.Ccation)} (a carbocation); nitrogen with four bonds is ${sgn(M.FC.Nammonium)}; oxygen with one bond and three lone pairs is ${sgn(M.FC.Osingle)}.</p>
      <p><b>Resonance structures</b> differ only in where electrons are; the atoms do not move. A <b>curved arrow</b> shows one pair of electrons moving: it starts at a lone pair or a bond and points to where the pair ends up. In the figure, a lone pair on the lower oxygen becomes a π bond, and the old π bond becomes a lone pair on the upper oxygen.</p>
      <p>The real ion is neither structure. It is the <b>resonance hybrid</b>: each C–O bond is 1½ bonds, and each oxygen carries half the charge. Spreading a charge over more atoms lowers the energy: resonance stabilizes, a theme of every chapter that follows.</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: 'Acetate’s two resonance structures',
  },
  {
    kicker: '1.4', title: 'Functional groups', sub: 'what a molecule does, and its name',
    body: `
      <p class="lede">A functional group is a set of atoms that behaves the same way whatever skeleton carries it. Learn the groups, and a molecule you have never seen is mostly familiar.</p>
      <table class="data">
        <tr><th>group</th><th>atoms</th><th>example</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>Three things to notice:</p>
      <ul>
        <li>The <b>carbonyl</b>, C=O, is in five of them: aldehydes, ketones, carboxylic acids, esters and amides. What else is on the carbonyl carbon decides which.</li>
        <li>An <b>alcohol</b> has OH on an sp³ carbon. OH on a benzene ring is a phenol; OH on a carbonyl carbon is a carboxylic acid. Each behaves differently.</li>
        <li>Alcohols and alkyl halides are classed by their carbon: <b>primary</b> (1°, bonded to one other carbon), <b>secondary</b> (2°, two) or <b>tertiary</b> (3°, three).</li>
      </ul>
      <p>In IUPAC names the group sets the suffix: -ol, -al, -one, -oic acid, -oate, -amide, -nitrile, -amine. Ethan<b>ol</b>, ethan<b>al</b>, propan<b>one</b>.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: 'Twelve functional groups',
  },
  {
    kicker: '1.5', title: 'Forces between molecules', sub: 'why an alcohol boils so high',
    body: `
      <p class="lede">These five molecules have almost the same molar mass, ${B('pentane').M} or ${B('butanol').M} g/mol. Their boiling points span more than ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C.</p>
      <ul>
        <li><b>London dispersion</b> forces act between all molecules and grow with contact area. Pentane (${B('pentane').bp} °C) is long and touches its neighbors along its length; 2,2-dimethylpropane (${B('neopentane').bp} °C), with the same formula, is a compact ball.</li>
        <li><b>Dipole–dipole</b> forces add to them in polar molecules. Diethyl ether’s C–O bonds are polar, yet it boils at ${B('ether').bp} °C, near pentane: it cannot hydrogen bond to itself.</li>
        <li><b>Hydrogen bonds</b> form between an H on O, N or F and a lone pair on another O, N or F. Butan-1-ol, an ether’s isomer, boils at ${B('butanol').bp} °C: ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C higher, from its O–H alone.</li>
      </ul>
      <p>The same forces decide solubility: “like dissolves like.” Small alcohols and acids mix with water by hydrogen bonding; a long hydrocarbon tail does not. In a straight chain, each extra CH<sub>2</sub> raises the boiling point by roughly 30 °C and lowers water solubility.</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: 'Boiling points of five isomers and near-isomers',
  },
];

export const PLATES = {
  molecule: { text: 'A small molecule carrying one functional group. The rest is a carbon skeleton with hydrogens, which mostly comes along for the ride.', facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: 'The functional group: the atoms whose bonds are polar or weak (π), so they are where reactions happen.', facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: 'Pentan-1-ol drawn in full, then as a skeletal structure: the carbons become corners and the hydrogens on carbon go unsaid.', facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: 'The hydroxyl group. Heteroatoms (not C or H), and the hydrogens on them, are always written out.', facts: () => [['group', 'alcohol, −OH'], ['carbon it is on', 'primary (1°)']] },
  ethane: { text: 'Ethane: two sp³ carbons joined by one σ bond. The right methyl group turns freely about it.', facts: () => [['C–C', `${H('ethane').len} pm, ${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: 'Ethene: two sp² carbons, all six atoms in one plane.', facts: () => [['C=C', `${H('ethene').len} pm, ${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: 'Ethyne: two sp carbons in a straight line.', facts: () => [['C≡C', `${H('ethyne').len} pm, ${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: 'Ethene’s π bond: one p orbital on each carbon, overlapping side by side above and below the molecular plane. Twisting the molecule would pull them apart.', facts: () => [['σ bonds', '5'], ['π bonds', '1']] },
  pi2: { text: 'Ethyne’s two π bonds, at right angles to each other, wrap the C–C axis in a cylinder of electron density.', facts: () => [['σ bonds', '3'], ['π bonds', '2']] },
  acetate: { text: 'The acetate ion, the conjugate base of acetic acid. Its two oxygens are equivalent in the real ion.', facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [['C–O bond orders', o.map(x => x.toFixed(2)).join(' and ')], ['measured C–O', `${M.ACETATE_CO.real} pm, both`]]; } },
  charge: { text: 'The −1 charge. In each resonance structure it sits on the single-bonded oxygen; in the hybrid it is half on each.', facts: () => [['single-bonded O', `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ['double-bonded O', `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: 'Two curved arrows: a lone pair on the charged oxygen becomes a C=O π bond, and the old π bond becomes a lone pair on the other oxygen. Atoms stay put; only electrons move.', facts: () => [['tail', 'where the pair starts: a lone pair or a bond'], ['head', 'where the pair ends up']] },
  bars: { text: 'Normal boiling points at 1 atm. The three C₅H₁₂ isomers differ only in shape; the last two are isomers, C₄H₁₀O.', facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: 'The molecule shown above the graph, and its boiling point.', facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ['boiling point', `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: 'Each molecule in turn: branched, straight, polar without O–H, and with O–H.', facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ['molar mass', `${b.M} g/mol`]]; } },
};
