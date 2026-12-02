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
  { key: 'dendrites', name: "树突", does: "接收来自其他神经元的信号" },
  { key: 'soma', name: "细胞体（胞体）", does: "含有细胞核;对传入的信号求和" },
  { key: 'hillock', name: "轴丘", does: "如果达到阈值,动作电位在这里产生" },
  { key: 'axon', name: "轴突", does: "把动作电位从细胞体传出" },
  { key: 'myelin', name: "髓鞘", does: "来自神经胶质细胞的绝缘层;信号在郎飞结之间跳跃" },
  { key: 'terminals', name: "轴突终末", does: "在突触处释放神经递质" },
];
export const GLIA = [
  ["星形胶质细胞", 'CNS', "支持神经元;帮助形成血脑屏障"],
  ["少突胶质细胞", 'CNS', "每个细胞包裹几条轴突的髓鞘"],
  ["小胶质细胞", 'CNS', "脑的免疫细胞:吞噬碎片和微生物"],
  ["室管膜细胞", 'CNS', "衬在脑室内壁;产生脑脊液"],
  ["施万细胞", 'PNS', "每个细胞包裹一条轴突的一段髓鞘"],
  ["卫星细胞", 'PNS', "支持神经节中的细胞体"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "静息:Na⁺/K⁺ 泵使膜内保持负电位" : t < T.cross ? "刺激使膜去极化,向阈值靠近"
  : t < T.peak ? "去极化:电压门控 Na⁺ 通道打开,Na⁺ 涌入" : t < T.low ? "复极化:Na⁺ 通道关闭,K⁺ 通道打开,K⁺ 流出"
  : t < T.rest ? "超极化:K⁺ 通道关闭较慢;不应期" : "再次回到静息";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "动作电位到达轴突终末" : u < 0.3 ? "电压门控 Ca²⁺ 通道打开;Ca²⁺ 进入"
  : u < 0.45 ? "囊泡融合并释放神经递质(胞吐)" : u < 0.7 ? "神经递质穿过突触间隙并与受体结合:离子通道打开"
  : "神经递质被分解或被重新摄取;信号结束";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "额叶", does: "计划、判断、随意运动(初级运动皮层)、言语(布罗卡区)" },
  { key: 'parietal', name: "顶叶", does: "触觉、温度和身体位置(初级躯体感觉皮层)" },
  { key: 'temporal', name: "颞叶", does: "听觉、嗅觉、记忆;理解语言(韦尼克区)" },
  { key: 'occipital', name: "枕叶", does: 'vision' },
  { key: 'cerebellum', name: "小脑", does: "协调、平衡、运动的时间控制" },
  { key: 'thalamus', name: "丘脑", does: "把感觉信号传递到皮层(间脑)" },
  { key: 'hypothalamus', name: "下丘脑", does: "体温、饥饿、口渴;控制垂体(间脑)" },
  { key: 'midbrain', name: "中脑", does: "视觉和听觉反射(脑干)" },
  { key: 'pons', name: "脑桥", does: "在大脑和小脑之间传递信号;帮助设定呼吸节律(脑干)" },
  { key: 'medulla', name: "延髓", does: "心率、血压、呼吸(脑干)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["受体", "感觉神经元", "整合中枢(脊髓)", "运动神经元", "效应器(肌肉)"];
export const ARC_SAY = ["牵张感受器感受到叩击", "信号向内传向脊髓", "在脊髓中:与运动神经元形成突触", "信号向外传向肌肉", "股四头肌收缩:腿向前踢出"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "交感神经", "副交感神经"],
  ["离开中枢神经系统的位置", "胸段和腰段脊髓", "脑干和骶段脊髓"],
  ['ganglia', "靠近脊髓(神经节链)", "在靶器官内或靠近靶器官"],
  ["节前纤维", "短;释放乙酰胆碱", "长;释放乙酰胆碱"],
  ["节后纤维", "长;释放去甲肾上腺素(多数情况下)", "短;释放乙酰胆碱"],
  ["心率", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "加快"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["角膜", "透明的前部;承担大部分光的折射"], ["虹膜和瞳孔", "虹膜肌决定瞳孔的大小"], ["镜头", "通过改变形状来精细调节焦点"],
  ["视网膜", "视杆细胞(弱光)和视锥细胞(颜色、细节);中央凹全是视锥细胞"], ["视神经", "把信号传到脑;离开眼球处形成盲点"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["视觉", "眼:视网膜中的视杆细胞和视锥细胞", 'light'], ["听觉", "耳蜗:毛细胞", "声波"], ["平衡位置", "前庭和半规管:毛细胞", "头部的位置和转动"],
  ["味觉", "味蕾:味觉细胞", "食物中的化学物质"], ["嗅觉", "嗅上皮:嗅神经元", "空气中的化学物质"]];
