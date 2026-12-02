// Chapter 1, page by page: open-channel flow (rivers, canals, spillways). Text and charts on the left page; on the
// right, the camera, the lit thing and the scene. It builds on Fluids (Bernoulli, the momentum equation) and does not
// repeat them. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [SL, FA] = M.STREAMS, G = M.GATE, J = M.JUMP, C = M.CH, Wr = M.WEIR;

export const PAGES = [
  {
    kicker: "第 1 章", title: "明渠", sub: "有自由液面的水",
    body: `
      <p class="lede">在管中,水充滿整個斷面,由壓力推動。在河川、運河或溢洪道中,水面向空氣敞開:由<b>重力</b>推動水流,水深可以自由變化。</p>
      <p>這份自由使渠道變得有趣。同樣的流量可以又快又淺,也可以又慢又深,而從一種轉到另一種可能非常劇烈。圖中,水以 ${f(J.V1, 0)} m/s 的速度、${f(J.y1, 1)} m 的深度流入,忽然升起成為深 ${f(J.y2)} m 的紊流翻滾水體:這就是<b>水躍</b>。</p>
      <p>這一章用到流體力學的兩項工具,沿流線的能量(白努利)與控制體積的動量平衡,再加上一個新的數:<b>福祿數</b>,它把水流的速度與表面波的速度相比較。</p>
      <p class="hintline">圖中以真實速度的四分之一播放,水深畫成實際的三倍。點擊水面可以看到它的數值。</p>`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: "先快而淺,再慢而深",
  },
  {
    kicker: '1.1', title: "福祿數", sub: "漣漪能逆流而上嗎?",
    body: `
      <p class="lede">在深 <i>y</i> 的靜水中丟下一顆石子,漣漪以淺水波速 ${tex.inline(String.raw`c = \sqrt{gy}`)} 向外擴散。在溪流中,它還會以流速 <i>V</i> 被帶著走。兩者的比值就是<b>福祿數</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>在緩流(Fr &lt; 1,<b>亞臨界</b>)中,每個波環的上游邊緣仍以 ${f(-SL.up)} m/s 的速度向上游爬行:下游發生的事,在上游能感覺到。在急流(Fr &gt; 1,<b>超臨界</b>)中,每個波環都被沖走;波環充滿一個半角為 ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}° 的楔形,就像音爆的錐形。</p>
      <p>所以亞臨界流由下游控制(水壩、閘門),超臨界流則由上游控制。</p>`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: "緩流與急流中的漣漪",
  },
  {
    kicker: '1.2', title: "比能", sub: "同一流量,兩種水深",
    body: `
      <p class="lede">從渠底量起,水流單位重量的能量等於它的水深加上流速水頭。每公尺寬度的流量為 <i>q</i> 時,<i>V</i> = <i>q</i>/<i>y</i>:</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p>當 <i>q</i> = ${f(M.Q1, 1)} m²/s 時,這條曲線有一個最小值。令 <i>dE</i>/<i>dy</i> = 0,就得到<b>臨界水深</b>,此時 Fr = 1:</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>任何更大的 <i>E</i> 都可以在兩個<b>交替水深</b>下輸送,一個是亞臨界,一個是超臨界。閘門幾乎不耗損地讓兩者互換:閘門上游 ${f(G.y1, 3)} m、流速 ${f(G.V1)} m/s(Fr ${f(G.Fr1)}),閘門下方 ${f(G.y2, 3)} m、流速 ${f(G.V2)} m/s(Fr ${f(G.Fr2)}),兩者的 <i>E</i> 都是 ${f(G.E, 1)} m。</p>
      <p>離開閘門的水柱會收縮到開口的約 ${G.Cc},所以閘門離渠底 ${f(G.a, 2)} m。</p>`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: "比能曲線與水閘",
  },
  {
    kicker: '1.3', title: "水躍", sub: "動量決定,能量損失",
    body: `
      <p class="lede">當快而淺的水流遇上下游較慢的水,它無法平順地融入。它會跳起來。能量在翻滾水體中並不守恆,但流體力學中的動量平衡仍然成立:每公尺寬度上,兩端的靜水壓力使動量通量改變。由此得到<b>共軛水深</b>:</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>這裡 <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m、流速 ${f(J.V1, 0)} m/s,所以 Fr<sub>1</sub> = ${f(J.Fr1)},而 <i>y</i><sub>2</sub> = ${f(J.y2, 3)} m,流速 ${f(J.V2)} m/s(Fr<sub>2</sub> = ${f(J.Fr2)})。</p>
      <p>能量線從 ${f(J.E1, 3)} m 降到 ${f(J.E2, 3)} m。損失的水頭為</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>也就是入流能量的 ${f(J.frac * 100, 0)}%,每公尺寬度約 ${f(J.power / 1000, 1)} kW,轉成了紊流與熱。這就是溢洪道末端要接消能池的原因:水躍是把能量丟掉最安全的地方。</p>`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: "能量線在水躍處下降",
  },
  {
    kicker: '1.4', title: "均勻流", sub: "曼寧公式",
    body: `
      <p class="lede">遠離閘門與水躍的長渠道會穩定在一個固定水深,即<b>正常水深</b>,此時沿坡度 <i>S</i> 下拉的重力恰好與濕壁的摩擦力平衡。工程師用曼寧經驗公式(SI 單位)設計渠道:</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p><b>水力半徑</b> <i>R</i><sub>h</sub> 是水流斷面積除以<b>濕周</b>。對於這條混凝土渠道(<i>n</i> = ${C.n}),寬 ${f(C.b, 1)} m、水深 ${f(C.y, 1)} m、每公里下降 ${f(C.S * 1000, 0)} m:<i>A</i> = ${f(C.A, 1)} m²,<i>P</i> = ${f(C.P, 1)} m,<i>R</i><sub>h</sub> = ${f(C.R, 3)} m,所以 <i>V</i> = ${f(C.V)} m/s,<i>Q</i> = ${f(C.Q)} m³/s,為亞臨界(Fr = ${f(C.Fr)})。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: "水深 y(m)", ylabel: "流量 Q(m³/s)", cursors: ['manning'], label: "渠道中流量與水深的關係:Q 增加得比 y 快", h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">水深起伏變化,讀數隨之更新。</p>`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: "水流斷面積與濕周",
  },
  {
    kicker: '1.5', title: "量測流量", sub: "尖頂堰",
    body: `
      <p class="lede">要量測渠道的流量,可以讓水從一塊薄板上溢過。上游的水幾乎靜止;越過堰頂時,水依白努利原理加速,把速度 √(2<i>gh</i>) 沿溢流水深積分,就得到<b>堰公式</b>:</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i> 是堰頂以上的水頭,要在上游至少 4<i>H</i> 處讀取,那裡水面還沒有下降。<i>C</i><sub>d</sub> ≈ ${Wr.Cd} 考慮了下落水片(<b>水舌</b>)的收縮。對於寬 ${f(Wr.b, 1)} m 的堰頂與 <i>H</i> = ${f(Wr.H, 1)} m,<i>Q</i> = ${f(Wr.Q, 3)} m³/s。</p>
      <p>由於 <i>Q</i> 按 <i>H</i><sup>3/2</sup> 增長,在水頭小時水尺讀數差一公分就很要緊:水頭加倍,流量就乘以 2<sup>3/2</sup> = ${f(2 ** 1.5)}。</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: "水頭 H(m)", ylabel: "流量 Q(m³/s)", cursors: ['weir'], label: "堰流量與水頭的關係:Q 按 H 的二分之三次方增長", h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: "越過尖頂堰的水",
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `水躍在幾倍水深的渠道長度內,把快而淺的水流變成慢而深的水流。兩側的流量相同;動量平衡決定水深,翻滾水體消耗掉能量的差額。`,
    facts: () => [["q = y₁V₁ = y₂V₂", `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ["水頭損失", `${f(J.loss, 3)} m`]] },
  eline: { text: `能量線位於水面上方一個流速水頭 V²/2g 處。經過水躍時它下降:能量進入了紊流的翻滾水體。`,
    facts: () => [["E₁ = y₁ + V₁²/2g", `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ["E₂ = y₂ + V₂²/2g", `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ["E₁ − E₂", `${f(J.E1 - J.E2, 3)} m`], ["(y₂ − y₁)³ / 4y₁y₂", `${f(J.loss, 3)} m`]] },
  slow: { text: `亞臨界:波比水流快,所以擾動可以傳到上游。波環偏向一側,但仍把石子圍在裡面。`,
    facts: () => [["c = √(gy)", `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ["上游邊緣移動", `向上游 ${f(-SL.up)} m/s`], ["Fr", f(SL.Fr)]] },
  fast: { text: `超臨界:水流比波快,所以每個波環都被帶往下游,沒有任何東西傳到上游。波環停留在一個楔形之內。`,
    facts: () => [["c = √(gy)", `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ["Fr", f(FA.Fr)], ["楔形半角 sin⁻¹(1/Fr)", `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `同一流量下的曲線 E(y)。上支為亞臨界(主要是水深),下支為超臨界(主要是流速水頭)。兩者在臨界水深相交,那是能輸送 q 所需的最小能量。`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ["y_c = (q²/g)^(1/3)", `${f(M.YC, 3)} m`], ["E_min = 1.5 y_c", `${f(M.EMIN, 3)} m`], ["y_c 處的 V = √(g y_c)", `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `在某一能量處畫一條鉛直線,會與曲線相交兩次:就是兩個交替水深。在沒有損失時,閘門或平滑的落差能讓水流從一個水深轉到另一個。`,
    facts: () => [['E', `${f(G.E, 1)} m`], ["深:y、V、Fr", `${f(G.y1, 3)} m,${f(G.V1)} m/s,${f(G.Fr1)}`], ["淺:y、V、Fr", `${f(G.y2, 3)} m,${f(G.V2)} m/s,${f(G.Fr2)}`]] },
  gate: { text: `水在閘門後堆高(亞臨界),從閘門下方射出(超臨界)。能量線保持水平:做得好的閘門損失很小。`,
    facts: () => [['upstream', `${f(G.y1, 3)} m,速率 ${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m,速率 ${f(G.V2)} m/s`], ["收縮係數 C_c", G.Cc], ["開口 y₂ / C_c", `${f(G.a, 3)} m`]] },
  section: { text: `水流斷面積是水的橫斷面。對矩形渠道,它是 b·y。`,
    facts: () => [['b', `${f(C.b, 1)} m`], ["y(正常水深)", `${f(C.y, 1)} m`], ["A = by", `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ["Q = VA", `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `摩擦發生在水接觸渠道的地方:渠底與兩側壁,即 b + 2y。自由液面只與空氣摩擦,不計入。`,
    facts: () => [["P = b + 2y", `${f(C.P, 1)} m`], ["R_h = A/P", `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ["V = R^(2/3)S^(1/2)/n", `${f(C.V, 3)} m/s`]] },
  weir: { text: `堰使水流在已知的位置通過臨界水深,所以流量只取決於堰頂以上的水頭。`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `水頭是從堰頂高程量到未受擾動的水面,位置要夠遠的上游,使水面還沒有開始向堰頂下降。`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ["水尺至少設在", `上游 ${f(Wr.gauge, 1)} m`]] },
};
