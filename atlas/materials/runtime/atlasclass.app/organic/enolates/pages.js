// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: 'Chapter 11', title: 'Enols and enolates', sub: 'the carbon next to the C=O',
    body: `
      <p class="lede">So far the carbonyl carbon has been the target. This chapter is about its neighbor, the <b>α carbon</b>: an H there is weakly acidic, and removing it turns the α carbon into a nucleophile.</p>
      <p>The figure shows the most famous result, the aldol reaction: one acetaldehyde, as its enolate, adds to another. Two small molecules become one larger one, with a new C–C bond.</p>
      <p>The chapter covers enols, the acidity of α hydrogens, alkylation, the aldol reaction, and the Claisen condensation with the 1,3-dicarbonyl compounds it makes.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: 'Two aldehydes become one',
  },
  {
    kicker: '11.1', title: 'Keto–enol tautomerism', sub: 'an H moves, a C=O becomes C=C',
    body: `
      <p class="lede">A carbonyl compound with an α hydrogen is in equilibrium with its <b>enol</b>: the H has moved to the oxygen, and the C=O has become a C=C with an OH on it.</p>
      <p>The two forms are <b>tautomers</b>, constitutional isomers that interconvert quickly. They are not resonance forms: an atom actually moves. Acid or base catalyzes the change.</p>
      <p>For simple ketones the keto form wins by far: cyclohexanone is only about ${CY.pct}% enol. A 1,3-dicarbonyl is different: 2,4-pentanedione is ${AC.pct}% enol, because the C=C is conjugated with the other C=O and the OH hydrogen bonds to it.</p>
      <p>Even a trace of enol matters, because the enol’s C=C is electron-rich: it reacts with electrophiles at the α carbon. Acid-catalyzed α-halogenation (Br<sub>2</sub> in acetic acid) goes this way.</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: 'Acetone and its enol',
  },
  {
    kicker: '11.2', title: 'Acidity of α hydrogens', sub: 'the enolate ion',
    body: `
      <p class="lede">Removing an α hydrogen gives an <b>enolate</b>. Its negative charge is shared between the α carbon and the oxygen by resonance, which is why that C–H is acidic at all.</p>
      <p>Acetaldehyde’s α hydrogens have pKa about ${pk(3)}, acetone’s ${pk(4)}, an ester’s about ${pk(5)}. An H between two C=O groups is far more acidic: 2,4-pentanedione ${pk(0)}, ethyl acetoacetate ${pk(1)}, diethyl malonate ${pk(2)}. There the charge spreads over two oxygens.</p>
      <p>Which base to use? Hydroxide (water, pKa ${B.water}) or ethoxide (ethanol, ${B.ethanol}) makes only a little of a simple ketone’s enolate. Lithium diisopropylamide, <b>LDA</b>, whose acid has pKa ${B.diisopropylamine}, removes it completely:</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: 'How acidic is the α H?',
  },
  {
    kicker: '11.3', title: 'Alkylating an enolate', sub: 'a new C–C bond by SN2',
    body: `
      <p class="lede">An enolate has two nucleophilic ends, C and O. With an alkyl halide it nearly always bonds through carbon, in an SN2 reaction.</p>
      <p>The usual recipe: LDA in THF to make the enolate completely, then a methyl or primary alkyl halide. Secondary and tertiary halides fail, as in any SN2: the enolate is a strong base and eliminates instead.</p>
      <p>With an unsymmetrical ketone, LDA removes the H from the less substituted, less hindered side fastest.</p>
      <p>In base, halogens add to the α carbon again and again, because each halogen makes the next H more acidic. A methyl ketone with excess halogen and NaOH goes all the way: the <b>haloform reaction</b> gives a carboxylate and CHX<sub>3</sub>.</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: 'The enolate’s two ends',
  },
  {
    kicker: '11.4', title: 'The aldol reaction', sub: 'an enolate adds to a carbonyl',
    body: `
      <p class="lede">With a little base, some of an aldehyde becomes its enolate, and the enolate adds to the C=O of a molecule that is still an aldehyde. The product has an OH on the β carbon: a β-hydroxy aldehyde, or <b>aldol</b>.</p>
      <p>Acetaldehyde gives 3-hydroxybutanal. The new bond joins one molecule’s α carbon to the other’s carbonyl carbon.</p>
      <p>The addition is reversible. For most aldehydes the aldol is favored; for most ketones the starting ketone is, since a ketone’s C=O is more crowded.</p>
      <p>Heating, with acid or base, removes water to give an α,β-unsaturated carbonyl, here but-2-enal. Its C=C is conjugated with the C=O, so the dehydration pulls even an unfavorable aldol forward. Aldol plus dehydration is an <b>aldol condensation</b>.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: 'Aldol, then water leaves',
  },
  {
    kicker: '11.5', title: 'Claisen condensation', sub: 'and the 1,3-dicarbonyls',
    body: `
      <p class="lede">The ester version of the aldol: an ester enolate adds to a second ester’s C=O, and the tetrahedral intermediate expels alkoxide. Two ethyl acetates with sodium ethoxide give <b>ethyl acetoacetate</b>, a β-keto ester.</p>
      <p>The product’s CH<sub>2</sub> sits between two C=O groups (pKa ${pk(1)}), so ethoxide (ethanol, ${B.ethanol}) removes that H almost completely. That last step pulls the whole equilibrium forward; acid workup gives back the neutral product.</p>
      <p>That acidic CH<sub>2</sub> makes 1,3-dicarbonyls useful. In the <b>acetoacetic ester synthesis</b>, ethoxide forms the enolate, an alkyl halide adds at C, and then hydrolysis and heating lose CO<sub>2</sub>: the result is a methyl ketone. The <b>malonic ester synthesis</b> does the same from diethyl malonate and gives a carboxylic acid.</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: 'Ethyl acetoacetate',
  },
];

export const PLATES = {
  acetone: { text: 'Acetone turning into its enol and back.', facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: 'The H (red) moves from the α carbon (blue) to the oxygen.', facts: () => M.ENOL.map(e => [e.name, `${e.pct}% enol`]) },
  enolate: { text: 'The enolate of acetone, CH₂=C(O⁻)CH₃.', facts: () => [['acetone α-H pKa', `${pk(4)}`]] },
  ends: { text: 'Its charge, shared by the α carbon (red) and the oxygen (blue).', facts: () => [['alkylates at', 'carbon']] },
  pkas: { text: 'pKa of the most acidic α hydrogen in six compounds.', facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: 'The compound named above.', facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: 'The pKa of each base’s conjugate acid. A base removes an H fully only from a compound below its line.', facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: 'Acetaldehyde as the nucleophile: its α carbon (red).', facts: () => [['α-H pKa', `${pk(3)}`]] },
  acceptor: { text: 'Acetaldehyde as the electrophile: its carbonyl carbon (blue).', facts: () => [] },
  aldol: { text: '3-Hydroxybutanal: the new C–C bond joins red to blue.', facts: () => [['type', 'β-hydroxy aldehyde']] },
  enal: { text: 'But-2-enal, after the aldol loses water.', facts: () => [['type', 'α,β-unsaturated aldehyde']] },
  ketoester: { text: 'Ethyl acetoacetate, made by a Claisen condensation. Its two acidic H’s are red.', facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: 'The enolate’s charge, shared by the α carbon (red) and both oxygens (blue).', facts: () => [] },
};
