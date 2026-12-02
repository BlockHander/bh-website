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
  { key: 'chem', name: "化學", ex: "原子與分子:水、蛋白質" },
  { key: 'cell', name: "細胞", ex: "一個心肌細胞" },
  { key: 'tissue', name: "組織", ex: "心肌組織:相似的細胞合作運作" },
  { key: 'organ', name: "管風琴", ex: "心臟:數種組織,同一個任務" },
  { key: 'system', name: "器官系統", ex: "心血管系統:心臟與血管" },
  { key: 'organism', name: "個體", ex: "整個人" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "上(頭側)", b: "下(尾側)", say: "朝向頭部/朝向腳", ex: "頭部在頸部的上方" },
  { a: "前(腹側)", b: "後(背側)", say: "朝向前方/朝向後方", ex: "胸骨在心臟的前方" },
  { a: "內側", b: "外側", say: "朝向正中線/遠離正中線", ex: "鼻子在眼睛的內側" },
  { a: "近端", b: "遠端", say: "離肢體連接處較近/較遠", ex: "手肘在手腕的近端" },
  { a: "淺層", b: "深層", say: "朝向表面/遠離表面", ex: "皮膚在肌肉的淺層" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "矢狀面", cuts: "分成左右兩部分(正中矢狀面:左右等分)" },
  { key: 'frontal', name: "冠狀面(額狀面)", cuts: "分成前(腹側)與後(背側)兩部分" },
  { key: 'transverse', name: "橫切面", cuts: "分成上與下兩部分:即橫切面" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "顱腔", side: 'dorsal', holds: "大腦" },
  { key: 'vertebral', name: "椎管", side: 'dorsal', holds: "脊髓" },
  { key: 'thoracic', name: "胸腔", side: 'ventral', holds: "肺(胸膜腔)與心臟(心包腔)" },
  { key: 'abdominal', name: "腹腔", side: 'ventral', holds: "胃、腸、肝、脾、腎" },
  { key: 'pelvic', name: "骨盆腔", side: 'ventral', holds: "膀胱、直腸、生殖器官" },
];
export const QUADRANTS = ["右上", "左上", "右下", "左下"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "上皮", does: "覆蓋體表並襯在體腔內側;形成腺體", ex: "表皮、消化道內襯" },
  { key: 'conn', name: "結締", does: "支持與連結;細胞散布在含有纖維與基質物質的細胞外基質中", ex: "骨、軟骨、脂肪、血液" },
  { key: 'mus', name: "肌肉", does: "收縮以產生運動", ex: "骨骼肌、心肌與平滑肌" },
  { key: 'nerv', name: "神經", does: "傳導電訊號", ex: "神經元與支持它們的神經膠質細胞" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "流汗;皮膚血管擴張" : t < SET - 0.1 ? "顫抖;皮膚血管收縮" : "在設定點"; };
export const LOOP = ["刺激", "受體", "控制中心", "效應器", "反應"];
export const LOOP_SAY = ["體溫上升", "皮膚與腦中的溫度受器", "下視丘與 37 °C 比較", "汗腺;皮膚血管", "熱量散失:體溫回降"];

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
export const laborStep = u => u > 0.86 ? "分娩:拉扯停止,迴路結束" : `第${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}次宮縮:催產素增加,宮縮更強`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "外皮系統", organs: "皮膚、毛髮、指甲", does: "保護身體;調節體溫" },
  { key: 'skel', name: "骨骼系統", organs: "骨、軟骨、韌帶", does: "支持與保護身體;儲存鈣;製造血球" },
  { key: 'musc', name: "肌肉系統", organs: "骨骼肌、肌腱", does: "使身體運動;產生熱量" },
  { key: 'nerv', name: "神經", organs: "腦、脊髓、神經", does: "以電訊號快速控制" },
  { key: 'endo', name: "內分泌系統", organs: "腦下垂體、甲狀腺、腎上腺、胰臟", does: "以激素緩慢控制" },
  { key: 'cardio', name: "心血管系統", organs: "心臟、血管、血液", does: "運送氧氣、養分與廢物" },
  { key: 'lymph', name: "淋巴與免疫系統", organs: "淋巴結與淋巴管、脾臟、胸腺", does: "回收體液;防禦" },
  { key: 'resp', name: "呼吸系統", organs: "呼吸道、肺", does: "帶入氧氣;排出二氧化碳" },
  { key: 'dig', name: "消化系統", organs: "從口到肛門;肝臟、胰臟", does: "分解食物並吸收養分" },
  { key: 'urin', name: "泌尿系統", organs: "腎臟、輸尿管、膀胱、尿道", does: "過濾血液;平衡水分、鹽類與 pH" },
  { key: 'repro', name: "生殖系統", organs: "卵巢或睪丸,以及它們的輸送管道", does: "產生後代" },
];
