// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const G = M.GLY;
// worked examples: histidine and aspartate side chains at the pH of blood
const His = M.AMINO.find(a => a[0] === 'His'), Asp = M.AMINO.find(a => a[0] === 'Asp');
const hisRatio = 10 ** (M.PH_CELL - His[3]), hisProt = 100 / (1 + hisRatio);
const aspRatio = 10 ** (M.PH_CELL - Asp[3]);
const mass300 = 300 * M.RESIDUE / 1000;
const levY = 10 ** (M.levYears - Math.floor(M.levYears));
const byClass = k => M.AMINO.filter(a => a[2] === k);
const sci = (m, e) => `${m.toFixed(1)} × 10<sup>${e}</sup>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Amino acids and proteins', sub: 'twenty building blocks, one folded shape',
    body: `
      <p class="lede">Every protein in every organism is a chain built from the same ${M.STANDARD} amino acids. The order of those amino acids decides how the chain folds, and the fold decides what the protein does.</p>
      <p>The figure is alanine, the second-simplest amino acid, beside its mirror image. Both have a central <b>α carbon</b> carrying four different groups: an amino group (blue nitrogen), a carboxyl group (red oxygens), a hydrogen, and a side chain, the <b>R group</b> (red carbon). The R group is the only part that differs from one amino acid to the next.</p>
      <p>This chapter goes from the single amino acid to the folded protein: how amino acids gain and lose protons, what the twenty side chains are like, how the peptide bond joins them into a rigid backbone, and how that backbone coils into helices and sheets and folds into a working shape.</p>
      <p>It assumes general chemistry: acids and bases, covalent and noncovalent bonds, and free energy.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: 'Alanine and its mirror image',
  },
  {
    kicker: '1.1', title: 'The amino acid', sub: 'an α carbon with four different groups',
    body: `
      <p class="lede">An α-amino acid has an amino group and a carboxyl group on the same carbon, the α carbon, along with a hydrogen and an R group.</p>
      <p>With four different groups around it, the α carbon is a <b>chiral centre</b>: the molecule and its mirror image cannot be laid one on the other, just as a left hand cannot be laid on a right. The two forms are <b>enantiomers</b>, named <b>L</b> and <b>D</b>. Only glycine, whose R group is a second hydrogen, has no chiral centre.</p>
      <p>The amino acids in proteins are all <b>L</b>. Ribosomes and the enzymes that load amino acids onto tRNA recognize only the L forms. D-amino acids do occur in nature, in bacterial cell walls and some peptide antibiotics, but they are put there by other enzymes.</p>
      <p>In water near pH 7, neither end is neutral. The carboxyl group has given up its proton (–COO<sup>−</sup>) and the amino group has taken one on (–NH<sub>3</sub><sup>+</sup>). A molecule with both charges and no net charge is a <b>zwitterion</b>, as drawn in the figure.</p>
      <p>Joined in a protein, amino acids are called <b>residues</b>: what is left after a water is removed to link each one to the next. A residue weighs ${M.RESIDUE} daltons on average, so a protein of 300 residues has a mass of about 300 × ${M.RESIDUE} = ${mass300} kDa.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: 'L and D: mirror images',
  },
  {
    kicker: '1.2', title: 'Amino acids as acids and bases', sub: 'pKa, titration and the isoelectric point',
    body: `
      <p class="lede">An amino acid carries at least two groups that can give up a proton. Which ones have done so depends on the pH, and that sets the molecule’s charge.</p>
      <p>The <b>Henderson–Hasselbalch equation</b> links the pH to the ratio of a group’s two forms:</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>When pH = p<i>K</i><sub>a</sub>, the two forms are equal. Each unit of pH above the p<i>K</i><sub>a</sub> multiplies the ratio by ten.</p>
      <p>The figure titrates glycine, starting fully protonated, with base. There are two plateaus, one for each group. Near the first, p<i>K</i><sub>a1</sub> = ${G.pKa1}, the carboxyl gives up its proton; near the second, p<i>K</i><sub>a2</sub> = ${G.pKa2}, the amino group gives up its proton. Each plateau is a <b>buffering</b> region: added base changes the pH little because it is used up removing protons.</p>
      <p>Between them, at the <b>isoelectric point</b>, nearly every molecule is the zwitterion, with no net charge. For an amino acid with no ionizable side chain the pI is the average of the two p<i>K</i><sub>a</sub>’s:</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>Worked example.</b> Histidine’s side chain has p<i>K</i><sub>a</sub> ${His[3].toFixed(2)}. At pH ${M.PH_CELL}, [A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)}, so ${f1(hisProt)}% of histidine side chains carry the proton. Because its p<i>K</i><sub>a</sub> is near 7, histidine can give or take a proton at the pH of a cell, which is why it turns up in so many enzyme active sites. Aspartate’s side chain (p<i>K</i><sub>a</sub> ${Asp[3]}) is deprotonated about ${Math.round(aspRatio).toLocaleString('en-US')} to 1.</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: 'Glycine titrated with base',
  },
  {
    kicker: '1.3', title: 'Twenty side chains', sub: 'grouped by how they meet water',
    body: `
      <p class="lede">The R groups are what make the twenty amino acids different. They are grouped by polarity: how strongly they interact with water.</p>
      <table class="data">
        <tr><th>class</th><th>amino acids</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Nonpolar, aliphatic</b> side chains are hydrocarbons. They cluster together inside a folded protein, away from water. Glycine is the smallest and most flexible; proline’s side chain loops back to its own amino group, making a rigid kink.</li>
        <li><b>Aromatic</b> side chains carry rings. Tyrosine and tryptophan absorb ultraviolet light at 280 nm, which is how protein concentration is usually measured.</li>
        <li><b>Polar, uncharged</b> side chains hydrogen-bond with water. Two cysteines can be oxidized to form a covalent <b>disulfide bond</b>, which locks parts of a protein together.</li>
        <li><b>Charged</b> side chains are fully ionized at pH 7 (except histidine, partly): lysine and arginine positive, aspartate and glutamate negative. They sit on the surface and form ionic bonds (<b>salt bridges</b>).</li>
      </ul>
      <p>Side-chain p<i>K</i><sub>a</sub>’s: ${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}.</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: 'The twenty, by class',
  },
  {
    kicker: '1.4', title: 'The peptide bond', sub: 'rigid and flat, with two turns per residue',
    body: `
      <p class="lede">A peptide bond joins the carboxyl carbon of one amino acid to the amino nitrogen of the next, releasing a water. Resonance makes it rigid.</p>
      <p>The nitrogen’s lone pair is shared with the carbonyl, so the C–N bond is partly double. It is ${M.BOND.CN} Å long: between a C–N single bond (${M.BOND.single} Å) and a C=N double bond (${M.BOND.double} Å). It does not rotate. The six atoms around it, both α carbons, the C, the O, the N and its H, lie in one plane, the <b>peptide group</b>, almost always in the <i>trans</i> arrangement, with the two α carbons on opposite sides.</p>
      <p>So the backbone is a chain of flat plates hinged at the α carbons. Each residue has just two bonds that can turn: <b>φ</b> (phi), about the N–Cα bond, and <b>ψ</b> (psi), about the Cα–C bond. A protein’s backbone shape is the list of its (φ, ψ) pairs.</p>
      <p>Most pairs would push atoms into each other. The allowed ones are plotted on a <b>Ramachandran plot</b>, and they cluster in two regions: the right-handed α-helix, near (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°), and the β-sheet, near (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°). The figure swings between them.</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: 'Peptide planes turning on φ and ψ',
  },
  {
    kicker: '1.5', title: 'Helices and sheets', sub: 'secondary structure, held by backbone hydrogen bonds',
    body: `
      <p class="lede">Secondary structure is a regular, repeating backbone shape, held together by hydrogen bonds between the C=O and N–H groups of the backbone itself.</p>
      <p><b>The α-helix.</b> The backbone winds into a right-handed coil with ${M.HELIX.perTurn} residues per turn. Each residue rises ${M.HELIX.rise} Å along the axis, so one turn is ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å. The C=O of residue <i>n</i> hydrogen-bonds to the N–H of residue <i>n</i> + ${M.HB_GAP}, so every backbone C=O and N–H inside the helix is bonded, the bonds running nearly parallel to the axis. The side chains point outward.</p>
      <p><b>The β-sheet.</b> The backbone is nearly fully extended, about ${M.SHEET.rise} Å per residue, in a zigzag. Two or more strands lie side by side and hydrogen-bond across, <b>parallel</b> (strands running the same way) or <b>antiparallel</b> (opposite ways, as drawn). Side chains point alternately above and below the sheet.</p>
      <p>Some residues favor one or the other. Proline breaks helices (its nitrogen has no H to donate and its ring blocks the turn); glycine, too flexible, is common in the tight <b>β turns</b> that link strands.</p>
      <p><b>Worked example.</b> A helix of 36 residues makes 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn} turns and is 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å long; the same 36 residues as a β-strand stretch about 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: 'α-Helix and β-sheet',
  },
  {
    kicker: '1.6', title: 'Folding', sub: 'tertiary and quaternary structure, and why it holds',
    body: `
      <p class="lede">A chain folds into its tertiary structure because the folded form has lower free energy. The margin is small, and the information is in the sequence.</p>
      <p><b>Tertiary structure</b> is the whole chain’s 3D arrangement; <b>quaternary structure</b>, how several chains fit together. Both are held mostly by weak interactions: the <b>hydrophobic effect</b> (nonpolar side chains buried, freeing ordered water around them, a gain in entropy), hydrogen bonds, salt bridges, van der Waals contacts, and, in some proteins, disulfide bonds.</p>
      <p>Folding trades away the chain’s own entropy for those interactions, and the two nearly cancel. A typical folded protein is more stable than its unfolded form by only ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol, the energy of a few hydrogen bonds. That is why heat, extremes of pH, detergents or urea <b>denature</b> proteins so easily.</p>
      <p><b>Anfinsen’s experiment.</b> Ribonuclease, denatured with urea and its disulfides reduced, refolded into the active enzyme when the urea was removed slowly. The sequence alone held the information for the fold.</p>
      <p><b>Levinthal’s paradox.</b> A chain of ${M.LEVINTHAL.n} residues, each able to take ${M.LEVINTHAL.states} shapes, has ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup> conformations. Sampling one every 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> s would take about ${sci(levY, Math.floor(M.levYears))} years. Real proteins fold in milliseconds to seconds, so folding is not a random search: the chain slides down a <b>folding funnel</b>, each partly folded state lower and more compact than the last. Many proteins are helped by <b>chaperones</b>, which keep half-folded chains from clumping.</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: 'Down the folding funnel',
  },
];

export const PLATES = {
  lAla: { text: 'L-Alanine, as it is found in proteins. The α carbon holds four different groups: amino, carboxyl, hydrogen and a methyl R group.', facts: () => [['chiral centre', 'the α carbon'], ['net charge at pH 7', '0 (zwitterion)']] },
  dAla: { text: 'D-Alanine: the same atoms, bonded the same way, reflected. No rotation lays it on the L form.', facts: () => [['in proteins', 'never'], ['found in', 'bacterial cell walls']] },
  mirror: { text: 'A mirror swaps two of the groups around the α carbon. Glycine, with two hydrogens there, is its own mirror image.', facts: () => [] },
  curve: { text: 'pH against the base added. Each flat stretch is a buffer: one group trading its proton.', facts: s => { const e = M.titrE(s.c); return [['OH⁻ added', `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: 'At each pKa, half of that group has lost its proton. The pI lies midway between the two.', facts: () => [['pKa₁ (–COOH)', `${G.pKa1}`], ['pKa₂ (–NH₃⁺)', `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: 'The share of glycine in each form at the pH now: cation, zwitterion, anion.', facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `Side chains that are ${C.name}.`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `side-chain pKa ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: 'One peptide group: six atoms in a plane. The red C–N peptide bond is partly double, so it cannot turn.', facts: () => [['C–N', `${M.BOND.CN} Å`], ['single, double', `${M.BOND.single}, ${M.BOND.double} Å`]] },
  plane2: { text: 'The next peptide group. Its angle to the first is set only by φ and ψ at the α carbon between them.', facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: 'The side chain of residue 2, on the α carbon between the two planes. Bulky side chains rule out many (φ, ψ) pairs.', facts: () => [] },
  helix: { text: 'A right-handed α-helix: the backbone coils, side chains point out. Every fourth residue is marked red.', facts: () => [['residues per turn', `${M.HELIX.perTurn}`], ['rise per residue', `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: 'Backbone hydrogen bonds: within the helix from residue n to n + 4; in the sheet straight across between strands.', facts: () => [['helix, C=O of n to N–H of', `n + ${M.HB_GAP}`]] },
  sheet: { text: 'Two extended strands running in opposite directions, hydrogen-bonded across.', facts: () => [['per residue', `about ${M.SHEET.rise} Å`]] },
  funnel: { text: 'A sketch of the energy landscape. The rim is wide (countless unfolded shapes); the bottom is narrow (the one native shape).', facts: () => [['stability of the fold', `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: 'The folding chain: each step down is more compact and lower in free energy, until it reaches the native state.', facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: 'The native state: the folded, working protein. Its sequence alone sets where it is.', facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs
