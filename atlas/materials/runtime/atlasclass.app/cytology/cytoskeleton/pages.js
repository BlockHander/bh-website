// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The cytoskeleton', sub: 'filaments, dynamic instability and motors',
    body: `
      <p class="lede">A cell has a skeleton, but not a fixed one. Three kinds of protein filament are built and taken apart continually, letting the cell hold its shape, change it, crawl, divide, and carry things from place to place.</p>
      <p>Two of them, actin filaments and microtubules, are polar and dynamic, and motor proteins walk along them. The third, intermediate filaments, are ropes that take strain. This chapter builds each from its subunits, then puts the motors on them.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: 'Three filaments, to scale',
  },
  {
    kicker: '5.1', title: 'Three filaments', sub: 'actin, intermediate filaments, microtubules',
    body: `
      <p class="lede">Each filament is a polymer of one kind of protein subunit, held by many weak bonds, so subunits can be added and lost at the ends without breaking the filament in the middle.</p>
      <table class="data">
        <tr><th>filament</th><th>width</th><th>subunit</th><th>polar</th><th>motors</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p><b>Actin filaments</b> are two strands of globular actin twisted round each other, ${M.ACTIN_RISE} nm per subunit along the filament: about ${big(M.ACTIN_PER_UM)} subunits in a micrometer. They form the cortex under the plasma membrane, microvilli, the leading edge of a crawling cell, and the contractile ring that divides it.</p>
      <p><b>Microtubules</b> are hollow tubes of ${M.MT.pf} protofilaments, each a line of αβ-tubulin dimers ${M.MT.dimer} nm long. A micrometer holds ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)} dimers. Every dimer points the same way, β-tubulin toward the <b>plus end</b>, so the tube is polar. They radiate from the centrosome, make the mitotic spindle, and are the tracks for long-distance transport.</p>
      <p><b>Intermediate filaments</b> are ropes of long coiled-coil proteins, staggered so that the rope has no polarity and no motors. They are the strongest: keratins in skin and hair, neurofilaments in axons, and the nuclear lamins under the nuclear envelope. Mutations in keratin 5 or 14 make the skin of epidermolysis bullosa simplex blister at a touch; mutations in lamin A cause progeria.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: 'Actin, an intermediate filament, a microtubule',
  },
  {
    kicker: '5.2', title: 'Actin assembly', sub: 'critical concentration and treadmilling',
    body: `
      <p class="lede">An end of a filament gains subunits at a rate proportional to the free monomer concentration <i>c</i>, and loses them at a constant rate. The difference is how fast it grows:</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p>Above the <b>critical concentration</b> <i>C</i><sub>c</sub> the end grows; below it, it shrinks. For ATP-actin (Pollard, 1986):</p>
      <table class="data">
        <tr><th>end</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>plus (barbed)</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>minus (pointed)</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>The two ends differ because a subunit hydrolyzes its ATP soon after it joins. Between the two critical concentrations the plus end grows while the minus end shrinks. At one concentration in between, the gain exactly matches the loss, and the filament keeps its length while its subunits flow through it: <b>treadmilling</b>.</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>where each end turns over ${f(M.FLUX, 2)} subunits a second. In cells, proteins steer this: profilin feeds monomers to plus ends, the Arp2/3 complex starts branches at 70°, formins build long unbranched cables, cofilin cuts old ADP filaments, and capping protein stops plus ends. At the front of a crawling cell, a branched network polymerizing against the membrane pushes it forward.</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: 'Each end’s rate, and treadmilling',
  },
  {
    kicker: '5.3', title: 'Dynamic instability', sub: 'microtubules that grow and collapse',
    body: `
      <p class="lede">A microtubule does not settle at a steady length. It grows steadily for a while, then suddenly shrinks fast, and may be rescued and grow again. Tim Mitchison and Marc Kirschner named this <b>dynamic instability</b> in 1984.</p>
      <p>The switch is GTP. Tubulin dimers join carrying GTP and hydrolyze it soon after. While growth outruns hydrolysis, the end keeps a <b>GTP cap</b> and stays straight. If the cap is lost, the GDP-tubulin beneath, which prefers to curl, peels outward and the microtubule falls apart: a <b>catastrophe</b>. Regaining a cap is a <b>rescue</b>.</p>
      <p>Typical rates in an interphase cell are of the order of ${M.DYN.grow} µm/min growing and ${M.DYN.shrink} µm/min shrinking (the figure’s record uses these, made up in detail). Growing at ${M.DYN.grow} µm/min adds</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>The randomness is the point: microtubules from a centrosome probe the cell in every direction and survive only where something stabilizes their ends, such as a kinetochore during mitosis. Several cancer drugs work by freezing or blocking this:</p>
      <table class="data">
        <tr><th>drug</th><th>action</th><th>use</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>Dividing cells are hit hardest, because a spindle that cannot change length cannot pull chromosomes apart.</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: 'One microtubule’s life',
  },
  {
    kicker: '5.4', title: 'Motor proteins', sub: 'kinesin, dynein and myosin',
    body: `
      <p class="lede">Motor proteins turn ATP into steps along a filament. Each binds its track, changes shape when it hydrolyzes ATP, and lets go, again and again, always in one direction.</p>
      <table class="data">
        <tr><th>motor</th><th>track</th><th>direction</th><th>job</th></tr>
        <tr><td>kinesins (most)</td><td>microtubules</td><td>to the plus end</td><td>out along axons; the spindle</td></tr>
        <tr><td>dyneins</td><td>microtubules</td><td>to the minus end</td><td>back to the cell body; cilia</td></tr>
        <tr><td>myosins</td><td>actin</td><td>(mostly) to the plus end</td><td>contraction; carrying vesicles</td></tr>
      </table>
      <p><b>Kinesin-1</b> walks hand over hand. Its two heads take turns: the rear head swings forward past the bound one, 16 nm, while the cargo advances ${M.KIN.step} nm, exactly one tubulin dimer, for each ATP. At about ${M.KIN.speed} µm/s that is</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>Motors matter most in long cells. The axon of a motor neuron in the leg can be ${M.AXON.length / 1000} m long, and nearly all its proteins are made in the cell body. Fast axonal transport by kinesin carries vesicles about ${M.AXON.fast} mm a day: ${f(M.FAST_DAYS)} days for the full length. Slow transport of cytoskeleton proteins, about ${M.AXON.slow} mm a day, takes about ${f(M.SLOW_YEARS)} years.</p>
      <p>A single kinesin can take about a hundred steps before it falls off, so one motor can carry a vesicle micrometers along a microtubule. Dynein, larger and less regular, often works in teams.</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: 'Kinesin walking to the plus end',
  },
  {
    kicker: '5.5', title: 'Cilia', sub: 'the 9 + 2 axoneme',
    body: `
      <p class="lede">Cilia and flagella are whips of microtubules. Their core, the <b>axoneme</b>, is the same in protists, sperm and the airway: ${M.CIL.doublets} doublet microtubules round a central pair, the “9 + 2” array.</p>
      <p>Each doublet carries rows of <b>axonemal dynein</b> arms that walk on the next doublet toward its minus end. If the doublets were free they would slide past each other; linked by nexin and anchored at the base, they cannot, so sliding becomes bending. Bends on alternating sides make the beat: a stiff power stroke and a curled recovery stroke.</p>
      <p>A cell lining the airway has about ${M.CILIA_PER_CELL} cilia beating about ${M.CIL.beat} times a second, in waves, sweeping a layer of mucus with its trapped dust and bacteria up to the throat.</p>
      <p>In <b>primary ciliary dyskinesia</b> (Kartagener syndrome) the dynein arms are defective. Patients have chronic sinus and lung infections, men are usually infertile because their sperm cannot swim, and about half have their organs on the mirror-image side (situs inversus), because cilia in the early embryo set which side is left.</p>
      <p>Almost every human cell also has a single <b>primary cilium</b> (9 + 0, no central pair, no motors) that does not beat but senses: it gathers receptors for signals such as Hedgehog, and in kidney tubules it senses flow. Defects in it cause polycystic kidney disease.</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: 'The axoneme and a beat',
  },
];

export const PLATES = {
  actin: { text: 'Two strands of actin subunits twisted round each other, plus (barbed) end to the right.', facts: () => [['width', '7 nm'], ['per µm', `≈ ${big(M.ACTIN_PER_UM)} subunits`]] },
  ifil: { text: 'Eight coiled-coil tetramers wound into a rope: no polarity, no motors, great tensile strength.', facts: () => [['width', '10 nm'], ['examples', 'keratins, vimentin, lamins']] },
  mt: { text: 'Thirteen protofilaments of αβ-tubulin (α grey, β white) round a hollow core, plus end to the right.', facts: () => [['width', '25 nm'], ['protofilaments', `${M.MT.pf}`], ['dimers per µm', big(M.MT_PER_UM)]] },
  plusEnd: { text: 'The barbed end’s growth rate against free ATP-actin: fast on and off, a low critical concentration.', facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ['Cc', `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: 'The pointed end: slower on, a higher critical concentration.', facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ['Cc', `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: 'At the treadmilling concentration a subunit (red, ATP-actin) joins the plus end each time one leaves the minus end: the filament keeps its length and moves.', facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: 'The centrosome: a pair of centrioles in a cloud of γ-tubulin ring complexes that start microtubules and hold their minus ends.', facts: () => [['nucleator', 'γ-tubulin ring complex']] },
  dynMT: { text: 'A microtubule growing with a GTP cap (red); without its cap, protofilaments curl away and it shrinks fast.', facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: 'Its length over one run: growth, a catastrophe, rapid shrinkage, a rescue, growth, and a final collapse.', facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: 'A microtubule track, the lines marking each 8 nm tubulin dimer.', facts: () => [['plus end', 'right']] },
  kinesin: { text: 'Kinesin-1: two heads joined by a coiled-coil stalk; each ATP moves the rear head 16 nm and the cargo 8 nm.', facts: s => [['steps taken', `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ['steps per second', `${M.STEPS_S}`]] },
  cargoVes: { text: 'A vesicle carried toward the plus end, as in fast axonal transport.', facts: () => [['fast transport', `${M.AXON.fast} mm/day`], ['down a 1 m axon', `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: 'Nine doublets (an A and a B tubule) round two central microtubules, inside the ciliary membrane.', facts: () => [['pattern', '9 + 2'], ['primary cilium', '9 + 0']] },
  dyneinArms: { text: 'Outer and inner dynein arms on each doublet walk on the next one; linked doublets bend instead of sliding.', facts: () => [['direction', 'to the minus end']] },
  beat: { text: 'A motile cilium: a straight power stroke, then a curled recovery stroke, moving mucus along.', facts: () => [['beats per second', `≈ ${M.CIL.beat}`], ['cilia per airway cell', `≈ ${M.CILIA_PER_CELL}`]] },
};
