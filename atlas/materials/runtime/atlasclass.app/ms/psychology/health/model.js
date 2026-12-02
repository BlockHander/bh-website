// Mental and physical health: every number the pages quote and the figure draws. Diagnostic rules are DSM-5-TR's
// (American Psychiatric Association, 2022); life-change units are Holmes and Rahe's Social Readjustment Rating Scale
// (1967); the 24 strengths are Peterson and Seligman's VIA classification (2004); the effect size is Smith and Glass's
// meta-analysis (1977). Curves of resistance, mood, anxiety and recovery are illustrative shapes, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const bump = (a, b, c, d, t) => smooth(a, b, t) * (1 - smooth(c, d, t));   // up over a→b, down over c→d
export const RUN = { gas: 20, stressors: 18, coping: 18, strengths: 24, bounce: 20, shelf: 30, ds: 18, synapse: 12, mood: 20, anxiety: 20, clusters: 30, talk: 12, abc: 20, outcome: 14 };
export const STILL = { gas: 13, stressors: 13, coping: 12, strengths: 18, bounce: 16, shelf: 13.5, ds: 12, synapse: 3.5, mood: 16, anxiety: 16, clusters: 13.5, talk: 4, abc: 15, outcome: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- 5.1 general adaptation syndrome (Selye): an illustrative shape ----------
// resistance to stress against time: normal before the stressor; it drops in the alarm reaction, rises above normal
// in resistance, and falls below normal in exhaustion if the stressor goes on.
export const GAS = { T: 10, on: 1, alarm: 3, resist: 7, normal: 3, low: 2.2, high: 4.5, end: 1 };
export const gasR = t => GAS.normal - (GAS.normal - GAS.low) * smooth(GAS.on, 1.6, t) * (1 - smooth(1.6, GAS.alarm, t))
  + (GAS.high - GAS.normal) * smooth(1.6, GAS.alarm, t) - (GAS.high - GAS.end) * smooth(GAS.resist, 9.5, t);
export const gasT = u => GAS.T * smooth(0.04, 0.84, u);
export const PHASES = [
  { key: 'alarm', name: "Reaksi amaran", from: GAS.on, to: GAS.alarm, text: "sistem saraf simpatetik bergerak; daya tahan menurun, kemudian melonjak" },
  { key: 'resist', name: "Rintangan", from: GAS.alarm, to: GAS.resist, text: "hormon tekanan kekal tinggi; badan bertindak, melebihi paras normalnya" },
  { key: 'exhaust', name: "Keletihan", from: GAS.resist, to: GAS.T, text: "rizab semakin susut; kerentanan kepada penyakit meningkat" },
];
export const phaseAt = t => t < GAS.on ? null : PHASES.find(p => t < p.to) || PHASES[2];

// ---------- 5.1 stressors: a catastrophe, life changes (Holmes & Rahe, 1967: life-change units), daily hassles ----------
// the scale's 43 events run from 100 (death of a spouse) down to 11 (minor violations of the law)
export const SRRS = [
  { ev: "Kematian pasangan", lcu: 100 },
  { ev: "Perceraian", lcu: 73 },
  { ev: "Perkahwinan", lcu: 50, good: true },
  { ev: "Pencapaian peribadi yang cemerlang", lcu: 28, good: true },
  { ev: "Perubahan tempat tinggal", lcu: 20 },
  { ev: "Percutian", lcu: 13, good: true },
];
export const SRRS_N = 43;
export const LIFE = [0, 2, 4];                          // the three life changes the figure stacks (indices in SRRS)
export const HASSLES = ['traffic', "telefon hilang", "barisan panjang", 'noise', "bas lewat", 'chores', "pertengkaran", "tarikh akhir", "komputer perlahan", 'bills', "selsema", "bilik yang sesak"];
export const strU = u => ({ cat: smooth(0.04, 0.2, u), life: LIFE.map((_, i) => smooth(0.22 + 0.1 * i, 0.3 + 0.1 * i, u)), hass: HASSLES.map((_, i) => smooth(0.52 + 0.025 * i, 0.56 + 0.025 * i, u)), out: smooth(0.9, 1, u) });

// ---------- 5.1 coping: three responses to the same stressor ----------
export const COPE = [
  { key: 'problem', name: "Daya tindak berfokus masalah", act: "mengubah penyebab tekanan itu sendiri", ex: "membuat pelan belajar untuk peperiksaan" },
  { key: 'emotion', name: "Daya tindak berfokus emosi", act: "mengubah reaksi terhadapnya", ex: "bersenam, menilai semula, berjalan-jalan" },
  { key: 'tend', name: "Tend and befriend", act: "mendapatkan sokongan orang lain", ex: "menelefon rakan, menjaga orang lain" },
];
// hit: the stressor arrives and distress rises; act: the coping works; out: everything resets
export const copeU = u => ({ hit: smooth(0.04, 0.22, u), act: smooth(0.32, 0.62, u), out: smooth(0.88, 1, u) });
export const DISTRESS = { peak: 1, after: 0.35 };       // gauge heights, illustrative
export const distress = u => { const p = copeU(u); return (DISTRESS.peak * p.hit - (DISTRESS.peak - DISTRESS.after) * p.act) * (1 - p.out); };

// ---------- 5.2 the VIA classification: 6 virtues, 24 character strengths (Peterson & Seligman, 2004) ----------
export const VIRTUES = [
  { name: "Kebijaksanaan", strengths: ['creativity', 'curiosity', 'judgment', "cintakan ilmu", 'perspective'] },
  { name: "Keberanian", strengths: ['bravery', 'perseverance', 'honesty', 'zest'] },
  { name: "Kemanusiaan", strengths: ['love', 'kindness', "kecerdasan sosial"] },
  { name: "Keadilan", strengths: ['teamwork', 'fairness', 'leadership'] },
  { name: "Kesederhanaan", strengths: ['forgiveness', 'humility', 'prudence', 'self-regulation'] },
  { name: "Transendensi", strengths: ["penghargaan terhadap keindahan", 'gratitude', 'hope', 'humor', 'spirituality'] },
];
export const N_STRENGTHS = VIRTUES.reduce((a, v) => a + v.strengths.length, 0);   // 24
export const STRENGTH_LIST = VIRTUES.flatMap((v, i) => v.strengths.map((s, j) => ({ s, v: i, j })));
// strengths drop in one by one over most of the run, then the stacks hold and clear
export const strengthCount = u => (1 - smooth(0.92, 1, u)) * N_STRENGTHS * smooth(0.02, 0.8, u);

// ---------- 5.2 after adversity: three illustrative trajectories of everyday functioning ----------
export const BOUNCE = { T: 10, event: 1, base: 3.5 };
export const TRAJ = [
  { key: 'resilience', name: "Daya lenting", fn: t => BOUNCE.base - 0.6 * bump(BOUNCE.event, 1.4, 1.6, 3, t) },
  { key: 'recovery', name: "Pemulihan", fn: t => BOUNCE.base - 2.3 * bump(BOUNCE.event, 1.8, 2.5, 8, t) },
  { key: 'growth', name: "Pertumbuhan pascatrauma", fn: t => BOUNCE.base - 1.5 * bump(BOUNCE.event, 1.6, 2.2, 5.5, t) + 1.2 * smooth(4.5, 8.5, t) },
];
export const bounceT = u => BOUNCE.T * smooth(0.04, 0.84, u);

// ---------- 5.3, 5.4 the DSM-5-TR chapters this unit covers, in the manual's order ----------
export const CATS = [
  { key: 'neuro', short: 'neurodevelopmental', name: "Gangguan perkembangan saraf", ex: "ADHD, gangguan spektrum autisme" },
  { key: 'schizo', short: "spektrum skizofrenia", name: "Spektrum skizofrenia dan gangguan psikotik lain", ex: 'schizophrenia' },
  { key: 'bipolar', short: 'bipolar', name: "Gangguan bipolar dan berkaitan", ex: "bipolar I, bipolar II" },
  { key: 'dep', short: 'depressive', name: "Gangguan kemurungan", ex: "gangguan kemurungan major, gangguan kemurungan berterusan" },
  { key: 'anx', short: 'anxiety', name: "Gangguan kebimbangan", ex: "fobia spesifik, kebimbangan sosial, gangguan panik, agorafobia, GAD" },
  { key: 'ocd', short: 'obsessive-compulsive', name: "Gangguan obsesif-kompulsif dan berkaitan", ex: "OCD, gangguan penimbunan" },
  { key: 'trauma', short: "trauma dan penyebab tekanan", name: "Gangguan berkaitan trauma dan penyebab tekanan", ex: 'PTSD' },
  { key: 'dissoc', short: 'dissociative', name: "Gangguan disosiatif", ex: "amnesia disosiatif, gangguan identiti disosiatif" },
  { key: 'eat', short: "pemakanan dan makan", name: "Gangguan pemakanan dan makan", ex: "anoreksia nervosa, bulimia nervosa, gangguan makan berlebihan" },
  { key: 'pers', short: 'personality', name: "Gangguan personaliti", ex: "sepuluh, dalam kelompok A, B dan C" },
];
export const CAT_RUN = RUN.shelf / CATS.length;
export const catAt = s => { const c = clk(s, 'shelf') % RUN.shelf, k = Math.floor(c / CAT_RUN); return { k, u: (c - k * CAT_RUN) / CAT_RUN }; };
export const DSM = { ed: 'DSM-5-TR', year: 2022, by: "American Psychiatric Association", icd: 'ICD-11', icdBy: "Pertubuhan Kesihatan Sedunia" };

// ---------- 5.3 diathesis–stress: four people, one rising stress (hypothetical units) ----------
export const DIATH = [1, 2, 3, 4];                       // each person's vulnerability
export const THRESH = 5;                                 // where a disorder appears
export const STRESS_MAX = 3.5;
export const stressAt = u => STRESS_MAX * smooth(0.05, 0.7, u) * (1 - smooth(0.88, 1, u));
export const crossed = st => DIATH.filter(d => d + st >= THRESH).length;

// ---------- 5.4, 5.5 a synapse: release, binding, reuptake (and an SSRI blocking reuptake) ----------
export const SYN = { n: 10, receptors: 5, transporters: 2 };
// one molecule's trip, as a fraction of the run: falls to a receptor, binds, leaves, is taken back up
export const synPhase = (c, i) => frac(c / RUN.synapse + i / SYN.n);

// ---------- 5.4 mood over two years: illustrative courses ----------
export const MOOD = { T: 24, band: 1 };
export const mdd = t => -2.6 * bump(3, 5, 8, 10, t) - 2.3 * bump(15, 16.5, 19, 21, t) + 0.25 * Math.sin(t * 1.3);
export const bip = t => 2.6 * bump(3, 4, 6, 7, t) - 2.5 * bump(11, 12.5, 16, 18, t) + 0.25 * Math.sin(t * 1.1);
export const moodT = u => MOOD.T * smooth(0.04, 0.84, u);

// ---------- 5.4, 5.5 anxiety over an hour: escape versus staying (hypothetical ratings, 0–100) ----------
export const ANX = { T: 60, start: 10, escAt: 6, peak: 75 };
export const escape = t => ANX.start + (ANX.peak - ANX.start) * smooth(0, ANX.escAt, t) - (ANX.peak - 5) * smooth(ANX.escAt, ANX.escAt + 3, t);
export const SESSIONS = [80, 60, 42];                    // peak rating in exposure sessions 1, 2, 3
export const expose = (t, k = 0) => ANX.start + (SESSIONS[k] - ANX.start) * smooth(0, 9, t) - (SESSIONS[k] - 20) * smooth(12, 50, t);
export const anxT = u => ANX.T * smooth(0.04, 0.84, u);

// ---------- 5.4 the ten personality disorders, in three clusters ----------
export const CLUSTERS = [
  { key: 'A', name: "Kelompok A", kind: 'odd or eccentric', pds: [["Paranoid", "tidak mempercayai dan mencurigai orang lain secara meluas"], ["Skizoid", "menjauhi hubungan, emosi terhad"], ["Skizotipal", "kepercayaan dan tingkah laku ganjil, tidak selesa dalam hubungan rapat"]] },
  { key: 'B', name: "Kelompok B", kind: 'dramatic, emotional or erratic', pds: [["Antisosial", "tidak mengendahkan dan melanggar hak orang lain"], ["Garis sempadan", "hubungan, imej kendiri dan emosi yang tidak stabil; impulsif"], ["Histrionik", "emosi berlebihan dan mahu diberi perhatian"], ["Narsisistik", "rasa diri hebat, perlukan pujian, kurang empati"]] },
  { key: 'C', name: "Kelompok C", kind: 'anxious or fearful', pds: [["Mengelak", "terencat secara sosial, rasa tidak mampu, takut dikritik"], ["Bergantung", "terlalu perlu dijaga"], ['Obsessive-compulsive', "terlalu mementingkan susunan, kesempurnaan dan kawalan"]] },
];
export const PDS = CLUSTERS.flatMap((c, i) => c.pds.map(([name, text]) => ({ name, text, c: i })));   // 10
export const PD_RUN = RUN.clusters / PDS.length;
export const pdAt = s => { const c = clk(s, 'clusters') % RUN.clusters, k = Math.floor(c / PD_RUN); return { k, u: (c - k * PD_RUN) / PD_RUN }; };

// ---------- 5.5 a person-centered exchange: the client speaks, the therapist reflects it back ----------
export const TALK = { n: 6 };                            // words in flight each way
export const talkStep = u => u < 0.45 ? "klien bercakap" : u < 0.9 ? "ahli terapi memantulkannya semula" : "klien mendengarnya, diterima";

// ---------- 5.5 Ellis's ABC, disputed (an illustrative example) ----------
export const ABC = {
  A: "gagal dalam kuiz",
  B0: "Saya mesti cemerlang dalam segala-galanya, jika tidak saya gagal",
  B1: "Saya mahu cemerlang; satu kuiz tidak menjadikan saya seorang yang gagal",
  C0: "putus asa; berhenti belajar",
  C1: "kecewa; mengubah cara dia belajar",
};
export const abcU = u => ({ a: smooth(0.02, 0.1, u), b: smooth(0.1, 0.2, u), c: smooth(0.2, 0.32, u), d: smooth(0.42, 0.58, u), e: smooth(0.6, 0.72, u), out: smooth(0.92, 1, u) });

// ---------- 5.5 does therapy work? Smith & Glass (1977), 375 controlled studies ----------
export const SG = { d: 0.68, studies: 375, year: 1977 };
export const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
// the standard normal CDF (Abramowitz & Stegun 7.1.26 for erf, error under 1.5e-7)
export const cdf = x => { const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * z), y = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); return 0.5 * (1 + Math.sign(x) * y); };
export const SG_PCT = Math.round(100 * cdf(SG.d));     // 75: the average treated client beats this share of the untreated
export const shiftAt = u => SG.d * smooth(0.08, 0.5, u) * (1 - smooth(0.88, 1, u));
