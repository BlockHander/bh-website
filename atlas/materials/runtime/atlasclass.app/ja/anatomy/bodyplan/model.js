// The body's plan: every number the pages quote and the figure draws. The levels, terms, planes, cavities, tissues and
// organ systems are the textbook ones (OpenStax Anatomy and Physiology 2e, ch. 1 and 4). Body temperature's set point
// (37 °C) is the textbook figure; the temperature trace and the contraction trace are made-up illustrations of the
// pattern, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { levels: 24, terms: 24, planes: 18, cavities: 20, tissues: 16, negative: 20, positive: 16, systems: 33 };
export const STILL = { levels: 10, terms: 2, planes: 8, cavities: 4, tissues: 3, negative: 6, positive: 13, systems: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the levels of organization, smallest to largest (one example climbed: the heart) ----------
export const LEVELS = [
  { key: 'chem', name: "化学レベル", ex: "原子と分子：水、タンパク質" },
  { key: 'cell', name: "細胞レベル", ex: "心筋細胞" },
  { key: 'tissue', name: "組織レベル", ex: "心筋組織：似た細胞が協力してはたらく" },
  { key: 'organ', name: "オルガン", ex: "心臓：いくつかの組織が、1つのはたらきをする" },
  { key: 'system', name: "器官系レベル", ex: "循環器系：心臓と血管" },
  { key: 'organism', name: "個体レベル", ex: "一人の人間全体" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "上方", b: "下方", say: "頭側 / 足側", ex: "頭は首より上方にある" },
  { a: "前方（腹側）", b: "後方（背側）", say: "前側 / 後ろ側", ex: "胸骨は心臓より前方にある" },
  { a: "内側", b: "外側", say: "正中線に近い側 / 遠い側", ex: "鼻は目より内側にある" },
  { a: "近位", b: "遠位", say: "肢の付け根に近い側 / 遠い側", ex: "肘は手首より近位にある" },
  { a: "浅層", b: "深層", say: "表面に近い側 / 遠い側", ex: "皮膚は筋肉より浅層にある" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "矢状面", cuts: "右と左の部分（正中矢状面：等しい半分）" },
  { key: 'frontal', name: "前頭面（冠状面）", cuts: "前（前方）と後ろ（後方）の部分" },
  { key: 'transverse', name: "水平面（横断面）", cuts: "上（上方）と下（下方）の部分：横断面" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "頭蓋腔", side: 'dorsal', holds: "脳" },
  { key: 'vertebral', name: "脊柱管", side: 'dorsal', holds: "脊髄" },
  { key: 'thoracic', name: "胸腔", side: 'ventral', holds: "肺（胸膜腔）と心臓（心膜腔）" },
  { key: 'abdominal', name: "腹腔", side: 'ventral', holds: "胃、腸、肝臓、脾臓、腎臓" },
  { key: 'pelvic', name: "骨盤腔", side: 'ventral', holds: "膀胱、直腸、生殖器" },
];
export const QUADRANTS = ["右上", "左上", "右下", "左下"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "上皮組織", does: "表面をおおい、腔の内側を裏打ちする。腺をつくる", ex: "表皮、消化管の内壁" },
  { key: 'conn', name: "結合組織", does: "支えて結びつける。線維と基質の中に細胞が散らばっている", ex: "骨、軟骨、脂肪、血液" },
  { key: 'mus', name: "筋肉", does: "収縮して動かす", ex: "骨格筋、心筋、平滑筋" },
  { key: 'nerv', name: "神経組織", does: "電気信号を運ぶ", ex: "ニューロンと、それを支えるグリア細胞" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "発汗する。皮膚の血管が拡張する" : t < SET - 0.1 ? "ふるえる。皮膚の血管が収縮する" : "設定値のとき"; };
export const LOOP = ["刺激", "受容体", "統合中枢", "効果器", "応答"];
export const LOOP_SAY = ["体温が上がる", "皮膚と脳の温度受容器", "視床下部が 37 °C と比べる", "汗腺、皮膚の血管", "熱が失われ、体温がもとに戻る"];

// ---------- positive feedback: contractions in labor, each stronger than the last (illustrative) ----------
// the head presses the cervix → stretch receptors → hypothalamus → posterior pituitary releases oxytocin → stronger
// contractions → more pressure. Ends with the birth.
export const LABOR = { n: 6, grow: 1.35 };
export const PEAKS = Array.from({ length: LABOR.n }, (_, i) => LABOR.grow ** i);
export const laborAt = u => {   // contraction strength over one run: n contractions, each stronger, then the birth
  if (u > 0.86) return 0;
  const x = u / 0.86 * LABOR.n, i = Math.floor(x), f = x - i;
  return PEAKS[Math.min(i, LABOR.n - 1)] * Math.sin(Math.PI * f) ** 2;
};
export const laborStep = u => u > 0.86 ? "出産：伸展がやみ、ループが終わる" : `陣痛${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}：オキシトシンが増え、陣痛が強まる`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "外皮系", organs: "皮膚、毛、爪", does: "体を守る。体温を調節する" },
  { key: 'skel', name: "骨格系", organs: "骨、軟骨、靭帯", does: "体を支える。内臓を守る。カルシウムをたくわえる。血球をつくる" },
  { key: 'musc', name: "筋系", organs: "骨格筋、腱", does: "体を動かす。熱をつくる" },
  { key: 'nerv', name: "神経組織", organs: "脳、脊髄、神経", does: "電気信号による素早い調節" },
  { key: 'endo', name: "内分泌系", organs: "下垂体、甲状腺、副腎、膵臓", does: "ホルモンによるゆるやかな調節" },
  { key: 'cardio', name: "循環器系", organs: "心臓、血管、血液", does: "酸素、栄養分、老廃物を運ぶ" },
  { key: 'lymph', name: "リンパ系と免疫系", organs: "リンパ節とリンパ管、脾臓、胸腺", does: "体液を戻す。体を防御する" },
  { key: 'resp', name: "呼吸器系", organs: "気道、肺", does: "酸素を取り入れ、二酸化炭素を出す" },
  { key: 'dig', name: "消化器系", organs: "口から肛門まで。肝臓、膵臓", does: "食べ物を分解して吸収する" },
  { key: 'urin', name: "泌尿器系", organs: "腎臓、尿管、膀胱、尿道", does: "血液をろ過する。水、塩類、pH のバランスをとる" },
  { key: 'repro', name: "生殖器系", organs: "卵巣または精巣と、その導管", does: "子孫をつくる" },
];
