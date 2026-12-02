// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Aldehydes and ketones', sub: 'nucleophiles meet the C=O',
    body: `
      <p class="lede">The carbonyl group, C=O, is the most important functional group in organic chemistry. Its carbon is electron-poor and open to attack from above or below the flat group.</p>
      <p>The figure shows the basic move: a nucleophile, here hydride, adds to the carbon of acetone; the C=O π electrons move onto oxygen; acid then puts an H on that O.</p>
      <p>This chapter covers the carbonyl group itself, nucleophilic addition of hydride, organometallics and cyanide, the reversible additions of water and alcohols, imines from amines, and the Wittig reaction that turns C=O into C=C.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: 'Hydride adds to acetone',
  },
  {
    kicker: '9.1', title: 'The carbonyl group', sub: 'polar, flat and open to attack',
    body: `
      <p class="lede">An aldehyde has the C=O at the end of a chain (RCHO); a ketone has it between two carbons (R<sub>2</sub>C=O).</p>
      <p>The carbonyl carbon is sp², with its three σ bonds in a plane at about 120° and a π bond above and below. Oxygen pulls the bonding electrons toward itself: δ− on O, δ+ on C. A resonance form with C<sup>+</sup>–O<sup>−</sup> says the same thing.</p>
      <p>So the carbon is an <b>electrophile</b>, and nucleophiles add to it. The oxygen, with two lone pairs, is weakly basic: acids protonate it, which makes the carbon even more electrophilic.</p>
      <p><b>Aldehydes react faster than ketones</b>, for two reasons. Sterically, an H is smaller than an alkyl group, so the carbon is easier to reach. Electronically, alkyl groups donate electron density and calm the δ+; an aldehyde has one, a ketone two.</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: 'The polar C=O',
  },
  {
    kicker: '9.2', title: 'Nucleophilic addition', sub: 'hydride, Grignard reagents, cyanide',
    body: `
      <p class="lede">A nucleophile approaches the carbonyl carbon from above or below the plane, at about ${M.ANGLE}° to the C=O bond, into the empty π* orbital. As it bonds, the π electrons move onto O. The carbon becomes sp³: the <b>tetrahedral alkoxide</b>. Acid then protonates the O.</p>
      <ul>
        <li><b>Hydride</b> (NaBH<sub>4</sub> or LiAlH<sub>4</sub>) reduces aldehydes to primary alcohols and ketones to secondary alcohols.</li>
        <li><b>Grignard reagents</b>, RMgBr, add a carbon chain: formaldehyde gives a primary alcohol, other aldehydes secondary, ketones tertiary. They are strong bases, so water and alcohols must be kept out.</li>
        <li><b>Cyanide</b> (HCN with a little base) gives a <b>cyanohydrin</b>, an OH and a CN on one carbon.</li>
      </ul>
      <p>Strongly basic nucleophiles (H<sup>−</sup>, R<sup>−</sup>) add irreversibly. Weaker ones (water, alcohols, CN<sup>−</sup>) add reversibly, and how far the equilibrium lies depends on the carbonyl.</p>
      <p>A face of a flat C=O is equally open above and below, so a new stereocenter forms as a racemic mixture unless something chiral steers it.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: 'Addition, then protonation',
  },
  {
    kicker: '9.3', title: 'Hydrates and acetals', sub: 'water and alcohols add reversibly',
    body: `
      <p class="lede">Water adds to a C=O to give a <b>hydrate</b> (a gem-diol, two OH on one carbon), catalyzed by acid or base. The equilibrium constant tells how far it goes:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>Formaldehyde, K about ${HF.K.toLocaleString('en-US')}: ${pct(HF.K)}% hydrate. Acetaldehyde, K about ${HA.K.toFixed(0)}: roughly half. Acetone, K about ${HK.K}: ${pct(HK.K)}%. The order is the reactivity order, aldehydes over ketones.</p>
      <p><b>Alcohols</b> add the same way. One gives a hemiacetal, usually unstable. With acid and a second alcohol (or a diol), the OH is protonated, leaves as water, and a second OR adds: an <b>acetal</b>, two OR groups on one carbon.</p>
      <p>Each step is reversible. Removing the water drives acetal formation; adding water and acid reverses it. Acetals are stable to base, hydride and Grignard reagents, so a ketone turned into an acetal is <b>protected</b> while the rest of the molecule reacts, then uncovered with aqueous acid.</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: 'How much water adds',
  },
  {
    kicker: '9.4', title: 'Imines and enamines', sub: 'amines add, then water leaves',
    body: `
      <p class="lede">A primary amine, RNH<sub>2</sub>, adds to a C=O, and the addition product (a carbinolamine) loses water: an <b>imine</b>, C=NR. The figure’s imine is from acetone and methylamine.</p>
      <p>The rate depends on pH, and peaks near pH ${M.BEST_PH}. Acid is needed to protonate the OH so it can leave as water. But too much acid turns the amine into its ammonium ion, which is not a nucleophile. The best rate is the compromise (the curve is schematic).</p>
      <p>A secondary amine, R<sub>2</sub>NH, has no second H on N to lose, so the last step takes an H from the neighboring carbon instead: an <b>enamine</b>, C=C–NR<sub>2</sub>.</p>
      <p>Imines are how many enzymes grip carbonyl compounds: the C=N to a lysine side chain holds the substrate in place.</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: 'Imine formation and pH',
  },
  {
    kicker: '9.5', title: 'The Wittig reaction', sub: 'C=O becomes C=C',
    body: `
      <p class="lede">A <b>phosphorus ylide</b>, such as Ph<sub>3</sub>P=CH<sub>2</sub>, has a nucleophilic carbon next to a positive phosphorus. It adds to an aldehyde or ketone, and the O ends up bonded to P.</p>
      <p>The four-membered ring formed (an oxaphosphetane) splits into an alkene and triphenylphosphine oxide, Ph<sub>3</sub>P=O, whose very strong P=O bond drives the reaction.</p>
      <p>The C=C forms exactly where the C=O was. Acetone and Ph<sub>3</sub>P=CH<sub>2</sub> give 2-methylpropene. Cyclohexanone gives only methylenecyclohexane, whereas adding a Grignard reagent and then eliminating water would give a mixture of alkenes.</p>
      <p>The ylide comes from triphenylphosphine and an alkyl halide (SN2), then a strong base to remove the H next to P.</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: 'A Wittig reaction',
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [['C=O angle', 'about 120°, flat']] }],
    [`${p.key}q`, { text: 'The bond’s polarity: δ− on oxygen (red), δ+ on carbon (blue).', facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: 'The π bond’s p orbitals, above and below the plane: where a nucleophile attacks.', facts: () => [] }],
  ])),
  hydride: { text: 'Acetone and hydride. H⁻ (red) adds to the carbonyl C (blue); the O takes the π pair.', facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `about ${M.ANGLE}°`]] },
  nu: { text: 'Two arrows: the nucleophile’s pair into the C, the π pair onto the O.', facts: () => [] },
  logk: { text: 'Hydration constants of three carbonyls, on a log scale.', facts: () => M.HYD.map(h => [h.name, `${pct(h.K)}% hydrate`]) },
  thisk: { text: 'The hydration constant of the carbonyl lit above.', facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [['hydrate at equilibrium', `${pct(h.K)}%`]] }])),
  imine: { text: 'N-Methylpropan-2-imine: acetone’s O replaced by N–CH₃ (N in red).', facts: () => [['bond', 'C=N']] },
  rate: { text: 'How fast imines form against pH: schematic, peaking near 4.5.', facts: () => [['best pH', `${M.BEST_PH}`]] },
  ketone: { text: 'Acetone. Its O (red) leaves with phosphorus.', facts: () => [] },
  alkene: { text: '2-Methylpropene: the ylide’s CH₂ (blue) where acetone’s O was.', facts: () => [] },
  swap: { text: 'The Wittig reaction: Ph₃P=CH₂ trades its CH₂ for the O.', facts: () => [['by-product', 'Ph₃P=O']] },
};
