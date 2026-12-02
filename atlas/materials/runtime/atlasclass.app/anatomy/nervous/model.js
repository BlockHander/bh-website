// The nervous system and senses: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 12–17): resting potential −70 mV, threshold −55 mV, peak +30 mV (12.4);
// the sodium–potassium pump's 3 Na⁺ out for 2 K⁺ in; 12 pairs of cranial and 31 pairs of spinal nerves; about 86
// billion neurons in the brain (Azevedo et al., 2009). The action-potential trace's timing is an illustration of the
// textbook shape, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { divisions: 8, neuron: 20, ap: 10, synapse: 8, brain: 30, reflex: 6, ans: 12, eye: 12 };
export const STILL = { divisions: 3, neuron: 9, ap: 3.6, synapse: 3.6, brain: 1, reflex: 2.6, ans: 3, eye: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the divisions ----------
export const NERVES = { cranial: 12, spinal: 31 };       // pairs
export const NEURONS = 86;                                // billion, in the brain

// ---------- the neuron's parts, lit in turn ----------
export const PARTS = [
  { key: 'dendrites', name: 'Dendrites', does: 'receive signals from other neurons' },
  { key: 'soma', name: 'Cell body (soma)', does: 'holds the nucleus; sums the incoming signals' },
  { key: 'hillock', name: 'Axon hillock', does: 'where the action potential starts, if threshold is reached' },
  { key: 'axon', name: 'Axon', does: 'carries the action potential away from the cell body' },
  { key: 'myelin', name: 'Myelin sheath', does: 'insulation from glial cells; the signal jumps node to node' },
  { key: 'terminals', name: 'Axon terminals', does: 'release neurotransmitter at the synapse' },
];
export const GLIA = [
  ['Astrocytes', 'CNS', 'support neurons; help form the blood–brain barrier'],
  ['Oligodendrocytes', 'CNS', 'myelinate several axons each'],
  ['Microglia', 'CNS', 'the brain’s immune cells: engulf debris and microbes'],
  ['Ependymal cells', 'CNS', 'line the ventricles; make cerebrospinal fluid'],
  ['Schwann cells', 'PNS', 'myelinate one segment of one axon each'],
  ['Satellite cells', 'PNS', 'support the cell bodies in ganglia'],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? 'resting: Na⁺/K⁺ pump keeps the inside negative' : t < T.cross ? 'a stimulus depolarizes the membrane toward threshold'
  : t < T.peak ? 'depolarization: voltage-gated Na⁺ channels open, Na⁺ rushes in' : t < T.low ? 'repolarization: Na⁺ channels close, K⁺ channels open, K⁺ flows out'
  : t < T.rest ? 'hyperpolarization: K⁺ channels slow to close; refractory period' : 'resting again';
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? 'the action potential reaches the axon terminal' : u < 0.3 ? 'voltage-gated Ca²⁺ channels open; Ca²⁺ enters'
  : u < 0.45 ? 'vesicles fuse and release neurotransmitter (exocytosis)' : u < 0.7 ? 'neurotransmitter crosses the cleft and binds receptors: ion channels open'
  : 'neurotransmitter is broken down or taken back up; the signal ends';
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: 'Frontal lobe', does: 'planning, judgment, voluntary movement (primary motor cortex), speech (Broca’s area)' },
  { key: 'parietal', name: 'Parietal lobe', does: 'touch, temperature and body position (primary somatosensory cortex)' },
  { key: 'temporal', name: 'Temporal lobe', does: 'hearing, smell, memory; understanding language (Wernicke’s area)' },
  { key: 'occipital', name: 'Occipital lobe', does: 'vision' },
  { key: 'cerebellum', name: 'Cerebellum', does: 'coordination, balance, timing of movement' },
  { key: 'thalamus', name: 'Thalamus', does: 'relays sensory signals to the cortex (diencephalon)' },
  { key: 'hypothalamus', name: 'Hypothalamus', does: 'temperature, hunger, thirst; controls the pituitary (diencephalon)' },
  { key: 'midbrain', name: 'Midbrain', does: 'visual and auditory reflexes (brainstem)' },
  { key: 'pons', name: 'Pons', does: 'relays between cerebrum and cerebellum; helps set breathing rhythm (brainstem)' },
  { key: 'medulla', name: 'Medulla oblongata', does: 'heart rate, blood pressure, breathing (brainstem)' },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ['Receptor', 'Sensory neuron', 'Integration center (spinal cord)', 'Motor neuron', 'Effector (muscle)'];
export const ARC_SAY = ['a stretch receptor detects the tap', 'the signal travels in toward the spinal cord', 'in the cord: a synapse onto the motor neuron', 'the signal travels out to the muscle', 'the quadriceps contracts: the leg kicks'];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', 'Sympathetic', 'Parasympathetic'],
  ['leaves the CNS from', 'thoracic and lumbar spinal cord', 'brainstem and sacral spinal cord'],
  ['ganglia', 'close to the spinal cord (chain)', 'in or near the target organ'],
  ['preganglionic fiber', 'short; releases acetylcholine', 'long; releases acetylcholine'],
  ['postganglionic fiber', 'long; releases norepinephrine (mostly)', 'short; releases acetylcholine'],
  ['heart rate', 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', 'speeds up'],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ['Cornea', 'clear front; does most of the bending of light'], ['Iris and pupil', 'the iris muscle sets the pupil’s size'], ['Lens', 'fine-tunes focus by changing shape'],
  ['Retina', 'rods (dim light) and cones (color, detail); the fovea is all cones'], ['Optic nerve', 'carries signals to the brain; leaving the eye it makes the blind spot'],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [['Vision', 'eye: rods and cones in the retina', 'light'], ['Hearing', 'cochlea: hair cells', 'sound waves'], ['Equilibrium', 'vestibule and semicircular canals: hair cells', 'head position and rotation'],
  ['Taste', 'taste buds: gustatory cells', 'chemicals in food'], ['Smell', 'olfactory epithelium: olfactory neurons', 'chemicals in air']];
