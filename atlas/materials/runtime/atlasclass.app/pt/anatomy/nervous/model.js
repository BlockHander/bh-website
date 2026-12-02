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
  { key: 'dendrites', name: "Dendritos", does: "recebem sinais de outros neurônios" },
  { key: 'soma', name: "Corpo celular (soma)", does: "contém o núcleo; soma os sinais que chegam" },
  { key: 'hillock', name: "Cone axonal", does: "onde o potencial de ação começa, se o limiar for atingido" },
  { key: 'axon', name: "Axônio", does: "leva o potencial de ação para longe do corpo celular" },
  { key: 'myelin', name: "Bainha de mielina", does: "isolamento feito pelas células da glia; o sinal salta de nó em nó" },
  { key: 'terminals', name: "Terminais do axônio", does: "liberam neurotransmissor na sinapse" },
];
export const GLIA = [
  ["Astrócitos", 'CNS', "sustentam os neurônios; ajudam a formar a barreira hematoencefálica"],
  ["Oligodendrócitos", 'CNS', "cada um mieliniza vários axônios"],
  ["Micróglia", 'CNS', "as células imunes do encéfalo: englobam resíduos e micróbios"],
  ["Células ependimárias", 'CNS', "revestem os ventrículos; produzem o líquido cerebrospinal"],
  ["Células de Schwann", 'PNS', "cada uma mieliniza um segmento de um axônio"],
  ["Células satélites", 'PNS', "sustentam os corpos celulares nos gânglios"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "repouso: a bomba de Na⁺/K⁺ mantém o interior negativo" : t < T.cross ? "um estímulo despolariza a membrana em direção ao limiar"
  : t < T.peak ? "despolarização: os canais de Na⁺ dependentes de voltagem se abrem, e o Na⁺ entra com força" : t < T.low ? "repolarização: os canais de Na⁺ se fecham, os canais de K⁺ se abrem, e o K⁺ sai"
  : t < T.rest ? "hiperpolarização: os canais de K⁺ demoram a se fechar; período refratário" : "de volta ao repouso";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "o potencial de ação chega ao terminal do axônio" : u < 0.3 ? "os canais de Ca²⁺ dependentes de voltagem se abrem; o Ca²⁺ entra"
  : u < 0.45 ? "as vesículas se fundem e liberam o neurotransmissor (exocitose)" : u < 0.7 ? "o neurotransmissor atravessa a fenda e se liga aos receptores: canais iônicos se abrem"
  : "o neurotransmissor é degradado ou recaptado; o sinal termina";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "Lobo frontal", does: "planejamento, julgamento, movimento voluntário (córtex motor primário), fala (área de Broca)" },
  { key: 'parietal', name: "Lobo parietal", does: "tato, temperatura e posição do corpo (córtex somatossensorial primário)" },
  { key: 'temporal', name: "Lobo temporal", does: "audição, olfato, memória; compreensão da linguagem (área de Wernicke)" },
  { key: 'occipital', name: "Lobo occipital", does: 'vision' },
  { key: 'cerebellum', name: "Cerebelo", does: "coordenação, equilíbrio, sincronia do movimento" },
  { key: 'thalamus', name: "Tálamo", does: "transmite sinais sensoriais ao córtex (diencéfalo)" },
  { key: 'hypothalamus', name: "Hipotálamo", does: "temperatura, fome, sede; controla a hipófise (diencéfalo)" },
  { key: 'midbrain', name: "Mesencéfalo", does: "reflexos visuais e auditivos (tronco encefálico)" },
  { key: 'pons', name: "Ponte", does: "faz a ligação entre o cérebro e o cerebelo; ajuda a definir o ritmo da respiração (tronco encefálico)" },
  { key: 'medulla', name: "Bulbo", does: "frequência cardíaca, pressão arterial, respiração (tronco encefálico)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["Receptor", "Neurônio sensorial", "Centro integrador (medula espinal)", "Neurônio motor", "Efetor (músculo)"];
export const ARC_SAY = ["um receptor de estiramento detecta a batida", "o sinal viaja para dentro, em direção à medula espinal", "na medula: uma sinapse com o neurônio motor", "o sinal viaja para fora, até o músculo", "o quadríceps se contrai: a perna chuta"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "Simpático", "Parassimpático"],
  ["sai do SNC a partir da", "medula espinal torácica e lombar", "tronco encefálico e medula espinal sacral"],
  ['ganglia', "perto da medula espinal (cadeia)", "no órgão-alvo ou perto dele"],
  ["fibra pré-ganglionar", "curta; libera acetilcolina", "longa; libera acetilcolina"],
  ["fibra pós-ganglionar", "longa; libera noradrenalina (na maioria)", "curta; libera acetilcolina"],
  ["frequência cardíaca", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "acelera"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["Córnea", "parte frontal transparente; faz a maior parte da refração da luz"], ["Íris e pupila", "o músculo da íris define o tamanho da pupila"], ["Lente", "faz o ajuste fino do foco mudando de forma"],
  ["Retina", "bastonetes (pouca luz) e cones (cor, detalhe); a fóvea tem só cones"], ["Nervo óptico", "leva sinais ao encéfalo; ao sair do olho, forma o ponto cego"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["Visão", "olho: bastonetes e cones na retina", 'light'], ["Audição", "cóclea: células ciliadas", "ondas sonoras"], ["Equilíbrio", "vestíbulo e canais semicirculares: células ciliadas", "posição e rotação da cabeça"],
  ["Paladar", "papilas gustativas: células gustativas", "substâncias químicas dos alimentos"], ["Olfato", "epitélio olfatório: neurônios olfatórios", "substâncias químicas do ar"]];
