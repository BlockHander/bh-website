// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Substitution and elimination', sub: 'what happens at a carbon that carries a leaving group',
    body: `
      <p class="lede">A carbon bonded to a halogen is slightly positive, and the halide can leave with the bond’s electrons. Two things can happen next: a <b>nucleophile</b> takes the halide’s place (substitution), or a <b>base</b> pulls off a neighboring H and a double bond forms (elimination).</p>
      <p>The figure shows the simplest case: hydroxide replacing bromide on bromomethane, in one smooth step.</p>
      <p>Each kind comes in two mechanisms, named for what the slow step involves: <b>SN2</b> and <b>E2</b> (two species, one step), <b>SN1</b> and <b>E1</b> (one species, through a carbocation). This chapter covers each, what sets its rate, and how to tell which one a given substrate and reagent will take.</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: 'An SN2 reaction',
  },
  {
    kicker: '5.1', title: 'The SN2 reaction', sub: 'one step, from the back',
    body: `
      <p class="lede"><b>SN2</b> means substitution, nucleophilic, bimolecular. The nucleophile’s lone pair attacks the carbon as the leaving group departs, all in one step.</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>Backside attack.</b> The nucleophile comes in on the side opposite the leaving group, into the C–Br antibonding orbital. In the <b>transition state</b> the carbon is partly bonded to both, with its three other groups flat between them.</p>
      <p><b>Inversion.</b> The three groups flip like an umbrella in the wind. At a stereocenter the configuration inverts (the <b>Walden inversion</b>): (R)-2-bromobutane and hydroxide give (S)-butan-2-ol.</p>
      <p><b>Kinetics.</b> Both species are in the one transition state, so the rate depends on both:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>Double either concentration and the rate doubles. The energy profile has one hump and no intermediate.</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: 'SN2: backside attack and inversion',
  },
  {
    kicker: '5.2', title: 'What makes SN2 fast', sub: 'substrate, nucleophile, leaving group, solvent',
    body: `
      <p class="lede">Four things set an SN2 rate.</p>
      <p><b>The substrate.</b> The nucleophile must reach the back of the carbon. Each alkyl group there is in the way: methyl &gt; primary &gt; secondary, and tertiary halides do not react by SN2 at all. Vinyl and aryl halides don’t either.</p>
      <p><b>The nucleophile.</b> With CH<sub>3</sub>Br, relative to water (bars, log scale): hydroxide ${n(ho)}, chloride ${n(cl)}, iodide ${n(iod)}. An anion beats its neutral conjugate acid (HO<sup>−</sup> over H<sub>2</sub>O), and in water or alcohol larger, more polarizable atoms win (I<sup>−</sup> over Cl<sup>−</sup>).</p>
      <p><b>The leaving group.</b> Good leaving groups are weak bases, stable on their own: TsO<sup>−</sup> (tosylate) &gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>. F<sup>−</sup>, HO<sup>−</sup>, RO<sup>−</sup> and NH<sub>2</sub><sup>−</sup> are too basic to leave; an alcohol reacts only once its OH is protonated or turned into a tosylate.</p>
      <p><b>The solvent.</b> Water and alcohols hydrogen-bond to an anionic nucleophile and slow it. Polar aprotic solvents (DMSO, DMF, acetonitrile) dissolve the salt without caging the anion: azide with 1-bromobutane runs ${n(M.SOLVENT.aprotic)} times faster in HMPA than in methanol.</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: 'Crowding and the nucleophile',
  },
  {
    kicker: '5.3', title: 'The SN1 reaction', sub: 'two steps, through a carbocation',
    body: `
      <p class="lede"><b>SN1</b>: substitution, nucleophilic, unimolecular. The leaving group leaves first, on its own; the nucleophile adds to the carbocation afterward.</p>
      <ol>
        <li><b>Ionization</b> (slow): (CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>.</li>
        <li><b>Capture</b> (fast): water adds to the carbocation, then loses a proton to give the alcohol.</li>
      </ol>
      <p>Only the substrate is in the slow step, so</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>and the nucleophile’s concentration does not matter. The profile has two humps with the carbocation in the valley between.</p>
      <p><b>Stereochemistry.</b> The carbocation is flat, so the nucleophile can add to either face: a stereocenter gives a mixture of both configurations, close to racemic, often with a little excess inversion because the departing halide still shields the front face.</p>
      <p><b>What favors SN1</b> is the reverse of SN2: tertiary substrates (with water, tert-butyl bromide reacts more than ${n(M.SN1_FACTOR.vsMethyl)} times faster than CH<sub>3</sub>Br), weak nucleophiles such as water and alcohols, and polar protic solvents that stabilize the ions: tert-butyl chloride ionizes ${n(M.SN1_FACTOR.solvent)} times faster in water than in ethanol.</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: 'SN1: ionization, then capture',
  },
  {
    kicker: '5.4', title: 'Carbocations', sub: 'stability and rearrangement',
    body: `
      <p class="lede">A carbocation’s carbon is sp², flat, with an <b>empty p orbital</b>. Anything that feeds it electron density stabilizes the cation:</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>Hyperconjugation.</b> A C–H bond on a neighboring carbon, lined up with the empty orbital, shares a little of its pair with it. Each methyl offers three such bonds: the tertiary cation has ${M.neighborCH(3)}, the methyl cation none (bars). Alkyl groups also push density in through the σ bonds (induction).</p>
      <p><b>Resonance</b> helps most of all. An allylic or benzylic cation spreads its charge over several carbons: a primary allylic cation is about as stable as a secondary alkyl one.</p>
      <p><b>The Hammond postulate.</b> The transition state of an uphill step looks like the high-energy product. So what stabilizes the carbocation also lowers the barrier to making it: the more stable the cation, the faster SN1 and E1.</p>
      <p><b>Rearrangements.</b> A carbocation next to a carbon that could carry the charge better can shift a hydrogen (with its pair, a <b>hydride shift</b>) or a methyl across: a secondary cation beside a tertiary C–H becomes the tertiary cation. Products of SN1 and E1 often come from the rearranged cation.</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: 'Methyl to tertiary carbocations',
  },
  {
    kicker: '5.5', title: 'The E2 reaction', sub: 'one step, and Zaitsev’s rule',
    body: `
      <p class="lede">In <b>E2</b> (elimination, bimolecular) a base removes a proton from the carbon next to the leaving group while the C=C forms and the leaving group departs, all at once.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>Anti-periplanar.</b> The H and the leaving group lie in one plane on opposite sides of the C–C bond. Then the C–H orbital is lined up to flow into the C–Br antibonding orbital, and the two orbitals that remain become the π bond. In cyclohexanes both must be axial.</p>
      <p><b>The C–H bond breaks in the slow step.</b> Swapping that H for deuterium slows the reaction ${M.E2.kie} times (the deuterium isotope effect).</p>
      <p><b>Zaitsev’s rule.</b> When the base can take an H from more than one carbon, the more substituted (more stable) alkene usually wins. 2-Bromo-2-methylbutane with sodium ethoxide gives ${M.ZAITSEV.ethoxide.more}% 2-methylbut-2-ene and ${M.ZAITSEV.ethoxide.less}% 2-methylbut-1-ene.</p>
      <p>A bulky base, potassium tert-butoxide, reaches the more exposed CH<sub>3</sub> more easily and reverses it: ${M.ZAITSEV.tbutoxide.less}% of the less substituted alkene (the Hofmann product).</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: 'E2: anti-periplanar elimination',
  },
  {
    kicker: '5.6', title: 'E1, and choosing a path', sub: 'what the substrate and reagent decide',
    body: `
      <p class="lede"><b>E1</b> starts like SN1: the leaving group ionizes in the slow step (rate = <i>k</i>[RX]). Then a weak base, often the solvent, takes a proton next to the carbocation and the π bond forms. It follows Zaitsev’s rule, and it competes with SN1, gaining at higher temperature.</p>
      <p><b>Which mechanism?</b> Start from the substrate, then the reagent:</p>
      <table class="data">
        <tr><th>substrate</th><th>strong base (HO<sup>−</sup>, RO<sup>−</sup>)</th><th>good nucleophile, weak base (I<sup>−</sup>, CN<sup>−</sup>, RS<sup>−</sup>)</th><th>weak (H<sub>2</sub>O, ROH)</th></tr>
        <tr><td>methyl</td><td>SN2</td><td>SN2</td><td>slow or none</td></tr>
        <tr><td>primary</td><td>SN2 (E2 with a bulky base)</td><td>SN2</td><td>slow or none</td></tr>
        <tr><td>secondary</td><td>E2 mostly</td><td>SN2</td><td>SN1 and E1, slowly</td></tr>
        <tr><td>tertiary</td><td>E2</td><td>SN1 and E1</td><td>SN1 and E1</td></tr>
      </table>
      <p>Heat favors elimination over substitution, because elimination makes more molecules than it uses.</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: 'E1: a proton leaves the carbocation',
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: 'Bromomethane (C with three H’s and Br, blue) with hydroxide (O, red) coming in from the back.', facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ['rate law', 'k[RX][Nu⁻]']] },
  nu: { text: 'The curved arrows: O’s lone pair makes the C–O bond; the C–Br pair leaves with bromide.', facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: 'Energy along the reaction: one transition state, no intermediate.', facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: 'Bromomethane: nothing blocks the back of the carbon.', facts: () => [['SN2', 'fastest']] },
  sub1: { text: 'Bromoethane, a primary halide: one methyl near the back, still fast.', facts: () => [['SN2', 'fast']] },
  sub2: { text: '2-Bromopropane, a secondary halide: two methyls crowd the back.', facts: () => [['SN2', 'slow']] },
  tbu: { text: 'tert-Butyl bromide: three methyls wall off the back of the carbon. No SN2.', facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: 'How fast each nucleophile displaces bromide from CH₃Br, relative to water, on a log scale.', facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: 'Hydroxide: an anion, far stronger as a nucleophile than water.', facts: () => [['relative rate', n(ho)]] },
  tbubr: { text: 'tert-Butyl bromide in water. First the C–Br bond breaks on its own; then a water molecule adds to the cation.', facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ['rate law', 'k[RX]']] },
  cation: { text: 'The tert-butyl cation: flat, sp², with an empty p orbital open above and below.', facts: () => [['charge', '+1 on C'], ['faces', '2, equally open']] },
  sn1e: { text: 'Energy along the reaction: the first hump, ionization, is the highest; the carbocation sits in the valley.', facts: () => [['slow step', 'ionization']] },
  methyl: { text: 'The methyl cation: no neighboring C–H bonds to help. Too unstable to form in solution.', facts: () => [['C–H next to C⁺', '0']] },
  primary: { text: 'The ethyl cation, primary: one methyl group, three C–H bonds next door.', facts: () => [['C–H next to C⁺', '3']] },
  secondary: { text: 'The isopropyl cation, secondary: six neighboring C–H bonds.', facts: () => [['C–H next to C⁺', '6']] },
  tertiary: { text: 'The tert-butyl cation, tertiary: nine neighboring C–H bonds, the most stable of the four.', facts: () => [['C–H next to C⁺', '9']] },
  p0: { text: 'The empty p orbital of the methyl cation.', facts: () => [] },
  p1: { text: 'The empty p orbital of the ethyl cation.', facts: () => [] },
  p2: { text: 'The empty p orbital of the isopropyl cation.', facts: () => [] },
  p: { text: 'The empty p orbital of the tert-butyl cation: C–H bonds on the three methyls lean electron density into it.', facts: () => [] },
  count: { text: 'C–H bonds on the carbons next to the cationic carbon, three per alkyl group.', facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: 'Bromoethane with hydroxide. The H the base takes (blue) is anti-periplanar to the Br.', facts: () => [['dihedral H–C–C–Br', '180°'], ['rate law', 'k[RX][base]']] },
  anti: { text: 'Three arrows in one step: base takes H, the C–H pair becomes the π bond, the C–Br pair leaves with Br.', facts: () => [['isotope effect', `${M.E2.kie}`]] },
  e2e: { text: 'Energy along the reaction: one step, like SN2.', facts: () => [] },
  tbucation: { text: 'The tert-butyl cation and a water molecule acting as a base.', facts: () => [['product', '2-methylpropene']] },
  proton: { text: 'The empty p orbital. The C–H bond lined up with it gives up its pair to form the π bond.', facts: () => [] },
  arrows: { text: 'Two arrows: water’s lone pair takes the proton; the C–H pair forms the C=C.', facts: () => [['rate law', 'k[RX]: the ionization before it is slow']] },
};
