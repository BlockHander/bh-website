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
  { key: 'dendrites', name: "樹状突起", does: "ほかのニューロンからの信号を受け取る" },
  { key: 'soma', name: "細胞体(ソーマ)", does: "核をもち、入ってくる信号を合計する" },
  { key: 'hillock', name: "軸索丘", does: "閾値に達すると、活動電位が始まる場所" },
  { key: 'axon', name: "軸索", does: "活動電位を細胞体から遠くへ運ぶ" },
  { key: 'myelin', name: "髄鞘", does: "グリア細胞でできた絶縁体。信号は絞輪から絞輪へ跳ぶ" },
  { key: 'terminals', name: "軸索終末", does: "シナプスで神経伝達物質を放出する" },
];
export const GLIA = [
  ["アストロサイト", 'CNS', "ニューロンを支え、血液脳関門の形成を助ける"],
  ["オリゴデンドロサイト", 'CNS', "1個で複数の軸索に髄鞘をつくる"],
  ["ミクログリア", 'CNS', "脳の免疫細胞：残骸や微生物をのみ込む"],
  ["上衣細胞", 'CNS', "脳室の内側をおおい、脳脊髄液をつくる"],
  ["シュワン細胞", 'PNS', "1個で1本の軸索の1区間に髄鞘をつくる"],
  ["衛星細胞", 'PNS', "神経節で細胞体を支える"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "静止状態：Na⁺/K⁺ポンプが内側を負に保つ" : t < T.cross ? "刺激で膜が脱分極し、閾値に近づく"
  : t < T.peak ? "脱分極：電位依存性 Na⁺ チャネルが開き、Na⁺ が流れ込む" : t < T.low ? "再分極：Na⁺ チャネルが閉じ、K⁺ チャネルが開き、K⁺ が流れ出る"
  : t < T.rest ? "過分極：K⁺ チャネルの閉じ方が遅い。不応期" : "ふたたび静止状態";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "活動電位が軸索末端に届く" : u < 0.3 ? "電位依存性 Ca²⁺ チャネルが開き、Ca²⁺ が入る"
  : u < 0.45 ? "小胞が融合し、神経伝達物質を放出する（エキソサイトーシス）" : u < 0.7 ? "神経伝達物質がシナプス間隙をわたり、受容体に結合する：イオンチャネルが開く"
  : "神経伝達物質が分解されるか、再取り込みされて、信号が終わる";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "前頭葉", does: "計画、判断、随意運動（一次運動野）、発話（ブローカ野）" },
  { key: 'parietal', name: "頭頂葉", does: "触覚、温度、体の位置の感覚（一次体性感覚野）" },
  { key: 'temporal', name: "側頭葉", does: "聴覚、嗅覚、記憶。言葉の理解（ウェルニッケ野）" },
  { key: 'occipital', name: "後頭葉", does: 'vision' },
  { key: 'cerebellum', name: "小脳", does: "運動の協調、平衡、タイミング" },
  { key: 'thalamus', name: "視床", does: "感覚信号を大脳皮質に中継する（間脳）" },
  { key: 'hypothalamus', name: "視床下部", does: "体温、空腹、渇き。下垂体を調節する（間脳）" },
  { key: 'midbrain', name: "中脳", does: "視覚と聴覚の反射（脳幹）" },
  { key: 'pons', name: "橋", does: "大脳と小脳のあいだを中継し、呼吸のリズムを整える（脳幹）" },
  { key: 'medulla', name: "延髄", does: "心拍数、血圧、呼吸（脳幹）" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["受容体", "感覚ニューロン", "統合中枢（脊髄）", "運動ニューロン", "効果器（筋肉）"];
export const ARC_SAY = ["伸展受容器が、たたかれたことを検出する", "信号が脊髄に向かって入っていく", "脊髄の中で、運動ニューロンへのシナプス", "信号が筋肉に向かって出ていく", "大腿四頭筋が収縮し、足が跳ね上がる"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "交感神経", "副交感神経"],
  ["中枢神経系から出る部位", "胸髄と腰髄", "脳幹と仙髄"],
  ['ganglia', "脊髄の近く（交感神経幹）", "標的の器官の中または近く"],
  ["節前繊維", "短い。アセチルコリンを放出する", "長い。アセチルコリンを放出する"],
  ["節後繊維", "長い。（おもに）ノルアドレナリンを放出する", "短い。アセチルコリンを放出する"],
  ["心拍数", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "速くなる"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["角膜", "透明な前面。光を曲げる働きの大部分を担う"], ["虹彩と瞳孔", "虹彩の筋肉が瞳孔の大きさを決める"], ["レンズ", "形を変えてピントを微調整する"],
  ["網膜", "桿体（弱い光）と錐体（色と細部）。中心窩は錐体だけ"], ["視神経", "信号を脳に運ぶ。目から出るところが盲斑になる"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["視覚", "目：網膜の桿体と錐体", 'light'], ["聴覚", "蝸牛：有毛細胞", "音波"], ["つり合いの位置", "前庭と半規管：有毛細胞", "頭の位置と回転"],
  ["味覚", "味蕾：味細胞", "食べ物の中の化学物質"], ["嗅覚", "嗅上皮：嗅神経細胞", "空気中の化学物質"]];
