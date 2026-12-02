// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Spectroscopy', sub: 'how chemists see a structure',
    body: `
      <p class="lede">No one has looked at ethyl acetate and seen its atoms. Its structure is known because it answers light, magnets and electron beams in ways only that structure can.</p>
      <p>The figure is its proton NMR spectrum: three signals, one for each kind of hydrogen, with heights in the ratio 3 : 2 : 3 and shapes that report each set’s neighbors.</p>
      <p>This chapter covers the four standard tools: <b>mass spectrometry</b> (the molecule’s mass and pieces), <b>infrared</b> (which bonds it has), and <b>¹H</b> and <b>¹³C NMR</b> (how its hydrogens and carbons are connected).</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: 'The ¹H NMR spectrum of ethyl acetate',
  },
  {
    kicker: '7.1', title: 'Mass spectrometry', sub: 'the mass, and the isotopes',
    body: `
      <p class="lede">A mass spectrometer knocks an electron out of each molecule, making a radical cation, the <b>molecular ion</b> M<sup>+</sup>. Ions are sorted by mass-to-charge ratio, <i>m/z</i>; with a charge of 1, that is the mass.</p>
      <p>Many molecular ions fall apart, and the pieces are recorded too. The tallest peak is the <b>base peak</b>, set to 100. 2,2-Dimethylpropane shows no M<sup>+</sup> at all: it breaks at once into the tert-butyl cation, <i>m/z</i> 57.</p>
      <p><b>Isotopes leave fingerprints.</b> Chlorine is ${M.ISO.Cl[0][1]}% ³⁵Cl and ${M.ISO.Cl[1][1]}% ³⁷Cl, so a compound with one Cl shows M and M+2 about 3 : 1 (CH<sub>3</sub>Cl: 50 and 52). Bromine is about half ⁷⁹Br and half ⁸¹Br: M and M+2 nearly 1 : 1 (CH<sub>3</sub>Br: 94 and 96). Carbon is 1.1% ¹³C, which adds a small M+1.</p>
      <p><b>High-resolution</b> instruments measure masses to four decimal places, enough to tell formulas apart that share a whole-number mass.</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: 'Molecular ions of CH₃Cl and CH₃Br',
  },
  {
    kicker: '7.2', title: 'Infrared spectroscopy', sub: 'which bonds are there',
    body: `
      <p class="lede">Bonds vibrate, and each stretches at a frequency set by the bond’s strength and the masses it joins, like a spring between two weights. Infrared light at that frequency is absorbed.</p>
      <p>IR spectra are plotted against <b>wavenumber</b>, 1/λ in cm<sup>−1</sup>, which is proportional to frequency. Stronger bonds and lighter atoms vibrate faster: higher wavenumber.</p>
      <ul>
        <li><b>${ir('O–H').name}</b>: ${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>, broad from hydrogen bonding.</li>
        <li><b>${ir('C–H').name}</b>: ${ir('C–H').lo}–${ir('C–H').hi}, in nearly every organic compound.</li>
        <li><b>C=O</b>: a strong, sharp band from 1670 to 1780; a ketone near ${ir('C=O').at}, an ester near 1735, a saturated aldehyde near 1730.</li>
        <li><b>C≡C</b>: 2100–2260; <b>N–H</b>: 3300–3500, sharper than O–H.</li>
      </ul>
      <p>So one look answers: is there a C=O? an O–H? Below 1500 cm<sup>−1</sup> lies a crowded <b>fingerprint region</b>, unique to each compound but hard to read band by band.</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: 'Stretching bonds and their bands',
  },
  {
    kicker: '7.3', title: '¹H NMR: chemical shift', sub: 'where each kind of H appears',
    body: `
      <p class="lede">In a strong magnetic field, each ¹H nucleus can align with or against the field, and radio waves of the right frequency flip it. The electrons around each H shield it a little, so H’s in different surroundings absorb at slightly different frequencies.</p>
      <p>The <b>chemical shift</b> δ, in ppm from the reference tetramethylsilane (δ 0), says where. Electronegative atoms and π bonds nearby pull electron density away: the H is <b>deshielded</b>, and appears further left (higher δ).</p>
      <p>Ethyl acetate has three kinds of H:</p>
      <ul>
        <li>${sC.name}: δ ${sC.d}, ${sC.why} (alkyl CH<sub>3</sub>, 0.7–1.3).</li>
        <li>${sA.name}: δ ${sA.d}, ${sA.why} (2.0–2.4).</li>
        <li>${sB.name}: δ ${sB.d}, ${sB.why} (3.3–4.5).</li>
      </ul>
      <p><b>Equivalent H’s</b> give one signal. The <b>area</b> under each signal is proportional to how many H’s it has: here 3 : 2 : 3. Further out: vinylic H 4.5–6.5, aromatic 6.5–8.0, aldehyde 9.7–10.0, carboxylic acid 11–12.</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: 'Three kinds of H, three signals',
  },
  {
    kicker: '7.4', title: '¹H NMR: splitting', sub: 'counting the neighbors',
    body: `
      <p class="lede">Each H also feels the tiny magnets of the H’s on the next carbon, which can point with or against the field. Its signal splits into lines.</p>
      <p><b>The n + 1 rule.</b> A set of H’s with <i>n</i> equivalent neighbors on adjacent carbons gives <i>n</i> + 1 lines, with intensities from Pascal’s triangle:</p>
      <table class="data"><tr><th>neighbors <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>lines</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>name</td><td>singlet</td><td>doublet</td><td>triplet</td><td>quartet</td></tr></table>
      <p>Ethyl acetate’s O–CH<sub>2</sub> has three neighbors (the CH<sub>3</sub>): a <b>quartet</b>. That CH<sub>3</sub> has two neighbors (the CH<sub>2</sub>): a <b>triplet</b>. The acetyl CH<sub>3</sub> has no H’s on the next carbon: a <b>singlet</b>. A quartet plus a triplet with areas 2 : 3 is the signature of an ethyl group.</p>
      <p>The spacing between lines is the <b>coupling constant</b> <i>J</i>, here ${M.J} Hz, and the two sets that split each other share the same <i>J</i>. It is the same at any field strength, so in ppm the lines crowd together on a stronger magnet: ${M.J} Hz is ${(M.J / M.MHZ).toFixed(2)} ppm at ${M.MHZ} MHz.</p>
      <p>H’s on O or N usually exchange fast and neither split nor are split.</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: 'A quartet and a triplet',
  },
  {
    kicker: '7.5', title: '¹³C NMR', sub: 'one line per kind of carbon',
    body: `
      <p class="lede">Only 1.1% of carbon is ¹³C, which has a nuclear spin like ¹H. Spectra are usually run so each kind of carbon gives a single line, with no splitting.</p>
      <p>The range is wider, 0 to 220 ppm. sp³ carbons fall from 0 to 90; sp² carbons from 110 to 220; carbonyl carbons at the far left, 160 to 220. Ethyl acetate: ${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}.</p>
      <p><b>Counting lines counts the kinds of carbon.</b> Symmetry makes carbons equivalent: benzene gives one line, and the six-carbon chain of hexane only three.</p>
      <p>Line heights are not proportional to the number of carbons, as ¹H areas are; carbons without H’s, such as C=O, are usually weak.</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: 'The ¹³C spectrum of ethyl acetate',
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: 'Chloromethane. Its Cl (red) is either ³⁵Cl or ³⁷Cl.', facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: 'Bromomethane. Its Br (red) is ⁷⁹Br or ⁸¹Br, almost equally.', facts: () => M.cluster('Br').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: 'CH₃Cl’s molecular ions: 50 with ³⁵Cl, 52 with ³⁷Cl, about 3 : 1.', facts: () => [['M+2 / M', `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: 'CH₃Br’s molecular ions: 94 and 96, nearly equal.', facts: () => [['M+2 / M', `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: 'Ethanol: its O–H stretches, absorbing near 3400 cm⁻¹.', facts: () => [['O–H', '3400–3650 cm⁻¹']] },
  acetone: { text: 'Acetone: its C=O stretch absorbs strongly at 1715 cm⁻¹; its C–H’s near 2900.', facts: () => [['C=O', '1715 cm⁻¹'], ['C–H', '2850–2960 cm⁻¹']] },
  chart: { text: 'Where common bonds absorb, wavenumber decreasing to the right as on a spectrum.', facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: 'The band of the bond now stretching.', facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: 'Ethyl acetate. The H’s of the lit signal are in red.', facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: 'The full ¹H spectrum: a triplet at 1.26, a singlet at 2.04, a quartet at 4.12.', facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d}, ${x.n}H`]) },
  signal: { text: 'The lit signal and the H’s that make it.', facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: 'The ethyl group: the lit H’s (red) are split by their neighbors (blue).', facts: () => [['CH₂', '3 neighbors: quartet'], ['CH₃', '2 neighbors: triplet']] },
  quartet: { text: 'The O–CH₂ signal close up: four lines, 1 : 3 : 3 : 1, 7.2 Hz apart.', facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: 'The CH₃ signal close up: three lines, 1 : 2 : 1.', facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: 'Ethyl acetate’s four different carbons; the lit one in red.', facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: 'The ¹³C spectrum: one line per kind of carbon.', facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: 'The line of the carbon lit on the molecule.', facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
