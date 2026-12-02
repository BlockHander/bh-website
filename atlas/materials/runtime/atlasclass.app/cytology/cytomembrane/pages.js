// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Membranes and potentials', sub: 'the bilayer, ion gradients and the Nernst equation',
    body: `
      <p class="lede">Every cell is wrapped in a film of fat two molecules thick. It keeps the inside in, lets the right things through, and holds a voltage across itself that powers much of what the cell does.</p>
      <p>The chapter builds the membrane up: the lipids and how they move, the proteins set into them, the pump that makes sodium and potassium gradients, and the electrochemistry that turns those gradients into the resting potential of every animal cell.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: 'A patch of bilayer',
  },
  {
    kicker: '2.1', title: 'The lipid bilayer', sub: 'a two-dimensional fluid',
    body: `
      <p class="lede">Phospholipids are <b>amphipathic</b>: a hydrophilic head and two hydrophobic fatty-acid tails. In water they assemble, without any help, into a bilayer about ${M.BI.thick} nm thick, tails hidden in the middle.</p>
      <p>The two leaflets differ. In the plasma membrane:</p>
      <table class="data">
        <tr><th>lipid</th><th>where</th><th>note</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>The asymmetry is kept by enzymes (flippases) that move particular lipids across. When a cell dies by apoptosis, phosphatidylserine appears on its outer face, a signal that tells macrophages to eat it. Glycolipids are found only in the outer leaflet.</p>
      <p>Within a leaflet, lipids move freely: a phospholipid changes places with a neighbor about 10<sup>7</sup> times a second. Its lateral diffusion coefficient is about <i>D</i> = ${M.BI.D} µm²/s, and in two dimensions the typical distance wandered in time <i>t</i> is</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>so it takes about ${M.CELL_CROSS} s to wander across a 20 µm cell. Moving from one leaflet to the other (flip-flop) is rare: without a flippase, less than once a month for most phospholipids, because the polar head would have to cross the oily core.</p>
      <p>Fluidity depends on the tails. Shorter tails and <i>cis</i> double bonds (kinks) keep the bilayer fluid; long saturated tails pack and stiffen it. Cholesterol, about one molecule per phospholipid in animal plasma membranes, fills the gaps and makes the bilayer less deformable and less permeable.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: 'A lipid wandering in its leaflet',
  },
  {
    kicker: '2.2', title: 'Membrane proteins', sub: 'how proteins sit in a bilayer',
    body: `
      <p class="lede">Lipids make the barrier; proteins do the work: transport, signaling, anchoring. By mass a plasma membrane is roughly half protein.</p>
      <p><b>Integral</b> (transmembrane) proteins cross the bilayer. Their membrane-spanning parts must hide their polar backbone from the oily core, which they do in one of two ways. An <b>α helix</b> hydrogen-bonds its own backbone; each residue adds ${M.HELIX.rise} nm along the axis, so to span a ${M.HELIX.core} nm hydrophobic core it needs</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>mostly hydrophobic ones. Proteins may cross once (single-pass, like many receptors) or many times (multipass: the seven helices of a G-protein-coupled receptor). A <b>β-barrel</b> rolls β strands into a cylinder, as in the porins of bacterial and mitochondrial outer membranes.</p>
      <p>A <b>hydropathy plot</b> finds the helices from the sequence alone: average each residue’s hydrophobicity over a window of about ${M.HYD.window} residues and look for stretches above a threshold (about ${M.HYD.threshold} on the Kyte–Doolittle scale). The protein in the figure, a made-up example, has one, so it is probably single-pass.</p>
      <p><b>Peripheral</b> proteins bind to the surface or to other proteins and come off with a salt wash; <b>lipid-anchored</b> proteins hang from a fatty acid or a GPI anchor. Integral proteins need detergents, which take the lipids’ place round the hydrophobic stretch. The outer face of the plasma membrane is coated with sugars on proteins and lipids, the glycocalyx.</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: 'Four ways to sit in a membrane',
  },
  {
    kicker: '2.3', title: 'Ion gradients', sub: 'the Na⁺/K⁺ pump',
    body: `
      <p class="lede">Inside and outside a cell are different solutions. Typical mammalian concentrations:</p>
      <table class="data">
        <tr><th>ion</th><th>outside</th><th>inside</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>The sodium and potassium gradients are made by the <b>Na⁺/K⁺ pump</b> (Na⁺/K⁺-ATPase), a <b>P-type pump</b>: it phosphorylates itself with ATP, and the phosphate switches which side its binding sites face. Each cycle:</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>Three charges go out for every two that come in, so the pump makes a small current itself: it is <b>electrogenic</b>, with ${M.NET_CHARGE} positive charge leaving per cycle. It uses ${M.PUMP.share} of a typical animal cell’s ATP, and more in nerve cells. Ouabain and digoxin block it.</p>
      <p>The gradients are stored energy. Na⁺ rushing back in drives <b>coupled transporters</b>: the Na⁺–glucose symporter of the gut lining carries glucose up its own gradient, and the Na⁺–Ca²⁺ exchanger pushes Ca²⁺ out. Calcium is kept 10,000 times lower inside by its own pumps, so that a small Ca²⁺ influx can serve as a signal.</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: 'The Na⁺/K⁺ pump at work',
  },
  {
    kicker: '2.4', title: 'The Nernst potential', sub: 'when a gradient and a voltage balance',
    body: `
      <p class="lede">Suppose a membrane is permeable to K⁺ alone. K⁺ leaks out down its gradient, carrying positive charge, and the inside goes negative until the voltage pulls K⁺ back as hard as the gradient pushes it out.</p>
      <p>That balance is the ion’s <b>equilibrium potential</b>, given by the Nernst equation (inside relative to outside):</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>For the concentrations of 2.3:</p>
      <table class="data">
        <tr><th>ion</th><th><i>z</i></th><th>out/in</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>It takes very few ions to set up the voltage. The membrane is a capacitor of about ${M.CAP * 1e6} µF/cm²; for a cell 20 µm across at −70 mV, the charge separated is about ${f(M.IONS_MOVED / 1e6)} million ions, against roughly ${f(M.K_HELD / 1e11)} × 10<sup>11</sup> K⁺ inside: about ${f(M.IONS_MOVED / M.K_HELD * 1e5)} in every 100,000. The concentrations do not measurably change.</p>
      <p>In the figure the outside K⁺ concentration falls from equal to a hundredth of the inside’s: each tenfold step moves <i>E</i><sub>K</sub> by ${f(M.SLOPE)} mV.</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: 'E_K against the K⁺ ratio',
  },
  {
    kicker: '2.5', title: 'The resting potential', sub: 'the Goldman equation',
    body: `
      <p class="lede">A real membrane leaks more than one ion, so its voltage settles between their equilibrium potentials, closest to the one it is most permeable to.</p>
      <p>The <b>Goldman–Hodgkin–Katz equation</b> weights each ion by its permeability <i>P</i> (anions with inside and outside swapped):</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>At rest, K⁺ leak channels dominate: <i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}. With the concentrations of 2.3,</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>close to <i>E</i><sub>K</sub> (${f(M.EK, 0)} mV) but pulled up by the Na⁺ leak. The figure sweeps <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub> from a hundredth to a hundred: the voltage climbs from near <i>E</i><sub>K</sub> to near <i>E</i><sub>Na</sub>. That is what an action potential is: voltage-gated Na⁺ channels open, <i>P</i><sub>Na</sub> jumps to about 20 times <i>P</i><sub>K</sub>, and the membrane swings to about ${f(M.VPEAK, 0)} mV before K⁺ channels bring it back.</p>
      <p>The pump does not make the resting potential directly (its electrogenic share is a few millivolts). It keeps the gradients that the leak channels turn into a voltage.</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: 'Voltage against permeability',
  },
  {
    kicker: '2.6', title: 'Ion channels', sub: 'gated pores, one at a time',
    body: `
      <p class="lede">A channel is a water-filled pore that lets one kind of ion through, fast, when it is open. Channels open and shut at random, but the odds are set by their <b>gate</b>.</p>
      <table class="data">
        <tr><th>gated by</th><th>example</th></tr>
        <tr><td>voltage</td><td>the Na⁺ and K⁺ channels of the action potential</td></tr>
        <tr><td>a ligand</td><td>the acetylcholine receptor of muscle</td></tr>
        <tr><td>stretch</td><td>the channels of the ear’s hair cells, of touch (Piezo)</td></tr>
      </table>
      <p>The K⁺ channel’s <b>selectivity filter</b> is a ring of backbone carbonyl oxygens spaced to stand in for the water K⁺ loses on entry. Na⁺, smaller, fits them badly and stays out, so the channel passes K⁺ about 10,000 times better than Na⁺ (Roderick MacKinnon, 2003 Nobel Prize in Chemistry).</p>
      <p><b>Patch clamp</b> (Erwin Neher and Bert Sakmann, 1991 Nobel Prize) seals a glass pipette on a patch of membrane holding a single channel and records its current: steps between zero and a fixed size. The size follows Ohm’s law with the driving force <i>V</i> − <i>E</i>. A K⁺ channel of conductance ${M.CH.g * 1e12} pS held at ${M.CH.V * 1000} mV:</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>which is about ${f(M.PER_S / 1e6)} million K⁺ ions a second (<i>i</i>/<i>e</i>). In the hypothetical record of the figure the channel is open ${f(M.P_OPEN * 100, 0)}% of the time; a cell’s current is thousands of such channels added up.</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: 'One channel, one current',
  },
];

export const PLATES = {
  bilayer: { text: 'Heads face the water on both sides; tails meet in the middle. Lipids jiggle and swap places within each leaflet.', facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', 'rare without a flippase']] },
  wanderer: { text: 'A red phospholipid diffusing in the outer leaflet, and a blue one in the inner leaflet. Neither changes leaflet.', facts: () => [['D', `${M.BI.D} µm²/s`], ['in 1 s', `≈ ${M.RMS_1S} µm`], ['across 20 µm', `≈ ${M.CELL_CROSS} s`]] },
  single: { text: 'One α helix of mostly hydrophobic residues crosses the bilayer once.', facts: () => [['residues to span', `≈ ${M.RESIDUES}`], ['rise per residue', `${M.HELIX.rise} nm`]] },
  multi: { text: 'Seven helices in a bundle, like a G-protein-coupled receptor; loops join them on alternate faces.', facts: () => [['crossings', '7']] },
  betabarrel: { text: 'β strands hydrogen-bond side by side and roll into a barrel; outward-facing residues are hydrophobic.', facts: () => [['found in', 'porins of outer membranes']] },
  periph: { text: 'Held to the cytosolic face by other proteins or lipid head groups; a salt wash releases it.', facts: () => [['crosses the bilayer', 'no']] },
  hydropathy: { text: 'The hydropathy averaged over a sliding window; the stretch above the threshold is a likely membrane-spanning helix. The protein is hypothetical.', facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: 'One cycle: 3 Na⁺ bind inside, ATP phosphorylates the pump, it turns outward and releases them, 2 K⁺ bind, the phosphate leaves, and it turns back.', facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ['net charge out per cycle', `+${M.NET_CHARGE}`]] },
  gradients: { text: 'The result: Na⁺ (red) concentrated outside, K⁺ (blue) inside.', facts: () => [['Na⁺', `${M.IONS['Na⁺'].out} out, ${M.IONS['Na⁺'].in} in (mM)`], ['K⁺', `${M.IONS['K⁺'].out} out, ${M.IONS['K⁺'].in} in (mM)`]] },
  nernstLine: { text: 'The voltage that exactly balances a K⁺ gradient: 61.5 mV for each tenfold ratio at body temperature.', facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: 'A membrane that passes only K⁺, with K⁺ at 140 mM inside and less outside.', facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', '140 mM']] },
  equilibria: { text: 'The potentials at which K⁺ and Na⁺ would each be at equilibrium.', facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: 'The Goldman voltage as P_Na/P_K changes: near E_K when K⁺ dominates, near E_Na when Na⁺ does.', facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ['at rest', `${f(M.VREST)} mV`]]; } },
  channel: { text: 'Four subunits round a central pore; the gate below opens and shuts at random.', facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: 'The current through the one channel as time runs: about 1 pA while open, zero while shut.', facts: () => [['open current', `${f(M.I1 * 1e12, 2)} pA`], ['ions per second', `${f(M.PER_S / 1e6)} million`], ['open', `${f(M.P_OPEN * 100, 0)}% of the time`]] },
};
