// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: "第 7 章", title: "非線性系統", sub: "平衡點、線性化與週期軌道",
    body: `
      <p class="lede">單擺遵守 ${t(String.raw`\theta'' = -\sin\theta`)}(長度取為等於 <i>g</i>,單位任意)。寫成方程組,設 ω = θ′:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>正弦函數使它成為<b>非線性</b>:θ(<i>t</i>) 沒有初等函數的公式。但相平面仍然顯示了一切。把 ${t(String.raw`\omega' = -\sin\theta`)} 乘以 ω 再積分,得到能量</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>沿每一條軌跡都是常數,所以軌跡就是它的等位曲線。小擺幅(<i>E</i> &lt; 1)是繞著下垂靜止點的封閉迴圈。大擺幅(<i>E</i> &gt; 1)會越過頂點並跑向側邊:單擺在旋轉。它們之間藍色的是<b>分隔線</b> <i>E</i> = 1,也就是剛好到達頂點的擺動。</p>
      <p>從 2 rad 釋放時,單擺擺回原處需要 ${f(M.PEND_PER)},而不是小擺幅的 ${f(M.SMALL_PER)}:大擺幅比較慢。本章不必解方程式,就能讀懂這類圖:平衡點(7.1)、捕食者(7.2)、競爭者(7.3)與極限環(7.4)。</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "相平面中的單擺",
  },
  {
    kicker: '7.1', title: "平衡點與線性化", sub: "放大觀察不動點",
    body: `
      <p class="lede">加入摩擦:${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}。方程組 ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} 有<b>平衡點</b>,也就是兩個變化率都為零的點,位於 ω = 0 與 ${t(String.raw`\sin\theta = 0`)}:垂下(θ = 0、2π)與在頂端保持平衡(θ = π)。</p>
      <p>在平衡點附近,非線性系統的行為像線性系統。把每個變化率換成它的切平面,也就是它的泰勒展開的線性項。偏導數組成的矩陣就是<b>雅可比矩陣</b>:</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>在 (0, 0):${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)},${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}。這是<b>螺旋匯</b>:擺動逐漸消失。</li>
        <li>在 (π, 0):${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)},${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}。這是<b>鞍點</b>:在頂端保持平衡,卻會倒下。</li>
      </ul>
      <p>當特徵值的實部不為零時,線性的類型可以沿用到非線性系統(哈特曼–格羅斯曼定理);中心則不行,因為一個小小的非線性項可以把它變成緩慢的螺旋。紅色單擺越過頂端轉了一圈,最後停在 2π,也就是再多轉一圈之後的位置。</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "有阻尼的單擺",
  },
  {
    kicker: '7.2', title: "捕食者與獵物", sub: "羅特卡–沃爾泰拉方程式",
    body: `
      <p class="lede">獵物 <i>x</i> 單獨存在時會成長;捕食者 <i>y</i> 單獨存在時會滅絕;兩者相遇的頻率與 <i>xy</i> 成正比,它餵養捕食者,卻消耗獵物:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>平衡點是 (0, 0),一個鞍點,以及 (${M.LV_EQ.join(', ')}),在那裡每個族群都讓另一個保持穩定。在那裡雅可比矩陣是 ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)},${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}:一個中心,單靠線性化無法確定它。</p>
      <p>把兩個方程式相除並分離變數,就能解決。這個量</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>在每個解上都是常數,所以軌道就是它的封閉等位曲線。族群永遠在循環:獵物暴增,捕食者跟著增加,獵物崩潰,捕食者挨餓。在右邊,獵物(藍色)先到達峰值,捕食者(紅色)隨後。</p>
      <p>從 (3, 4.5) 出發的紅色軌道繞一圈需要 ${f(M.LV_PER)};小軌道需要 ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}。對任何一個週期取平均,族群數量都等於平衡點 (3, 2)。</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "捕食者與獵物",
  },
  {
    kicker: '7.3', title: "競爭的物種", sub: "共存或排除",
    body: `
      <p class="lede">吃同一種食物的兩個物種,各自以邏輯斯蒂方式成長,並互相擁擠:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>令兩個變化率為零,得到四個平衡點。它們的雅可比矩陣:</p>
      <ul>
        <li>(0, 0):λ = 1、0.75,是源點。小族群會成長。</li>
        <li>(1, 0) 與 (0, 0.75):鞍點(λ = −1、0.25 與 0.25、−0.75)。任一物種單獨存在時,都可能被另一個入侵。</li>
        <li>(0.5, 0.5):λ = ${f(nodeEv[0], 3)}、${f(nodeEv[1], 3)},是<b>穩定節點</b>。</li>
      </ul>
      <p>每條兩個物種都存在的軌跡,最後都到達 (0.5, 0.5):它們<b>共存</b>。紅色那條從 <i>x</i> 接近它的環境容納量、<i>y</i> 只有少數開始;<i>y</i> 入侵之後,兩者一起穩定下來。</p>
      <p>結果取決於每個物種對另一個施加多大的壓力。這裡任一物種在自己的環境容納量時,仍然留有空間讓另一個入侵(兩個單一物種的點都是鞍點),所以它們共存。如果競爭更激烈,那些點就會變成穩定的,中間那個點變成鞍點,最後只有一個物種獲勝,哪一個獲勝則取決於起點:這就是<b>競爭排斥</b>。</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "兩個物種一起穩定下來",
  },
  {
    kicker: '7.4', title: "極限環", sub: "孤立的封閉軌道",
    body: `
      <p class="lede">范德波爾振盪器起初是真空管電路的模型,它的阻尼會改變正負號:</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>當 |<i>x</i>| &lt; 1 時阻尼為負,會把能量注入;當 |<i>x</i>| &gt; 1 時阻尼為正,會把能量耗掉。唯一的平衡點,也就是原點,有 ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} 與 ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}:這是螺旋源。</p>
      <p>小的振盪會增大,大的會縮小,所以兩者都趨近介於它們之間的一條封閉軌道,也就是藍色的<b>極限環</b>。與中心的軌道不同,它是孤立的:附近的軌跡從內側與外側盤旋趨向它。不論起點在哪裡,它都讓 <i>x</i> 在 ±${f(M.VDP_AMP)} 之間擺動,週期為 ${f(M.VDP_PER)}。</p>
      <p><b>龐加萊–本迪克森定理</b>說,這就是平面上唯一的新現象:一條遠離平衡點的有界軌跡,必定趨近一條封閉軌道。在三維中有更多的空間,包括混沌。</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "范德波爾極限環",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "在每個狀態 (θ, ω) 上,它移動的方向:(ω, −sin θ)。", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "軌跡是能量 ω²/2 − cos θ 的等位曲線:能量低於 1 時是封閉迴圈,高於 1 時是延伸出去的曲線。", facts: () => [["畫出的能量", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "能量恰好為 1:ω = ±2cos(θ/2)。它要花無限長的時間才能到達頂端。", facts: () => [["頂端在", "θ = ±π"]] },
  pendEq: { text: "垂下處 θ = 0 與 ±2π:中心。在頂端保持平衡處 θ = ±π:鞍點。", facts: () => [['stable', 'hanging'], ['unstable', "在上方"]] },
  pendRun: { text: "從 2 rad 靜止釋放:能量為 −cos 2,是一條封閉迴圈。", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "單擺本身,隨著紅點擺動。", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "有阻尼的斜率場:摩擦使每個箭頭都向 ω = 0 傾斜。", facts: () => [['damping', '0.5']] },
  dFamily: { text: "每條軌跡都盤旋進入某個垂下的靜止點,有些在越過頂端轉了一圈之後才進入。", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "(0, 0) 與 (2π, 0) 是螺旋匯;(π, 0) 是鞍點。", facts: () => [["0 處的 λ", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["π 處的 λ", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "從 (0.8, 2.8) 出發:越過頂端一次,然後停在 2π。", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "捕食者低於 2 時獵物成長;獵物高於 3 時捕食者成長。", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "繞著 (3, 2) 的封閉軌道,是 V = 0.25x − 0.75 ln x + 0.5y − ln y 的等位曲線。", facts: () => [["小軌道的週期", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2):中心,兩個族群都穩定。(0, 0):鞍點。", facts: () => [["(3, 2) 處的 λ", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "從 (3, 4.5) 出發的一個週期;V 在整圈中保持不變。", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "同一個週期對時間的關係:獵物(藍色)先升後降,捕食者(紅色)跟隨。", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "兩個競爭物種的斜率場。", facts: () => [['equilibria', '4']] },
  cFamily: { text: "當兩個物種都存在時,每條軌跡最後都到達 (0.5, 0.5)。", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0) 是源點;(1, 0) 與 (0, 0.75) 是鞍點(空心);(0.5, 0.5) 是穩定節點(實心)。", facts: () => [["(0.5, 0.5) 處的 λ", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "從 (1.3, 0.05) 出發:y 入侵,兩者都穩定在 (0.5, 0.5)。", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "范德波爾斜率場:x′ = y,y′ = (1 − x²)y − x。", facts: () => [["0 處的 λ", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "極限環:唯一的封閉軌道,從兩側都趨近它。", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "從不穩定原點附近的 (0.1, 0) 出發:盤旋向外,趨向極限環。", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "從外側的 (−0.5, 3.4) 出發:向內盤旋趨向極限環。", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
