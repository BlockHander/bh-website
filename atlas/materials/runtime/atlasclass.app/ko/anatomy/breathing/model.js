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
  { key: 'nose', name: "비강(코안)", does: "공기를 데우고, 축이고, 거릅니다", zone: 'conducting' },
  { key: 'pharynx', name: "인두", does: "목구멍: 공기와 음식물이 함께 지나갑니다", zone: 'conducting' },
  { key: 'larynx', name: "후두", does: "소리를 내는 기관이며, 삼킬 때 후두덮개가 이를 닫습니다", zone: 'conducting' },
  { key: 'trachea', name: "기관", does: "C자 모양 연골 고리가 열어 두며, 안쪽은 점액과 섬모로 덮여 있습니다", zone: 'conducting' },
  { key: 'bronchi', name: "기관지", does: "각 폐로 갈라지고, 그 뒤에도 계속 갈라집니다", zone: 'conducting' },
  { key: 'bronchioles', name: "세기관지", does: "연골 없이 민무늬근만 있는 작은 관: 공기 흐름을 조절합니다", zone: 'conducting' },
  { key: 'alveoli', name: "폐포", does: "기체 교환이 일어나는 아주 작은 공기주머니", zone: 'respiratory' },
];

// ---------- 7.1 the alveolus ----------
export const ALV_CELLS = [["1형 폐포 세포", "얇고 납작함: 벽의 대부분을 이룹니다", "기체 교환"], ["2형 폐포 세포", 'scattered', "계면활성제를 분비하여 표면 장력을 낮춰 폐포가 쪼그라들지 않게 합니다"], ["폐포 대식세포", "표면을 돌아다닙니다", "먼지와 미생물을 삼킵니다"]];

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
export const spSay = t => t < 8 || t >= 20 ? `조용한 호흡: 1회 호흡량 ${VOL.tv} mL` : t < 12 ? "가장 깊은 들숨: 총폐용량까지" : t < 16 ? "가장 깊은 날숨: 폐활량만큼 나가고 잔기량은 남습니다" : "다시 조용한 호흡으로";

// ---------- 7.4 partial pressures (mm Hg) ----------
export const O2_FRAC = 0.21;
export const PP = { air: { o2: Math.round(O2_FRAC * ATM) }, alv: { o2: 104, co2: 40 }, venous: { o2: 40, co2: 45 }, arterial: { o2: 100, co2: 40 } };
export const GAS_STEPS = ["몸에서 혈액이 도착합니다: O₂ 낮음, CO₂ 높음", "O₂는 혈액으로, CO₂는 폐포로 확산됩니다", "혈액이 몸으로 떠납니다: O₂ 약 100, CO₂ 40"];
export const gasAt = u => Math.min(Math.floor(u * 3), 2);

// ---------- 7.5 transport: the oxygen–hemoglobin curve ----------
export const HILL = { n: 2.7, p50: 26.8 };
export const satAt = (p, p50 = HILL.p50) => 100 / (1 + (p50 / Math.max(p, 1e-6)) ** HILL.n);
export const SHIFT = 32;                          // an illustrative right shift (more CO₂, more acid, warmer)
export const shiftAt = u => smooth(0.15, 0.4, u) * (1 - smooth(0.65, 0.9, u));
export const CO2T = [["혈장 속 탄산수소 이온(HCO₃⁻)", "약 70%"], ["헤모글로빈과 결합(카바미노헤모글로빈)", "약 20%"], ["혈장에 녹음", '7–10%']];

// ---------- 7.6 control of breathing (illustrative loop) ----------
export const RATE = [12, 20];                     // breaths per minute at rest, adults
export const ctlAt = u => { const hold = u < 0.4, x = hold ? u / 0.4 : (u - 0.4) / 0.6;
  return hold ? { co2: lerp(40, 46, x), rate: 0, say: "숨을 참는 중: 혈액에 CO₂가 쌓입니다" }
    : { co2: lerp(46, 40, smooth(0, 0.7, x)), rate: lerp(28, 14, smooth(0, 0.8, x)), say: x < 0.6 ? "화학 수용기가 CO₂를 (산으로) 감지합니다: 연수가 더 빠르고 깊은 호흡을 일으킵니다" : "CO₂가 정상으로 돌아옵니다: 호흡이 안정됩니다" }; };
