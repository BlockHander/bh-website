// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Stereochemistry', sub: 'molecules and their mirror images',
    body: `
      <p class="lede">Your hands are mirror images, and no turning will make a left hand fit a right glove. Many molecules are the same: same atoms, same bonds, and still two different compounds.</p>
      <p>The figure shows bromochlorofluoromethane, CHFClBr, and its reflection. The right one turns continuously; at no angle does it match the left.</p>
      <p>Such pairs smell and taste different, and act differently as drugs, because the enzymes and receptors they meet are themselves chiral. This chapter covers chirality and stereocenters, naming them R or S, optical activity, molecules with two stereocenters (diastereomers and meso compounds), and cis–trans isomers of alkenes.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: 'CHFClBr and its mirror image',
  },
  {
    kicker: '4.1', title: 'Chirality', sub: 'non-superimposable mirror images',
    body: `
      <p class="lede">A molecule is <b>chiral</b> if it cannot be superimposed on its mirror image. The two mirror forms are <b>enantiomers</b>.</p>
      <p>The usual cause is a <b>stereocenter</b> (chiral center): an sp³ carbon bonded to four different groups. CHFClBr’s carbon has H, F, Cl and Br. Swap any two groups and you get the enantiomer.</p>
      <p>A molecule with a <b>mirror plane</b> (a plane that cuts it into two halves that are reflections of each other) is <b>achiral</b>, superimposable on its image. CH<sub>2</sub>ClBr has two identical H’s, so a plane through C, Cl and Br is a mirror plane: one compound, no enantiomer.</p>
      <p>Enantiomers have identical boiling points, melting points, densities and solubilities in ordinary solvents. They differ only in how they interact with other chiral things: plane-polarized light (4.3), and chiral molecules such as enzymes. (R)-Carvone smells of spearmint, (S)-carvone of caraway.</p>
      <p><b>Finding stereocenters.</b> Look for sp³ carbons with four different groups. CH<sub>2</sub>, CH<sub>3</sub> and sp² carbons are never stereocenters. Compare whole groups, not just the first atom: in butan-2-ol, C2 carries H, OH, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>, four different groups.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: 'Enantiomers of CHFClBr',
  },
  {
    kicker: '4.2', title: 'Naming stereocenters: R and S', sub: 'the Cahn–Ingold–Prelog rules',
    body: `
      <p class="lede">Each stereocenter is labeled <b>R</b> or <b>S</b> by the Cahn–Ingold–Prelog (CIP) rules.</p>
      <ol>
        <li><b>Rank the four groups</b> by atomic number of the atom attached to the stereocenter: higher is higher priority. For butan-2-ol: O (${M.Z.O}) first, H (${M.Z.H}) last.</li>
        <li><b>Break ties</b> one atom further out. Ethyl’s first carbon carries (C, H, H), methyl’s (H, H, H): at the first point of difference C beats H, so ethyl ranks above methyl.</li>
        <li><b>Double bonds count twice</b>: C=O is treated as C bonded to two O.</li>
        <li><b>Turn the molecule</b> so the lowest priority (4) points away from you, and trace 1 → 2 → 3. Clockwise is <b>R</b> (<i>rectus</i>, right); counterclockwise is <b>S</b> (<i>sinister</i>, left).</li>
      </ol>
      <p>In the figure the H (blue) points into the page. OH → ethyl → methyl runs counterclockwise: <b>(${M.CIP.label})-butan-2-ol</b>.</p>
      <p><b>Shortcut.</b> If the lowest priority points toward you instead, trace as usual and reverse the answer. On a wedge-and-dash drawing, swapping any two groups switches R and S.</p>
      <p>R and S come from a naming rule; they say nothing about which way a compound rotates light. (S)-Butan-2-ol is (+); other S compounds are (−).</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: 'Assigning (S)-butan-2-ol',
  },
  {
    kicker: '4.3', title: 'Optical activity', sub: 'turning the plane of light',
    body: `
      <p class="lede">A chiral compound rotates the plane of plane-polarized light. Enantiomers rotate it by equal amounts in opposite directions: clockwise is (+), dextrorotatory; counterclockwise (−), levorotatory.</p>
      <p>A <b>polarimeter</b> measures the observed rotation α. It depends on how much sample the light passes through, so it is reported as the <b>specific rotation</b>:</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>(S)-Butan-2-ol has [α] about +${M.ROT.spec}° neat. In a ${M.ROT.l} dm tube of the pure liquid (density ${M.ROT.d} g/mL): α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°. The figure draws the turn four times larger so it can be seen.</p>
      <p>A 50:50 mixture of enantiomers, a <b>racemic mixture</b>, rotates light not at all. A mixture with more of one has an <b>enantiomeric excess</b>:</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S and 25% R is 50% ee, and turns light by half as much: +${a50.toFixed(1)}° in the same tube.</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: 'A polarimeter',
  },
  {
    kicker: '4.4', title: 'Diastereomers and meso compounds', sub: 'two stereocenters',
    body: `
      <p class="lede">A molecule with <i>n</i> stereocenters has at most 2<sup><i>n</i></sup> stereoisomers. Tartaric acid has two, so at most ${M.maxStereo(2)}: RR, SS, RS and SR.</p>
      <ul>
        <li><b>(R,R) and (S,S)</b> are mirror images: enantiomers. Natural tartaric acid, from grapes, is (R,R).</li>
        <li><b>(R,S) and (S,R)</b> turn out to be the same compound. Its two halves are mirror images of each other, so the whole molecule has an internal mirror plane (red): it is achiral although it has stereocenters. That is a <b>meso compound</b>. Tartaric acid has three stereoisomers, not four.</li>
        <li>(R,R) and meso are stereoisomers that are not mirror images: <b>diastereomers</b>.</li>
      </ul>
      <p>Diastereomers, unlike enantiomers, have different physical properties: melting points, solubilities, NMR spectra. They can be separated by ordinary means. That is how a racemic mixture is <b>resolved</b>: react it with one enantiomer of a chiral compound to make two diastereomers, separate them, and take the chiral partner off again.</p>
      <p><b>The test.</b> Compare two stereoisomers’ labels: every center inverted (RR vs SS), enantiomers; some but not all inverted (RR vs RS), diastereomers.</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: 'The three tartaric acids',
  },
  {
    kicker: '4.5', title: 'Alkene stereoisomers: cis, trans, E and Z', sub: 'no turning about a double bond',
    body: `
      <p class="lede">A π bond cannot twist without breaking (1.2), so groups on a C=C are fixed on one side or the other.</p>
      <p>But-2-ene exists as two compounds. <b>cis</b>: methyls on the same side (bp ${M.BUTENE[0].bp} °C). <b>trans</b>: opposite sides (bp ${M.BUTENE[1].bp} °C). They are diastereomers: stereoisomers, not mirror images.</p>
      <p>An alkene has cis–trans isomers only if each carbon of the double bond carries two different groups. Propene (CH<sub>3</sub>CH=CH<sub>2</sub>) has none: one carbon has two H’s.</p>
      <p>For alkenes with three or four different groups, cis and trans are ambiguous. The <b>E/Z</b> system uses CIP priorities instead: rank the two groups on each carbon. If the two higher-priority groups are on the same side, <b>Z</b> (<i>zusammen</i>, together); opposite sides, <b>E</b> (<i>entgegen</i>, opposite). cis-But-2-ene is (Z)-but-2-ene.</p>
      <p>Rings bring cis–trans too: cis-1,2-dimethylcyclohexane has both methyls on the same face of the ring (3.5).</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: 'cis- and trans-but-2-ene',
  },
];

export const PLATES = {
  left: { text: 'Bromochlorofluoromethane. The carbon (red) carries four different atoms: a stereocenter.', facts: () => [['groups', 'H, F, Cl, Br'], ['label', 'R']] },
  right: { text: 'Its mirror image, turning. Whichever way it faces, at least two of its atoms are where the left one has different atoms.', facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: 'The mirror. Every atom on the right is the reflection of one on the left.', facts: () => [] },
  butanol: { text: '(S)-Butan-2-ol, turned so the C–H (blue) points straight away from you.', facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: 'The arrows trace priority 1 → 2 → 3. Counterclockwise, with 4 away: S.', facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: 'The lowest-priority group, H, pointing away from the viewer, as the rule requires.', facts: () => [['atomic number', `${M.Z.H}`]] },
  tube: { text: 'A 1 dm tube of the liquid. Light enters polarized in one plane.', facts: () => [['l', `${M.ROT.l} dm`], ['c (neat)', `${M.ROT.d} g/mL`]] },
  mols: { text: 'The sample’s molecules: S (gray centers) and R (blue centers) in the proportion of this sample.', facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: 'The plane of polarization, turned as the light passes through the chiral sample (drawn 4× to be visible).', facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [['observed α', `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: '(2R,3R)-Tartaric acid: chiral. The natural form.', facts: () => [['stereocenters', '2 (red)'], ['labels', 'R, R']] },
  sstart: { text: '(2S,3S)-Tartaric acid: the enantiomer of (R,R).', facts: () => [['labels', 'S, S']] },
  mesotart: { text: 'meso-Tartaric acid, drawn eclipsed so its mirror plane shows. Two stereocenters, but achiral.', facts: () => [['labels', 'R, S'], ['optically active', 'no']] },
  mesoplane: { text: 'The internal mirror plane: the top half reflects onto the bottom half.', facts: () => [] },
  cisbutene: { text: 'cis-But-2-ene, (Z): both methyls (red) on the same side of the double bond.', facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: 'trans-But-2-ene, (E): methyls on opposite sides.', facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
