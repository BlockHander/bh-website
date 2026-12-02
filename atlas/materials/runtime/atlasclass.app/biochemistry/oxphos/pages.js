// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Oxidative phosphorylation', sub: 'electrons to oxygen, protons across, ATP made',
    body: `
      <p class="lede">Glycolysis and the citric acid cycle oxidize glucose completely, but they make only 4 ATP doing it. Nearly all the rest of the energy is in the electrons loaded onto NADH and FADH<sub>2</sub>. Oxidative phosphorylation turns those electrons into ATP.</p>
      <p>It happens in two coupled halves, both in the inner mitochondrial membrane. The <b>respiratory chain</b> passes electrons from NADH to O<sub>2</sub> and uses the energy to pump protons out of the matrix. <b>ATP synthase</b> lets the protons flow back and uses their energy to make ATP.</p>
      <p>The link between the two is not a chemical intermediate but a gradient of protons across the membrane. Peter Mitchell proposed this <b>chemiosmotic</b> idea in 1961, against fierce opposition, and won the 1978 Nobel Prize for it.</p>
      <p>This chapter follows the electrons down the redox ladder, through the chain, into the gradient, and through the turbine that makes ATP; then it adds up the ATP per glucose and shows what poisons do.</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: 'The respiratory chain',
  },
  {
    kicker: '6.1', title: 'Electrons fall downhill', sub: 'reduction potential and free energy',
    body: `
      <p class="lede">Each electron carrier has a <b>standard reduction potential</b> <i>E</i>°′: how strongly it holds electrons. Electrons flow on their own from a carrier with a lower <i>E</i>°′ to one with a higher <i>E</i>°′, releasing free energy.</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>Here <i>n</i> is the number of electrons and <i>F</i> = ${M.F} kJ/(V·mol), the Faraday constant.</p>
      <table class="data">
        <tr><th>couple</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>Worked example.</b> Two electrons from NADH to oxygen: Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V. Then Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol, more than enough for several ATP at about 50 kJ/mol each in the cell.</p>
      <p>The chain releases this energy in steps, not at once, so that each step’s share can be captured.</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: 'Down the ladder',
  },
  {
    kicker: '6.2', title: 'The respiratory chain', sub: 'four complexes and two mobile carriers',
    body: `
      <p class="lede">The chain is four large protein complexes in the inner membrane, linked by two small carriers that move: ubiquinone (Q) within the membrane and cytochrome <i>c</i> on its outer face.</p>
      <table class="data">
        <tr><th>complex</th><th>does</th><th>H<sup>+</sup> out per 2 e<sup>−</sup></th></tr>
        <tr><td>I, NADH dehydrogenase</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II, succinate dehydrogenase</td><td>succinate → Q (via FADH<sub>2</sub>)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III, cytochrome <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → cyt <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV, cytochrome oxidase</td><td>cyt <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>Electrons from NADH pass through I, III and IV: ${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = <b>${M.H_NADH} H<sup>+</sup></b> pumped. Electrons from succinate enter at Complex II, the citric acid cycle’s own succinate dehydrogenase, and skip Complex I: <b>${M.H_SUCC} H<sup>+</sup></b>. That is why FADH<sub>2</sub> is worth less than NADH.</p>
      <p>Complex IV hands four electrons to one O<sub>2</sub>, making two H<sub>2</sub>O. Oxygen is the final electron acceptor; without it the whole chain stops, and NADH can no longer be reoxidized here.</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: 'Electrons through, protons out',
  },
  {
    kicker: '6.3', title: 'The proton-motive force', sub: 'a battery across the membrane',
    body: `
      <p class="lede">Pumping protons out of the matrix builds two gradients at once: a concentration gradient (the matrix becomes more alkaline) and an electrical one (the outside becomes positive).</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>Worked example.</b> In respiring mitochondria ΔpH is about ${M.PMF.dpH} and Δψ about ${M.PMF.dpsi} V. At 37 °C the chemical part is 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol and the electrical part is ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol. Each proton pumped out stores about <b>${M.dGH.toFixed(0)} kJ/mol</b>, most of it as voltage.</p>
      <p>For one NADH, ${M.H_NADH} protons store about ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol of the ${Math.abs(M.dGtotal).toFixed(0)} released by the electrons.</p>
      <p>The inner membrane is almost impermeable to protons, so the gradient holds until protons come back through ATP synthase. Measured Δψ runs from about 0.15 to 0.20 V; across a membrane only about 5 nm thick, that is an electric field of several hundred thousand volts per centimeter.</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: 'Charge and pH across the membrane',
  },
  {
    kicker: '6.4', title: 'ATP synthase', sub: 'a rotary motor run backward',
    body: `
      <p class="lede">ATP synthase is a turbine. Protons flowing back into the matrix through its membrane part, F<sub>o</sub>, turn a ring of c subunits and the γ shaft attached to it. The shaft turns inside F<sub>1</sub>, where ATP is made.</p>
      <p><b>The binding-change mechanism</b> (Paul Boyer). F<sub>1</sub> has three catalytic β subunits. The asymmetric γ shaft forces each into a different shape at any moment:</p>
      <ul>
        <li><b>loose</b> (L): binds ADP and P<sub>i</sub>;</li>
        <li><b>tight</b> (T): makes ATP, which inside the site is nearly at equilibrium with ADP + P<sub>i</sub>;</li>
        <li><b>open</b> (O): lets the finished ATP go.</li>
      </ul>
      <p>Each 120° turn of γ moves every site one step on, so <b>${M.SYN.perTurn} ATP per full turn</b>. The energy goes not into forming the bond but into releasing the tightly bound ATP. In 1997 Noji and colleagues glued a fluorescent actin filament to γ and watched it rotate under a microscope.</p>
      <p><b>Protons per ATP.</b> The mammalian c ring has ${M.SYN.c} subunits, so a full turn takes ${M.SYN.c} protons for ${M.SYN.perTurn} ATP: ${(M.SYN.c / M.SYN.perTurn).toFixed(2)} each. Bringing P<sub>i</sub> into the matrix costs one more, so about ${M.hPerATP.toFixed(1)}, usually rounded to <b>4</b>.</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: 'The turbine turns',
  },
  {
    kicker: '6.5', title: 'The ATP tally', sub: 'how much ATP one glucose makes',
    body: `
      <p class="lede">At about 4 protons per ATP, NADH (${M.H_NADH} protons) is worth ${M.PO.nadh} ATP and FADH<sub>2</sub> (${M.H_SUCC}) is worth ${M.PO.fadh2}. These are the <b>P/O ratios</b>, ATP made per pair of electrons to oxygen.</p>
      <table class="data">
        <tr><th>source, per glucose</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>total</th><th>${M.total(1)} or ${M.total(2)}</th></tr>
      </table>
      <p>The NADH made by glycolysis is in the cytosol, and the inner membrane has no carrier for it. Its electrons come in by a shuttle. The <b>malate–aspartate shuttle</b> (liver, heart) delivers them to matrix NAD<sup>+</sup>, worth ${M.PO.nadh} ATP each. The <b>glycerol 3-phosphate shuttle</b> (skeletal muscle, brain) delivers them to FAD, then Q, worth only ${M.PO.fadh2}.</p>
      <p>Of the ${M.total(1)}, only 4 come from substrate-level phosphorylation (2 in glycolysis, 2 GTP in the cycle). The other ${M.total(1) - 4}, almost 90%, are made by ATP synthase.</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: 'ATP per glucose',
  },
  {
    kicker: '6.6', title: 'Poisons and uncouplers', sub: 'blocking the flow, or short-circuiting it',
    body: `
      <p class="lede">Because the chain and the synthase are coupled, blocking either one stops both, and cutting the coupling lets the chain run without making ATP.</p>
      <p><b>Inhibitors of the chain</b> stop electron flow at one complex. Everything upstream stays reduced, nothing is pumped, and ATP synthesis stops:</p>
      <table class="data">
        <tr><th>blocks</th><th>inhibitor</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP synthase (F<sub>o</sub>)</td><td>oligomycin</td></tr>
      </table>
      <p>Cyanide binds the iron of Complex IV’s heme <i>a</i><sub>3</sub>, where oxygen should bind, which is why it kills within minutes. Oligomycin blocks the proton channel of ATP synthase; with no way back for protons, the gradient builds until the pumps can’t push against it, and electron flow stops too.</p>
      <p><b>Uncouplers</b> let protons back across the membrane without going through ATP synthase. 2,4-Dinitrophenol (DNP), a weak acid that dissolves in membranes, carries them across; it was sold as a diet drug in the 1930s, and killed people by overheating them. Brown fat does the same thing on purpose: <b>UCP1</b> (thermogenin) opens a proton leak, and the energy comes out as heat, which keeps newborns and hibernating animals warm.</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: 'Cyanide stops the chain',
  },
];

export const PLATES = {
  rungs: { text: 'The carriers ranked by standard reduction potential. Electrons fall from the top (low E°′) to the bottom (high E°′).', facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: 'Two electrons from one NADH, released step by step on the way to oxygen.', facts: () => [['NADH → O₂', `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: 'The inner mitochondrial membrane, folded into cristae in a real mitochondrion and almost impermeable to protons.', facts: () => [] },
  complexes: { text: 'Complexes I to IV. I, III and IV are proton pumps; II feeds succinate’s electrons into Q.', facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: 'Ubiquinone shuttles electrons inside the membrane from I and II to III; cytochrome c carries them from III to IV on the outer face.', facts: () => [] },
  electrons: { text: 'The electron pair from one NADH, moving from carrier to carrier.', facts: s => [['stage', ['NADH', 'Complex I', 'Q', 'Complex III', 'cyt c', 'Complex IV', 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: 'The protons each complex pumps from the matrix to the intermembrane space as the pair passes.', facts: () => [['per NADH', `${M.H_NADH}`], ['per succinate', `${M.H_SUCC}`]] },
  poison: { text: 'Cyanide holds Complex IV. The electrons wait on cytochrome c, and no proton is pumped anywhere.', facts: () => [] },
  gradient: { text: 'More protons outside than in, and the outside positive: both push protons back into the matrix.', facts: () => [['ΔpH', `${M.PMF.dpH}`], ['Δψ', `${M.PMF.dpsi} V`]] },
  pmfparts: { text: 'The free energy of moving one proton back in, split into its concentration and voltage parts.', facts: () => [['ΔpH part', `${M.dGchem.toFixed(1)} kJ/mol`], ['Δψ part', `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: 'The inner membrane, with Fo, the proton channel, set in it.', facts: () => [] },
  rotor: { text: 'The c ring and γ shaft turn together. γ’s bend pushes each β site to the next shape.', facts: () => [['c subunits', `${M.SYN.c}`], ['H⁺ per turn', `${M.SYN.c}`]] },
  f1: { text: 'F₁ head: three α and three β subunits. Pale: open; light blue: loose, holding ADP + Pᵢ; dark blue: tight, making ATP.', facts: () => [['ATP per turn', `${M.SYN.perTurn}`]] },
  hplus: { text: 'Protons flowing back down their gradient, each turning the ring one c subunit on.', facts: () => [['per ATP', `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: 'ATP released from the open site.', facts: () => [] },
  sources: { text: 'Every ATP from one glucose, by source, with the malate–aspartate shuttle.', facts: () => [['total', `${M.total(1)} (${M.total(2)} with the glycerol 3-phosphate shuttle)`]] },
};
