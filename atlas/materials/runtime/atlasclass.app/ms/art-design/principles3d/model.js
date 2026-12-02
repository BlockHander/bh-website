// Principles of 3-D design: every number the pages quote and the figure draws. The thirteen principles are the CED's
// list (EK 2.D.2, AP Art and Design CED, effective Fall 2026); the maquette, the mobile and the cantilever are invented
// illustrations with round numbers, and the text says so. The square–cube law and the balance of a lever are physics.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { compose: 16, unity: 18, rhythm: 24, movement: 16, proportion: 16, scale: 20, balance: 24, mobile: 16, tip: 16, emphasis: 18, connect: 20, juxta: 18, hierarchy: 16, summary: 26 };
export const STILL = { compose: 7, unity: 7, rhythm: 19, movement: 5, proportion: 6, scale: 9, balance: 12, mobile: 9, tip: 8.4, emphasis: 14, connect: 17, juxta: 9, hierarchy: 11, summary: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal stages: which stage, and how far through it
export const stage = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.floor(c / d); return { k, u: (c - k * d) / d }; };
const r2 = x => Math.round(100 * x) / 100;

// ---------- the CED's thirteen principles (EK 2.D.2), in its order, with the book's one-line gloss ----------
export const CED_LIST = "titik, garisan, bentuk, satah, lapisan, form, isi padu, jisim, ruang ditempati/tidak ditempati, tekstur, warna, nilai, kelegapan, lut sinar, masa; kesatuan, kepelbagaian, irama, pergerakan, perkadaran, skala, keseimbangan, penekanan, kontras, ulangan, sambungan, penjajaran bersebelahan, hierarki";
export const PRINCIPLES = [
  { name: 'unity', gloss: "bahagian dibaca sebagai satu keseluruhan", how: "form, bahan, warna atau jarak yang dikongsi" },
  { name: "kepelbagaian", gloss: "perbezaan yang memastikan keseluruhan hidup", how: "perubahan saiz, sudut, form atau permukaan" },
  { name: 'rhythm', gloss: "degupan yang dirasai mata apabila bergerak melalui bahagian berulang", how: "sela antara unit: sekata, berselang-seli, progresif" },
  { name: 'movement', gloss: "gerakan, nyata atau tersirat", how: "bahagian yang bergerak (kinetik), atau laluan yang memandu mata" },
  { name: 'proportion', gloss: "saiz bahagian relatif antara satu sama lain dan keseluruhan", how: "nisbah tinggi, lebar dan kedalaman" },
  { name: 'scale', gloss: "saiz relatif kepada sesuatu yang lain, terutama tubuh manusia", how: "objek genggam, objek sebesar bilik, monumen" },
  { name: 'balance', gloss: "keseimbangan visual dan fizikal", how: "simetri, tidak simetri, jejari; berat di atas tapak" },
  { name: 'emphasis', gloss: "titik fokus yang dipandang mata dahulu", how: "bahagian yang paling berbeza, atau diletakkan untuk menguasai" },
  { name: "kontras", gloss: "perbezaan yang kuat antara bahagian", how: "warna, nilai, saiz, form, tekstur, bahan" },
  { name: "ulangan", gloss: "unsur yang sama digunakan semula", how: "unit, modul, bahan atau tanda berulang" },
  { name: "sambungan", gloss: "bagaimana bahagian bercantum atau berkaitan", how: "bersentuhan, saling mengunci, menjambatani, atau sejajar merentasi jurang" },
  { name: "penjajaran bersebelahan", gloss: "benda yang tidak serupa diletakkan bersebelahan", how: "geometri di sebelah organik, besar di sebelah kecil, lama di sebelah baharu" },
  { name: 'hierarchy', gloss: "susunan kepentingan antara bahagian", how: "dominan, subdominan, subordinat: mengikut saiz, kedudukan, warna" },
];
export const SUM_STEP = RUN.summary / PRINCIPLES.length;   // 2 s each
export const sumAt = s => { const c = clk(s, 'summary') % RUN.summary, k = Math.floor(c / SUM_STEP); return { k, u: (c - k * SUM_STEP) / SUM_STEP }; };
// the portfolio weight of 3-D skills: Sustained Investigation row D (CED, Portfolio Exam Information)
export const ROW_D = { weight: 0.2, si: 0.6 };

// ---------- opener: scattered elements gathered into a composition ----------
export const composeU = u => smooth(0.08, 0.42, u) * (1 - smooth(0.8, 0.96, u));     // 0 scattered → 1 composed
export const COMPOSE = { parts: 6, cubes: 3 };

// ---------- unity and variety: nine units, monotony → unity with variety → chaos ----------
export const UNITY = { n: 9, base: 1.6, h: [1.6, 2.4, 1.2, 2.0, 3.2, 1.4, 2.2, 1.0, 1.8], twist: [0, 0.3, -0.2, 0.15, 0.5, -0.35, 0.25, -0.1, 0.4] };
export const unityU = u => ({ vary: smooth(0.12, 0.3, u) * (1 - smooth(0.88, 1, u)), chaos: smooth(0.5, 0.62, u) * (1 - smooth(0.74, 0.86, u)) });
export const unityStep = u => { const p = unityU(u); return p.chaos > 0.5 ? "kepelbagaian tanpa kesatuan: kacau-bilau" : p.vary > 0.5 ? "kesatuan dengan kepelbagaian" : "kesatuan tanpa kepelbagaian: membosankan"; };

// ---------- rhythm and repetition: twelve fins, three rhythms ----------
export const FINS = 12;
export const RHYTHMS = [
  { key: 'regular', name: "irama sekata", gap: () => 1.0, h: () => 2.4, text: "unit sama pada sela sama" },
  { key: 'alternating', name: "irama berselang-seli", gap: i => i % 2 ? 1.4 : 0.7, h: i => i % 2 ? 1.2 : 2.8, text: "dua unit, A B A B" },
  { key: 'progressive', name: "irama progresif", gap: i => r2(0.5 + 0.08 * i), h: i => r2(0.8 + 0.2 * i), text: "setiap unit satu langkah lebih besar daripada yang sebelumnya" },
];
// the x of each fin (row centred), and its height, for rhythm k
export const finLayout = k => {
  const R = RHYTHMS[k], xs = [0];
  for (let i = 1; i < FINS; i++) xs.push(xs[i - 1] + R.gap(i - 1));
  const mid = xs[FINS - 1] / 2;
  return xs.map((x, i) => ({ x: x - mid, h: R.h(i) }));
};
export const LAYOUTS = RHYTHMS.map((_, k) => finLayout(k));
export const rhythmAt = s => stage(s, 'rhythm', RHYTHMS.length);

// ---------- movement: a vane that turns (actual), a spiral that leads the eye (implied) ----------
export const VANE_T = 8;        // seconds per turn; divides RUN.movement
export const SPIRAL = { turns: 2.5, h: 5.2, r: 1.5 };

// ---------- proportion: one block, its height set to four ratios of its width ----------
export const PHI = (1 + Math.sqrt(5)) / 2;
export const RATIOS = [{ r: 1, name: "1 : 1, kubus" }, { r: PHI, name: "1.62 : 1, nisbah emas" }, { r: 2, name: '2 : 1' }, { r: 3, name: '3 : 1' }];
export const PROP_W = 1.6;      // the block's width, world units
export const propAt = s => { const { k, u } = stage(s, 'proportion', RATIOS.length), n = (k + 1) % RATIOS.length; return { k, r: lerp(RATIOS[k].r, RATIOS[n].r, smooth(0.75, 1, u)) }; };

// ---------- scale: a maquette enlarged ×10 (an invented maquette, round numbers) ----------
// a solid block 30 × 15 × 15 cm weighing 2 kg; enlarged k times in the same material
export const MAQ = { h: 0.3, w: 0.15, d: 0.15, kg: 2, k: 10 };
export const MAQ_AREA = 2 * MAQ.w * MAQ.d + 2 * MAQ.h * MAQ.w + 2 * MAQ.h * MAQ.d;   // 0.225 m²
export const MAQ_VOL = MAQ.h * MAQ.w * MAQ.d;                                         // 0.00675 m³
export const HUMAN = 1.7;       // a person, m: the 'human scale' the monument is read against
export const WU = 2;            // world units per metre in the figure
export const scaleK = u => lerp(1, MAQ.k, smooth(0.08, 0.45, u) * (1 - smooth(0.7, 0.95, u)));
export const scaled = k => ({ h: MAQ.h * k, area: MAQ_AREA * k * k, kg: MAQ.kg * k ** 3 });

// ---------- visual balance: seven forms, three arrangements ----------
// [x, z, w, h, d] per form; form 0 is the red one. In the asymmetrical one, volume × distance from the axis is
// roughly equal on both sides (about 6 for the red form, 6.6 for the five small ones), as the eye judges it
export const BAL = [
  { key: 'sym', name: "keseimbangan simetri", text: "separuh cermin merentasi paksi tengah", at: [[0, 0, 1, 3.2, 1], [-1.8, 0, 0.9, 1.8, 0.9], [1.8, 0, 0.9, 1.8, 0.9], [-3.2, 0, 0.7, 1.1, 0.7], [3.2, 0, 0.7, 1.1, 0.7], [-4.3, 0, 0.5, 0.6, 0.5], [4.3, 0, 0.5, 0.6, 0.5]] },
  { key: 'asym', name: "keseimbangan tidak simetri", text: "bahagian tidak sama yang masih terasa seimbang", at: [[-0.8, 0, 1.8, 2.6, 1.6], [2.6, 0.6, 0.7, 1.8, 0.7], [3.5, -0.5, 0.6, 1.4, 0.6], [4.3, 0.4, 0.5, 1.0, 0.5], [3.0, -1.4, 0.5, 0.8, 0.5], [4.4, -1.1, 0.4, 0.6, 0.4], [-2.4, -0.9, 0.3, 0.4, 0.3]] },
  { key: 'radial', name: "keseimbangan jejari", text: "bahagian disusun mengelilingi pusat", at: [[0, 0, 1, 2.2, 1], ...[0, 1, 2, 3, 4, 5].map(i => [3 * Math.cos(i * Math.PI / 3), 3 * Math.sin(i * Math.PI / 3), 0.8, 1.2, 0.8])] },
];
export const balAt = s => stage(s, 'balance', BAL.length);

// ---------- physical balance: a mobile (invented weights) ----------
// left: 60 g at 10 cm; right: 20 g sliding out to where 20 × d = 60 × 10
export const MOB = { m1: 60, d1: 10, m2: 20, from: 15 };
export const MOB_BAL = MOB.m1 * MOB.d1 / MOB.m2;   // 30 cm
export const mobD = u => lerp(MOB.from, MOB_BAL, smooth(0.1, 0.5, u) * (1 - smooth(0.86, 1, u)));
export const torque = (m, d) => m * d;            // g·cm
// positive tilts the right end up. ponytail: the beam's tilt is drawn proportional to the imbalance, not solved as a hanging rigid body
export const mobTilt = d => Math.max(-0.32, Math.min(0.32, 0.64 * (torque(MOB.m1, MOB.d1) - torque(MOB.m2, d)) / torque(MOB.m1, MOB.d1)));

// ---------- center of mass over the base: an arm growing out of a post (invented masses) ----------
// post 4 kg on the base's centre line; arm 0.1 kg per cm growing to the right; base edge 10 cm from the centre
export const TIP = { post: 4, perCm: 0.1, edge: 10, from: 10, to: 46 };
export const armL = u => lerp(TIP.from, TIP.to, smooth(0.06, 0.6, u) * (1 - smooth(0.84, 0.98, u)));
export const comX = L => (TIP.perCm * L * L / 2) / (TIP.post + TIP.perCm * L);
// solve comX(L) = edge: perCm L²/2 = edge (post + perCm L)
export const TIP_L = (() => { const a = TIP.perCm / 2, b = -TIP.edge * TIP.perCm, c = -TIP.edge * TIP.post; return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a); })();   // 40 cm
export const tipAngle = L => Math.min(0.3, Math.max(0, comX(L) - TIP.edge) * 0.12);

// ---------- emphasis and contrast: one cube in a field of 25 becomes the focal point ----------
export const FIELD = { n: 5, odd: [3, 1] };
export const CONTRASTS = ['color', 'size', 'form'];
export const emphU = u => ({ color: smooth(0.04, 0.12, u), size: smooth(0.3, 0.4, u), form: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const emphStep = u => { const p = emphU(u); return p.form > 0.5 ? "kontras warna, saiz dan form" : p.size > 0.5 ? "kontras warna dan saiz" : p.color > 0.5 ? "kontras warna" : "tiada kontras: tiada titik fokus"; };
export const SIZE_K = 1.6;

// ---------- connection: two parts, four ways to relate ----------
export const JOINS = [
  { key: 'gap', name: "sejajar merentasi jurang", text: "tiada sentuhan: mata menyambungkannya melalui tepi yang dikongsi" },
  { key: 'touch', name: "bersentuhan", text: "muka ke muka: satu bahagian bersandar pada atau terhadap yang lain" },
  { key: 'pierce', name: "saling menembusi", text: "satu bahagian masuk ke dalam yang lain" },
  { key: 'bridge', name: "dijambatani", text: "unsur ketiga merentangi antara keduanya" },
];
export const JOIN_X = [1.6, 0, -0.9, 2.6];         // the gap between the parts in each state (negative: overlap)
export const joinAt = s => { const { k, u } = stage(s, 'connect', JOINS.length), n = (k + 1) % JOINS.length; return { k, u, gap: lerp(JOIN_X[k], JOIN_X[n], smooth(0.78, 1, u)) }; };

// ---------- juxtaposition: what stands beside what ----------
export const PAIRS = [
  { key: 'like', name: "serupa di sebelah serupa", text: "dua kubus: serupa, tiada penjajaran bersebelahan" },
  { key: 'form', name: "geometri di sebelah organik", text: "kubus bertepi keras di sebelah jisim lembut yang tidak sekata" },
  { key: 'size', name: "kecil di sebelah besar", text: "kubus mengecil di sebelah jisim" },
];
export const juxAt = s => stage(s, 'juxta', PAIRS.length);

// ---------- hierarchy: three levels rise in the order the eye reads them ----------
export const LEVELS = [
  { key: 'dominant', name: 'dominant', n: 1, text: "terbesar, tertinggi, di tengah, merah" },
  { key: 'sub', name: "subdominan", n: 2, text: "bersaiz sederhana, di sebelahnya, biru" },
  { key: 'minor', name: "subordinat", n: 5, text: "kecil, rendah, di tepi, putih kertas" },
];
// the dominant form stays up all loop (a capture at any moment shows the idea); the lower levels rise after it and sink
export const hierU = u => LEVELS.map((_, i) => i ? smooth(0.05 + 0.25 * (i - 1), 0.25 + 0.25 * (i - 1), u) * (1 - smooth(0.86, 0.98, u)) : 1);
export const hierStep = u => { const k = hierU(u).filter(v => v > 0.5).length; return k ? LEVELS.slice(0, k).map(l => l.name).join(' → ') : "belum ada yang dinaikkan"; };
