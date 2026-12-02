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
  { key: 'dendrites', name: "Dendrit", does: "menerima sinyal dari neuron lain" },
  { key: 'soma', name: "Badan sel (soma)", does: "menyimpan nukleus; menjumlahkan sinyal yang masuk" },
  { key: 'hillock', name: "Bukit akson", does: "tempat potensial aksi dimulai, jika ambang tercapai" },
  { key: 'axon', name: "Akson", does: "membawa potensial aksi menjauh dari badan sel" },
  { key: 'myelin', name: "Selubung mielin", does: "isolasi dari sel glia; sinyal melompat dari nodus ke nodus" },
  { key: 'terminals', name: "Terminal akson", does: "melepaskan neurotransmiter di sinaps" },
];
export const GLIA = [
  ["Astrosit", 'CNS', "menopang neuron; membantu membentuk sawar darah-otak"],
  ["Oligodendrosit", 'CNS', "masing-masing memielinisasi beberapa akson"],
  ["Mikroglia", 'CNS', "sel imun otak: menelan sisa sel dan mikroba"],
  ["Sel ependim", 'CNS', "melapisi ventrikel; membuat cairan serebrospinal"],
  ["Sel Schwann", 'PNS', "masing-masing memielinisasi satu ruas dari satu akson"],
  ["Sel satelit", 'PNS', "menopang badan sel di dalam ganglion"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "istirahat: pompa Na⁺/K⁺ menjaga bagian dalam tetap negatif" : t < T.cross ? "rangsangan mendepolarisasi membran menuju ambang"
  : t < T.peak ? "depolarisasi: kanal Na⁺ bergerbang tegangan terbuka, Na⁺ mengalir masuk" : t < T.low ? "repolarisasi: kanal Na⁺ menutup, kanal K⁺ terbuka, K⁺ mengalir keluar"
  : t < T.rest ? "hiperpolarisasi: kanal K⁺ lambat menutup; periode refraktori" : "kembali istirahat";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "potensial aksi mencapai terminal akson" : u < 0.3 ? "kanal Ca²⁺ bergerbang tegangan terbuka; Ca²⁺ masuk"
  : u < 0.45 ? "vesikel melebur dan melepaskan neurotransmiter (eksositosis)" : u < 0.7 ? "neurotransmiter menyeberangi celah dan berikatan dengan reseptor: kanal ion terbuka"
  : "neurotransmiter dipecah atau diserap kembali; sinyal berakhir";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "Lobus frontal", does: "perencanaan, penilaian, gerakan sadar (korteks motorik primer), bicara (area Broca)" },
  { key: 'parietal', name: "Lobus parietal", does: "sentuhan, suhu, dan posisi tubuh (korteks somatosensorik primer)" },
  { key: 'temporal', name: "Lobus temporal", does: "pendengaran, penciuman, ingatan; memahami bahasa (area Wernicke)" },
  { key: 'occipital', name: "Lobus oksipital", does: 'vision' },
  { key: 'cerebellum', name: "Otak kecil (serebelum)", does: "koordinasi, keseimbangan, pengaturan waktu gerakan" },
  { key: 'thalamus', name: "Talamus", does: "meneruskan sinyal sensorik ke korteks (diensefalon)" },
  { key: 'hypothalamus', name: "Hipotalamus", does: "suhu, rasa lapar, rasa haus; mengendalikan hipofisis (diensefalon)" },
  { key: 'midbrain', name: "Otak tengah", does: "refleks penglihatan dan pendengaran (batang otak)" },
  { key: 'pons', name: "Pons", does: "meneruskan sinyal antara serebrum dan serebelum; membantu mengatur ritme napas (batang otak)" },
  { key: 'medulla', name: "Medula oblongata", does: "denyut jantung, tekanan darah, pernapasan (batang otak)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["Reseptor", "Neuron sensorik", "Pusat integrasi (sumsum tulang belakang)", "Neuron motorik", "Efektor (otot)"];
export const ARC_SAY = ["reseptor regang mendeteksi ketukan", "sinyal bergerak masuk menuju sumsum tulang belakang", "di sumsum: sinaps pada neuron motorik", "sinyal bergerak keluar menuju otot", "kuadriseps berkontraksi: kaki menendang"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "Simpatis", "Parasimpatis"],
  ["meninggalkan SSP dari", "sumsum tulang belakang bagian toraks dan lumbar", "batang otak dan sumsum tulang belakang bagian sakral"],
  ['ganglia', "dekat sumsum tulang belakang (rantai)", "di dalam atau dekat organ target"],
  ["serabut praganglion", "pendek; melepaskan asetilkolin", "panjang; melepaskan asetilkolin"],
  ["serabut pascaganglion", "panjang; melepaskan norepinefrin (umumnya)", "pendek; melepaskan asetilkolin"],
  ["denyut jantung", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "mempercepat"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["Kornea", "bagian depan yang bening; membelokkan sebagian besar cahaya"], ["Iris dan pupil", "otot iris mengatur ukuran pupil"], ["Lensa", "menyetel fokus dengan mengubah bentuk"],
  ["Retina", "sel batang (cahaya redup) dan sel kerucut (warna, detail); fovea hanya berisi sel kerucut"], ["Saraf optik", "membawa sinyal ke otak; tempat keluarnya dari mata membentuk bintik buta"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["Penglihatan", "mata: sel batang dan sel kerucut di retina", 'light'], ["Pendengaran", "koklea: sel rambut", "gelombang bunyi"], ["Kesetimbangan", "vestibulum dan kanalis semisirkularis: sel rambut", "posisi dan rotasi kepala"],
  ["Pengecapan", "kuncup pengecap: sel pengecap", "zat kimia dalam makanan"], ["Penciuman", "epitel olfaktorius: neuron olfaktorius", "zat kimia di udara"]];
