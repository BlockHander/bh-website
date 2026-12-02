// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const T = tex, t = tex.inline;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const row = (xs, fn, n = 4) => xs.map(x => `<td>${f(fn(x), n)}</td>`).join('');
const xrow = xs => xs.map(x => `<td>${f(x, Math.max(1, -Math.floor(Math.log10(Math.abs(x)) + 1e-9)))}</td>`).join('');

export const PAGES = [
  {
    kicker: "第 1 章", title: "極限與連續", sub: "越來越接近,卻不抵達",
    body: `
      <p class="lede">微積分的每個概念都源自一個問題:當輸入趨近某一點時,輸出會趨近哪個值?這個值就是<b>極限</b>。</p>
      <p>圖形是 ${t(String.raw`y = \dfrac{\sin x}{x}`)}。在 <i>x</i> = 0 時,公式變成 0/0,這根本不是一個數,所以圖形在那裡有一個洞。然而,從兩側滑近的兩個點,都升向同一個高度 1:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>函數從不取到 1 這個值,只是能任意接近它。極限談的是趨近的過程,而不是抵達。</p>
      <p>本章會說明如何求極限(從圖形、表格、代數運算與夾擠),什麼叫做函數<b>連續</b>,以及連續性帶來的第一個定理。</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "sin x / x 在 0 附近",
  },
  {
    kicker: '1.1', title: "瞬間的變化", sub: "變化率能在單一時刻存在嗎?",
    body: `
      <p class="lede">變化率比較的是兩個時刻:輸出的變化量除以輸入的變化量。在單一瞬間,什麼都還沒有變化。極限解決了這個問題。</p>
      <p>在 ${t("y = x^2")} 上,從 <i>x</i> = ${M.P1} 到 <i>x</i> = ${M.P1} + <i>h</i> 的<b>平均變化率</b>,就是紅色割線的斜率:</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>斜率</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p>令 <i>h</i> = 0 會得到 0/0,什麼也說明不了。但當 <i>h</i> → 0 時,斜率會逐漸逼近 ${M.TAN1},割線也變成虛線的切線。這個極限 ${M.TAN1} 就是 <i>x</i> = ${M.P1} 處的<b>瞬時變化率</b>:曲線在那一點的斜率。第 2 章會稱它為導數。</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "割線逼近切線",
  },
  {
    kicker: '1.2', title: "極限", sub: "重點是 f(x) 趨近的值,而不是 f(c)",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} 表示:只要 <i>x</i> 夠接近 <i>c</i>(且 <i>x</i> ≠ <i>c</i>),<i>f</i>(<i>x</i>) 就能任意接近 <i>L</i>。</p>
      <p>讀作「當 <i>x</i> 趨近 <i>c</i> 時,<i>f</i>(<i>x</i>) 的極限是 <i>L</i>」。輸入從兩側趨近,而極限若存在,就是一個有限的數。</p>
      <p>這裡當 <i>x</i> ≠ ${M.A2} 時 ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)},而 <i>f</i>(${M.A2}) 被指定為 ${M.F2_AT}。除了 ${M.A2} 以外,<i>f</i>(<i>x</i>) = <i>x</i> + 1,所以滑動的兩個點都趨向 ${M.L2}:</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>極限從不看 <i>x</i> = ${M.A2} 本身。把 <i>f</i>(${M.A2}) 改成 100,或讓它沒有定義,極限仍然是 ${M.L2}。某點的函數值與該點的極限是兩個不同的問題;兩者相等時,函數在該點就是<b>連續</b>的(1.11)。</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "與 f(1) 無關的極限",
  },
  {
    kicker: '1.3', title: "從圖形看極限", sub: "一次看一側",
    body: `
      <p class="lede"><b>單邊極限</b>只讓 <i>x</i> 從一側趨近:${t(String.raw`x \to c^-`)} 表示從左側(<i>x</i> &lt; <i>c</i>),${t(String.raw`x \to c^+`)} 表示從右側。</p>
      <p>當 <i>x</i> &lt; ${M.A3} 時圖形是 ${t(String.raw`g(x) = x^2/2 + 1`)},當 <i>x</i> ≥ ${M.A3} 時是 ${t("g(x) = x - 1")}。從兩側沿著曲線走向 <i>x</i> = ${M.A3},讀出它趨向的高度:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>只有當兩個單邊極限都存在且相等時,雙邊極限才存在。這裡 ${M.LEFT3} ≠ ${M.RIGHT3},所以 ${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)} 不存在。</p>
      <p>讀圖時:空心圓圈標示曲線趨近但沒有取到的高度;實心點只給出函數值 <i>g</i>(${M.A3})。當圖形無限增大(1.14),或振盪得越來越快時(例如 ${t(String.raw`\sin(1/x)`)} 在 0 附近),極限也可能不存在。</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "左右極限不相等",
  },
  {
    kicker: '1.4', title: "從表格看極限", sub: "是佐證,不是證明",
    body: `
      <p class="lede">表格可以估計極限:讓 <i>x</i> 從兩側越來越接近 <i>c</i>,觀察 <i>f</i>(<i>x</i>) 穩定在哪裡。</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)} 在 <i>x</i> = 0 時沒有定義。在它附近:</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>從左側數值下降,從右側數值上升,兩側都夾向 2.718…,也就是數 <i>e</i>:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>表格只是佐證,不是證明。選得不好的輸入可能誤導你:${t(String.raw`\sin(\pi/x)`)} 在 <i>x</i> = 0.1、0.01、0.001、… 時恰好都是 0,但它一路在 −1 與 1 之間擺動,在 0 處沒有極限。要同時用兩側,並且避免選特殊的輸入。</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "表格各列逐步逼近",
  },
  {
    kicker: '1.5', title: "極限的性質", sub: "極限遵守四則運算",
    body: `
      <p class="lede">若 ${t(String.raw`\lim_{x\to c} f(x) = L`)} 且 ${t(String.raw`\lim_{x\to c} g(x) = M`)},兩者都是有限值,則極限可以直接穿過四則運算。</p>
      <p>當 ${t("f(x) = x^2/2")} 與 ${t("g(x) = 3 - x")} 在 <i>c</i> = ${M.C5} 時:<i>L</i> = ${M.LF5},<i>M</i> = ${M.LG5}。</p>
      <table class="data">
        <tr><th>法則</th><th>極限</th><th>此處</th></tr>
        <tr><td>和、差</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>常數倍</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>積</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>商(<i>M</i> ≠ 0)</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>冪</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>合成函數,<i>h</i> 在 <i>M</i> 連續</td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>由於 ${t('x')} 與常數的極限顯而易見,這些法則讓每個多項式都能用<b>直接代入</b>求得極限;每個有理函數也一樣,只要分母不為 0:${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)},即紅色曲線。</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "f、g 與 f + g 在 x = 2 附近",
  },
  {
    kicker: '1.6', title: "代數運算技巧", sub: "因式分解、約分、有理化",
    body: `
      <p class="lede">當代入得到 0/0 時,表示式藏著一個公因式。把它改寫成除了 <i>c</i> 以外處處與它相等的函數,再代入。</p>
      <p><b>因式分解並約分。</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>有理化</b>:分子與分母同乘共軛式。</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p>可以約分,是因為 <i>c</i> 處的極限只用到 <i>x</i> ≠ <i>c</i> 的點,此時 <i>x</i> − <i>c</i> ≠ 0。圖形顯示了代價:化簡後的函數是同一條直線或曲線,但原函數在 <i>c</i> 處有一個洞。</p>
      <p>其他改寫方式也是同樣的想法:把複合分式通分合併,或使用三角恆等式,例如 ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)}。</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "兩個 0/0 型極限的改寫",
  },
  {
    kicker: '1.7', title: "選擇解法", sub: "先代入,再判讀結果",
    body: `
      <p class="lede">一律先試直接代入。代入的結果決定下一步。</p>
      <table class="data">
        <tr><th>代入得到</th><th>該怎麼做</th></tr>
        <tr><td>一個數</td><td>那就是極限(函數在該點連續):${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>不定式:因式分解、有理化、用恆等式,或用夾擠。${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0,<i>b</i> ≠ 0</td><td>沒有有限極限:有鉛直漸近線。檢查兩側的正負號以判斷是 ±∞。${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>分段的斷點</td><td>各單邊極限用各自的公式求出,再比較</td></tr>
      </table>
      <p>三張圖問的都是 <i>x</i> → 1,而且一開始的做法都相同。差別只在代入後得到什麼。請注意,0/0 從來不是答案:它表示工作還沒完成。一個數除以 0 則是完全不同的訊號:輸出正在暴增。</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "數值、0/0、b/0",
  },
  {
    kicker: '1.8', title: "夾擠定理", sub: "夾在兩個極限相同的函數之間",
    body: `
      <p class="lede">若在 <i>c</i> 附近 ${t(String.raw`g(x) \le f(x) \le h(x)`)},且 ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)},則 ${t(String.raw`\lim_{x\to c} f(x) = L`)} 也成立。</p>
      <p><b>上界:</b>${t(String.raw`\sin(1/x)`)} 在 0 處沒有極限,但它從不超出 [−1, 1],所以</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>下界:</b>單位圓的圖顯示,當 0 &lt; |<i>x</i>| &lt; π/2 時 ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)}。兩個界限都趨向 1,所以</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sin <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p>其中 <i>x</i> 以弧度為單位。垂直切片顯示了夾擠:隨著切片移近,每片上的三個高度會越靠越近。</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "被夾擠到極限值",
  },
  {
    kicker: '1.9', title: "多種表示方式", sub: "圖形、表格與公式一致",
    body: `
      <p class="lede">極限可以從圖形讀出、從表格估計,或從公式求得。三種方法必須得到相同的答案。</p>
      <p>考慮 <i>x</i> → 0 時的 ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)}。</p>
      <p><b>圖形:</b>曲線走向高度 ${M.K9} 處的一個洞。</p>
      <p><b>表格:</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>公式:</b>讓角度與分母一致,再用 1.8,令 <i>u</i> = 3<i>x</i> → 0:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>若幾種方式不一致,就要懷疑其中一種:表格的列數太少,或圖形的視窗太粗而看不出洞。代數運算才是證明;圖形與表格是用來檢查的。</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "以三種方式看 sin 3x / x",
  },
  {
    kicker: '1.10', title: "不連續點的類型", sub: "可移去、跳躍、無限",
    body: `
      <p class="lede">當函數的圖形在 <i>c</i> 處斷開時,稱函數在該處<b>不連續</b>。斷開的類型取決於極限的表現。</p>
      <p><b>可去型:</b>極限存在,但 <i>f</i>(<i>c</i>) 沒有定義或不同。當 <i>x</i> → ${M.A10R} 時 ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R},而公式在 ${M.A10R} 處沒有定義:這是一個洞。</p>
      <p><b>跳躍型:</b>兩個單側極限都存在,但不相等。<i>x</i> &lt; 1 時為 <i>x</i> + 1,<i>x</i> ≥ 1 時為 <i>x</i> − 2:從左側是 2,從右側是 −1。</p>
      <p><b>無窮型:</b>至少有一個單側極限是 ±∞。${t(String.raw`\frac{1}{x - 1}`)} 從左側趨向 −∞,從右側趨向 +∞:這是一條垂直漸近線。</p>
      <p>只有可去型不連續可以靠改變單一個值來修補(1.13)。跳躍或漸近線是圖形上真正的斷裂,不論 <i>f</i>(<i>c</i>) 是多少。</p>`,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "三種斷裂方式",
  },
  {
    kicker: '1.11', title: "在一點的連續性", sub: "三個條件,一個等式",
    body: `
      <p class="lede">當 ${t(String.raw`\lim_{x\to c} f(x) = f(c)`)} 時,<i>f</i> 在 <i>x</i> = <i>c</i> 處<b>連續</b>。這一個等式包含三個條件,每一個都可能不成立:</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>) 有定義;</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)} 存在(左右兩個單側極限一致);</li>
        <li>兩者相等。</li>
      </ol>
      <p>這裡 <i>f</i>(<i>x</i>) 在 <i>x</i> ≤ ${M.A11} 時為 <i>x</i> + 1,在 <i>x</i> &gt; ${M.A11} 時為 3 − <i>x</i>²。在 <i>c</i> = ${M.A11} 處逐一檢查:</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>三個條件都成立,所以 <i>f</i> 在 ${M.A11} 處連續,即使那裡有一個尖角。連續的意思是沒有斷裂,不是平滑。</p>
      <p>先前的圖各自違反一個條件:1.6 的孔違反 (1),1.3 的跳躍違反 (2),1.2 擺錯位置的點違反 (3)。</p>
    `,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "在尖角處連續",
  },
  {
    kicker: '1.12', title: "在區間上的連續性", sub: "從頭到尾沒有斷點",
    body: `
      <p class="lede">若 <i>f</i> 在開區間內每一點都連續,就說它在該區間上連續。在閉區間 [<i>a</i>, <i>b</i>] 上,端點只需要單側連續:${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)} 與 ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)}。</p>
      <p>有一整類函數在定義域內的每一點都連續:多項式、有理函數、根式與冪函數、正弦與餘弦、指數與對數函數。它們的和、差、積、商(分母不為 0 處)與合成函數也是如此。</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)} 的定義域是 [−3, 3],在整個定義域上連續;在 ±3 處只有內側極限存在,且等於函數值 0。筆可以一筆畫完它。</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)} 是有理函數,所以除了沒有定義的地方,處處連續:在 (−∞, −2)、(−2, 2) 與 (2, ∞) 上。</p>`,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "從 −3 到 3 一筆畫完",
  },
  {
    kicker: '1.13', title: "消除不連續點", sub: "選擇能補上缺口的值",
    body: `
      <p class="lede">可去型不連續,只要把 <i>f</i>(<i>c</i>) 定義為極限,就能修補。分段函數則要選取適當的常數,讓各段接在一起,才會連續。</p>
      <p><b>一個孔。</b>當 ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} 在 2 處的值被定義為極限 ${M.L10R} 時,它在 2 處就變成連續。</p>
      <p><b>一個常數。</b>令 <i>f</i>(<i>x</i>) 在 <i>x</i> &lt; ${M.A13} 時為 <i>kx</i> + 1,在 <i>x</i> ≥ ${M.A13} 時為 <i>x</i>² − 1。函數值與右極限都是 ${M.right13(M.A13)};左極限是 2<i>k</i> + 1。要在 ${M.A13} 處連續,兩者必須相等:</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>圖中的紅線通過 (0, 1),會隨 <i>k</i> 改變而轉動。只有在 <i>k</i> = ${M.K13} 時,它的空心端點才會落在實心點上。其他任何 <i>k</i> 都會留下跳躍。</p>
      <p>有兩個未知常數和兩個斷點時,在每個斷點各寫一個這樣的方程式,再聯立求解。</p>
    `,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "調整 k,直到兩段接上",
  },
  {
    kicker: '1.14', title: "無窮極限", sub: "垂直漸近線",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)} 的意思是,當 <i>x</i> → <i>c</i> 時,<i>f</i>(<i>x</i>) 增大到超過任何界限。這個極限仍然不是一個數,並不存在;∞ 只是說明它如何不存在。</p>
      <p>當 <i>c</i> 處任一單側極限為 ∞ 或 −∞ 時,直線 <i>x</i> = <i>c</i> 是<b>垂直漸近線</b>。</p>
      <p>對於 ${t(String.raw`\dfrac{x + 1}{x - 2}`)} 在 <i>x</i> = ${M.A14} 處,代入得到 3/0:分子趨近 3,分母趨近 0。分母的正負號決定方向:</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>對有理函數來說,分母中無法約去的零點會產生垂直漸近線;能與分子約去的零點則產生一個孔 (1.10)。</p>
    `,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "x = 2 處的垂直漸近線",
  },
  {
    kicker: '1.15', title: "在無窮遠處的極限", sub: "水平漸近線與成長速率",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)} 的意思是,只要 <i>x</i> 夠大,<i>f</i>(<i>x</i>) 就能任意接近 <i>L</i>。這時 <i>y</i> = <i>L</i> 是<b>水平漸近線</b>。<i>x</i> → −∞ 的情形也一樣。</p>
      <p>對有理函數,將分子與分母同除以分母中 <i>x</i> 的最高次冪:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>分子次數較低:極限為 0。次數相等:極限為領先係數之比。分子次數較高:沒有水平漸近線。圖形可以穿過它的漸近線(這個函數就在 <i>x</i> = ${M.CROSS15} 處穿過);漸近線只描述兩端遠處的行為:<i>f</i>(20) = ${f(M.f15(20), 3)},<i>f</i>(−20) = ${f(M.f15(-20), 3)}。</p>
      <p><b>成長速率。</b>當 <i>x</i> → ∞ 時,每個指數函數 <i>b</i><sup><i>x</i></sup>(<i>b</i> &gt; 1)都比任何冪函數 <i>x</i><sup><i>p</i></sup> 成長得快,而冪函數又比 ln <i>x</i> 快。所以 ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)} 且 ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)}。</p>
    `,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "趨於平穩,y = 3",
  },
  {
    kicker: '1.16', title: "介值定理", sub: "連續的圖形不會跳過任何值",
    body: `
      <p class="lede">若 <i>f</i> 在 [<i>a</i>, <i>b</i>] 上連續,且 <i>N</i> 是介於 <i>f</i>(<i>a</i>) 與 <i>f</i>(<i>b</i>) 之間的任意數,則在 (<i>a</i>, <i>b</i>) 中至少有一個 <i>c</i> 使 <i>f</i>(<i>c</i>) = <i>N</i>。</p>
      <p>連續的圖形要從一個高度到另一個高度,必定會經過兩者之間的每個高度。紅色的水平線 <i>N</i> 在 ${M.FA16} 與 ${M.FB16} 之間移動;不論它在哪裡,曲線都會與它相交。</p>
      <p><b>例題。</b>${t("x^3 - x - 1 = 0")} 在 (1, 2) 中有解嗎?令 ${t("f(x) = x^3 - x - 1")}。</p>
      <ul class="rules">
        <li><i>f</i> 是多項式,所以在 [1, 2] 上連續。</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0,且 <i>f</i>(2) = ${M.FB16} &gt; 0。</li>
        <li>0 介於兩者之間,所以由中間值定理,在 (1, 2) 中有一個 <i>c</i> 使 <i>f</i>(<i>c</i>) = 0。</li>
      </ul>
      <p>(這個 <i>c</i> ≈ ${f(M.ROOT16, 4)}。)這個定理只說明解存在,沒有說明解在哪裡,也沒有說明有幾個。而且連續性不可或缺:1/<i>x</i> 在 <i>x</i> = −1 時為 −1,在 <i>x</i> = 1 時為 1,卻從來不等於 0。</p>
    `,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "之間的每個高度都會被經過",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "sin x / x 的圖形,其中 x 以弧度為單位。它是偶函數,所以兩側互為鏡像,離中間越遠,波紋以 1/x 的速度縮小。", facts: () => [["在 x = π", '0'], ["當 x → ±∞", '→ 0']] },
  sincHole: { text: "在 x = 0 時,公式是 0/0:沒有值。孔位於圖形所趨近的高度 1。", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "一個點從左邊靠近,另一個點從右邊靠近。灰線把它們的高度帶到 y 軸上,兩者一起趨近 1。", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sin x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x²。它的陡度隨點的位置而變,所以沒有單一的斜率可以描述它。", facts: () => [["在 x = 1", "y = 1"]] },
  instant: { text: "點 P = (1, 1)。變化率需要有「變化」,而單一個點看不出變化。割線斜率的極限給了它變化。", facts: () => [['P', '(1, 1)'], ["該點的斜率", `${M.TAN1}`]] },
  secLine: { text: "通過 P 與 Q = (1 + h, (1 + h)²) 的割線。它的斜率 2 + h,是在 [1, 1 + h] 上的平均變化率。當 Q 滑向 P 時,h → 0,斜率 → 2。", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "在 P 處的切線 y = 2x − 1:這是割線逐漸轉成的那條直線。它的斜率就是瞬時變化率。", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "除了 x = 1 之外,對每個 x 都有 (x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1。", facts: () => [['equals', "x + 1,x ≠ 1"]] },
  limHole: { text: "曲線上缺了點 (1, 2),但曲線從兩側都正朝它而去。那個高度就是極限。", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "f(1) 被指定為 3,不在曲線上。這完全不會改變極限:極限只看 x ≠ 1 的情況。", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "1 的兩側的輸入值逐漸靠近。它們的輸出值逐漸趨近 2,而不是趨近 f(1) = 3。", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "當 x < 2 時,g(x) = x²/2 + 1。它趨近 2²/2 + 1 = 3,以空心圓表示:3 是被趨近,而不是被取到。", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "當 x ≥ 2 時,g(x) = x − 1,包含 x = 2 本身:實心點,g(2) = 1。", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "從左邊趨近時,高度趨近 3。這就是左極限。", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "從右邊趨近時,高度趨近 1。兩側不一致,所以雙側極限不存在。", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x),定義域為 x > −1 且 x ≠ 0。在最左邊它急遽上升;往右則緩慢上升。", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "缺少的那一點,高度是 e = 2.71828…,也就是自然對數的底。這個極限是定義 e 的方法之一。", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "每個位置對應表中的一列。從左邊看,數值下降趨近 e;從右邊看,數值上升趨近 e。", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2 是多項式:它在 2 處的極限是 f(2) = 2。", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x:它在 2 處的極限是 g(2) = 1。", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "把每個 x 處的兩個高度相加,就得到紅色曲線。它的極限是兩個極限之和,2 + 1 = 3。", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3)。約去 x − 2(因為 x ≠ 2,所以可以),剩下直線 x + 3,在 (2, 5) 處有一個孔。", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "乘以 (√x + 2)/(√x + 2):分母變成 x − 4,可以約去。剩下 √x + 2,在 (4, 4) 處有一個孔。", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1 是多項式:直接代入,1² + 1 = 2,就完成了。", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1) 在 x = 1 時得到 0/0。因式分解:(x − 1)(x + 1)/(x − 1) = x + 1 → 2。", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)² 得到 1/0。分母是平方,兩側都是正的,所以函數從兩側都增大到 +∞。沒有有限的極限。", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞(不存在)"]] },
  // 1.8
  sqzWig: { text: "x² sin(1/x) 在 0 附近無限次振盪,但振幅被 x² 限制住。若在 x = 0 定義為 0,它在那裡甚至是連續的。", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sin(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x² 與 y = −x²。因為 −1 ≤ sin(1/x) ≤ 1,擺動始終夾在兩者之間,而兩者都趨近 0。", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sin x / x 在 0 處沒有定義。在 0 附近它介於 cos x 與 1 之間,所以極限是 1。", facts: s => [['x', g(h(s, 2.8), 4)], ["sin x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "上下界 cos x 與 1。當 0 < |x| < π/2 時,由單位圓中兩個三角形與一個扇形的面積,可得 cos x ≤ sin x / x ≤ 1。", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "在 x 處取一條垂直切線。在這條線上,中間的曲線被夾在兩個界之間。當切線向 0 移動時,上下界靠攏,中間的曲線也就無處可去。", facts: s => [["上方切片 x", g(h(s, 0.9), 4)], ["下方切片 x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sin 3x / x。它是偶函數,在 x = 0 處沒有定義,但趨近於 3。", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "藍色的點是表格中的各列。它們從兩側趨近這個孔,越靠近的點越接近 3。", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "輸入值從兩側逼近。它們的輸出與代數結果相符:3 · (sin 3x)/(3x) → 3。", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "(2, 3) 處有一個孔:極限存在(為 3),但函數在該處沒有定義。令 f(2) = 3,間斷就消失了。", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "從左側看,圖形趨近 2;從右側看,以及在 x = 1 處,值為 −1。兩個單側極限都存在,但不相等。", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1):分母 → 0,分子仍為 1。左側為負,右側為正。", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "兩個公式在 x = 1 處相接。它們在同一高度相遇,所以筆不必離開紙面,只是方向急遽改變。", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2,兩個單側極限也都是 2。三個條件全部成立。", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "從兩側逼近的點,雖然使用不同的公式,卻到達同一高度 2。", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "圓 x² + y² = 9 的上半部。它的定義域是 [−3, 3]:在此之外,9 − x² 為負。", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "筆從 x = −3 畫到 x = 3,整張圖不離開紙面:在閉區間上連續。", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "在 x = −3 處只有右極限存在,在 x = 3 處只有左極限存在。兩者都等於函數值 0,這正是 [−3, 3] 上連續在這兩處所要求的。", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "直線 y = kx + 1 一定通過 (0, 1);k 讓它轉動。它在 x = 2 處的空心端點高度為 2k + 1。", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "從 x = 2 起為 x² − 1,包含 x = 2:f(2) = 3。左邊那一段必須到達 3。", facts: () => [['f(2)', '3'], ["需要 k", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2):兩條分支,在 x = 2 處分開。", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "直線 x = 2。分子(3)不變,分母縮小到 0,所以輸出會無限增大:左側向下,右側向上。", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "直線 y = 1:當 x → ±∞ 時,最高次項之比為 x/x = 1。它的細節在下一頁。", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "逼近 x = 2 的點。紅色的點往下衝,藍色的點往上爬,都超出了畫面。", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1)。它在 (2, 4) 達到高點,在 (−0.5, −1) 降到低點,在 x = 0.75 處與 y = 3 相交,向兩側都趨近 3。", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "直線 y = 3,即最高次項係數之比 3x²/x²。圖形在遠右側位於它的上方,在遠左側位於它的下方。", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "向左右兩邊遠去的點。它們走得越遠,就越接近 y = 3。", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1 是多項式,所以處處連續,特別是在 [1, 2] 上。", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "[1, 2] 兩端點的函數值:−1 與 5。介於兩者之間的每個 N,都會在 (1, 2) 內的某處被取到。", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "紅線 y = N,以及曲線與它相交的點 x = c。當 N 在 −1 與 5 之間變動時,c 在 (1, 2) 內移動,但它一定存在。", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
