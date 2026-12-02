// Kidneys and fluid balance: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 25–26): GFR about 125 mL/min in men (105 in women), about 180 L of filtrate
// a day in men, 99% of it reabsorbed; urine 1–2 L a day (at least about 500 mL to clear wastes); glucose almost 100%
// reabsorbed in the proximal convoluted tubule; urine pH 4.5–8.0; bicarbonate and carbonic acid 20 to 1 in blood at
// normal pH. The normal arterial pH, 7.35–7.45, and carbonic acid's pKa of 6.1 are the standard clinical values. Each
// scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { organs: 16, nephron: 18, filter: 6, reabs: 8, adh: 12, raas: 24, ph: 12 };
export const STILL = { organs: 2, nephron: 1, filter: 3, reabs: 4.5, adh: 3, raas: 13, ph: 1 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the urinary organs ----------
export const ORGANS = [
  { key: 'kidneys', name: "腎臓", does: "血液をろ過して、尿をつくる" }, { key: 'ureters', name: "尿管", does: "蠕動運動で尿を膀胱へ運ぶ" },
  { key: 'bladder', name: "膀胱", does: "尿をためる" }, { key: 'urethra', name: "尿道", does: "尿を体の外へ運び出す" },
];
export const JOBS = ["尿素、クレアチニン、尿酸などの老廃物を取り除く", "血液の量と塩分を調節し、血圧も調節する", "血液の pH を適切な範囲に保つ", "ホルモンをつくる：エリスロポエチン（赤血球）、レニン（血圧）。ビタミン D を活性化する"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "糸球体", does: "毛細血管のかたまり：血液はここでろ過される" },
  { key: 'capsule', name: "糸球体包（ボーマン嚢）", does: "原尿を受け止める" },
  { key: 'pct', name: "近位尿細管", does: "水と塩分の大部分、グルコースとアミノ酸のほとんどすべてを再吸収する" },
  { key: 'loop', name: "ヘンレのループ（ネフロンループ）", does: "髄質に入りこむ：髄質を塩辛くして、水を引き出せるようにする" },
  { key: 'dct', name: "遠位尿細管", does: "ホルモンの働きで、Na⁺、K⁺、Ca²⁺ と pH を微調整する" },
  { key: 'duct', name: "集合管", does: "最後の水の再吸収で、ADH が調節する" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["水、イオン、グルコース、アミノ酸、尿素", "通る：十分に小さい"], ["血しょうタンパク質（アルブミン）", "ほとんど通らない：大きすぎる"], ["血球", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["近位尿細管のあと", 0.35], ["ループのあと", 0.2], ["遠位尿細管のあと", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "血圧または血液量が下がる", say: "腎臓の傍糸球体細胞が感知する" },
  { key: 'renin', name: "レニン（腎臓から）", say: "アンジオテンシノーゲン（肝臓から）をアンジオテンシン I に変える" },
  { key: 'ace', name: "ACE（おもに肺）", say: "アンジオテンシン I をアンジオテンシン II に変える" },
  { key: 'ang2', name: "アンジオテンシン II", say: "血管を収縮させ、アルドステロン、ADH、渇きを引き起こす" },
  { key: 'aldo', name: "アルドステロン（副腎皮質）", say: "腎臓が Na⁺ を保ち、水もそれにつづく" },
  { key: 'upbp', name: "血圧と血液量が上がる", say: "負のフィードバック：レニンの放出が減る" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "正常：炭酸に対して重炭酸が 20 倍" : u < 0.45 ? "酸が加わると（激しい運動など）、重炭酸が H⁺ を吸収し、比が下がる" : u < 0.85 ? "肺は数分で CO₂ を吐き出す。腎臓は数時間から数日かけて H⁺ を排出し、重炭酸をつくる" : "範囲内にもどる";
