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
  { key: 'diaphysis', name: "Diafisis", does: "batang: tiub tulang padat mengelilingi rongga medula" },
  { key: 'epiphysis', name: "Epifisis", does: "dua hujung: tulang span di dalam dengan cangkerang nipis tulang padat" },
  { key: 'plate', name: "Plat epifisis", does: "rawan hialin tempat tulang bertambah panjang; menjadi garis apabila pertumbuhan berhenti" },
  { key: 'cavity', name: "Rongga medula", does: "rongga batang, diisi sumsum kuning (berlemak) pada orang dewasa" },
  { key: 'cartilage', name: "Rawan artikular", does: "rawan hialin yang menutup hujung tulang di tempat ia bertemu tulang lain" },
  { key: 'periosteum', name: "Periosteum", does: "selaput yang kuat di bahagian luar, dengan salur darah dan saraf" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "Stratum korneum", is: "sel mati yang leper penuh dengan keratin, tertanggal dari permukaan" },
  { key: 'lucidum', name: "Stratum lusidum", is: "lapisan jernih, hanya pada kulit tebal tapak tangan dan tapak kaki" },
  { key: 'granulosum', name: "Stratum granulosum", is: "sel menjadi leper dan dipenuhi keratin; ia mati di sini" },
  { key: 'spinosum', name: "Stratum spinosum", is: "sel disambung oleh desmosom (“berduri”); sel dendritik untuk imuniti" },
  { key: 'basale', name: "Stratum basale", is: "satu baris sel induk yang membahagi, dengan melanosit dan sel Merkel" },
];
export const LAYERS = [
  { key: 'epidermis', name: "Epidermis", is: "epitelium skuamus berlapis berkeratin, tiada salur darah" },
  { key: 'dermis', name: "Dermis", is: "tisu penghubung: gentian kolagen dan elastik, salur darah, saraf, kelenjar, folikel" },
  { key: 'hypodermis', name: "Hipodermis", is: "di bawah kulit sebenar: lemak dan tisu penghubung longgar, yang menambatkannya" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "Kepala dan leher", pc: 9 },
  { key: 'armR', name: "Lengan kanan", pc: 9 },
  { key: 'armL', name: "Lengan kiri", pc: 9 },
  { key: 'front', name: "Depan batang badan", pc: 18 },
  { key: 'back', name: "Belakang batang badan", pc: 18 },
  { key: 'legR', name: "Kaki kanan", pc: 18 },
  { key: 'legL', name: "Kaki kiri", pc: 18 },
  { key: 'perineum', name: "Perineum", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "Darjah pertama (cetek)", reaches: "epidermis sahaja: merah, sakit, tanpa lepuh (terbakar matahari)" },
  { name: "Darjah kedua (ketebalan separa)", reaches: "epidermis dan sebahagian dermis: lepuh, sangat sakit" },
  { name: "Darjah ketiga (ketebalan penuh)", reaches: "menembusi dermis: putih atau hangus, sedikit sakit (hujung saraf musnah)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "Osteoblas", does: "membina tulang: meletakkan matriks yang kemudian mengalami pengkalsiuman" },
  { key: 'osteocyte', name: "Osteosit", does: "sel tulang matang dalam lakuna; mengekalkan matriks dan mengesan tekanan" },
  { key: 'osteoclast', name: "Osteoklas", does: "besar, berbilang nukleus; melarutkan tulang (resorpsi)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "permukaan tulang yang rehat" : u < 0.45 ? "osteoklas meresorpsi tulang: kalsium dibebaskan ke dalam darah" : u < 0.5 ? "osteoklas pergi" : u < 0.95 ? "osteoblas meletakkan matriks baharu" : "lekuk diisi semula";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["osikel pendengaran", 6], ['hyoid', 1], ["tulang belakang", 26], ["sangkar toraks (rusuk dan sternum)", 25]];
export const APPEND = [["gelang pektoral", 4], ["anggota atas", 60], ["gelang pelvis", 2], ["anggota bawah", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "Berserabut", bound: "tisu penghubung padat, tiada rongga", moves: "kebanyakannya tidak boleh bergerak (sinartrosis)", ex: "sutur tengkorak" },
  { name: "Bertulang rawan", bound: "rawan, tiada rongga", moves: "bergerak sedikit (amfiartrosis)", ex: "cakera antara vertebra, simfisis pubis" },
  { name: "Sinovia", bound: "rongga sendi berisi bendalir di dalam kapsul", moves: "bergerak bebas (diartrosis)", ex: "lutut, bahu, siku" },
];
export const SYNOVIAL = [['hinge', "satu paksi", "siku, lutut"], ['pivot', "putaran pada satu paksi", "atlas pada paksi (menggeleng kepala “tidak”)"], ['ball-and-socket', "semua paksi", "bahu, pinggul"],
  ['condyloid', "dua paksi", "pergelangan tangan (radiokarpal)"], ['saddle', "dua paksi", "pangkal ibu jari"], ['plane', 'gliding', "antara karpal"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
