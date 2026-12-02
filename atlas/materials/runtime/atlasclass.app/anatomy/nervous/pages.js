// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'The nervous system and senses', sub: 'neurons, signals, the brain and spinal cord, reflexes, the autonomic system and the eye',
    body: `
      <p class="lede">The nervous system is the body’s fast control system. It senses changes, decides what they mean, and orders a response, often in a fraction of a second.</p>
      <p>It has two parts, which the figure colors:</p>
      <ul>
        <li>The <b>central nervous system (CNS)</b> (red): the brain and spinal cord. It integrates: it takes in information, compares it with what it already knows and decides what to do.</li>
        <li>The <b>peripheral nervous system (PNS)</b> (blue): every nerve outside the CNS, ${M.NERVES.cranial} pairs of cranial nerves from the brain and ${M.NERVES.spinal} pairs of spinal nerves from the cord.</li>
      </ul>
      <p>Signals in the PNS run two ways. <b>Afferent</b> (sensory) signals travel <i>in</i> to the CNS from receptors; <b>efferent</b> (motor) signals travel <i>out</i> from the CNS to effectors, muscles and glands. The efferent side divides again: the <b>somatic</b> nervous system controls skeletal muscle (voluntary), and the <b>autonomic</b> nervous system controls cardiac muscle, smooth muscle and glands (involuntary).</p>
      <p>The brain has about ${M.NEURONS} billion neurons. This chapter follows a signal from one of them to the whole system: how neurons fire and talk, how the brain and cord are organized, how a reflex works, the autonomic system, and the eye as an example of the special senses.</p>`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: 'Central and peripheral',
  },
  {
    kicker: '4.1', title: 'Neurons and glia', sub: 'the parts of a neuron; the support cells',
    body: `
      <p class="lede">Nervous tissue has two kinds of cell: <b>neurons</b>, which carry signals, and <b>glial cells</b> (neuroglia), which support, protect and insulate them.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>A signal always runs one way: into the dendrites and cell body, out along the axon to the terminals. Where myelin covers the axon, the signal jumps from one gap in the myelin (a <b>node of Ranvier</b>) to the next. This <b>saltatory conduction</b>, which the figure shows, is much faster than conduction along a bare axon.</p>
      ${tbl(['glial cell', 'where', 'does'], M.GLIA)}
      <p>Neurons are classed by job: <b>sensory neurons</b> carry signals in from receptors, <b>motor neurons</b> carry them out to effectors, and <b>interneurons</b>, entirely inside the CNS, connect the two. Mature neurons are long-lived but rarely divide, which is why damage to the brain and spinal cord heals so poorly; in <b>multiple sclerosis</b> the immune system destroys CNS myelin, slowing or blocking signals.</p>`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: 'The parts of a neuron',
  },
  {
    kicker: '4.2', title: 'The action potential', sub: 'resting potential, threshold, depolarization and repolarization',
    body: `
      <p class="lede">A neuron’s signal is electrical: a brief reversal of the voltage across its membrane, carried by ions flowing through channels.</p>
      <ul>
        <li><b>Resting membrane potential</b>: at rest the inside is about ${mv(M.AP.rest)} relative to the outside. The <b>sodium–potassium pump</b> keeps it there, using ATP to move ${M.PUMP.na} Na⁺ out for every ${M.PUMP.k} K⁺ in, so sodium is concentrated outside and potassium inside, and potassium leaks out through open channels.</li>
        <li><b>Threshold</b>: a stimulus depolarizes the membrane. If it reaches about ${mv(M.AP.thresh)} (blue), voltage-gated sodium channels open.</li>
        <li><b>Depolarization</b>: Na⁺ rushes in (red) and the inside swings to about ${mv(M.AP.peak)}.</li>
        <li><b>Repolarization</b>: sodium channels close and voltage-gated potassium channels open; K⁺ flows out (blue) and the voltage falls, overshooting into a brief <b>hyperpolarization</b> before the membrane returns to rest.</li>
      </ul>
      <p>The action potential is <b>all-or-none</b>: below threshold nothing happens; above it, the spike is always the same size. Stronger stimuli give more frequent spikes, not bigger ones. During the <b>refractory period</b> the membrane cannot fire again at once, which keeps the signal moving forward along the axon. The figure’s time axis is illustrative; a real spike takes a few milliseconds.</p>`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: 'An action potential',
  },
  {
    kicker: '4.2', title: 'The synapse', sub: 'calcium, neurotransmitter release, receptors',
    body: `
      <p class="lede">At most synapses the electrical signal cannot jump the gap between cells. It is turned into a chemical one and back again.</p>
      <ol>
        <li>The action potential reaches the <b>axon terminal</b>.</li>
        <li>Voltage-gated <b>calcium channels</b> open and Ca²⁺ flows in.</li>
        <li>Calcium makes <b>synaptic vesicles</b> fuse with the membrane and release <b>neurotransmitter</b> into the <b>synaptic cleft</b>.</li>
        <li>The neurotransmitter diffuses across and binds <b>receptors</b> on the postsynaptic cell, opening ion channels. Depending on the ions, the next cell is excited (moved toward threshold) or inhibited (moved away).</li>
        <li>The signal ends when the neurotransmitter is broken down by an enzyme (acetylcholinesterase breaks down acetylcholine) or taken back into the terminal (reuptake).</li>
      </ol>
      <p>One neuron may receive thousands of synapses. Whether it fires depends on the sum of all the excitatory and inhibitory inputs arriving at its axon hillock.</p>
      <p>Common neurotransmitters: <b>acetylcholine</b> (at skeletal muscle, and throughout the parasympathetic system), <b>norepinephrine</b> (most sympathetic targets), <b>glutamate</b> (the main excitatory one in the brain), <b>GABA</b> (the main inhibitory one), <b>dopamine</b> and <b>serotonin</b>. Many drugs act here, mimicking, blocking or prolonging a neurotransmitter.</p>`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: 'Across the synapse',
  },
  {
    kicker: '4.3', title: 'The brain and spinal cord', sub: 'cerebrum, diencephalon, brainstem, cerebellum; the cord',
    body: `
      <p class="lede">The brain is divided into regions that each lead certain jobs, though nearly everything uses several at once. The figure lights them one at a time, front of the brain to the left.</p>
      ${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
      <ul>
        <li>The <b>cerebrum</b>, the largest part, is two hemispheres joined by the corpus callosum. Its surface, the <b>cerebral cortex</b>, is gray matter (cell bodies) folded into ridges (gyri) and grooves (sulci); beneath is white matter (myelinated axons). Each hemisphere mostly senses and controls the opposite side of the body.</li>
        <li>The <b>diencephalon</b>, in the middle, is the thalamus and the hypothalamus.</li>
        <li>The <b>brainstem</b> (midbrain, pons, medulla) runs the vital functions; damage here is often fatal.</li>
        <li>The <b>cerebellum</b> compares the movement intended with the movement made and corrects it.</li>
      </ul>
      <p>The brain and cord are protected by bone, by three membranes (the <b>meninges</b>: dura mater, arachnoid, pia mater), by <b>cerebrospinal fluid</b>, which cushions them, and by the <b>blood–brain barrier</b>. The <b>spinal cord</b> carries sensory signals up and motor signals down, and runs reflexes on its own. In the cord the gray matter is inside, in a butterfly shape, with white matter around it.</p>`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: 'Regions of the brain',
  },
  {
    kicker: '4.4', title: 'The reflex arc', sub: 'receptor, sensory neuron, integration center, motor neuron, effector',
    body: `
      <p class="lede">A <b>reflex</b> is a fast, automatic, unlearned response to a stimulus. Many are handled by the spinal cord alone, before the brain even knows.</p>
      <p>Every reflex runs along the same five-part path, the <b>reflex arc</b>, and the figure runs the knee jerk (patellar reflex):</p>
      ${tbl(['', 'part', 'in the knee jerk'], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
      <p>The knee jerk is a <b>monosynaptic</b> reflex: the sensory neuron synapses directly on the motor neuron in the cord, so it is one of the fastest responses the body makes. Most reflexes are <b>polysynaptic</b>, with interneurons between: pulling a hand from a hot stove uses interneurons to contract the flexors and, at the same time, relax the opposing extensors.</p>
      <p>Doctors test reflexes because each one checks a whole circuit: the receptor, the nerves, a particular level of the spinal cord and the muscle. An absent or exaggerated reflex helps locate damage.</p>`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: 'The knee jerk',
  },
  {
    kicker: '4.5', title: 'The autonomic nervous system', sub: 'sympathetic and parasympathetic',
    body: `
      <p class="lede">The autonomic nervous system runs the organs without conscious control. Its two divisions mostly reach the same organs and push them in opposite directions.</p>
      ${tbl(M.ANS[0], M.ANS.slice(1))}
      <p>The <b>sympathetic</b> division (red) prepares the body for action, “fight or flight”: the heart speeds up and pumps harder, airways widen, blood shifts to the skeletal muscles, digestion slows, and the adrenal medulla releases epinephrine. The <b>parasympathetic</b> division (blue) restores and conserves, “rest and digest”: it slows the heart through the <b>vagus nerve</b> and speeds digestion.</p>
      <p>Unlike the somatic system, which reaches skeletal muscle with one neuron, autonomic paths use <b>two</b>: a preganglionic neuron from the CNS to a ganglion, and a postganglionic neuron from the ganglion to the organ. The figure alternates the two divisions at the heart, with illustrative rates.</p>`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: 'Two divisions, one heart',
  },
  {
    kicker: '4.6', title: 'The special senses: the eye', sub: 'focusing, the retina, and the other special senses',
    body: `
      <p class="lede">The special senses have their receptors gathered in special organs in the head. The eye is the best example of how a sense organ turns energy into nerve signals.</p>
      ${tbl(['part', 'does'], M.EYE_PARTS)}
      <p>Light is bent (refracted) by the cornea and then the lens to focus on the retina. The image is upside down and reversed; the brain makes sense of it. To focus on a <b>near</b> object the ciliary muscle contracts, the lens rounds up and bends light more: <b>accommodation</b>. For a <b>far</b> object the lens flattens. The figure moves an object near and far.</p>
      <p>Common focusing problems: in <b>myopia</b> (nearsightedness) the eye is too long and far objects focus in front of the retina; in <b>hyperopia</b> it is too short; with age the lens stiffens and near focus fails (<b>presbyopia</b>).</p>
      ${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: 'The eye focusing',
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [['lit now', M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [['lit now', region(s).name]] });
export const PLATES = {
  bodyN: { text: 'The body, see-through, to show the nervous system.', facts: () => [['cranial nerves', `${M.NERVES.cranial} pairs`], ['spinal nerves', `${M.NERVES.spinal} pairs`]] },
  cns: { text: 'The central nervous system: the brain and spinal cord.', facts: () => [['neurons in the brain', `about ${M.NEURONS} billion`]] },
  pns: { text: 'The peripheral nervous system: the nerves and ganglia outside the CNS.', facts: () => [['divisions', 'somatic and autonomic']] },
  signalsN: { text: 'Signals in the PNS: afferent ones (blue) in from the senses, efferent ones (red) out to muscles and glands.', facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: 'The action potential jumping from node to node along a myelinated axon: saltatory conduction.', facts: () => [['faster than', 'conduction along an unmyelinated axon']] },
  trace: { text: 'The membrane potential at one spot on the axon as an action potential passes (illustrative timing).', facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: 'Threshold: the voltage at which voltage-gated sodium channels open and a spike is certain.', facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: 'A patch of membrane with a voltage-gated Na⁺ channel and a K⁺ channel.', facts: () => [['pump', `${M.PUMP.na} Na⁺ out, ${M.PUMP.k} K⁺ in, per ATP`]] },
  ionsAP: { text: 'Na⁺ flows in during depolarization; K⁺ flows out during repolarization.', facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: 'The presynaptic axon terminal.', facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: 'The postsynaptic cell: another neuron, a muscle fiber or a gland cell.', facts: () => [['response', 'excited or inhibited']] },
  receptors: { text: 'Receptors: ligand-gated ion channels that open when the neurotransmitter binds.', facts: () => [['specific', 'each binds one neurotransmitter']] },
  nt: { text: 'Neurotransmitter molecules crossing the cleft.', facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: 'Calcium ions entering the terminal: the trigger for release.', facts: () => [['through', 'voltage-gated Ca²⁺ channels']] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: 'The spinal cord leaves the skull through the foramen magnum.', facts: () => [['spinal nerves', `${M.NERVES.spinal} pairs`]] },
  legR: { text: 'The leg, tapped below the kneecap.', facts: () => [['reflex', 'patellar (knee jerk)']] },
  quad: { text: 'The quadriceps: stretched by the tap, it contracts in response.', facts: () => [['role', 'effector']] },
  cordR: { text: 'The spinal cord in cross section: gray matter inside, white matter outside.', facts: () => [['knee jerk', 'one synapse (monosynaptic)']] },
  sensory: { text: 'The sensory neuron: its cell body sits in the dorsal root ganglion beside the cord.', facts: () => [['enters the cord', 'by the dorsal root']] },
  motor: { text: 'The motor neuron: its cell body is in the cord’s gray matter.', facts: () => [['leaves the cord', 'by the ventral root']] },
  tap: { text: 'The tap stretches the patellar tendon and the quadriceps.', facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: 'Where autonomic paths start: the brainstem and sacral cord (parasympathetic), the thoracic and lumbar cord (sympathetic).', facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: 'The heart, driven up by sympathetic and down by parasympathetic signals (illustrative rates).', facts: s => [['now', M.cycle(s, 'ans', 2).k ? 'parasympathetic: slower' : 'sympathetic: faster']] },
  symp: { text: 'A sympathetic path: short preganglionic fiber to a chain ganglion beside the cord, long postganglionic fiber to the heart.', facts: () => [['postganglionic releases', 'norepinephrine']] },
  para: { text: 'A parasympathetic path: long preganglionic fiber in the vagus nerve to a ganglion at the heart, short postganglionic fiber.', facts: () => [['both fibers release', 'acetylcholine']] },
  eyeball: { text: 'The eye in horizontal section.', facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: 'The retina, with the optic nerve leaving it.', facts: () => [['rods', 'dim light, no color'], ['cones', 'color and detail']] },
  lens: { text: 'The lens changes shape to focus: rounder for near, flatter for far.', facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? 'near: rounded' : 'far: flattened']] },
  objectE: { text: 'An object moving nearer and farther.', facts: () => [['image on the retina', 'upside down']] },
  rays: { text: 'Light rays from the top of the object, bent by the lens to meet on the retina below the center.', facts: () => [['image', 'inverted']] },
};
