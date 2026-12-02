// Skin, bones and joints: every number the pages quote and the figure draws. Anatomy is the textbook's (OpenStax
// Anatomy and Physiology 2e, ch. 5–9): the layers of the skin, 206 bones (80 axial, 126 appendicular), the joint
// classes, the rule of nines. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { longbone: 20, skin: 16, burns: 24, osteon: 12, remodel: 16, skeleton: 12, joints: 8 };
export const STILL = { longbone: 3, skin: 6, burns: 9, osteon: 4, remodel: 5, skeleton: 2, joints: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- a long bone, its parts lit one by one ----------
export const BONE = [
  { key: 'diaphysis', name: "Diafisis", does: "batang tulang: tabung tulang kompak yang mengelilingi rongga sumsum" },
  { key: 'epiphysis', name: "Epifisis", does: "kedua ujung: tulang spons di dalam cangkang tipis tulang kompak" },
  { key: 'plate', name: "Lempeng epifisis", does: "tulang rawan hialin tempat tulang bertambah panjang; menjadi garis setelah pertumbuhan berhenti" },
  { key: 'cavity', name: "Rongga sumsum", does: "rongga di dalam batang, berisi sumsum kuning (lemak) pada orang dewasa" },
  { key: 'cartilage', name: "Tulang rawan sendi", does: "tulang rawan hialin yang menutupi ujung tulang tempat bertemu dengan tulang lain" },
  { key: 'periosteum', name: "Periosteum", does: "selaput kuat di bagian luar, dengan pembuluh dan saraf" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "Stratum korneum", is: "sel mati yang pipih penuh keratin, terkelupas dari permukaan" },
  { key: 'lucidum', name: "Stratum lusidum", is: "lapisan bening, hanya pada kulit tebal telapak tangan dan telapak kaki" },
  { key: 'granulosum', name: "Stratum granulosum", is: "sel memipih dan terisi keratin; sel mati di sini" },
  { key: 'spinosum', name: "Stratum spinosum", is: "sel yang dihubungkan oleh desmosom (“berduri”); sel dendritik untuk kekebalan" },
  { key: 'basale', name: "Stratum basale", is: "satu baris sel punca yang membelah, dengan melanosit dan sel Merkel" },
];
export const LAYERS = [
  { key: 'epidermis', name: "Epidermis", is: "epitel pipih berlapis berkeratin, tanpa pembuluh darah" },
  { key: 'dermis', name: "Dermis", is: "jaringan ikat: serabut kolagen dan elastin, pembuluh, saraf, kelenjar, folikel" },
  { key: 'hypodermis', name: "Hipodermis", is: "di bawah kulit sebenarnya: lemak dan jaringan ikat longgar, yang menambatkannya" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "Kepala dan leher", pc: 9 },
  { key: 'armR', name: "Lengan kanan", pc: 9 },
  { key: 'armL', name: "Lengan kiri", pc: 9 },
  { key: 'front', name: "Bagian depan badan", pc: 18 },
  { key: 'back', name: "Bagian belakang badan", pc: 18 },
  { key: 'legR', name: "Tungkai kanan", pc: 18 },
  { key: 'legL', name: "Tungkai kiri", pc: 18 },
  { key: 'perineum', name: "Perineum", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "Derajat pertama (superfisial)", reaches: "hanya epidermis: merah, nyeri, tanpa lepuh (sengatan matahari)" },
  { name: "Derajat kedua (ketebalan sebagian)", reaches: "epidermis dan sebagian dermis: lepuh, sangat nyeri" },
  { name: "Derajat ketiga (ketebalan penuh)", reaches: "menembus dermis: putih atau hangus, sedikit nyeri (ujung saraf rusak)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "Osteoblas", does: "membangun tulang: menyusun matriks yang kemudian mengalami kalsifikasi" },
  { key: 'osteocyte', name: "Osteosit", does: "sel tulang dewasa di dalam lakuna; memelihara matriks dan merasakan tekanan" },
  { key: 'osteoclast', name: "Osteoklas", does: "besar, berinti banyak; melarutkan tulang (resorpsi)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "permukaan tulang istirahat" : u < 0.45 ? "osteoklas meresorpsi tulang: kalsium dilepas ke darah" : u < 0.5 ? "osteoklas pergi" : u < 0.95 ? "osteoblas menyusun matriks baru" : "lubang terisi kembali";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["tulang pendengaran", 6], ['hyoid', 1], ["tulang belakang", 26], ["rongga dada (tulang rusuk dan sternum)", 25]];
export const APPEND = [["gelang bahu", 4], ["anggota gerak atas", 60], ["gelang panggul", 2], ["anggota gerak bawah", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "Fibrosa", bound: "jaringan ikat padat, tanpa rongga", moves: "hampir tidak dapat bergerak (sinartrosis)", ex: "sutura tengkorak" },
  { name: "Tulang rawan", bound: "tulang rawan, tanpa rongga", moves: "sedikit dapat bergerak (amfiartrosis)", ex: "cakram antarruas tulang belakang, simfisis pubis" },
  { name: "Sinovial", bound: "rongga sendi berisi cairan di dalam kapsul", moves: "dapat bergerak bebas (diartrosis)", ex: "lutut, bahu, siku" },
];
export const SYNOVIAL = [['hinge', "satu sumbu", "siku, lutut"], ['pivot', "rotasi pada satu sumbu", "atlas pada aksis (menggeleng “tidak”)"], ['ball-and-socket', "semua sumbu", "bahu, pinggul"],
  ['condyloid', "dua sumbu", "pergelangan tangan (radiokarpal)"], ['saddle', "dua sumbu", "pangkal ibu jari"], ['plane', 'gliding', "di antara tulang karpal"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
