// Hormones and reproduction: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 17, 27 and 28): the glands and their hormones; a 28-day ovarian and uterine
// cycle with ovulation about day 14; 23 chromosomes in each gamete, 46 in the zygote. The glucose and cycle curves are
// illustrations of the textbook shapes (relative levels, not measurements), and the text says so. Each scene reads one
// clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
export const RUN = { glands: 27, receptors: 8, pituitary: 8, thyroid: 8, glucose: 12, adrenal: 12, cycle: 14, fert: 12 };
export const STILL = { glands: 22, receptors: 2.4, pituitary: 2.4, thyroid: 2.2, glucose: 4, adrenal: 4.5, cycle: 6.6, fert: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the glands, lit in turn (at: where on the see-through body, as [x, y, z]) ----------
export const GLANDS = [
  { key: 'hypothalamusE', name: "시상하부", makes: "분비 호르몬과 억제 호르몬, ADH와 옥시토신", does: "신경계를 내분비계에 연결합니다", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "뇌하수체", makes: "성장 호르몬, TSH, ACTH, FSH, LH, 프로락틴. ADH와 옥시토신을 저장하고 분비합니다", does: "다른 많은 분비샘을 조절합니다", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "솔방울샘(송과선)", makes: 'melatonin', does: "수면–각성 리듬", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "갑상샘", makes: "T₃와 T₄(갑상샘 호르몬), 칼시토닌", does: "대사율을 정합니다", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "부갑상샘", makes: "부갑상샘 호르몬(PTH)", does: "혈중 칼슘을 높입니다", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "가슴샘", makes: 'thymosins', does: "T 세포가 여기서 성숙합니다(어린 시절에 가장 활발)", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "부신", makes: "코르티솔, 알도스테론, 에피네프린, 노르에피네프린", does: "스트레스, 염분 균형, 투쟁 또는 도피", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "이자(이자섬)", makes: "인슐린과 글루카곤", does: "혈당을 정상 범위로 유지합니다", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "생식샘", makes: "난소: 에스트로젠과 프로게스테론, 정소: 테스토스테론", does: "성적 특징, 난자와 정자", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "물에 녹는 호르몬(펩타이드)이 세포 표면의 수용체에 결합합니다" : "안쪽에서는 2차 전달자(cAMP)가 신호를 이어 나릅니다")
  : (u < 0.75 ? "지질에 녹는 호르몬(스테로이드)이 막을 통과합니다" : "세포 안의 수용체에 결합하여 어떤 유전자가 읽히는지를 바꿉니다");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["성장 호르몬(GH)", "대부분의 몸 세포", "성장, 단백질 합성, 지방 이용"], ["갑상샘 자극 호르몬(TSH)", 'thyroid', "T₃와 T₄의 분비"],
  ["부신겉질 자극 호르몬(ACTH)", "부신겉질", "코르티솔의 분비"], ["FSH와 LH", "난소와 정소", "생식 세포 생산, 성호르몬"],
  ["프로락틴", "젖샘", "젖 생산"],
];
export const POSTERIOR = [["항이뇨 호르몬(ADH)", 'kidneys', "물의 재흡수"], ["옥시토신", "자궁, 젖샘", "분만 수축, 젖 분출"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["시상하부", "뇌하수체", "갑상샘", "몸 세포"];
export const AXIS_H = ['TRH', 'TSH', "T₃와 T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "공복: 혈당이 일정함" : insulinAt(t) > 0.05 ? "식사 뒤: 혈당이 오름, 베타 세포가 인슐린을 분비, 세포가 포도당을 흡수하고 간이 글리코젠을 저장"
  : glucagonAt(t) > 0.05 ? "몇 시간 뒤: 혈당이 내려감, 알파 세포가 글루카곤을 분비, 간이 글리코젠을 분해" : "정상 범위로 돌아옴";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "사구층(겉질)", makes: "알도스테론(무기질 코르티코이드)", does: "콩팥이 Na⁺와 물을 붙잡고 K⁺를 내보냅니다" },
  { key: 'fasc', name: "다발층(겉질)", makes: "코르티솔(당질 코르티코이드)", does: "장기 스트레스: 혈당을 높이고 염증을 가라앉힙니다" },
  { key: 'retic', name: "그물층(겉질)", makes: 'androgens', does: "소량의 성호르몬" },
  { key: 'medulla', name: "부신속질", makes: "에피네프린과 노르에피네프린", does: "단기 스트레스: 투쟁 또는 도피, 교감 신경 신호 뒤 몇 초 안에" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "1–5일째: 월경, 자궁 안막이 떨어져 나갑니다" : d < OVULATE - 0.6 ? "난포기: 난포가 자라고, 에스트로젠이 늘고, 안막이 다시 만들어집니다"
  : d < OVULATE + 0.8 ? "LH 급증: 배란, 약 14일째" : "황체기: 황체가 프로게스테론을 만들고 안막이 준비됩니다";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["정자가 나팔관에서 난자에 도달합니다", "정자 하나가 난자와 융합합니다: 접합자", "난할: 세포 2개", "난할: 세포 4개", "난할: 세포 8개, 그다음 세포 덩어리(상실배)"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
