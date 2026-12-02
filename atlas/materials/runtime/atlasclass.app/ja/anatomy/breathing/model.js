// Breathing and gas exchange: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 22): tidal volume about 500 mL, expiratory reserve up to 1200 mL, vital
// capacity 4000–5000 mL, total lung capacity about 6000 mL (adult male); alveolar PO₂ 104 and PCO₂ 40 mm Hg, blood
// arriving at the lungs PO₂ 40 and PCO₂ 45, leaving PO₂ about 100; CO₂ carried about 70% as bicarbonate, about 20% on
// hemoglobin, 7–10% dissolved. The inspiratory reserve and residual volumes are the usual adult-male values that make
// those totals add up. The oxygen–hemoglobin curve is the standard sigmoid (Hill, n = 2.7, P₅₀ = 26.8 mm Hg); its
// shifted copy is an illustration, and the text says so. Each scene reads one clock (seconds); reduced motion holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { airway: 21, alveolus: 4, boyle: 5, spiro: 24, gas: 6, curve: 8, control: 16 };
export const STILL = { airway: 17, alveolus: 2, boyle: 1.4, spiro: 10.5, gas: 3, curve: 2, control: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the airway, lit from the nose down ----------
export const AIRWAY = [
  { key: 'nose', name: "鼻腔", does: "空気を温め、湿らせ、ろ過する", zone: 'conducting' },
  { key: 'pharynx', name: "咽頭", does: "のど：空気と食べ物が共通で通る", zone: 'conducting' },
  { key: 'larynx', name: "喉頭", does: "声を出す器官（のどぼとけのあたり）。飲み込むとき、喉頭蓋がふたをする", zone: 'conducting' },
  { key: 'trachea', name: "気管", does: "C 字形の軟骨の輪で開いたままに保たれる。内側は粘液と線毛でおおわれる", zone: 'conducting' },
  { key: 'bronchi', name: "気管支", does: "左右の肺へ分かれ、さらに何度も枝分かれする", zone: 'conducting' },
  { key: 'bronchioles', name: "細気管支", does: "平滑筋をもち軟骨のない細い管。空気の流れを調節する", zone: 'conducting' },
  { key: 'alveoli', name: "肺胞", does: "ガス交換が行われる、小さな空気の袋", zone: 'respiratory' },
];

// ---------- 7.1 the alveolus ----------
export const ALV_CELLS = [["I 型肺胞上皮細胞", "薄く平たい。壁の大部分をつくる", "ガス交換"], ["II 型肺胞上皮細胞", 'scattered', "サーファクタントを分泌する。表面張力を下げ、肺胞がつぶれないようにする"], ["肺胞マクロファージ", "表面を動きまわる", "ほこりや微生物を取りこむ"]];

// ---------- 7.2 Boyle's law: the chest as a jar (volumes in L, pressures in mm Hg, illustrative) ----------
export const ATM = 760;
export const BOY = { v0: 3.0, dv: 0.5 };    // lung volume at rest and the change in a quiet breath
export const breathAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);    // 0 rest, 1 full breath
export const pressNow = (u) => { const ph = frac(u); const flow = Math.sin(2 * Math.PI * ph); return ATM - 1.5 * flow; };   // inside the lungs: below 760 while air flows in
export const BOYLE = (p1, v1, v2) => p1 * v1 / v2;

// ---------- 7.3 lung volumes (mL, adult male) ----------
export const VOL = { tv: 500, irv: 3100, erv: 1200, rv: 1200 };
export const VC = VOL.tv + VOL.irv + VOL.erv, TLC = VC + VOL.rv, IC = VOL.tv + VOL.irv, FRC = VOL.erv + VOL.rv;
// the spirogram: quiet breaths, one deepest breath in, the deepest breath out, quiet again (volume in the lungs, mL)
export const SP = { span: 24, quiet: 4 };
export const spAt = t => { const base = FRC, q = VOL.tv * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / SP.quiet));
  if (t < 8 || t >= 20) return base + q;
  if (t < 12) return lerp(base, TLC, smooth(8, 11, t));
  if (t < 16) return lerp(TLC, VOL.rv, smooth(12, 15.5, t));
  return lerp(VOL.rv, base, smooth(16, 20, t)); };
export const spSay = t => t < 8 || t >= 20 ? `安静時の呼吸：一回換気量 ${VOL.tv} mL` : t < 12 ? "いちばん深く息を吸う：全肺容量まで" : t < 16 ? "いちばん深く息を吐く：肺活量が出ていき、残気量が残る" : "安静時の呼吸にもどる";

// ---------- 7.4 partial pressures (mm Hg) ----------
export const O2_FRAC = 0.21;
export const PP = { air: { o2: Math.round(O2_FRAC * ATM) }, alv: { o2: 104, co2: 40 }, venous: { o2: 40, co2: 45 }, arterial: { o2: 100, co2: 40 } };
export const GAS_STEPS = ["血液が全身からもどる：O₂ が少なく、CO₂ が多い", "O₂ が血液中に拡散し、CO₂ が肺胞へ出ていく", "血液が全身へ向かう：O₂ は約 100、CO₂ は 40"];
export const gasAt = u => Math.min(Math.floor(u * 3), 2);

// ---------- 7.5 transport: the oxygen–hemoglobin curve ----------
export const HILL = { n: 2.7, p50: 26.8 };
export const satAt = (p, p50 = HILL.p50) => 100 / (1 + (p50 / Math.max(p, 1e-6)) ** HILL.n);
export const SHIFT = 32;                          // an illustrative right shift (more CO₂, more acid, warmer)
export const shiftAt = u => smooth(0.15, 0.4, u) * (1 - smooth(0.65, 0.9, u));
export const CO2T = [["血しょう中の炭酸水素イオン（HCO₃⁻）", "約 70%"], ["ヘモグロビンと結合（カルバミノヘモグロビン）", "約 20%"], ["血しょうに溶けている", '7–10%']];

// ---------- 7.6 control of breathing (illustrative loop) ----------
export const RATE = [12, 20];                     // breaths per minute at rest, adults
export const ctlAt = u => { const hold = u < 0.4, x = hold ? u / 0.4 : (u - 0.4) / 0.6;
  return hold ? { co2: lerp(40, 46, x), rate: 0, say: "息を止めている：血液中に CO₂ がたまる" }
    : { co2: lerp(46, 40, smooth(0, 0.7, x)), rate: lerp(28, 14, smooth(0, 0.8, x)), say: x < 0.6 ? "化学受容器が CO₂（酸として）を感知する：延髄が呼吸を速く、深くする" : "CO₂ がもとにもどる：呼吸が落ち着く" }; };
