// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "第 7 章", title: "光譜學", sub: "化學家如何看見結構",
    body: `
      <p class="lede">沒有人看過乙酸乙酯而見到它的原子。我們知道它的結構,是因為它對光、磁鐵與電子束的反應,只有那種結構才做得出來。</p>
      <p>圖中是它的質子核磁共振譜:三個訊號,每種氫各一個,高度比為 3 : 2 : 3,形狀則反映各組氫的鄰居。</p>
      <p>本章涵蓋四種標準工具:<b>質譜法</b>(分子的質量與碎片)、<b>紅外線</b>(它有哪些鍵),以及 <b>¹H</b> 與 <b>¹³C 核磁共振</b>(它的氫與碳如何連接)。</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "乙酸乙酯的 ¹H 核磁共振譜",
  },
  {
    kicker: '7.1', title: "質譜法", sub: "質量與同位素",
    body: `
      <p class="lede">質譜儀從每個分子打出一個電子,產生自由基陽離子,即<b>分子離子</b> M<sup>+</sup>。離子依質荷比 <i>m/z</i> 分選;電荷為 1 時,它就是質量。</p>
      <p>許多分子離子會裂解,碎片也會被記錄下來。最高的峰是<b>基峰</b>,設為 100。2,2-二甲基丙烷完全看不到 M<sup>+</sup>:它立刻裂解成 tert-丁基陽離子,<i>m/z</i> 57。</p>
      <p><b>同位素會留下指紋。</b>氯有 ${M.ISO.Cl[0][1]}% 是 ³⁵Cl,${M.ISO.Cl[1][1]}% 是 ³⁷Cl,所以含一個 Cl 的化合物會出現約 3 : 1 的 M 與 M+2(CH<sub>3</sub>Cl:50 與 52)。溴約有一半是 ⁷⁹Br,一半是 ⁸¹Br:M 與 M+2 幾乎是 1 : 1(CH<sub>3</sub>Br:94 與 96)。碳有 1.1% 是 ¹³C,會多出一個小小的 M+1。</p>
      <p><b>高解析度</b>儀器能把質量量到小數點後四位,足以區分整數質量相同的不同分子式。</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "CH₃Cl 與 CH₃Br 的分子離子",
  },
  {
    kicker: '7.2', title: "紅外線光譜法", sub: "有哪些鍵",
    body: `
      <p class="lede">鍵會振動,每個鍵以一個頻率伸縮,該頻率由鍵的強度與它連接的質量決定,就像兩個重物之間的彈簧。那個頻率的紅外光會被吸收。</p>
      <p>紅外線光譜以<b>波數</b>作圖,即 1/λ,單位 cm<sup>−1</sup>,與頻率成正比。鍵愈強、原子愈輕,振動愈快:波數愈高。</p>
      <ul>
        <li><b>${ir('O–H').name}</b>:${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>,因氫鍵而變寬。</li>
        <li><b>${ir('C–H').name}</b>:${ir('C–H').lo}–${ir('C–H').hi},幾乎存在於每個有機化合物中。</li>
        <li><b>C=O</b>:從 1670 到 1780 的強而尖的吸收帶;酮在 ${ir('C=O').at} 附近,酯在 1735 附近,飽和醛在 1730 附近。</li>
        <li><b>C≡C</b>:2100–2260;<b>N–H</b>:3300–3500,比 O–H 更尖。</li>
      </ul>
      <p>所以一眼就能回答:有沒有 C=O?有沒有 O–H?1500 cm<sup>−1</sup> 以下是擁擠的<b>指紋區</b>,每個化合物各不相同,但很難逐一讀出每條吸收帶。</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "伸縮振動的鍵與它們的吸收帶",
  },
  {
    kicker: '7.3', title: "¹H 核磁共振:化學位移", sub: "每種 H 出現的位置",
    body: `
      <p class="lede">在強磁場中,每個 ¹H 核可以順著或逆著磁場排列,而適當頻率的無線電波會使它翻轉。每個 H 周圍的電子對它有一點屏蔽,所以處於不同環境的 H,吸收的頻率略有不同。</p>
      <p><b>化學位移</b> δ(單位 ppm,以參考物四甲基矽烷為 δ 0)指出位置。附近的電負性原子與 π 鍵會把電子密度拉走:H 就<b>去屏蔽</b>,出現在更左邊(δ 較大)。</p>
      <p>乙酸乙酯有三種 H:</p>
      <ul>
        <li>${sC.name}:δ ${sC.d},${sC.why}(烷基 CH<sub>3</sub>,0.7–1.3)。</li>
        <li>${sA.name}:δ ${sA.d},${sA.why}(2.0–2.4)。</li>
        <li>${sB.name}:δ ${sB.d},${sB.why}(3.3–4.5)。</li>
      </ul>
      <p><b>等價的 H</b> 給出一個訊號。每個訊號下的<b>面積</b>與它有多少個 H 成正比:這裡是 3 : 2 : 3。再往外:烯基 H 4.5–6.5,芳香族 6.5–8.0,醛 9.7–10.0,羧酸 11–12。</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "三種 H,三個訊號",
  },
  {
    kicker: '7.4', title: "¹H 核磁共振:分裂", sub: "數鄰居",
    body: `
      <p class="lede">每個 H 也會感受到下一個碳上 H 的微小磁性,它們可以順著或逆著磁場。它的訊號分裂成多條線。</p>
      <p><b>n + 1 規則。</b>一組 H 若在相鄰的碳上有 <i>n</i> 個等價的鄰居,就給出 <i>n</i> + 1 條線,強度依帕斯卡三角形:</p>
      <table class="data"><tr><th>鄰居數 <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>線數</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>名稱</td><td>單峰</td><td>雙峰</td><td>三重峰</td><td>四重峰</td></tr></table>
      <p>乙酸乙酯的 O–CH<sub>2</sub> 有三個鄰居(CH<sub>3</sub>):<b>四重峰</b>。那個 CH<sub>3</sub> 有兩個鄰居(CH<sub>2</sub>):<b>三重峰</b>。乙醯基的 CH<sub>3</sub> 在下一個碳上沒有 H:<b>單峰</b>。面積為 2 : 3 的一個四重峰加一個三重峰,是乙基的特徵。</p>
      <p>線與線之間的間距是<b>耦合常數</b> <i>J</i>,這裡是 ${M.J} Hz,而互相使對方分裂的兩組有相同的 <i>J</i>。它在任何磁場強度下都一樣,所以以 ppm 表示時,在較強的磁鐵上線會靠得更近:在 ${M.MHZ} MHz 下,${M.J} Hz 是 ${(M.J / M.MHZ).toFixed(2)} ppm。</p>
      <p>O 或 N 上的 H 通常交換得很快,既不分裂別人,也不被分裂。</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "一個四重峰與一個三重峰",
  },
  {
    kicker: '7.5', title: "¹³C 核磁共振", sub: "每種碳一條線",
    body: `
      <p class="lede">只有 1.1% 的碳是 ¹³C,它和 ¹H 一樣有核自旋。光譜通常這樣測量,使每種碳只給出一條線,沒有分裂。</p>
      <p>範圍更寬,從 0 到 220 ppm。sp³ 碳落在 0 到 90;sp² 碳在 110 到 220;羰基碳在最左邊,160 到 220。乙酸乙酯:${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}。</p>
      <p><b>數線數就是數碳的種類。</b>對稱使碳等價:苯只給出一條線,六個碳的己烷鏈只有三條。</p>
      <p>線的高度並不像 ¹H 的面積那樣與碳的數目成正比;沒有 H 的碳(如 C=O)通常較弱。</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "乙酸乙酯的 ¹³C 譜",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "氯甲烷。它的 Cl(紅色)不是 ³⁵Cl 就是 ³⁷Cl。", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "溴甲烷。它的 Br(紅色)是 ⁷⁹Br 或 ⁸¹Br,機會幾乎均等。", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "CH₃Cl 的分子離子:含 ³⁵Cl 的是 50,含 ³⁷Cl 的是 52,約 3 : 1。", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "CH₃Br 的分子離子:94 與 96,幾乎相等。", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "乙醇:它的 O–H 伸縮振動,吸收在 3400 cm⁻¹ 附近。", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "丙酮:它的 C=O 伸縮振動在 1715 cm⁻¹ 強烈吸收;它的 C–H 在 2900 附近。", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "常見的鍵吸收的位置,波數向右遞減,如同光譜圖。", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "此刻正在伸縮的鍵的吸收帶。", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "乙酸乙酯。亮起的訊號所對應的 H 為紅色。", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "完整的 ¹H 譜:1.26 處是三重峰,2.04 處是單峰,4.12 處是四重峰。", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d},${x.n}H`]) },
  signal: { text: "亮起的訊號,以及產生它的 H。", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "乙基:亮起的 H(紅色)被它們的鄰居(藍色)分裂。", facts: () => [['CH₂', "3 個鄰居:四重峰"], ['CH₃', "2 個鄰居:三重峰"]] },
  quartet: { text: "O–CH₂ 訊號特寫:四條線,1 : 3 : 3 : 1,相隔 7.2 Hz。", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "CH₃ 訊號特寫:三條線,1 : 2 : 1。", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "乙酸乙酯的四個不同的碳;亮起的那個為紅色。", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "¹³C 譜:每種碳一條線。", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "分子上亮起的碳所對應的線。", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
