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
  { key: 'dendrites', name: "Dendritas", does: "reciben señales de otras neuronas" },
  { key: 'soma', name: "Cuerpo celular (soma)", does: "contiene el núcleo; suma las señales que llegan" },
  { key: 'hillock', name: "Cono axónico", does: "donde empieza el potencial de acción, si se alcanza el umbral" },
  { key: 'axon', name: "Axón", does: "lleva el potencial de acción lejos del cuerpo celular" },
  { key: 'myelin', name: "Vaina de mielina", does: "aislante hecho por células gliales; la señal salta de nodo en nodo" },
  { key: 'terminals', name: "Terminales del axón", does: "liberan neurotransmisor en la sinapsis" },
];
export const GLIA = [
  ["Astrocitos", 'CNS', "sostienen a las neuronas; ayudan a formar la barrera hematoencefálica"],
  ["Oligodendrocitos", 'CNS', "cada uno forma la mielina de varios axones"],
  ["Microglía", 'CNS', "las células inmunitarias del encéfalo: engullen restos y microbios"],
  ["Células ependimarias", 'CNS', "recubren los ventrículos; producen el líquido cefalorraquídeo"],
  ["Células de Schwann", 'PNS', "cada una forma la mielina de un segmento de un axón"],
  ["Células satélite", 'PNS', "sostienen los cuerpos celulares en los ganglios"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "en reposo: la bomba Na⁺/K⁺ mantiene negativo el interior" : t < T.cross ? "un estímulo despolariza la membrana hacia el umbral"
  : t < T.peak ? "despolarización: se abren los canales de Na⁺ dependientes de voltaje y el Na⁺ entra de golpe" : t < T.low ? "repolarización: se cierran los canales de Na⁺, se abren los de K⁺ y el K⁺ sale"
  : t < T.rest ? "hiperpolarización: los canales de K⁺ tardan en cerrarse; periodo refractario" : "de nuevo en reposo";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "el potencial de acción llega al botón terminal del axón" : u < 0.3 ? "se abren los canales de Ca²⁺ dependientes de voltaje; entra Ca²⁺"
  : u < 0.45 ? "las vesículas se fusionan y liberan neurotransmisor (exocitosis)" : u < 0.7 ? "el neurotransmisor cruza la hendidura y se une a los receptores: se abren canales iónicos"
  : "el neurotransmisor se degrada o se recapta; la señal termina";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "Lóbulo frontal", does: "planeación, juicio, movimiento voluntario (corteza motora primaria), habla (área de Broca)" },
  { key: 'parietal', name: "Lóbulo parietal", does: "tacto, temperatura y posición del cuerpo (corteza somatosensorial primaria)" },
  { key: 'temporal', name: "Lóbulo temporal", does: "audición, olfato, memoria; comprensión del lenguaje (área de Wernicke)" },
  { key: 'occipital', name: "Lóbulo occipital", does: 'vision' },
  { key: 'cerebellum', name: "Cerebelo", does: "coordinación, equilibrio, sincronización del movimiento" },
  { key: 'thalamus', name: "Tálamo", does: "transmite las señales sensoriales a la corteza (diencéfalo)" },
  { key: 'hypothalamus', name: "Hipotálamo", does: "temperatura, hambre, sed; controla la hipófisis (diencéfalo)" },
  { key: 'midbrain', name: "Mesencéfalo", does: "reflejos visuales y auditivos (tronco encefálico)" },
  { key: 'pons', name: "Protuberancia (puente)", does: "conecta el cerebro con el cerebelo; ayuda a marcar el ritmo de la respiración (tronco encefálico)" },
  { key: 'medulla', name: "Bulbo raquídeo", does: "frecuencia cardiaca, presión arterial, respiración (tronco encefálico)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["Receptor", "Neurona sensitiva", "Centro integrador (médula espinal)", "Neurona motora", "Efector (músculo)"];
export const ARC_SAY = ["un receptor de estiramiento detecta el golpe", "la señal viaja hacia la médula espinal", "en la médula: una sinapsis con la neurona motora", "la señal viaja hacia afuera, al músculo", "el cuádriceps se contrae: la pierna patea"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "Simpático", "Parasimpático"],
  ["sale del SNC desde", "médula espinal torácica y lumbar", "tronco encefálico y médula espinal sacra"],
  ['ganglia', "cerca de la médula espinal (cadena)", "dentro o cerca del órgano blanco"],
  ["fibra preganglionar", "corta; libera acetilcolina", "larga; libera acetilcolina"],
  ["fibra posganglionar", "larga; libera norepinefrina (en su mayoría)", "corta; libera acetilcolina"],
  ["frecuencia cardiaca", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "se acelera"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["Córnea", "parte frontal transparente; hace la mayor parte de la desviación de la luz"], ["Iris y pupila", "el músculo del iris regula el tamaño de la pupila"], ["Lente", "afina el enfoque al cambiar de forma"],
  ["Retina", "bastones (luz tenue) y conos (color y detalle); la fóvea tiene solo conos"], ["Nervio óptico", "lleva las señales al encéfalo; al salir del ojo forma el punto ciego"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["La visión", "ojo: bastones y conos en la retina", 'light'], ["La audición", "cóclea: células ciliadas", "ondas sonoras"], ["Equilibrio", "vestíbulo y conductos semicirculares: células ciliadas", "posición y rotación de la cabeza"],
  ["Gusto", "papilas gustativas: células gustativas", "sustancias químicas de los alimentos"], ["Olfato", "epitelio olfatorio: neuronas olfatorias", "sustancias químicas del aire"]];
