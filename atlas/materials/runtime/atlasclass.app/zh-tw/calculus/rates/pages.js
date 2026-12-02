// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "第 4 章", title: "導數的應用情境", sub: "有意義的變化率",
    body: `
      <p class="lede">導數就是變化率:一個量隨另一個量變化的快慢。在真實情境中,它有單位和正負號,也能回答問題。</p>
      <p>水以穩定的每分鐘 ${f(M.CONE.q, 1)} m³ 注入這個圓錐,水位卻越升越慢。在深度 ${M.CONE.at} m 時,水位每分鐘上升 ${f(M.CONE_DH, 3)} m;導數精確說出它升得多快,以及為什麼變慢。</p>
      <p>本章把導數解讀為移動質點的速度,以及冷卻、成長與注水的變化率。它連結一起變化的變化率(<b>相關變化率</b>),用切線估計數值(<b>線性化</b>),並用導數求 0/0 與 ∞/∞ 型的極限(<b>羅必達法則</b>)。</p>
      `,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "注水的圓錐形水槽",
  },
  {
    kicker: '4.1', title: "情境中的導數", sub: "單位與正負號",
    body: `
      <p class="lede">若 <i>y</i> = <i>f</i>(<i>x</i>),則 <i>f</i> ′(<i>x</i>) 是 <i>y</i> 對 <i>x</i> 的變化率。它的單位是每單位 <i>x</i> 所對應的 <i>y</i> 的單位;它的正負號表示 <i>y</i> 是上升還是下降。</p>
      <p>倒出時 ${M.COFFEE.T0} °C 的咖啡在 ${M.COFFEE.room} °C 的室內冷卻:${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)},<i>t</i> 的單位為分鐘。紅色切線的斜率是</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>意義:</b>在 <i>t</i> = ${T10} 分鐘時,咖啡的溫度正以每分鐘 ${f(-M.DT_AT)} °C 的速率<i>下降</i>。完整的答案要說明該量、時刻、方向與單位。</p>
      <p>這並不表示咖啡在前 ${T10} 分鐘內降了 ${f(-M.DT_AT)} °C:那個平均變化率是 (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/min。而由於 ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)},冷卻本身正在變慢。</p>
      `,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "一杯逐漸變涼的咖啡",
  },
  {
    kicker: '4.2', title: "位置、速度、加速度", sub: "沿直線的運動",
    body: `
      <p class="lede">對於沿直線運動、位置為 <i>x</i>(<i>t</i>) 的質點,速度為 <i>v</i> = <i>x</i>′,加速度為 <i>a</i> = <i>v</i>′ = <i>x</i>″。</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>所以 <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3),<i>a</i> = 6<i>t</i> − 12。當 <i>v</i> = 0 時質點<b>靜止</b>:在 <i>t</i> = 1 與 <i>t</i> = 3。只有在 <i>v</i> 變號之處才會<b>改變方向</b>,這兩處都是。它在 0 &lt; <i>t</i> &lt; 1 與 <i>t</i> &gt; 3 時向右移動(<i>v</i> &gt; 0),在 1 &lt; <i>t</i> &lt; 3 時向左。直線旁的軌跡把每一段畫在各自的車道上。</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>從 0 到 4 s,它的位移是 ${f(M.px(4), 0)} m,但行經的路程是 ${f(M.pdist(4), 0)} m:先出去、再回來、又再出去。</p>
      `,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "一個質點與它的圖形",
  },
  {
    kicker: '4.3', title: "加速或減速", sub: "比較 v 與 a 的正負號",
    body: `
      <p class="lede">速率是 |<i>v</i>|。當 <i>v</i> 與 <i>a</i> 同號時,質點<b>加速</b>;當兩者異號時,質點<b>減速</b>。</p>
      <p>只有加速度為負,並不表示在減速:在 1 &lt; <i>t</i> &lt; 2 時兩者都是負的,所以質點向左越移越快。陰影帶標示加速的區段。</p>
      <table class="data">
        <tr><th>區間</th><th><i>v</i></th><th><i>a</i></th><th>速率</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>減速</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>加速</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>減速</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>加速</td></tr>
      </table>
      <p>在 <i>t</i> = 2 時,<i>a</i> = 0,向左的速率達到最大值 ${f(-M.pv(2), 0)} m/s。在速度圖上,這條規則一眼就能看出:只要圖形遠離 <i>t</i> 軸,質點就在加速。</p>
      `,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "同號或異號",
  },
  {
    kicker: '4.4', title: "其他情境中的變化率", sub: "對任何量而言",
    body: `      <p class="lede">變化率不一定是對時間而言。任一量對另一個量的導數,其單位是前者單位除以後者單位。</p>
      <p>氣球的體積取決於半徑:${tex.inline(String.raw`V = \tfrac43\pi r^3`)},其中體積單位為 cm³,<i>r</i> 的單位為 cm。</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>意義:</b>當半徑為 ${M.BAL.at} cm 時,半徑每增加 1 公分,體積約增加 ${f(M.DV_AT, 1)} cm³。</p>
      <p>4π<i>r</i>² 是氣球的表面積,紅色球殼說明了原因:厚度為 Δ<i>r</i> 的薄層,體積約為(面積)·Δ<i>r</i>。當 Δ<i>r</i> = ${M.BAL.dr} 時,約為 ${f(M.bdvol(3) * M.BAL.dr)} cm³;實際增加量為 ${f(M.SHELL)} cm³。</p>
      <p>經濟學也是同樣的讀法:若 <i>C</i>(<i>x</i>) 是生產 <i>x</i> 件產品的成本(美元),則 <i>C</i>′(<i>x</i>)(美元/件)約等於多生產一件的成本。</p>`,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "氣球的體積與半徑",
  },
  {
    kicker: '4.5', title: "由表格求變化率", sub: "由資料估計導數",
    body: `      <p class="lede">當某個量只在少數幾個時間點已知時,可用包含該點的最近區間上的差商來估計其導數。</p>
      <table class="data">
        <tr><th><i>t</i>(小時)</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>)(加侖)</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p>要估計 <i>W</i> ′(${TAB.at}),使用夾住它的 <i>t</i> = 5 與 <i>t</i> = 9:</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>也就是 ${f(M.TAB_EST)} 加侖/小時。</p>
      <p><b>意義:</b>在 <i>t</i> = ${TAB.at} 小時時,水量約以每小時 ${f(M.TAB_EST)} 加侖的速率增加。割線斜率是 [5, 9] 上的<b>平均</b>變化率,是瞬時變化率的最佳替代。</p>
      <p>整個 12 小時的平均變化率為 (248 − 120)/12 = ${f(M.TAB_AVG)} 加侖/小時。各區間的斜率逐段下降(20、15、7.75、4),所以水箱注水越來越慢。</p>`,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "通過資料點的割線",
  },
  {
    kicker: '4.6', title: "相關變化率", sub: "一起變化的量",
    body: `      <p class="lede">當兩個量由一個方程式相連,且都隨時間變化時,將方程式對 <i>t</i> 微分,就能把它們的變化率連起來。</p>
      <p>石頭掉進池塘,漣漪的半徑以 ${M.POND.drdt} m/s 的速率增長。內部面積為 <i>A</i> = π<i>r</i>²。<i>A</i> 與 <i>r</i> 都是 <i>t</i> 的函數,所以連鎖律給出</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p>當 <i>r</i> = ${M.POND.at} m 時,${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}。</p>
      <p>半徑穩定增長,但面積增長得越來越快:每一刻它都增加一條與圓周 2π<i>r</i> 等長的帶狀區域(深紅色圓環)。</p>
      <p>要在微分<b>之後</b>才代入 <i>r</i> = ${M.POND.at}。如果先代入,<i>A</i> = 16π 就是常數,其導數為 0。</p>`,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "向外擴散的漣漪",
  },
  {
    kicker: '4.7', title: "滑落的梯子", sub: "解相關變化率問題",
    body: `      <p class="lede">方法:畫圖、標出變動的量、寫出連結它們的方程式、對 <i>t</i> 微分,最後才代入該時刻的數值。</p>
      <p>一支 ${M.LAD.L} m 的梯子靠在牆上。梯腳以 ${M.LAD.dxdt} m/s 的速率被拉離牆面。當梯腳距牆 ${M.LAD.at} m 時,梯頂下滑的速率是多少?</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>所以 d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>)。當 <i>x</i> = ${M.LAD.at} 時,<i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>梯頂以 ${f(-M.LAD_DY, 1)} m/s 下滑;負號代表「向下」。梯腳等速移動,梯頂卻越滑越快,因為 <i>x</i>/<i>y</i> 會增大:在 <i>x</i> = ${M.LAD.x1} 時已達 ${f(-M.ladDY(M.LAD.x1))} m/s。</p>`,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "沿牆滑下的梯子",
  },
  {
    kicker: '4.8', title: "正在注水的圓錐", sub: "消去多餘的變數",
    body: `      <p class="lede">當方程式中多了一個變數時,找出另一個關係(常是相似三角形),用它消去你不知道變化率的那個變數。</p>
      <p>一個倒立的圓錐,半徑 ${M.CONE.R} m、深 ${M.CONE.H} m,以 ${M.CONE.q} m³/min 的速率注水。當水深 ${M.CONE.at} m 時,水位上升的速率是多少?</p>
      <p>水也是一個圓錐:${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}。由相似三角形,<i>r</i>/<i>h</i> = 2/4,所以 <i>r</i> = <i>h</i>/2,且</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p>當 <i>h</i> = ${M.CONE.at}:${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)},所以</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4 就是水面的面積 π<i>r</i>²。相同的注水量要鋪在越來越大的水面上,所以水位上升得越來越慢。</p>`,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "正在注水的倒圓錐",
  },
  {
    kicker: '4.9', title: "變長的影子", sub: "再用一次相似三角形",
    body: `      <p class="lede">光沿直線傳播,所以燈、人以及影子的末端會構成相似三角形。</p>
      <p>一個身高 ${M.SHA.tall} m 的人以 ${M.SHA.lamp} m/s 的速率從高 ${M.SHA.v} m 的路燈走開。令 <i>x</i> 為他與燈柱的距離,<i>s</i> 為影子的長度。大三角形(燈)與小三角形(人)在影子末端共用同一個角:</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>所以 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>,4.2<i>s</i> = 1.8<i>x</i>,<i>s</i> = (3/7)<i>x</i>。微分:</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>不論行人在哪裡,影子都以 ${f(M.SHA_DS, 3)} m/s 變長:這個變化率與 <i>x</i> 無關。影子末端以 ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s 移動,比行人還快。仔細讀題:「影子的長度」與「影子的末端」是不同的變化率。</p>`,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "走離路燈",
  },
  {
    kicker: '4.10', title: "局部線性", sub: "用切線來估計",
    body: `      <p class="lede">把可微函數放大到夠近,它的圖形看起來就是直線:幾乎與自己的切線重合。</p>
      <p>所以在 <i>x</i> = <i>a</i> 附近,切線(即<b>線性化</b>)可以近似函數:</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p>對於在 <i>a</i> = 4 處的 ${tex.inline(String.raw`f(x) = \sqrt{x}`)}:<i>f</i>(4) = 2,且 ${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)},所以 <i>f</i> ′(4) = 1/4,而</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>真實值是 ${f(M.LIN_TRUE, 5)}:誤差為 ${f(M.LIN_EST - M.LIN_TRUE, 5)}。圖中把 (4, 2) 周圍的視窗放大一百倍;曲線會貼近紅色直線。離 <i>a</i> 越遠,估計越差,所以要選一個已知且靠近目標的點。</p>`,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "放大觀察 √x",
  },
  {
    kicker: '4.11', title: "高估還是低估?", sub: "由凹性決定",
    body: `      <p class="lede">切線估計值偏大還是偏小,取決於切線位於曲線的哪一側,這就是凹性。</p>
      <p>若在 <i>a</i> 附近 <i>f</i> ″ &lt; 0(下凹),曲線彎在切線下方:<i>L</i>(<i>x</i>) 是<b>高估</b>。若 <i>f</i> ″ &gt; 0(上凹),曲線彎在切線上方:則是<b>低估</b>。</p>
      <p>對 √<i>x</i> 而言,${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)},所以 ${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)} 是高估(紅色間隙)。</p>
      <p>對 e<sup><i>x</i></sup> 在 0 處,切線為 <i>L</i>(<i>x</i>) = 1 + <i>x</i>,且 ${tex.inline(String.raw`(e^x)'' = e^x > 0`)},所以</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>是低估:真實值為 ${f(M.EX_TRUE, 4)}(藍色間隙)。在 AP 考試中,要用 <i>a</i> 與 <i>x</i> 之間區間上 <i>f</i> ″ 的正負號來說明理由。</p>`,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "切線在上方,切線在下方",
  },
  {
    kicker: '4.12', title: "羅必達法則", sub: "0/0 型",
    body: `      <p class="lede">若 <i>x</i> → <i>a</i> 時 <i>f</i>(<i>x</i>) 與 <i>g</i>(<i>x</i>) 都趨近 0(或都趨近 ±∞),則 <i>f</i>/<i>g</i> 的極限等於 <i>f</i> ′/<i>g</i> ′ 的極限(若後者存在)。</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p>在 <i>x</i> = 1 時,ln <i>x</i>/(<i>x</i>² − 1) 是 0/0。分子與分母<b>分別</b>微分(這不是商的微分法):</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>為什麼可行:在 <i>a</i> 附近,兩個函數都近似於各自的切線,<i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>) 且 <i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>),而 (<i>x</i> − <i>a</i>) 會約掉。圖中兩個高度都縮向 0,而它們的比值穩定在斜率之比,即 1 比 2。</p>
      <p>先檢查型式:若不是 0/0 或 ∞/∞,就不能使用這個法則。</p>`,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "同時趨近於零的兩個函數",
  },
  {
    kicker: '4.13', title: "無窮遠處的羅必達法則", sub: "∞/∞ 型,使用了兩次",
    body: `      <p class="lede">這個法則對 ∞/∞ 同樣適用,只要結果仍是不定型,就可以再用一次。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>兩個步驟都從 ∞/∞ 開始。每一步都改變了函數,但沒有改變極限:三條曲線各不相同,卻都一起降向 0。</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>一旦型式不再是不定型就停止:2/e<sup><i>x</i></sup> 是 2/∞,顯然為 0。重複同樣的步驟,可知 e<sup><i>x</i></sup> 的增長快過 <i>x</i> 的任何次方。</p>`,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "三個比值,一個極限",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "咖啡的溫度 T(t) = 20 + 70e^(−0.08t)。一開始下降很快,之後逐漸趨於室溫 20 °C。", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "切線的斜率就是瞬時變化率 T′(t)。它的單位是圖上縱向單位除以橫向單位:°C 每分鐘。", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "溫度計是依圖的高度比例繪製的:紅色液柱與移動的點等高。", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "位置對時間的圖。它的斜率是速度:切線水平處(t = 1 與 t = 3),粒子瞬間靜止。", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["斜率 = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "速度對時間的圖。它的正負號代表方向;斜率是加速度;與橫軸的距離是速率。", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["斜率 = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "加速度對時間的圖:a = 6t − 12,在 t = 2 時為零。把它的正負號與速度的正負號比較,就能分辨是加速還是減速。", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0:加速中" : "< 0:減速"]] },
  line: { text: "粒子運動所在的數線。軌跡被分成數條車道,每段行程一條:t = 1 以前向右,到 t = 3 向左,之後再向右。", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["目前路徑長", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "黑色箭頭是速度,紅色箭頭是加速度。兩者方向相同時,粒子就會加速。", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "體積對半徑的圖,V = (4/3)πr³。兩個軸都不是時間:斜率是每單位半徑所對應的體積變化率。", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "斜率 dV/dr = 4πr²,即表面積。它隨 r 增大:半徑每多增加 1 公分,增加的體積都比上一次更多。", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "半徑為 r 的球,正在變大。", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `厚度為 ${M.BAL.dr} cm 的球殼。它的體積約等於表面積乘以厚度:ΔV ≈ 4πr²·Δr。`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "W(t) 的五個讀數。兩次讀數之間我們無法確定任何事;灰色線段只是把這些點連起來。", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "通過相鄰兩個讀數的割線。它的斜率 ΔW/Δt 是該區間的平均變化率,可用來估計區間內的 W′。", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] h`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "讀數來源的水槽,隨著時間過去,注水愈來愈慢。", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W(連起來)", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "平靜的水面。石頭剛剛落在中心。", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "漣漪與它內部的面積。深色圓環是接下來四分之一秒增加的面積:約等於圓周長乘以半徑的增量。", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "半徑以固定的 0.5 m/s 增長。它的變化率是已知的;我們要求的是面積的變化率。", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "牆與地面成直角,所以任何時刻都有 x² + y² = 5²。", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "兩端都在移動,但長度不變。這個固定的長度把 dx/dt 與 dy/dt 連結起來。", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "底端以固定速率被向外拉。", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "頂端的速度 dy/dt = −(x/y)·dx/dt。梯子愈趨平放,x/y 愈大,頂端下滑得愈快。", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `倒立的圓錐,頂部寬 ${M.CONE.R} m(半徑),深 ${M.CONE.H} m。每個水平切面都是圓,其半徑是該處離錐尖高度的一半。`, facts: () => [["裝滿時的體積", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "水是與水槽相似的圓錐:r = h/2,所以 V = πh³/12 只取決於 h。", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "水位的變化率 dh/dt = 1.5 / (πr²):流入量除以水面面積。", facts: s => { const h = M.coneHt(s.cone.t); return [["表面積", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "高 6 m 的燈。從燈發出的紅色光線剛好擦過行人的頭頂,落在影子的末端。", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "行人以穩定的速度離開燈柱。", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "影子 s = (3/7)x。它的長度以 (3/7)(1.2) m/s 增長,是個常數;它的末端以 (10/7)(1.2) m/s 移動。", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["尖端速率", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "√x 的完整圖形。紅色方框是右側放大顯示的視窗,逐漸逼近 (4, 2)。", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "(4, 2) 附近的視窗,放大後總是填滿同樣大小的方形。隨著視窗縮小,曲線與它的切線愈來愈難以區分。", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["視窗邊緣的 √x", `${r(M.sq(4 + 2 * k), 4)}`], ["該處的 L(x)", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "x = 4 處的切線,L(x) = 2 + (x − 4)/4。", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x 是下凹的:f″(x) = −x^(−3/2)/4 < 0。它在切線下方彎離切線。", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ 是上凹的:它的二階導數 eˣ > 0。它在切線上方彎離切線。", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "誤差 L(x) − √x 為正:切線估計值偏大。", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "誤差 L(x) − eˣ 為負:切線估計值偏小。", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "分子 ln x。它通過 (1, 0),斜率為 1。", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "分母 x² − 1。它通過 (1, 0),斜率為 2。", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "x = 1 處的兩條切線 y = x − 1 與 y = 2(x − 1)。在 1 附近曲線緊貼切線,所以 f/g ≈ (x − 1)/(2(x − 1)) = 1/2。", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "移動中的 x 處,f(x) 與 g(x) 以高度表示。兩者都趨近 0,但其中一個始終約為另一個的一半。", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ:分子與分母都無限增大,屬於 ∞/∞ 型。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "一步之後得 2x/eˣ。仍是 ∞/∞,所以再用一次法則。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "兩步之後得 2/eˣ:分子是常數,分母無限增大,所以極限為 0。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};
