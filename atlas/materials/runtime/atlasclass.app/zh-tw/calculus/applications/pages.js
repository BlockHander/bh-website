// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 8 章", title: "積分的應用", sub: "把切片加起來",
    body: `
      <p class="lede">定積分把很薄的切片加起來。改變切片的定義,同一個積分就能表示平均值、淨變化量、面積、體積或長度。</p>
      <p>圖中將 ${tex.inline(String.raw`y = \sqrt{x}`)} 與 ${tex.inline(String.raw`y = x/2`)} 之間的區域繞直線 <i>y</i> = −1 旋轉。立體的每一片切片都是<b>墊圈形</b>,也就是中間有孔的圓盤,厚度為 ${tex.inline('dx')},外半徑為 ${tex.inline(String.raw`R = \sqrt{x} + 1`)},內半徑為 ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)}。把它們全部加起來:</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>本章每一頁都走同樣的三個步驟:</p>
      <ul class="rules">
        <li>畫出一片切片,並用 <i>x</i>(或 <i>y</i>)表示它的大小</li>
        <li>找出切片從哪裡開始、到哪裡結束</li>
        <li>在該範圍內對切片的大小積分</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "一個區域變成立體",
  },
  {
    kicker: '8.1', title: "平均值", sub: "面積相同的高度",
    body: `
      <p class="lede"><i>f</i> 在 [<i>a</i>, <i>b</i>] 上的<b>平均值</b>,是 [<i>a</i>, <i>b</i>] 上與 <i>f</i> 下方區域面積相同的矩形之高:</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>對於 [0, 3] 上的 ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)}:${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)},所以 ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}。</p>
      <p>原因:把 <i>f</i> 在 <i>n</i> 個等長小段的中點取值,再求平均。這個平均數就是黎曼和除以 <i>b</i> − <i>a</i>,因此會趨近積分公式:</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>平均數</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p>因為 <i>f</i> 連續,所以它會在某處取到平均值(積分均值定理):${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)} 在 ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)}。不要把它和平均<i>變化率</i> ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)} 搞混。</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "對越來越多的取樣點取平均",
  },
  {
    kicker: '8.2', title: "沿直線的運動", sub: "位移與總路程",
    body: `
      <p class="lede">對速度積分,得到位置的變化量。對速率 |<i>v</i>| 積分,得到行經的路程。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>一個質點在 0 ≤ <i>t</i> ≤ 4 時 ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s,從 <i>x</i> = 0 出發。它在 <i>t</i> = 1 與 <i>t</i> = 3 時為零,質點在這兩處折返。就在這裡分段:</p>
      <table class="data">
        <tr><th>區間</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>運動</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>位移</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m:往回走的一段抵消了一段往前的位移。<b>路程</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m:每一段都要計入。質點最後停在 <i>x</i> = ${f(M.px(4))}。</p>
      <p>往下一層也是同樣的道理:${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}。</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "v(t) 下的有號面積",
  },
  {
    kicker: '8.3', title: "情境中的累積量", sub: "流入率、流出率",
    body: `
      <p class="lede">某個量從已知的值開始,以已知的速率變化:起始值加上變化率的積分。</p>
      <p>水槽在 <i>t</i> = 0 時有 ${M.TK.A0} L。水以 ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} 流入,並以 ${tex.inline(String.raw`D(t) = 1 + t`)} 流出,單位都是公升每分鐘,時間範圍為 0 ≤ <i>t</i> ≤ ${M.TK.T}。</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>檢查單位:L/min × min = L。在 <i>t</i> = ${M.TK.T} 時:${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L。</p>
      <p><b>水槽何時最滿?</b>${tex.inline(String.raw`A'(t) = R(t) - D(t)`)},它在 <i>t</i> = ${M.TK_TMAX} 時為零,且由 + 變為 −。再和端點比較:</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>藍色面積(流入多於流出)表示增加水量;紅色面積表示減少水量。</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "水槽的注水與排水",
  },
  {
    kicker: '8.4', title: "曲線間的面積", sub: "上減下,對 x 積分",
    body: `
      <p class="lede">把區域切成垂直的長條。每一條的高是(上 − 下),寬是 ${tex.inline('dx')};把它們加起來。</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} 與 ${tex.inline(String.raw`y = x^2`)} 在 ${tex.inline(String.raw`4x - x^2 = x^2`)} 處相交:即 <i>x</i> = 0 與 <i>x</i> = 2。在兩者之間取 <i>x</i> = 1 檢驗:3 對 1,所以 ${tex.inline(String.raw`4x - x^2`)} 在上方。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>上減下絕不會是負的,所以面積也不會是負的,即使區域延伸到 <i>x</i> 軸下方也一樣。積分上下限來自曲線的交點,而不是曲線與座標軸的交點。</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "掃過的長條",
  },
  {
    kicker: '8.5', title: "對 y 積分的面積", sub: "右減左",
    body: `
      <p class="lede">當曲線以 <i>y</i> 的函數表示 <i>x</i> 時,改用水平切片:長度為(右 − 左),厚度為 ${tex.inline('dy')}。</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} 與 ${tex.inline(String.raw`x = y + 2`)} 在 ${tex.inline(String.raw`y^2 = y + 2`)} 處相交:<i>y</i> = −1 與 <i>y</i> = 2。直線在右側。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p>若用 <i>x</i> 積分,需要兩個積分,因為下邊界在 <i>x</i> = 1 處改變(從 ${tex.inline(String.raw`-\sqrt{x}`)} 變成直線):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>選擇讓長條始終介於同兩條曲線之間的那個變數。</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "沿 y 方向的長條",
  },
  {
    kicker: '8.6', title: "超過兩個交點", sub: "在曲線交點處分段",
    body: `
      <p class="lede">若曲線在區間內交叉,上下位置會在該處互換。要在每個交點分段,或是對 |<i>f</i> − <i>g</i>| 積分。</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} 與 ${tex.inline(String.raw`g(x) = x`)} 在 ${tex.inline(String.raw`x^3 - 4x = 0`)} 處相交:<i>x</i> = −2、0、2。在 [−2, 0] 上,<i>f</i> 在上方(<i>x</i> = −1 時:2 對 −1);在 [0, 2] 上,則是 <i>g</i> 在上方。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>若不分段,兩部分會互相抵消:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>用計算機時,對絕對值積分;手算時,先找出每一個交點。</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "互相抵消的兩部分",
  },
  {
    kicker: '8.7', title: "截面:正方形與矩形", sub: "立在底面上的薄片",
    body: `
      <p class="lede">若立體的切片面積 <i>A</i>(<i>x</i>) 已知,則體積為 ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}:每一片厚板都是面積 × 厚度。</p>
      <p>底面是 ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)} 之下、<i>x</i> 軸之上的區域。垂直於 <i>x</i> 軸的切片是立在底面上的<b>正方形</b>,所以每邊長就是底面在該處的寬度 ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>若是高為底面一半的<b>矩形</b>,則 ${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} 與 ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}。</p>
      <p>邊長是底面橫跨的距離(上 − 下),絕不是離地面的高度。</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "底面上的正方形薄片",
  },
  {
    kicker: '8.8', title: "截面:三角形與半圓", sub: "相同底面,不同形狀",
    body: `
      <p class="lede">只有面積公式不同。用橫跨底面的邊長 <i>s</i>(<i>x</i>) 來表示,再積分。</p>
      <table class="data">
        <tr><th>截面</th><th>面積</th><th>此底面上的 <i>V</i></th></tr>
        ${row("正方形,邊長 <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("正三角形,邊長 <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("等腰直角三角形,股長 <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("半圓,直徑 <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>底面與先前相同,為 ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)},所以每個體積都是係數乘以 ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>以 <i>s</i> 為直徑的半圓,半徑是 <i>s</i>/2,所以面積為 ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}。把 <i>s</i> 當成半徑是常見的失誤。</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "三角形與半圓",
  },
  {
    kicker: '8.9', title: "圓盤法", sub: "讓區域繞軸旋轉",
    body: `
      <p class="lede">將區域繞著與它整段相接的軸旋轉。每一片垂直於軸的切片都是面積為 ${tex.inline(String.raw`\pi R^2`)} 的<b>圓盤</b>。</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)} 之下、0 ≤ <i>x</i> ≤ 4 的區域繞 <i>x</i> 軸旋轉:在 <i>x</i> 處的半徑就是曲線的高度 ${tex.inline(String.raw`R = \sqrt{x}`)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b>繞 <i>y</i> 軸</b>旋轉時,要水平切片,並對 <i>y</i> 積分。${tex.inline(String.raw`x = y^2`)} 與 <i>y</i> 軸之間、0 ≤ <i>y</i> ≤ 2 的區域,會得到半徑為 ${tex.inline('y^2')} 的圓盤:${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}。</p>
      <p>切片永遠垂直於旋轉軸,所以要沿著軸的方向積分。</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "繞 x 軸的圓盤",
  },
  {
    kicker: '8.10', title: "繞其他軸的圓盤", sub: "半徑是到旋轉軸的距離",
    body: `      <p class="lede">對任何旋轉軸而言,半徑就是從旋轉軸到曲線的距離:繞直線 <i>y</i> = <i>k</i> 時為 ${tex.inline(String.raw`|f(x) - k|`)},繞 <i>x</i> = <i>h</i> 時為 ${tex.inline(String.raw`|h - x(y)|`)}。</p>
      <p>將同一個區域(在 ${tex.inline(String.raw`y = \sqrt{x}`)} 之下,0 ≤ <i>x</i> ≤ 4)繞鉛直線 <i>x</i> = 4 旋轉。切片是水平的,所以對 <i>y</i> 從 0 積分到 2。在高度 <i>y</i> 處,區域從曲線 ${tex.inline(String.raw`x = y^2`)} 延伸到旋轉軸 <i>x</i> = 4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>區域的整條邊(<i>x</i> = 4,0 ≤ <i>y</i> ≤ 2)都貼著旋轉軸,所以沒有空洞:用圓盤,不是墊圈。</p>
      <p>把半徑寫成(較遠)−(較近),結果才會是正的;平方會掩蓋正負號的錯誤,卻掩蓋不了距離取錯。</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "繞 x = 4 的圓盤",
  },
  {
    kicker: '8.11', title: "墊圈法", sub: "中間有洞的圓盤",
    body: `      <p class="lede">當區域不接觸旋轉軸時,每片切片是一個<b>墊圈</b>:外圓盤減去內圓盤。</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)} 與 ${tex.inline(String.raw`y = x/2`)} 之間的區域(它們在 <i>x</i> = 0 和 4 相交),繞 <i>x</i> 軸旋轉。外半徑是較遠的曲線 ${tex.inline(String.raw`R = \sqrt{x}`)};內半徑是較近的 ${tex.inline(String.raw`r = x/2`)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>先把每個半徑平方,再相減。${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} 得到的是 ${f(M.WX.minusSquared)},那是另一個立體的體積。</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "繞 x 軸的墊圈",
  },
  {
    kicker: '8.12', title: "繞其他軸的墊圈", sub: "每個半徑都從旋轉軸量起",
    body: `      <p class="lede">兩個半徑都要從旋轉軸量起,而不是從 <i>x</i> 軸量起。</p>
      <p>同一個區域,繞 <i>y</i> = −1 旋轉。這條直線在區域下方,所以每個高度都要加 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p>是繞 <i>x</i> 軸墊圈體積的兩倍:孔和環都變大了。</p>
      <p>繞 <i>y</i> = 2(在區域上方)旋轉時,角色對調。直線 <i>y</i> = <i>x</i>/2 現在離得較遠:${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}、${tex.inline(String.raw`r = 2 - \sqrt{x}`)},以及 ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}。</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "繞 y = −1 的墊圈",
  },
  {
    kicker: "8.13 · BC", title: "弧長", sub: "與行經的距離",
    body: `      <p class="lede">曲線的一小段幾乎是直的:${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}。把各段加起來:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>對於 [0, 3] 上的 ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)},${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>從下方用弦逼近:每個多邊形都比曲線短,而且越來越接近。</p>
      <table class="data"><tr><th>弦數</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>長度</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>位於 ${tex.inline(String.raw`(x(t), y(t))`)} 的質點行進 ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)},也就是其速率的積分。當 <i>x</i> = <i>t</i>,${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)},速率為 ${tex.inline(String.raw`\sqrt{1 + t}`)},到 <i>t</i> = 3 時行進相同的 ${g(M.AL.len)}。</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "逼近曲線的弦",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "被平均的函數,以及它在 [0, 3] 上方的面積 7.5。", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "f 在 n 個等寬小段的中點取樣。它們的平均為 (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx:對寬度取的黎曼和。", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["取樣平均數", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "紅線是取樣值的平均;它會趨近平均值 2.5。圓點是 f 達到平均值的位置,x = c。", facts: s => [["目前平均數", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3:在 t = 1 之前和 t = 3 之後為正(向前運動),兩者之間為負。", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "軸上方的面積代表向前運動,軸下方代表向後運動。帶正負號相加得到位移;全部當作正的則得到路程。", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "質點的位置是 x(0) 加上到目前為止帶正負號的面積。它在 v = 0 處轉向。", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "兩個速率,單位為公升每分鐘。兩者相交處(t = 4),水量由上升轉為下降。", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "兩曲線之間的面積就是水的淨變化量:藍色是 R > D(增加),紅色是 D > R(減少)。", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "水量 = 起始水量 + 淨變化量。在 t = 4 時最滿,此時 R − D 由正變負。", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `t = 4 時 ${f(M.TK_MAX, 2)} L`]]; } },
  axCurves: { text: "上方為 y = 4x − x²,下方為 y = x²。它們在 x = 0 和 x = 2 相交,這就是積分上下限。", facts: () => [['meet', "x = 0, 2"], ["上 − 下", "4x − 2x²"]] },
  axRegion: { text: "目前為止的面積,是上方減下方從 0 到 x 的積分。", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["目前累積的面積", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "一條鉛直窄條:高度為上方減下方,寬度為 dx。它的面積是 (f − g) dx。", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² 開口向右;在 y = −1 到 y = 2 之間,直線 x = y + 2 位於它的右側。", facts: () => [['meet', '(1, −1), (4, 2)'], ["右 − 左", "y + 2 − y²"]] },
  ayRegion: { text: "對 y 積分,一個積分就夠了。對 x 積分,需要兩個,在 x = 1 分開。", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["目前累積的面積", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "一條水平窄條:長度為右減左,厚度為 dy。", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x 與 g(x) = x 相交三次:x = −2、0、2。", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "紅色:f 在上方。藍色:g 在上方。f − g 的帶號積分把藍色算成負的,所以兩者互相抵消。", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["目前的 ∫(f − g) dx", f(M.mxSigned(x))], ["目前的 ∫|f − g| dx", f(M.mxAbs(x))]]; } },
  mStrip: { text: "窄條總是從下方曲線延伸到上方曲線,不論哪一條在上。", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["在上方", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "底面位於地面:y = 2 − x²/2 與 x 軸之間的區域。它在 x 處的寬度就是該處正方形的邊長。", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 到 2"]] },
  sqSlabs: { text: "厚度為 dx、體積為 s² dx 的薄片。取極限時,它們的總和就是積分。", facts: () => [["顯示的薄片", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "x 處的截面:邊長為 s(x) 的正方形。", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "立在底面上的正三角形:面積為 (√3/4)s²。", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "立在底面上的半圓,直徑為 s:半徑 s/2,面積 (π/8)s²。", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "在同一個 x 處有相同的寬度 s(x),上面是兩種不同的形狀。", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "區域繞 x 軸旋轉一整圈。它的體積為 π∫R² dx,其中 R = √x。", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "y = √x 從 0 到 4 之下的區域。它整段都貼著旋轉軸,所以切片是完整的圓盤。", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "x 處的圓盤:半徑 √x,面積 πx,體積 πx dx。", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "等待旋轉完成"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "區域繞直線 x = 4 旋轉。垂直於它的切片是水平的,所以對 y 積分。", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "同一個區域,在 y = √x 之下。以 y 表示,它從 x = y² 延伸到 x = 4。", facts: () => [['y', "0 到 2"]] },
  dvDisc: { text: "高度 y 處的水平圓盤:半徑是從旋轉軸 x = 4 到曲線 x = y² 的距離。", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "等待旋轉完成"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "√x 與 x/2 之間的區域繞 x 軸旋轉:像一個挖掉圓錐的碗。", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["不是 π∫(R − r)²", f(M.WX.minusSquared)]] },
  wxRegion: { text: "介於 y = √x(離旋轉軸較遠)與 y = x/2(較近)之間。它們在 x = 0 和 x = 4 相交。", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "x 處的墊圈:外半徑 √x,內半徑 x/2。面積 π(R² − r²)。", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "等待旋轉完成"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "同一個區域繞 y = −1(紅線)旋轉。兩個半徑都從這條線量起。", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "和上一頁是同一個區域;只有旋轉軸移動了。", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "x 處的墊圈:外半徑 √x + 1,內半徑 x/2 + 1。", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "等待旋轉完成"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2),所以 dy/dx = √x,且 √(1 + (dy/dx)²) = √(1 + x)。", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "等距點之間的 n 條弦。每條都比它的弧短,所以總和也比曲線短,並且向 14/3 上升。", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t,y = (2/3)t^(3/2)。它的速率為 √(x′² + y′²) = √(1 + t);到目前為止的路程就是它的積分。", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
