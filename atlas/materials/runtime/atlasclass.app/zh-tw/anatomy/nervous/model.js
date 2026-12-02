// The nervous system and senses: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 12–17): resting potential −70 mV, threshold −55 mV, peak +30 mV (12.4);
// the sodium–potassium pump's 3 Na⁺ out for 2 K⁺ in; 12 pairs of cranial and 31 pairs of spinal nerves; about 86
// billion neurons in the brain (Azevedo et al., 2009). The action-potential trace's timing is an illustration of the
// textbook shape, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { divisions: 8, neuron: 20, ap: 10, synapse: 8, brain: 30, reflex: 6, ans: 12, eye: 12 };
export const STILL = { divisions: 3, neuron: 9, ap: 3.6, synapse: 3.6, brain: 1, reflex: 2.6, ans: 3, eye: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the divisions ----------
export const NERVES = { cranial: 12, spinal: 31 };       // pairs
export const NEURONS = 86;                                // billion, in the brain

// ---------- the neuron's parts, lit in turn ----------
export const PARTS = [
  { key: 'dendrites', name: "樹突", does: "接收來自其他神經元的訊號" },
  { key: 'soma', name: "細胞本體（胞體）", does: "含有細胞核;把傳入的訊號加總" },
  { key: 'hillock', name: "軸丘", does: "若達到閾值,動作電位就從這裡開始" },
  { key: 'axon', name: "軸突", does: "把動作電位從細胞本體傳出" },
  { key: 'myelin', name: "髓鞘", does: "由神經膠細胞形成的絕緣層;訊號在結與結之間跳躍" },
  { key: 'terminals', name: "軸突末梢", does: "在突觸釋放神經傳遞物質" },
];
export const GLIA = [
  ["星狀膠細胞", 'CNS', "支持神經元;協助形成血腦障壁"],
  ["寡突膠細胞", 'CNS', "每個細胞包裹數條軸突形成髓鞘"],
  ["微膠細胞", 'CNS', "腦的免疫細胞:吞噬碎屑與微生物"],
  ["室管膜細胞", 'CNS', "襯在腦室內;製造腦脊髓液"],
  ["許旺氏細胞", 'PNS', "每個細胞包裹一條軸突的一段形成髓鞘"],
  ["衛星細胞", 'PNS', "支持神經節中的細胞本體"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "靜止:鈉鉀幫浦使膜內保持負電" : t < T.cross ? "刺激使膜去極化,趨向閾值"
  : t < T.peak ? "去極化:電位門控 Na⁺ 通道打開,Na⁺ 湧入" : t < T.low ? "再極化:Na⁺ 通道關閉,K⁺ 通道打開,K⁺ 流出"
  : t < T.rest ? "過極化:K⁺ 通道關閉得較慢;不反應期" : "又回到靜止";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "動作電位到達軸突終末" : u < 0.3 ? "電位門控 Ca²⁺ 通道打開;Ca²⁺ 進入"
  : u < 0.45 ? "囊泡融合並釋放神經傳遞物質(胞吐作用)" : u < 0.7 ? "神經傳遞物質越過突觸間隙,與受體結合:離子通道打開"
  : "神經傳遞物質被分解或被回收;訊號結束";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "額葉", does: "計畫、判斷、隨意運動(初級運動皮質)、說話(布洛卡區)" },
  { key: 'parietal', name: "頂葉", does: "觸覺、溫度與身體位置(初級體感覺皮質)" },
  { key: 'temporal', name: "顳葉", does: "聽覺、嗅覺、記憶;理解語言(韋尼克區)" },
  { key: 'occipital', name: "枕葉", does: 'vision' },
  { key: 'cerebellum', name: "小腦", does: "協調、平衡、動作的時間掌控" },
  { key: 'thalamus', name: "視丘", does: "把感覺訊號傳到皮質(間腦)" },
  { key: 'hypothalamus', name: "下視丘", does: "體溫、飢餓、口渴;控制腦下垂體(間腦)" },
  { key: 'midbrain', name: "中腦", does: "視覺與聽覺反射(腦幹)" },
  { key: 'pons', name: "橋腦", does: "在大腦與小腦之間傳遞;協助設定呼吸節律(腦幹)" },
  { key: 'medulla', name: "延腦", does: "心跳、血壓、呼吸(腦幹)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["受體", "感覺神經元", "整合中樞(脊髓)", "運動神經元", "效應器(肌肉)"];
export const ARC_SAY = ["牽張受器偵測到敲擊", "訊號向內傳往脊髓", "在脊髓中:與運動神經元形成突觸", "訊號向外傳到肌肉", "股四頭肌收縮:小腿踢出"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "交感神經", "副交感神經"],
  ["離開中樞神經系統的位置", "胸段與腰段脊髓", "腦幹與薦段脊髓"],
  ['ganglia', "靠近脊髓(神經節鏈)", "在目標器官內或附近"],
  ["節前纖維", "短;釋放乙醯膽鹼", "長;釋放乙醯膽鹼"],
  ["節後纖維", "長;(多半)釋放正腎上腺素", "短;釋放乙醯膽鹼"],
  ["心跳", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "變快"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["角膜", "透明的前部;負責大部分的光線折射"], ["虹膜與瞳孔", "虹膜肌決定瞳孔的大小"], ["鏡頭", "藉由改變形狀來微調對焦"],
  ["視網膜", "視桿細胞(暗光)與視錐細胞(顏色、細節);中央小窩全是視錐細胞"], ["視神經", "把訊號傳到腦;從眼睛穿出的地方形成盲點"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["視覺", "眼:視網膜中的視桿細胞與視錐細胞", 'light'], ["聽覺", "耳蝸:毛細胞", "聲波"], ["平衡", "前庭與半規管:毛細胞", "頭的位置與旋轉"],
  ["味覺", "味蕾:味覺細胞", "食物中的化學物質"], ["嗅覺", "嗅覺上皮:嗅覺神經元", "空氣中的化學物質"]];
