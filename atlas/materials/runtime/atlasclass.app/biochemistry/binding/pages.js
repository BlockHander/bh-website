// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Protein function', sub: 'binding oxygen, one subunit at a time',
    body: `
      <p class="lede">Most of what proteins do starts with binding: a molecule fits a site, and the protein holds it, moves it, or changes it. Oxygen transport shows binding at its clearest.</p>
      <p>The figure plots how full two oxygen-binding proteins are as the oxygen pressure rises. <b>Myoglobin</b> (blue) stores oxygen in muscle; it is one chain with one heme. <b>Hemoglobin</b> (red) carries oxygen in red blood cells; it is four chains, each with a heme, and its subunits talk to each other.</p>
      <p>That conversation gives hemoglobin its S-shaped curve, and the S shape is what lets it pick oxygen up in the lungs and drop much of it in the tissues.</p>
      <p>This chapter builds the idea up: one binding site and its dissociation constant; why a protein with one site cannot deliver well; how four subunits switch between a low-affinity and a high-affinity state; how to measure cooperativity; and how acid, CO<sub>2</sub>, BPG, carbon monoxide and a single changed amino acid all act through that switch.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: 'Two ways to bind oxygen',
  },
  {
    kicker: '2.1', title: 'One binding site', sub: 'the dissociation constant and the hyperbola',
    body: `
      <p class="lede">A protein P binds a ligand L reversibly: P + L ⇌ PL. At equilibrium, the dissociation constant <i>K</i><sub>d</sub> relates the three concentrations.</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i> (theta) is the fraction of binding sites that are filled. When [L] = <i>K</i><sub>d</sub>, <i>θ</i> = ½: <b><i>K</i><sub>d</sub> is the ligand concentration that fills half the sites</b>. A smaller <i>K</i><sub>d</sub> means tighter binding (higher affinity).</p>
      <p>The curve is a <b>hyperbola</b>. It rises steeply at first, then levels off as the sites run out: going from half full to 90% full takes nine times the <i>K</i><sub>d</sub>, and the last few sites fill only at very high [L].</p>
      <p><b>Worked example.</b> The protein in the figure (hypothetical) has <i>K</i><sub>d</sub> = ${K} µM. At [L] = ${L4} µM, <i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}: ${pc(M.theta(L4, K))} of the sites are filled.</p>
      <p>For a gas such as O<sub>2</sub>, concentration is measured as partial pressure, <i>p</i>O<sub>2</sub>, and the half-saturation pressure is called P<sub>50</sub>.</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: 'Filling one site',
  },
  {
    kicker: '2.2', title: 'Storing oxygen and carrying it', sub: 'why a hyperbola cannot deliver',
    body: `
      <p class="lede">A carrier has to bind oxygen where it is plentiful and release it where it is scarce. A single site with a hyperbolic curve does one or the other, not both.</p>
      <p>In the lungs, <i>p</i>O<sub>2</sub> is about ${O.lungs} torr (${f1(O.lungs * M.TORR_KPA)} kPa); in resting tissue, about ${O.tissue} torr; in hard-working muscle it can fall to ${O.exercise}.</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub> (torr)</th><th><i>θ</i> in lungs</th><th><i>θ</i> in tissue</th><th>delivered</th></tr>
        <tr><td>myoglobin</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>hemoglobin</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>Myoglobin binds so tightly that it stays nearly full in the tissues and would deliver almost nothing. That suits its job: holding a store of oxygen inside muscle cells, released only when the muscle runs very low.</p>
      <p>Hemoglobin’s curve is <b>sigmoid</b> (S-shaped), steepest right in the range between tissue and lungs. It leaves the lungs ${pc(hbL)} full and gives up ${pc(hbL - hbT)} of its oxygen in resting tissue. In working muscle, at ${O.exercise} torr, it is only ${pc(hbE)} full, so it delivers ${pc(hbL - hbE)}: the steep part of the curve answers demand automatically.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: 'Myoglobin and hemoglobin',
  },
  {
    kicker: '2.3', title: 'Cooperativity', sub: 'four subunits, two states',
    body: `
      <p class="lede">Hemoglobin’s four subunits switch together between two shapes. Binding oxygen at one heme makes the others bind more easily: <b>positive cooperativity</b>.</p>
      <p>Hemoglobin is a tetramer of two α chains (${M.HB.alpha} residues) and two β chains (${M.HB.beta}), arranged as two αβ dimers. Each chain folds like myoglobin and holds a heme: an Fe<sup>2+</sup> ion in a porphyrin ring, which binds one O<sub>2</sub>.</p>
      <ul>
        <li>The <b>T state</b> (tense) has low affinity. It is stabilized by salt bridges between the subunits, and it predominates with no oxygen bound.</li>
        <li>The <b>R state</b> (relaxed) has high affinity. When O<sub>2</sub> binds, the iron moves into the plane of the ring and pulls a histidine and its helix with it. That strains the T state’s salt bridges; one αβ dimer turns about 15° against the other, and the whole tetramer shifts to R.</li>
      </ul>
      <p>In the figure, the first O<sub>2</sub> binds to a T-state molecule with difficulty; as the second and third bind, the dimers turn and the remaining hemes, now in R, fill quickly. As oxygen leaves, the reverse happens. The result is a curve that is flat at low <i>p</i>O<sub>2</sub>, steep in the middle, and flat again near full.</p>
      <p>Two models describe it: the <b>concerted</b> (MWC) model, in which all four subunits switch at once, and the <b>sequential</b> model, in which each subunit changes as it binds and nudges its neighbors. Hemoglobin behaves mostly, but not perfectly, as the concerted model predicts.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: 'T to R as oxygen binds',
  },
  {
    kicker: '2.4', title: 'Measuring cooperativity', sub: 'the Hill equation',
    body: `
      <p class="lede">The Hill equation fits a sigmoid binding curve with one extra number, the Hill coefficient <i>n</i><sub>H</sub>, and turns it into a straight line.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>Plotted this way (a <b>Hill plot</b>), binding is a line of slope <i>n</i><sub>H</sub> that crosses zero at log P<sub>50</sub>.</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1: no cooperativity, a hyperbola. Myoglobin.</li>
        <li><i>n</i><sub>H</sub> &gt; 1: positive cooperativity. Hemoglobin’s is about ${O.n}.</li>
        <li><i>n</i><sub>H</sub> &lt; 1: negative cooperativity, binding one ligand makes the next harder.</li>
      </ul>
      <p><i>n</i><sub>H</sub> can be no larger than the number of sites (4 for hemoglobin), which it would reach only if all four bound at once. ${O.n} means strong but not total cooperativity. Measured hemoglobin plots bend to slope 1 at the very ends, where the protein sits almost entirely in the T or the R state; the figure draws the idealized Hill line.</p>
      <p><b>Worked example.</b> Raising <i>p</i>O<sub>2</sub> tenfold multiplies <i>θ</i>/(1 − <i>θ</i>) by 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)} for hemoglobin, but only by 10 for myoglobin.</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: 'The Hill plot',
  },
  {
    kicker: '2.5', title: 'Tuning the curve', sub: 'H⁺, CO₂ and BPG',
    body: `
      <p class="lede">Molecules that bind elsewhere on hemoglobin, not at the heme, shift its curve. They are <b>allosteric</b> regulators, and they all favor the T state.</p>
      <p><b>The Bohr effect.</b> Working tissue makes CO<sub>2</sub> and acid. H<sup>+</sup> protonates a few histidines, which then form T-state salt bridges; CO<sub>2</sub> binds the chains’ amino ends as carbamate, adding more. Both lower the affinity, shifting the curve right just where oxygen is needed. In whole blood, log P<sub>50</sub> rises by about ${-M.BOHR.coef} for each unit the pH falls:</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>At ${O.tissue} torr that drops hemoglobin from ${pc(hbT)} to ${pc(hbTlow)} full: ${pc(hbT - hbTlow)} more of its oxygen released, from acid alone.</p>
      <p><b>BPG.</b> 2,3-Bisphosphoglycerate binds in the central cavity of T-state hemoglobin, between the β chains, and holds it there. Without BPG, hemoglobin’s P<sub>50</sub> is about ${M.STRIPPED} torr, too tight to deliver anything. Red cells make more BPG at high altitude, shifting the curve further right.</p>
      <p><b>Fetal hemoglobin</b> has γ chains in place of β. They bind BPG less well, so fetal blood’s P<sub>50</sub> is about ${M.FETAL} torr against the mother’s ${O.hbP50}: at ${O.tissue} torr, fetal hemoglobin would be ${pc(fetT)} full where the mother’s is ${pc(hbT)}, and oxygen passes across the placenta from mother to fetus.</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: 'The curve shifts right',
  },
  {
    kicker: '2.6', title: 'When binding goes wrong', sub: 'carbon monoxide and sickle-cell disease',
    body: `
      <p class="lede">Because hemoglobin’s function rests on two states and a heme, small changes at either do great harm.</p>
      <p><b>Carbon monoxide</b> binds the heme iron about ${M.CO_X} times more tightly than O<sub>2</sub>. A CO-bound heme pushes the rest of the tetramer toward the R state, so the remaining hemes hold on to their oxygen. Hemoglobin carrying CO both carries less oxygen and releases less of what it carries: its curve shifts left and loses its S shape.</p>
      <p><b>Sickle-cell disease</b> comes from one change in the β chain: residue ${M.HB.sickle}, glutamate (charged), becomes valine (nonpolar). In deoxyhemoglobin the valine forms a sticky hydrophobic patch that fits a pocket on a neighboring molecule. The molecules link into long fibers that bend red cells into rigid sickles, which block small vessels and are destroyed early.</p>
      <p>Carriers with one copy of the allele (sickle-cell trait) are largely healthy and resist severe malaria, which is why the allele is common where malaria is.</p>
      <p>Both cases show one theme of this chapter: a protein’s function comes from its shape, and from the ways that shape can change.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: 'Hemoglobin’s two dimers',
  },
];

export const PLATES = {
  hyper: { text: 'The fraction of sites filled as the ligand concentration rises: a hyperbola that never quite reaches 1.', facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: 'Kd: where the curve crosses half full. Smaller Kd, tighter binding.', facts: () => [['Kd (hypothetical)', `${K} µM`]] },
  proteins: { text: 'Ten molecules of the protein. At any moment θ of them have a ligand in the site.', facts: s => [['filled', `${Math.round(M.theta(M.kdL(s.c), K) * 10)} of 10`]] },
  ligand: { text: 'The ligand, coming and going. Binding is reversible: the same molecule does not stay bound.', facts: () => [] },
  mb: { text: 'Myoglobin: high affinity, hyperbolic. Nearly full at any oxygen pressure in the body.', facts: () => [['P50', `${O.mbP50} torr`], ['θ at 30 torr', pc(mbT)]] },
  hb: { text: 'Hemoglobin: lower affinity, sigmoid. Full in the lungs, about half full in the tissues.', facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ['θ at 30 torr', pc(hbT)]] },
  sites: { text: 'The two pressures that matter: oxygen-rich lungs and oxygen-poor tissues.', facts: () => [['lungs', `${O.lungs} torr`], ['resting tissue', `${O.tissue} torr`], ['working muscle', `${O.exercise} torr`]] },
  delivered: { text: 'The oxygen hemoglobin unloads on one trip: its θ in the lungs minus its θ in the tissues.', facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: 'One αβ dimer. On the shift from T to R it turns about 15° against the other dimer.', facts: s => [['O₂ bound', `${M.bound(s.c)} of 4`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: 'The other αβ dimer. In sickle-cell hemoglobin each β chain has valine in place of glutamate at position 6.', facts: () => [['α chain', `${M.HB.alpha} residues`], ['β chain', `${M.HB.beta} residues`]] },
  oxygen: { text: 'Each O₂ binds one heme iron, which stays Fe²⁺. Each one bound makes the next easier.', facts: s => [['bound now', `${M.bound(s.c)}`]] },
  hillMb: { text: 'Myoglobin on a Hill plot: slope 1.', facts: () => [['nH', '1']] },
  hillHb: { text: 'Hemoglobin on a Hill plot: slope nH, crossing zero at log P50.', facts: () => [['nH', `${O.n}`], ['log P50', Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: 'Hemoglobin in arterial blood, pH 7.4.', facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: 'The same hemoglobin as the pH falls. H⁺ stabilizes the T state, so the curve slides right.', facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ['θ at 30 torr', pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: 'Fetal hemoglobin (α₂γ₂): binds BPG weakly, so it holds oxygen more tightly than the mother’s.', facts: () => [['P50', `about ${M.FETAL} torr`]] },
  tissueLine: { text: 'Resting tissue, where the shift matters most.', facts: () => [['pO₂', `${O.tissue} torr`]] },
};
