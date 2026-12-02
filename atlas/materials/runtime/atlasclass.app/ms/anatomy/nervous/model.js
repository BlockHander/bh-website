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
  { key: 'dendrites', name: "Dendrit", does: "menerima isyarat daripada neuron lain" },
  { key: 'soma', name: "Badan sel (soma)", does: "mengandungi nukleus; menjumlahkan isyarat yang masuk" },
  { key: 'hillock', name: "Bukit akson", does: "tempat potensial tindakan bermula, jika ambang dicapai" },
  { key: 'axon', name: "Akson", does: "membawa potensi tindakan menjauhi badan sel" },
  { key: 'myelin', name: "Sarung mielin", does: "penebat daripada sel glia; isyarat melompat dari nodus ke nodus" },
  { key: 'terminals', name: "Terminal akson", does: "melepaskan neurotransmiter di sinaps" },
];
export const GLIA = [
  ["Astrosit", 'CNS', "menyokong neuron; membantu membentuk sawar darah–otak"],
  ["Oligodendrosit", 'CNS', "memielinkan beberapa akson setiap satu"],
  ["Mikroglia", 'CNS', "sel imun otak: menelan sisa dan mikrob"],
  ["Sel ependima", 'CNS', "melapik ventrikel; menghasilkan bendalir serebrospina"],
  ["Sel Schwann", 'PNS', "memielinkan satu segmen bagi satu akson setiap satu"],
  ["Sel satelit", 'PNS', "menyokong badan sel dalam ganglion"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "rehat: pam Na⁺/K⁺ mengekalkan bahagian dalam bercas negatif" : t < T.cross ? "rangsangan mendepolarisasikan membran ke arah ambang"
  : t < T.peak ? "depolarisasi: saluran Na⁺ berpintu voltan terbuka, Na⁺ meluru masuk" : t < T.low ? "repolarisasi: saluran Na⁺ tertutup, saluran K⁺ terbuka, K⁺ mengalir keluar"
  : t < T.rest ? "hiperpolarisasi: saluran K⁺ lambat menutup; tempoh refraktori" : "kembali rehat";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "potensial tindakan sampai ke terminal akson" : u < 0.3 ? "saluran Ca²⁺ berpintu voltan terbuka; Ca²⁺ masuk"
  : u < 0.45 ? "vesikel bercantum dan melepaskan neurotransmiter (eksositosis)" : u < 0.7 ? "neurotransmiter merentasi celah dan mengikat reseptor: saluran ion terbuka"
  : "neurotransmiter dipecahkan atau diambil semula; isyarat tamat";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "Lobus frontal", does: "perancangan, pertimbangan, gerakan sedar (korteks motor primer), pertuturan (kawasan Broca)" },
  { key: 'parietal', name: "Lobus parietal", does: "sentuhan, suhu dan kedudukan badan (korteks somatosensori primer)" },
  { key: 'temporal', name: "Lobus temporal", does: "pendengaran, bau, ingatan; memahami bahasa (kawasan Wernicke)" },
  { key: 'occipital', name: "Lobus oksipital", does: 'vision' },
  { key: 'cerebellum', name: "Serebelum", does: "koordinasi, keseimbangan, pemasaan gerakan" },
  { key: 'thalamus', name: "Talamus", does: "menyampaikan isyarat deria ke korteks (diensefalon)" },
  { key: 'hypothalamus', name: "Hipotalamus", does: "suhu, lapar, dahaga; mengawal pituitari (diensefalon)" },
  { key: 'midbrain', name: "Otak tengah", does: "refleks penglihatan dan pendengaran (batang otak)" },
  { key: 'pons', name: "Pons", does: "menyampaikan antara serebrum dan serebelum; membantu menetapkan irama pernafasan (batang otak)" },
  { key: 'medulla', name: "Medula oblongata", does: "kadar denyutan jantung, tekanan darah, pernafasan (batang otak)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["Reseptor", "Neuron deria", "Pusat integrasi (saraf tunjang)", "Neuron motor", "Efektor (otot)"];
export const ARC_SAY = ["reseptor regangan mengesan ketukan", "isyarat bergerak masuk ke arah saraf tunjang", "dalam saraf tunjang: sinaps ke atas neuron motor", "isyarat bergerak keluar ke otot", "kuadrisep mengecut: kaki menendang"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "Simpatetik", "Parasimpatetik"],
  ["keluar daripada SSP dari", "saraf tunjang torasik dan lumbar", "batang otak dan saraf tunjang sakral"],
  ['ganglia', "dekat dengan saraf tunjang (rantai)", "dalam atau berhampiran organ sasaran"],
  ["gentian praganglion", "pendek; membebaskan asetilkolina", "panjang; membebaskan asetilkolina"],
  ["gentian pascaganglion", "panjang; membebaskan norepinefrina (kebanyakannya)", "pendek; membebaskan asetilkolina"],
  ["kadar denyutan jantung", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "melaju"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["Kornea", "bahagian depan yang jernih; membengkokkan kebanyakan cahaya"], ["Iris dan anak mata", "otot iris menetapkan saiz anak mata"], ["Kanta", "melaraskan fokus dengan mengubah bentuk"],
  ["Retina", "rod (cahaya malap) dan kon (warna, perincian); fovea terdiri daripada kon sahaja"], ["Saraf optik", "membawa isyarat ke otak; apabila keluar dari mata ia membentuk titik buta"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["Penglihatan", "mata: rod dan kon dalam retina", 'light'], ["Pendengaran", "koklea: sel rerambut", "gelombang bunyi"], ["Keseimbangan", "vestibul dan saluran separuh bulat: sel rerambut", "kedudukan dan putaran kepala"],
  ["Rasa", "tunas rasa: sel gustatori", "bahan kimia dalam makanan"], ["Bau", "epitelium olfaktori: neuron olfaktori", "bahan kimia dalam udara"]];
