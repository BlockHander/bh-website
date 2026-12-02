// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 10', title: 'Carboxylic acids and derivatives', sub: 'add, then leave',
    body: `
      <p class="lede">Acid chlorides, anhydrides, esters and amides all have a C=O with a group on it that can leave. That changes what a nucleophile does: it adds, and then the C=O comes back and pushes the group out.</p>
      <p>The figure shows it: methoxide adds to acetyl chloride, the tetrahedral intermediate forms, and chloride leaves. The product is an ester, methyl acetate.</p>
      <p>This chapter covers the acids themselves, the order of reactivity, the addition–elimination mechanism, making esters, and the amides and nitriles at the bottom of the ladder.</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: 'Methoxide replaces chloride',
  },
  {
    kicker: '10.1', title: 'Carboxylic acids', sub: 'an OH on a C=O',
    body: `
      <p class="lede">A carboxylic acid, RCO<sub>2</sub>H, is far more acidic than an alcohol: acetic acid’s pKa is ${M.ACID.pKa}, ethanol’s about ${M.ACID.ethanolPKa}.</p>
      <p>The reason is the anion. In the carboxylate, RCO<sub>2</sub><sup>−</sup>, the negative charge is shared equally by two oxygens through resonance; in an alkoxide it sits on one.</p>
      <p>At pH 7, more than 99% of acetic acid is ionized (${(100 * M.ionized(7)).toFixed(1)}%), which is why acids in cells are named as their anions: acetate, pyruvate, lactate.</p>
      <p>Carboxylic acids pair up through <b>two hydrogen bonds</b>, each O–H to the other molecule’s C=O. That is why acetic acid boils at ${M.ACID.bp} °C, far higher than its molar mass alone suggests.</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: 'Acetic acid dimer',
  },
  {
    kicker: '10.2', title: 'The derivatives and their order', sub: 'the better the leaving group, the faster',
    body: `
      <p class="lede">Each derivative is RC(=O)–Y. The weaker a base Y<sup>−</sup> is, the more easily it leaves, and the lower the pKa of its conjugate acid.</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b> (${l.name}): leaves as ${l.lg}; ${l.acid} has pKa ${l.pKa}.</li>`).join('\n        ')}
      </ul>
      <p>So acid chlorides react fastest and amides slowest. A more reactive derivative can be turned directly into a less reactive one, not the reverse: an acid chloride with an alcohol gives an ester, with ammonia an amide.</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: 'The reactivity ladder',
  },
  {
    kicker: '10.3', title: 'Addition, then elimination', sub: 'nucleophilic acyl substitution',
    body: `
      <p class="lede">A nucleophile adds to the carbonyl carbon, just as with a ketone: the π pair moves onto O, and the carbon becomes a <b>tetrahedral intermediate</b>.</p>
      <p>A ketone stops there. Here the carbon carries a group that can leave, so the O<sup>−</sup> pushes its pair back down, the C=O re-forms, and Y<sup>−</sup> goes: Nu replaces Y.</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>Two steps, two hills, the intermediate between. Common versions:</p>
      <ul>
        <li><b>Hydrolysis:</b> water gives the acid; esters need acid or base, amides long heating.</li>
        <li><b>Saponification:</b> NaOH turns an ester into a carboxylate and an alcohol, irreversibly, because the acid is deprotonated at once.</li>
        <li><b>Reduction:</b> LiAlH<sub>4</sub> turns esters into primary alcohols and amides into amines.</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: 'Two steps, one intermediate',
  },
  {
    kicker: '10.4', title: 'Fischer esterification', sub: 'acid, alcohol, and an equilibrium',
    body: `
      <p class="lede">A carboxylic acid and an alcohol, heated with an acid catalyst, give an ester and water. The catalyst protonates the C=O so the weak nucleophile can add.</p>
      <p>Every step is reversible, and the equilibrium constant is close to ${M.FISCHER.K}. With one equivalent of each, only about ${(100 * M.esterYield(1)).toFixed(0)}% of the acid becomes ester:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>To get more, use Le Chatelier’s principle: run it in a large excess of alcohol, or remove the water as it forms. With 10 equivalents of alcohol, about ${(100 * M.esterYield(10)).toFixed(0)}% is ester. The graph assumes K = ${M.FISCHER.K} exactly.</p>
      <p>Esters give fruits their smells. The reverse reaction, acid-catalyzed hydrolysis, is the same mechanism run backward with lots of water.</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: 'More alcohol, more ester',
  },
  {
    kicker: '10.5', title: 'Amides and nitriles', sub: 'the least reactive',
    body: `
      <p class="lede">In an amide the N’s lone pair is shared with the C=O. One resonance form puts a double bond between C and N and a negative charge on O.</p>
      <p>Three consequences. The C–N bond has partial double-bond character, so the group is flat and does not rotate freely. The N is not basic, since its pair is busy. And the carbonyl carbon is the least electrophilic of all the derivatives.</p>
      <p>That stability is why proteins are held together by amide bonds (peptide bonds): they last in water for years without an enzyme.</p>
      <p><b>Nitriles</b>, R–C≡N, have the same oxidation level as an acid. Hydrolysis with acid or base gives the carboxylic acid (through the amide), and LiAlH<sub>4</sub> reduces them to primary amines.</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: 'Acetamide’s shared pair',
  },
];

export const PLATES = {
  acyl: { text: 'Acetyl chloride and methoxide. The methoxide O (red) adds; the Cl (blue) leaves.', facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: 'First the nucleophile’s pair into the C and the π pair onto O; then the O’s pair back down and the C–Cl pair out.', facts: () => [] },
  profile: { text: 'Free energy along the reaction (schematic): two hills, the tetrahedral intermediate between.', facts: () => [['steps', '2']] },
  dimer: { text: 'Two acetic acid molecules held face to face.', facts: () => [['boiling point', `${M.ACID.bp} °C`]] },
  hbonds: { text: 'The two hydrogen bonds (red), each O–H to the other’s C=O.', facts: () => [['acetic acid pKa', `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)}, ${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}. Its leaving group is blue.`, facts: () => [['leaves as', l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: 'pKa of each leaving group’s conjugate acid. Lower means a weaker base and a better leaving group.', facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: 'The derivative lit on the left.', facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: 'Ethyl acetate, the ester of acetic acid and ethanol.', facts: () => [] },
  yield: { text: `Fraction of acid turned to ester at equilibrium, K = ${M.FISCHER.K}, against equivalents of alcohol.`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: 'Acetamide: flat, with the C–N partly double.', facts: () => [] },
  share: { text: 'The N’s lone pair (blue) moving toward the O (red), in step with the resonance.', facts: () => [['C–N', 'partly double']] },
};
