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
  { key: 'hypothalamusE', name: "視床下部", makes: "放出ホルモンと抑制ホルモン。ADH とオキシトシン", does: "神経系と内分泌系をつなぐ", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "下垂体", makes: "成長ホルモン、TSH、ACTH、FSH、LH、プロラクチン。ADH とオキシトシンをためて放出する", does: "ほかの多くの腺を調節する", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "松果体", makes: 'melatonin', does: "睡眠と覚醒のリズム", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "甲状腺", makes: "T₃ と T₄（甲状腺ホルモン）。カルシトニン", does: "代謝率を決める", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "副甲状腺（上皮小体）", makes: "副甲状腺ホルモン（PTH）", does: "血液中のカルシウムを増やす", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "胸腺", makes: 'thymosins', does: "T 細胞がここで成熟する（子どものころにいちばん活発）", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "副腎", makes: "コルチゾール、アルドステロン。エピネフリンとノルエピネフリン", does: "ストレス、塩類のバランス、闘争か逃走か", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "膵臓（ランゲルハンス島）", makes: "インスリンとグルカゴン", does: "血糖値を範囲内に保つ", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "生殖腺", makes: "卵巣：エストロゲンとプロゲステロン。精巣：テストステロン", does: "性的特徴。卵子と精子", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "水溶性ホルモン（ペプチド）が、細胞表面の受容体に結合する" : "内側では、二次メッセンジャー（cAMP）が信号を伝えていく")
  : (u < 0.75 ? "脂溶性ホルモン（ステロイド）が膜をすりぬける" : "細胞の内側の受容体に結合し、どの遺伝子が読まれるかを変える");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["成長ホルモン（GH）", "ほとんどの体細胞", "成長。タンパク質の合成、脂肪の利用"], ["甲状腺刺激ホルモン（TSH）", 'thyroid', "T₃ と T₄ の放出"],
  ["副腎皮質刺激ホルモン（ACTH）", "副腎皮質", "コルチゾールの放出"], ["FSH と LH", "卵巣と精巣", "配偶子の形成。性ホルモン"],
  ["プロラクチン", "乳腺", "乳汁の生成"],
];
export const POSTERIOR = [["抗利尿ホルモン（ADH）", 'kidneys', "水の再吸収"], ["オキシトシン", "子宮。乳腺", "分娩時の陣痛。乳汁の射出"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["視床下部", "下垂体", "甲状腺", "体の細胞"];
export const AXIS_H = ['TRH', 'TSH', "T₃ と T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "絶食時：血糖値は安定" : insulinAt(t) > 0.05 ? "食後：血糖値が上がる。β 細胞がインスリンを放出する。細胞がグルコースを取りこみ、肝臓がグリコーゲンをたくわえる"
  : glucagonAt(t) > 0.05 ? "数時間後：血糖値が下がる。α 細胞がグルカゴンを放出する。肝臓がグリコーゲンを分解する" : "範囲内にもどる";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "球状帯（皮質）", makes: "アルドステロン（鉱質コルチコイド）", does: "腎臓が Na⁺ と水を保ち、K⁺ を失う" },
  { key: 'fasc', name: "束状帯（皮質）", makes: "コルチゾール（糖質コルチコイド）", does: "長期のストレス：血糖値を上げ、炎症をおさえる" },
  { key: 'retic', name: "網状帯（皮質）", makes: 'androgens', does: "少量の性ホルモン" },
  { key: 'medulla', name: "副腎髄質", makes: "エピネフリンとノルエピネフリン", does: "短期のストレス：闘争か逃走か。交感神経の信号から数秒後" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "1–5 日目：月経。内膜がはがれ落ちる" : d < OVULATE - 0.6 ? "卵胞期：卵胞が育ち、エストロゲンが増え、内膜が再生する"
  : d < OVULATE + 0.8 ? "LH サージ：排卵。約 14 日目" : "黄体期：黄体がプロゲステロンをつくる。内膜の準備ができる";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["精子が卵管で卵に届く", "1個の精子が卵と融合する：受精卵", "卵割：2細胞", "卵割：4細胞", "卵割：8細胞。そのあと細胞の球（桑実胚）"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
