// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Acids and bases', sub: 'where a proton goes, and why',
    body: `
      <p class="lede">Most organic reactions begin with a proton moving or a pair of electrons reaching for an atom. Acid–base chemistry is the simplest case of both, and the place to learn to predict which way a reaction goes.</p>
      <p>The figure shows acetic acid giving its proton to hydroxide. Two curved arrows say it all: the base’s lone pair takes the H, and the O–H bond’s electrons stay on the acid’s oxygen as a negative charge.</p>
      <p>This chapter covers Brønsted acids and bases with curved arrows, the p<i>K</i><sub>a</sub> scale and how to read an equilibrium from it, the four things that make an acid strong (the atom, resonance, induction and the orbital), and Lewis acids and bases.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: 'A proton handed from acid to base',
  },
  {
    kicker: '2.1', title: 'Brønsted acids and curved arrows', sub: 'donors, acceptors, and the pair that moves',
    body: `
      <p class="lede">A Brønsted acid gives up a proton, H<sup>+</sup>; a Brønsted base takes one, with a lone pair.</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>The acid becomes its <b>conjugate base</b> (acetate), and the base its <b>conjugate acid</b> (water). Every proton transfer is drawn with two curved arrows:</p>
      <ol>
        <li>from a lone pair on the base to the H being taken;</li>
        <li>from the H–A bond to A, which keeps both electrons.</li>
      </ol>
      <p>The tail of an arrow is always at electrons, a lone pair or a bond, never at an atom or a proton. The head points where the pair goes. Count charges after: the oxygen that kept the pair now has three lone pairs and one bond, formal charge −1.</p>
      <p>Organic molecules are acids and bases at many sites. A carbonyl oxygen, an alkene’s π bond, even a C–H next to a carbonyl can take or give a proton under the right conditions. The arrows work the same way every time.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: 'Acetic acid and hydroxide',
  },
  {
    kicker: '2.2', title: 'pKa and the direction of equilibrium', sub: 'downhill to the weaker acid',
    body: `
      <p class="lede">The stronger an acid, the more it gives up its proton and the lower its p<i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>One unit of p<i>K</i><sub>a</sub> is a factor of ten. Acetic acid (${P.acetic}) is about 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> times stronger than ethanol (${P.ethanol}); the ladder in the figure runs from HCl (${m(P.HCl)}) to methane (about ${P.CH4}).</p>
      <p>Every acid–base reaction has an acid on each side. The equilibrium favors the side with the <b>weaker acid</b> (higher p<i>K</i><sub>a</sub>), and</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>For acetic acid with hydroxide: ${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)}, essentially complete. Amide ion (NH<sub>2</sub><sup>−</sup>, from NH<sub>3</sub>, ${P.NH3}) can take ethyne’s proton (${P.ethyne}); hydroxide cannot, because water (${P.water}) is a stronger acid than ethyne.</p>
      <p>The same rule says the stronger base sits on the side with the stronger acid: the conjugate base of a weak acid is a strong base.</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: 'The pKa ladder',
  },
  {
    kicker: '2.3', title: 'The atom that holds the charge', sub: 'electronegativity across, size down',
    body: `
      <p class="lede">To judge an acid, look at its conjugate base: the more stable the A<sup>−</sup>, the stronger HA. The first thing to look at is the atom that carries the negative charge.</p>
      <p><b>Across a row</b>, electronegativity decides. A more electronegative atom holds a negative charge better:</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>EN of the atom</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>Down a group</b>, size decides, and it wins over electronegativity. A larger ion spreads its charge over more volume:</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>radius of A<sup>−</sup> (pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>Fluorine is the most electronegative atom, yet HF (${P.HF}) is the weakest of the hydrogen halides: F<sup>−</sup> is small and its charge is concentrated. The same holds for O and S: thiols (RSH, p<i>K</i><sub>a</sub> near 10) are stronger acids than alcohols.</p>
      <p>Mnemonic for the four factors, in order of importance: <b>A</b>tom, <b>R</b>esonance, <b>I</b>nduction, <b>O</b>rbital (ARIO).</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: 'pKa across row 2 and down group 17',
  },
  {
    kicker: '2.4', title: 'Resonance', sub: 'a charge shared is a charge eased',
    body: `
      <p class="lede">Ethanol, phenol and acetic acid all lose a proton from an O–H. Their p<i>K</i><sub>a</sub>s are ${P.ethanol}, ${P.phenol} and ${P.acetic}: a span of more than ${Math.floor(P.ethanol - P.acetic)} powers of ten, from resonance alone.</p>
      <ul>
        <li><b>Ethoxide</b>, CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>: no π system next to the oxygen. The charge stays on one atom.</li>
        <li><b>Phenoxide</b>, C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>: the oxygen’s lone pair pushes into the ring. Resonance puts the charge on the oxygen and on the two ortho and the para carbons.</li>
        <li><b>Acetate</b>: the charge is shared equally by two oxygens (1.3). Oxygen holds a negative charge better than carbon, so this sharing is worth more than phenoxide’s.</li>
      </ul>
      <p>The more atoms share the charge, and the more electronegative they are, the more stable the base and the stronger the acid. Acetic acid is about ${ratio('phenol', 'acetic')} times stronger than phenol, and phenol about ${ratio('ethanol', 'phenol')} times stronger than ethanol.</p>
      <p>Resonance is why carboxylic acids are the acids of organic chemistry, and why a C–H next to a carbonyl (p<i>K</i><sub>a</sub> about ${P.acetone} in acetone) is acidic at all: its conjugate base puts the charge on oxygen (chapter 11).</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: 'Ethoxide, phenoxide and acetate',
  },
  {
    kicker: '2.5', title: 'Induction and the orbital', sub: 'pull through bonds; s character',
    body: `
      <p class="lede">An electronegative atom nearby pulls electron density through the σ bonds toward itself. That pull, <b>induction</b>, spreads the negative charge of the conjugate base a little further.</p>
      <table class="data"><tr><th>acid</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>Each chlorine makes the acid stronger: trichloroacetic acid is about ${ratio('acetic', 'cl3acetic')} times stronger than acetic acid. Induction falls off quickly with distance; a chlorine three or four carbons away barely matters.</p>
      <p><b>The orbital.</b> When the charge sits on carbon, what matters is the orbital holding the lone pair. An sp orbital is 50% s, held closer to the nucleus than sp² (33%) or sp³ (25%):</p>
      <table class="data"><tr><th>acid</th><th>orbital of the anion</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb} (${o.s}% s)</td><td>about ${P[o.k]}</td></tr>`).join('')}</table>
      <p>That is why a terminal alkyne’s H can be removed by amide ion, NH<sub>2</sub><sup>−</sup>, and an alkene’s cannot (chapter 6).</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: 'Chlorines pulling on acetic acid',
  },
  {
    kicker: '2.6', title: 'Lewis acids and bases', sub: 'electron pairs, with no proton at all',
    body: `
      <p class="lede">A <b>Lewis base</b> donates a pair of electrons; a <b>Lewis acid</b> accepts one. Every Brønsted base is a Lewis base, and H<sup>+</sup> is one Lewis acid among many.</p>
      <p>Boron trifluoride, BF<sub>3</sub>, has only six valence electrons on boron and an empty p orbital. Ammonia’s lone pair fills it, forming a B–N bond: the boron goes from trigonal planar to tetrahedral, with formal charges B −1 and N +1.</p>
      <p>Lewis acids that come up again and again:</p>
      <ul>
        <li>BF<sub>3</sub>, AlCl<sub>3</sub> and FeBr<sub>3</sub>, which activate halogens and acyl chlorides for aromatic substitution (chapter 8);</li>
        <li>metal ions such as Mg<sup>2+</sup> in Grignard reagents and Li<sup>+</sup>, which coordinate to carbonyl oxygens;</li>
        <li><b>carbocations</b>, carbon with three bonds and an empty p orbital (chapters 5 and 6).</li>
      </ul>
      <p>In the language of mechanisms, the Lewis base is the <b>nucleophile</b> (“nucleus-loving”, electron-rich) and the Lewis acid the <b>electrophile</b> (electron-poor). Almost every polar reaction in this book is one nucleophile attacking one electrophile, drawn with a curved arrow from the nucleophile’s pair to the electrophile.</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: 'BF₃ accepting ammonia’s lone pair',
  },
];

export const PLATES = {
  acid: { text: 'Acetic acid, CH₃COOH. Its O–H hydrogen is the acidic one: the conjugate base, acetate, shares its charge between two oxygens.', facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: 'Hydroxide, HO⁻: a lone pair on a negatively charged oxygen, reaching for the proton.', facts: () => [['its conjugate acid', `water, pKa ${P.water}`]] },
  charge: { text: 'The negative charge, on hydroxide before the transfer and on acetate’s oxygen after.', facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? 'acetate O' : 'hydroxide O']] },
  arrows: { text: 'Arrow 1: from hydroxide’s lone pair to the H. Arrow 2: from the O–H bond to the acid’s oxygen, which keeps the pair.', facts: () => [['arrows', '2'], ['bonds made', 'O–H in water'], ['bonds broken', 'O–H in the acid']] },
  ladder: { text: 'Acids by pKa. Lower is stronger. The conjugate bases run the other way: the base of an acid high on the ladder is strong.', facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: 'The acid on each side of the equation. The arrow points from the stronger acid to the weaker one: the way the equilibrium goes.', facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [['left acid', `${N[p.left]}, ${m(P[p.left])}`], ['right acid', `${N[p.right]}, ${m(P[p.right])}`], ['log K', m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: 'pKa of the simple hydrides across row 2 (C, N, O, F) and down group 17 (F, Cl, Br, I).', facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: 'The acid lit, and its conjugate base drawn to size. Down group 17 the anion grows, its charge spreads, and the acid strengthens.', facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ['conjugate base', a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: 'Ethoxide: the charge on one oxygen, with nowhere to go.', facts: () => [['pKa of ethanol', `${P.ethanol}`]] },
  phenoxide: { text: 'Phenoxide: the charge spread from oxygen onto the ring’s ortho and para carbons.', facts: () => [['pKa of phenol', `${P.phenol}`]] },
  acetate: { text: 'Acetate: the charge shared equally by two oxygens.', facts: () => [['pKa of acetic acid', `${P.acetic}`]] },
  q0: { text: 'Ethoxide’s charge, all on oxygen.', facts: () => [['atoms sharing it', '1']] },
  q1: { text: 'Phenoxide’s charge: oxygen and three ring carbons (ortho, ortho, para) in the resonance structures.', facts: () => [['atoms sharing it', '4']] },
  q2: { text: 'Acetate’s charge: half on each oxygen.', facts: () => [['atoms sharing it', '2, both O']] },
  chloro: { text: 'Acetic acid with 0 to 3 chlorines on the carbon next to the carboxyl group.', facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: 'Each C–Cl bond is polarized toward chlorine. The pull passes along the σ bonds and draws density from the carboxylate, steadying its charge.', facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: 'pKa with 0, 1, 2 and 3 chlorines.', facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: 'Boron trifluoride and ammonia, before and after the B–N bond forms. Boron goes from planar to tetrahedral.', facts: () => [['B before', '6 valence electrons, sp²'], ['B after', 'sp³, formal charge −1'], ['N after', 'four bonds, formal charge +1']] },
  lp: { text: 'Nitrogen’s lone pair, the Lewis base’s electrons. The curved arrow carries it into boron’s empty p orbital.', facts: () => [['donor', 'N (Lewis base, nucleophile)'], ['acceptor', 'B (Lewis acid, electrophile)']] },
};
