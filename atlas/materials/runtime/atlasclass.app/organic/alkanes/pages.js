// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Alkanes and cycloalkanes', sub: 'chains, rings and chairs',
    body: `
      <p class="lede">Alkanes are carbon and hydrogen joined only by single bonds. They react with almost nothing, which makes them the frame on which every functional group hangs. Their shapes, though, decide a great deal.</p>
      <p>Single bonds turn, so a chain is never still; a ring of six carbons folds into a <b>chair</b> and flips between two chairs about a hundred thousand times a second at room temperature. The figure flips one: every red (axial) bond becomes equatorial, and every blue one axial.</p>
      <p>This chapter covers naming alkanes, the conformations of a chain seen down one bond (Newman projections), the strain of small rings, the chair of cyclohexane and why big groups sit equatorial.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: 'Cyclohexane flipping between chairs',
  },
  {
    kicker: '3.1', title: 'Naming alkanes', sub: 'the IUPAC rules, in four steps',
    body: `
      <p class="lede">A systematic name lets any chemist draw the molecule. For an alkane it takes four steps.</p>
      <ol>
        <li><b>Find the parent chain</b>: the longest continuous chain of carbons. Its length gives the root: ${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')}, then -ane. If two chains tie, take the one with more branches.</li>
        <li><b>Number it</b> from the end that gives the first branch the lower number.</li>
        <li><b>Name the branches</b> (alkyl groups: methyl, ethyl, propyl …), each with its carbon’s number. Two of the same: di-, three: tri-.</li>
        <li><b>Assemble</b>: branches in alphabetical order (ignoring di- and tri-), numbers to letters with hyphens, numbers to numbers with commas.</li>
      </ol>
      <p>The figure’s molecule, ${M.NAMED.formula}: the longest chain is six carbons (hexane). From the left end the branches are at 2 and 4; from the right, at 3 and 5. The lower set wins: <b>${M.NAMED.name}</b>. Ethyl before methyl, alphabetically.</p>
      <p>Common branched groups have names of their own: isopropyl, (CH<sub>3</sub>)<sub>2</sub>CH–; <i>tert</i>-butyl, (CH<sub>3</sub>)<sub>3</sub>C–. A ring is named with cyclo-: cyclohexane, methylcyclohexane.</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: '4-Ethyl-2-methylhexane',
  },
  {
    kicker: '3.2', title: 'Conformations', sub: 'butane, seen down one bond',
    body: `
      <p class="lede">Rotating about a single bond does not make a new compound, but it changes the energy. The different shapes are <b>conformations</b>.</p>
      <p>A <b>Newman projection</b> looks straight down one C–C bond. The front carbon’s three bonds meet at the center; the back carbon is the circle, its bonds coming from behind it.</p>
      <p>In ethane, the <b>staggered</b> conformation (back bonds between front bonds) is ${M.ETHANE} kJ/mol lower than the <b>eclipsed</b> one (back bonds behind front bonds): the price of eclipsing three pairs of bonds, torsional strain.</p>
      <p>Butane, turned about C2–C3, has more to say. φ is the angle between the two methyl groups:</p>
      <table class="data">
        <tr><th>φ</th><th>conformation</th><th>energy (kJ/mol)</th></tr>
        <tr><td>180°</td><td>anti</td><td>${B.anti}</td></tr>
        <tr><td>60°, 300°</td><td>gauche: methyls 60° apart</td><td>${B.gauche}</td></tr>
        <tr><td>120°, 240°</td><td>eclipsed, CH<sub>3</sub> behind H</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>eclipsed, CH<sub>3</sub> behind CH<sub>3</sub></td><td>${B.eclMe}</td></tr>
      </table>
      <p>The gauche penalty is <b>steric strain</b>: two methyls too close. At 25 °C butane is about ${(100 * M.antiShare()).toFixed(0)}% anti and ${(100 * (1 - M.antiShare())).toFixed(0)}% gauche, from ${tex.inline(String.raw`e^{-\Delta E/RT}`)} with two gauche forms. The barriers are low enough that rotation never stops.</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: 'Butane down C2–C3, and its energy',
  },
  {
    kicker: '3.3', title: 'Ring strain', sub: 'why three- and four-membered rings are tense',
    body: `
      <p class="lede">An sp³ carbon wants 109.5° between its bonds. A flat three-membered ring forces 60°, a four-membered ring 90°.</p>
      <table class="data">
        <tr><th>ring</th><th>flat-ring angle</th><th>strain (kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>Strain is measured by burning: each CH<sub>2</sub> of a strained ring releases more heat than a CH<sub>2</sub> in a long chain, and the excess, summed over the ring, is its strain energy.</p>
      <p>Three sources add up:</p>
      <ul>
        <li><b>Angle strain</b>, bond angles squeezed from 109.5°. Cyclopropane’s bonds are bent “banana” bonds.</li>
        <li><b>Torsional strain</b>, eclipsed C–H bonds on neighboring carbons. Cyclopropane must be flat, so all are eclipsed; cyclobutane and cyclopentane pucker to relieve some.</li>
        <li><b>Steric strain</b>, atoms forced too close across the ring.</li>
      </ul>
      <p>Cyclohexane escapes all three by folding into a chair (3.4). Six-membered rings are everywhere in nature, from glucose to steroids, for that reason.</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: 'Strain in rings of three to six carbons',
  },
  {
    kicker: '3.4', title: 'The chair', sub: 'axial and equatorial',
    body: `
      <p class="lede">Cyclohexane is not flat. Its carbons alternate up and down in a <b>chair</b>, which keeps every angle near 109.5° and every C–H bond staggered: essentially strain free.</p>
      <p>Each carbon has two hydrogens of two kinds:</p>
      <ul>
        <li><b>Axial</b> (red): straight up or down, parallel to the ring’s axis, alternating up and down around the ring;</li>
        <li><b>Equatorial</b> (blue): pointing out around the ring’s rim, tilted slightly up or down.</li>
      </ul>
      <p>The ring <b>flips</b>: the up carbons go down and the down ones up, through higher-energy shapes (the half-chair and the twist-boat), over a barrier of about ${M.FLIP.barrier} kJ/mol. At room temperature this happens constantly. Every axial position becomes equatorial and every equatorial one axial, but up stays up: a hydrogen pointing up, axial, becomes a hydrogen pointing slightly up, equatorial.</p>
      <p><b>Drawing a chair.</b> Two parallel lines offset like a lounge chair, then the head and foot. Axial bonds are vertical, alternating; each equatorial bond is parallel to the ring bonds one removed from it.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: 'Axial and equatorial, swapped by a flip',
  },
  {
    kicker: '3.5', title: 'Substituted cyclohexanes', sub: 'big groups go equatorial',
    body: `
      <p class="lede">Put a methyl group on cyclohexane and the two chairs are no longer equal. Axial, the methyl sits over the axial hydrogens on carbons 3 and 5, on the same side: two <b>1,3-diaxial interactions</b>.</p>
      <p>Each is the same crowding as a gauche butane, about ${B.gauche} kJ/mol, so the axial chair is about ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol higher. Measured: ${kj(M.AVAL.Me)} kJ/mol (${M.AVAL.Me} kcal/mol), the methyl group’s <b>A-value</b>.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>So ${(100 * me.eq).toFixed(0)}% of methylcyclohexane has the methyl equatorial at 25 °C. A <i>tert</i>-butyl group (A-value about ${M.AVAL.tBu} kcal/mol) is equatorial ${(100 * tb.eq).toFixed(2)}% of the time: it locks the ring.</p>
      <p><b>Two substituents.</b> <i>Cis</i> means same side of the ring (both up), <i>trans</i> opposite sides. For each isomer, draw both chairs and pick the one with the larger group, or more groups, equatorial. <i>trans</i>-1,4-Dimethylcyclohexane can have both equatorial; the <i>cis</i> isomer always has one axial.</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: 'Methylcyclohexane, equatorial and axial',
  },
];

export const PLATES = {
  alkane: { text: 'A branched alkane, C₉H₂₀. Every carbon sp³; only C–C and C–H bonds.', facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: 'The longest continuous chain: six carbons, so the parent is hexane. Numbered from the end nearer the first branch.', facts: () => [['parent', 'hexane'], ['locants', '2 (methyl), 4 (ethyl)'], ['the other way', '3, 5: higher, so wrong']] },
  subs: { text: 'The branches: a methyl on C2 and an ethyl on C4, listed alphabetically in the name.', facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: 'The front carbon (C2) of butane: its three bonds meet at the center of the projection. Its methyl group is blue.', facts: () => [['substituents', 'CH₃, H, H']] },
  back: { text: 'The back carbon (C3), hidden behind the circle; its bonds come from the circle’s edge. It turns, carrying the red methyl around.', facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: 'Energy against φ: minima at anti (180°) and gauche (60°, 300°), maxima where bonds eclipse.', facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ['CH₃/H eclipsed', `${B.eclH} kJ/mol`], ['CH₃/CH₃ eclipsed', `${B.eclMe} kJ/mol`]] },
  now: { text: 'The present conformation on the curve.', facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: 'Strain energy of each ring: the extra heat of combustion over an unstrained chain with the same number of CH₂ groups.', facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)}, (CH₂)${String.fromCharCode(0x2080 + r.n)}.`, facts: () => [['flat-ring angle', `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: 'Cyclohexane in a chair: three carbons up, three down, alternating. All C–C bonds staggered.', facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? 'first chair' : 'flipped chair']] },
  axial: { text: 'The six hydrogens that start axial: three up, three down, alternating. After the flip they are equatorial, still on the same face.', facts: () => [['count', '6'], ['direction', 'parallel to the ring axis']] },
  equatorial: { text: 'The six that start equatorial, out around the rim. After the flip they are axial.', facts: () => [['count', '6']] },
  mecy: { text: 'Methylcyclohexane flipping between its two chairs: methyl equatorial, then methyl axial.', facts: () => [['ΔG (A-value)', `${kj(M.AVAL.Me)} kJ/mol`], ['K at 25 °C', `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: 'With the methyl axial, the axial hydrogens on C3 and C5, on the same face, are crowded by it: two interactions like gauche butane’s.', facts: () => [['interactions', `${M.DIAXIAL}`], ['each about', `${B.gauche} kJ/mol`]] },
};
