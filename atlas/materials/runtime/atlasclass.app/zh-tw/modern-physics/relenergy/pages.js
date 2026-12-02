// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: "第 3 章", title: "相對論能量", sub: "動量、E = mc² 與粒子反應",
    body: `
      <p class="lede">如果空間與時間在不同參考系之間會改變,動量與能量也必須跟著改變,否則動量守恆會在一個參考系成立、在另一個參考系卻失效。這個修正在日常速率下很小,在接近 <i>c</i> 時卻非常巨大。</p>
      <p>它的核心就是這張圖:一個直角三角形。一條直角邊是粒子的靜止能 <i>mc</i><sup>2</sup>,永遠不變。另一條是它的動量乘以 <i>c</i>,隨著它加速而增加。斜邊是它的總能量 <i>E</i>。沒有質量的光子,則是把三角形壓扁:<i>E</i> = <i>pc</i>。</p>
      <p>由此可以導出鎖在質量中的能量、原子核等束縛系統所缺少的質量,以及每一次粒子衰變與碰撞的收支計算。</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "相對論動量", sub: "p = γmv",
    body: `
      <p class="lede">一旦用上速度的勞侖茲轉換,牛頓的動量 <i>mv</i> 在不同參考系看的碰撞中就不守恆。在每個參考系中都守恆的量是</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>這裡的 <i>m</i> 是粒子的質量,在每個參考系中都相同。在低速時 γ ≈ 1,這就是牛頓的 <i>mv</i>。接近 <i>c</i> 時,動量無限增大,而速率始終低於 <i>c</i>。</p>
      <p><b>例題。</b>以 ${M.EX1.beta}<i>c</i> 運動的電子,γ = ${f(M.EX1_RATIO, 2)},所以它的動量是牛頓值的 ${f(M.EX1_RATIO, 2)} 倍:</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>牛頓第二定律以 <i>F</i> = <i>dp</i>/<i>dt</i> 的形式保留下來。定力使 <i>p</i> 穩定增加,但每多一份動量換來的速率越來越少。右側的圖中,定力從靜止開始作用:牛頓計算的速率越過 <i>c</i>;真實的速率趨近它,卻永遠到不了。這就是為什麼有質量的粒子不可能被推到光速。</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "動量無限增大,速率低於 c",
  },
  {
    kicker: '3.2', title: "能量與質量", sub: "E = γmc²,以及靜止能 mc²",
    body: `
      <p class="lede">用 <i>F</i> = <i>dp</i>/<i>dt</i> 且 <i>p</i> = γ<i>mv</i>,把粒子從靜止加速所做的功,就是它的動能:</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>這啟發我們把它拆成 <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>:<b>總能量</b> <i>E</i> = γ<i>mc</i><sup>2</sup>,減去<b>靜止能</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup>,即使粒子靜止也具有的能量。在低速時 (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>,也就是牛頓的值。接近 <i>c</i> 時它無限增大。</p>
      <p><b>例題。</b>一個電子(<i>mc</i><sup>2</sup> = ${MV.e} MeV)從靜止經 ${f(M.EX2.K, 2)} MV 加速,獲得 <i>K</i> = ${f(M.EX2.K, 2)} MeV:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>它的總能量是 ${f(M.EX2_E, 3)} MeV。若用牛頓的 ½<i>mv</i><sup>2</sup> = <i>K</i>,會得到 <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>,比光還快。</p>
      <p>靜止能很大:任何東西的 1 克,都有 <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J,約等於 ${f(M.GRAM_TNT / 1000, 0)} 千公噸 TNT 的能量。粒子物理學家用 MeV/<i>c</i><sup>2</sup> 來量質量:電子是 ${MV.e} MeV/<i>c</i><sup>2</sup>,質子是 ${MV.p}。</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "v → c 時動能無限增大",
  },
  {
    kicker: '3.3', title: "能量與動量合在一起", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede">從 <i>E</i> = γ<i>mc</i><sup>2</sup> 與 <i>p</i> = γ<i>mv</i> 消去 <i>v</i>,得到物理學家最常用的關係:</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>這就是圖中的直角三角形。它的好處是不需要速率:動量由磁場中軌跡的曲率量出,能量則由熱量計量出。動量以 MeV/<i>c</i> 為單位,所以 <i>pc</i> 的單位是 MeV。</p>
      <p><b>例題。</b>一個質子的動量為 ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>對沒有質量的粒子,例如光子,<i>E</i> = <i>pc</i>,而 <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1:它必須以 <i>c</i> 運動。當 <i>pc</i> ≫ <i>mc</i><sup>2</sup> 時,任何粒子都有 <i>E</i> ≈ <i>pc</i>,並以接近 <i>c</i> 的速率運動:這稱為<b>極端相對論性</b>。</p>
      <p>靜止能在每個參考系中都相同;<i>E</i> 與 <i>p</i> 會改變,但 <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> 不變,就像時空間隔不變一樣。</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "能量–動量三角形",
  },
  {
    kicker: '3.4', title: "質量與結合能", sub: "束縛系統比它的各部分還輕",
    body: `
      <p class="lede">能量有質量:系統的質量是它在自己的靜止參考系中的總能量除以 <i>c</i><sup>2</sup>。當各部分結合在一起並放出能量時,束縛系統的質量比分開時各部分的質量少。這個差乘以 <i>c</i><sup>2</sup>,就是<b>結合能</b>:再把系統拆開所需要的能量。</p>
      <p><b>例題。</b>一個質子與一個中子互相捕獲,形成氘核(重氫的原子核),並放出一個伽瑪射線。以 MeV/<i>c</i><sup>2</sup> 為單位:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>這是質量的 ${f(M.D_FRAC * 100, 2)}%,由伽瑪射線帶走。用能量至少 ${f(M.D_B, 2)} MeV 的伽瑪射線照射氘核,就能再把它拆開。</p>
      <p>原子也是如此,但小到根本察覺不到:氫的 13.6 eV 結合能只占它質量的 ${sci(M.H_FRAC)}。原子核每個粒子的結合能大了約百萬倍,這就是為什麼核反應釋放的能量比化學反應多了百萬倍(第 6 章)。</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "氘核比它的各部分還輕",
  },
  {
    kicker: '3.5', title: "粒子衰變", sub: "能量與動量都守恆",
    body: `
      <p class="lede">在衰變或碰撞中,總能量(含靜止能)與總動量都守恆。質量不守恆:靜止能可以變成動能,也可以變回來。</p>
      <p><b>例題。</b>一個靜止的正 π 介子(${MV.pi} MeV/<i>c</i><sup>2</sup>)衰變成一個緲子(${MV.mu} MeV/<i>c</i><sup>2</sup>)與一個微中子(視為無質量)。π 介子沒有動量,所以兩者以大小相等、方向相反的動量 <i>p</i> 離開。能量守恆:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>緲子的能量是 √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV,所以它的動能只有 ${f(M.PI_KMU, 2)} MeV,以 <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i> 運動。微中子以接近 <i>c</i> 的速率帶走 ${M.PI_ENU.toFixed(1)} MeV。失去的 ${f(M.PI_Q, 1)} MeV 靜止能被兩者分享,但極不均等:動量相等,表示較輕的粒子拿走大部分能量。</p>
      <p>只有當母粒子的靜止能至少等於產物的總靜止能時,靜止的衰變才可能發生。同樣的收支計算,也決定了加速器要產生新粒子所需的<b>臨界</b>能量。</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "動量相等,能量不等",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "靜止能 mc²:粒子在自己的靜止參考系中具有的能量。每位觀察者都同意這個值。", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "動量乘以 c。當速率趨近 c 時,它無限增大。", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "總能量 E,即斜邊。超出 mc² 長度的淡色部分是動能。", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "光子沒有靜止能:它的三角形沒有垂直的邊,E 正好等於 pc。", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "p = γmv 對 v。低速時等於牛頓的 mv,朝 c 無限上升。", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "牛頓的動量 mv。它在 v = c 時只達到 mc,並且會繼續增加。", facts: () => [] },
  push: { text: "從靜止開始、定力作用下的速率:v/c = (Ft/mc)/√(1 + (Ft/mc)²)。牛頓的直線在 Ft = mc 時越過 c。", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "K = (γ − 1)mc² 對 v。低速時與 ½mv² 吻合,接近 c 時無限上升。", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "牛頓的 ½mv²。在 v = c 時它只有 ½mc²。", facts: () => [] },
  ebar: { text: "總能量 γmc² 以長條表示:靜止能(灰色),上面是動能(紅色)。", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "一個質子(灰色)與一個中子(白色)。分開且靜止時,它們的質量就是直接相加。", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "它們結合時放出的伽瑪射線。它帶走結合能,也帶走缺少的質量。", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "結合前後的質量,從 1874.5 MeV/c² 往上。紅色部分是以伽瑪射線形式離開的質量。", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["結合能", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "一個靜止的正 π 介子,即將衰變。它有能量,但沒有動量。", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "緲子。它很重,所以動量換不到多少速率:它的大部分能量是靜止能。", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "微中子,質量幾乎為零:與緲子動量相同,E = pc,速率幾乎是 c。", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
