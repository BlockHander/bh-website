// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(3);      // short exact-looking numbers: 4.125, 5, 0.845
const sgn = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '0';
const I = s => tex.inline(s);
const D = s => `<div class="eq">${tex(s)}</div>`;
const R = String.raw;
const [c1, c2] = M.MC;
const hmin = M.h(M.HC);

export const PAGES = [
  {
    kicker: "第 5 章", title: "函數分析", sub: "導數告訴我們什麼",
    body: `
      <p class="lede">導數就是函數的斜率。看它的正負號,就知道函數在哪裡上升、在哪裡下降;看二階導數的正負號,就知道圖形往哪個方向彎。</p>
      <p>本章大部分內容都在讀同一個函數,它疊在一階與二階導函數之上:</p>
      ${D(R`\begin{aligned} f(x) &= x^3 - 6x^2 + 9x + 1 \\ f'(x) &= 3(x - 1)(x - 3) \\ f''(x) &= 6x - 12 \end{aligned}`)}
      <p>在 ${I(R`f'`)} 為零的地方,${I('f')} 是平的:在 (${M.MAX[0]}, ${M.MAX[1]}) 有一個峰,在 (${M.MIN[0]}, ${M.MIN[1]}) 有一個谷。在 ${I(R`f''`)} 變號的地方,${I('f')} 的彎曲方向改變:在 (${M.INFL[0]}, ${M.INFL[1]})。垂直線把每個特徵和它的成因連起來。</p>
      <p>本章最後是實際的應用:圍欄能圍出的最大農地、一張紙板能折成的最大盒子,以及一條不是函數的曲線上的最高點。</p>
    `,
    cam: { target: [SC.stack + 0.3, 7.2, 0], az: -24, el: 8, dist: 46 }, lit: 'stackNow', look: {}, scene: 'stack',
    fig: "函數與它的導函數",
  },
  {
    kicker: '5.1', title: "均值定理", sub: "在某處,瞬時變化率等於平均變化率",
    body: `
      <p class="lede">若 ${I('f')} 在 ${I("[a, b]")} 上連續,在 ${I("(a, b)")} 上可微,則在其間某個 ${I('c')},切線會與割線平行:</p>
      ${D(R`f'(c) = \frac{f(b) - f(a)}{b - a}`)}
      <p>在 ${I(`[${M.MA}, ${M.MB}]`)} 上,藍色割線從 (${M.MA}, ${M.f(M.MA)}) 連到 (${M.MB}, ${M.f(M.MB)}),斜率為 ${I(R`\tfrac{${M.f(M.MB)} - ${M.f(M.MA)}}{${M.MB} - ${M.MA}} = ${M.MS}`)}。令 ${I(R`3c^2 - 12c + 9 = ${M.MS}`)}:</p>
      ${D(R`c = 2 \pm \tfrac{2}{\sqrt3} \approx ${f2(c1, 3)},\ ${f2(c2, 3)}`)}
      <p>兩個解都在區間內,所以這裡有兩個。定理保證至少有一個,但沒有說在哪裡。</p>
      <p><b>羅爾定理</b>是水平的特例:若同時 ${I('f(a) = f(b)')},則存在某個 ${I(R`f'(c) = 0`)}。這裡 ${I(`f(${M.RA}) = f(${M.RB}) = ${M.f(M.RA)}`)},且 ${I(R`f'(1) = 0`)}。</p>
      <p>條件很重要:${I('|x|')} 在 ${I('[-1, 1]')} 上兩端點值相等,但有一個尖點,所以沒有任何地方的切線是水平的。</p>
    `,
    cam: { target: [SC.mvt, 3.1, 0], az: -8, el: 5, dist: 25 }, lit: 'mvtTan', look: {}, scene: 'mvt',
    fig: "割線與平行的切線",
  },
  {
    kicker: '5.2', title: "極值", sub: "絕對與相對,以及該去哪裡找",
    body: `
      <p class="lede"><b>絕對</b>(全域)極大值,是在所討論的整個定義域上最大的值。<b>相對</b>(局部)極大值,只在附近的值當中最大。極小值同理。</p>
      <p><b>極值定理。</b>在閉區間 ${I("[a, b]")} 上連續的函數,在該區間上必有絕對極大值與絕對極小值。兩個條件缺一不可:在整條實數線上,這個 ${I('f')} 兩者皆無,因為它會趨向 ${I(R`\pm\infty`)}。</p>
      <p>極值只可能出現在<b>臨界點</b>,也就是 ${I('x')} 內部 ${I(R`f'(x) = 0`)} 或 ${I(R`f'(x)`)} 不存在的點,或出現在端點。對我們的 ${I('f')}:</p>
      ${D(R`f'(x) = 3(x - 1)(x - 3)`)}
      <p>在 ${I("x = 1")} 與 ${I("x = 3")} 為零,這兩點就是臨界點。在 ${I(`[${M.EA}, ${M.EB}]`)} 上,下降的藍線最先在高度 ${M.f(M.C1)} 碰到圖形(絕對極大值,在 ${I("x = 1")}),最後在 ${M.f(M.C2)} 碰到(絕對極小值,在 ${I("x = 3")})。兩者同時也是相對極值。</p>
      <p>臨界點只是候選點:${I(R`f'`)} 可以為零卻不是極值(5.4)。</p>
    `,
    cam: { target: [SC.evt, 3.1, 0], az: 7, el: 5, dist: 25 }, lit: 'interval', look: {}, scene: 'evt',
    fig: `f 在 [${M.EA}, ${M.EB}] 上`,
  },
  {
    kicker: '5.3', title: "遞增與遞減", sub: "f′ 的正負號",
    body: `
      <p class="lede">若在某區間上 ${I(R`f'(x) > 0`)},則 ${I('f')} 在該區間上遞增;若 ${I(R`f'(x) < 0`)},則遞減。切線向上或向下傾斜,其斜率就是 ${I(R`f'`)} 的高度。</p>
      <p>要找出這些區間,先找出 ${I(R`f'`)} 為零或不存在的位置,再在每一段中各取一點測試。${I(R`f'`)} 只可能在這些點變號。</p>
      <table class="data">
        <tr><th>區間</th><th>測試點</th><th>${I(R`f'`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>${I(`f'(0) = ${M.df(0)}`)}</td><td>+</td><td>遞增</td></tr>
        <tr><td>${I("1 < x < 3")}</td><td>${I(`f'(2) = ${M.df(2)}`)}</td><td>−</td><td>遞減</td></tr>
        <tr><td>${I("x > 3")}</td><td>${I(`f'(4) = ${M.df(4)}`)}</td><td>+</td><td>遞增</td></tr>
      </table>
      <p>所以 ${I('f')} 在 ${I(R`(-\infty, 1]`)} 與 ${I(R`[3, \infty)`)} 上遞增,在 ${I('[1, 3]')} 上遞減。藍色表示向上,紅色表示向下,分別位於上方與下方。</p>
      <p>在 AP 考試中,要用正負號來說明理由:「${I('f')} 在 ${I('(1, 3)')} 上遞減,因為在該區間上 ${I(R`f'(x) < 0`)}。」</p>`,
    cam: { target: [SC.inc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'incNow', look: {}, scene: 'inc',
    fig: "f′ 的正負號",
  },
  {
    kicker: '5.4', title: "一階導數檢定", sub: "正負號有改變嗎?",
    body: `
      <p class="lede">在臨界點 ${I('c')} 處,看 ${I(R`f'`)} 在兩側的正負號。由 + 變 −,${I('f')} 有相對極大值;由 − 變 +,有相對極小值;沒有變號,則兩者皆非。</p>
      <p>取 ${I(R`g(x) = \tfrac{x^4 - 4x^3}{9}`)},則</p>
      ${D(R`g'(x) = \frac{4x^2(x - 3)}{9}`)}
      <p>在 ${I("x = 0")} 與 ${I("x = 3")} 處為零。測試每一段:</p>
      <table class="data">
        <tr><th></th><th>${I("x < 0")}</th><th>${I("0 < x < 3")}</th><th>${I("x > 3")}</th></tr>
        <tr><td>${I(R`g'`)}</td><td>${I(`g'(-1) = ${g(M.dg(-1))}`)}</td><td>${I(`g'(1) = ${g(M.dg(1))}`)}</td><td>${I(`g'(4) = ${g(M.dg(4))}`)}</td></tr>
        <tr><td>正負號</td><td>−</td><td>−</td><td>+</td></tr>
      </table>
      <p>在 ${I("x = 0")} 處切線是水平的,但 ${I('g')} 在前後都下降:沒有極值。在 ${I("x = 3")} 處,${I(R`g'`)} 由 − 變 +,所以 ${I('g')} 有相對極小值 ${I(`g(3) = ${M.g(3)}`)}。</p>
      <p>請用這樣的說法來說明理由:「${I('g')} 在 ${I("x = 3")} 處有相對極小值,因為 ${I(R`g'`)} 在該處由負變正。」只說「${I(R`g'(3) = 0`)}」是不夠的。</p>`,
    cam: { target: [SC.fdt + 0.1, 4.9, 0], az: 6, el: 4, dist: 35 }, lit: 'fdtMin', look: {}, scene: 'fdt',
    fig: "g′ 的變號",
  },
  {
    kicker: '5.5', title: "候選點檢定", sub: "閉區間上的絕對極值",
    body: `
      <p class="lede">在閉區間上,極值定理保證有絕對最大值與最小值,而且它們只可能出現在臨界點或端點。所以先列出這些候選點,代入計算,再比較大小。</p>
      <p>取 ${I(R`h(x) = x - 2\sin x`)},區間為 ${I(R`[0, \pi]`)}。則當 ${I(R`\cos x = \tfrac12`)} 時 ${I(R`h'(x) = 1 - 2\cos x = 0`)},位於 ${I(R`x = \tfrac{\pi}{3}`)}。</p>
      <table class="data">
        <tr><th>候選點</th><th>${I('h(x)')}</th></tr>
        <tr><td>${I("x = 0")}(端點)</td><td>${I(`${g(M.h(0))}`)}</td></tr>
        <tr><td>${I(R`x = \tfrac{\pi}{3}`)}(臨界點)</td><td>${I(R`\tfrac{\pi}{3} - \sqrt3 \approx ${f2(hmin, 3)}`)}</td></tr>
        <tr><td>${I(R`x = \pi`)}(端點)</td><td>${I(R`\pi \approx ${f2(M.HB, 3)}`)}</td></tr>
      </table>
      <p>絕對最大值是 ${I(R`\pi`)},出現在端點 ${I(R`x = \pi`)},而該處的 ${I(R`h'`)} 根本不為零。絕對最小值是 ${I(R`\tfrac{\pi}{3} - \sqrt3`)},出現在 ${I(R`x = \tfrac{\pi}{3}`)}。長條表示三個高度。</p>
      <p>不需要符號表,只需要這些值。忘記端點是最典型的錯誤。</p>`,
    cam: { target: [SC.cand + 0.2, 1.5, 0], az: -10, el: 8, dist: 26 }, lit: 'candidates', look: {}, scene: 'cand',
    fig: "三個候選點",
  },
  {
    kicker: '5.6', title: "凹性", sub: "圖形往哪個方向彎",
    body: `
      <p class="lede">在 ${I(R`f'`)} 遞增之處,${I('f')} 是<b>上凹</b>的:斜率不斷變大,圖形位於切線上方。在 ${I(R`f'`)} 遞減之處,則是<b>下凹</b>。所以由 ${I(R`f''`)} 的正負號來決定。</p>
      ${D(R`f''(x) = 6x - 12\ \begin{cases} < 0, & x < 2 \\ > 0, & x > 2 \end{cases}`)}
      <p>所以 ${I('f')} 在 ${I(R`(-\infty, 2)`)} 上下凹,在 ${I(R`(2, \infty)`)} 上上凹。</p>
      <p><b>反曲點</b>是指 ${I('f')} 連續且凹向改變之處:此處為 ${I(`(${M.INFL[0]}, ${M.INFL[1]})`)}。曲線與切線之間的陰影區域,在經過該點時會換到另一側。</p>
      <p>光是 ${I(R`f''(c) = 0`)} 並不夠。對於 ${I("y = x^4")},${I(R`y''(0) = 0`)},但兩側都有 ${I(R`y'' = 12x^2 \ge 0`)}:整段都上凹,沒有反曲點。與極值一樣,要找的是<b>變號</b>。</p>`,
    cam: { target: [SC.conc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'concNow', look: {}, scene: 'conc',
    fig: "先下凹,再上凹",
  },
  {
    kicker: '5.7', title: "二階導數檢定", sub: "帽形或杯形",
    body: `
      <p class="lede">在 ${I(R`f'(c) = 0`)} 處,由彎曲方向決定:若 ${I(R`f''(c) < 0`)},圖形像帽子,${I('f(c)')} 是相對極大值;若 ${I(R`f''(c) > 0`)},圖形像杯子,是相對極小值。</p>
      ${D(R`\begin{aligned} f''(1) &= ${M.d2f(1)} < 0 &&\Rightarrow \text{max} \\ f''(3) &= ${M.d2f(3)} > 0 &&\Rightarrow \text{min} \end{aligned}`)}
      <p>所以 ${I(`f(1) = ${M.f(1)}`)} 是相對極大值,${I(`f(3) = ${M.f(3)}`)} 是相對極小值。</p>
      <p>紅色拋物線與該點有相同的高度、斜率與二階導數。在 ${I(R`f'' < 0`)} 之處開口向下,在 ${I(R`f'' > 0`)} 之處開口向上,並平貼在峰頂上。</p>
      <p>若 ${I(R`f''(c) = 0`)},此檢定無法判斷。對於第 5.4 頁的 ${I('g')},${I(R`g''(0) = 0`)} 且 ${I("x = 0")} 並不是極值,但 ${I('x^4')} 有 ${I(R`y''(0) = 0`)} 且有極小值。這時要改用一階導數檢定。</p>
      <p>若連續函數在某區間上只有一個臨界點,且它是相對極值,那麼它在該區間上也是絕對極值。最佳化問題會用到這一點。</p>`,
    cam: { target: [SC.sdt, 3.1, 0], az: 6, el: 5, dist: 25 }, lit: 'sdtNow', look: {}, scene: 'sdt',
    fig: "對應的拋物線",
  },
  {
    kicker: '5.8', title: "描繪 f、f′ 與 f″", sub: "一張表,三張圖",
    body: `
      <p class="lede">每一張圖都是上一張圖的斜率。把它們的正負號放進同一個表,${I('f')} 的形狀就一目了然。</p>
      <table class="data">
        <tr><th></th><th>${I(R`f'`)}</th><th>${I(R`f''`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>+</td><td>−</td><td>上升,下凹</td></tr>
        <tr><td>${I("1 < x < 2")}</td><td>−</td><td>−</td><td>下降,下凹</td></tr>
        <tr><td>${I("2 < x < 3")}</td><td>−</td><td>+</td><td>下降,上凹</td></tr>
        <tr><td>${I("x > 3")}</td><td>+</td><td>+</td><td>上升,上凹</td></tr>
      </table>
      <p>把各項特徵沿著欄位對齊:</p>
      <ul class="rules">
        <li>${I(R`f'`)} 的零點且變號 ↔ ${I('f')} 的極值</li>
        <li>${I(R`f'`)} 的極值(${I(R`f''`)} 的零點且變號)↔ ${I('f')} 的反曲點</li>
        <li>${I(R`f'`)} 為正 ↔ ${I('f')} 上升;${I(R`f'`)} 上升 ↔ ${I('f')} 上凹</li>
      </ul>
      <p>由 ${I('f')} 繪製 ${I(R`f'`)} 的草圖:標出 ${I('f')} 平坦之處(零點),再標出它最陡之處(${I(R`f'`)} 的峰與谷)。</p>`,
    cam: { target: [SC.stack, 6.9, 0], az: 0, el: 3, dist: 48 }, lit: 'stackD', look: {}, scene: 'stack',
    fig: "f、f′ 與 f″",
  },
  {
    kicker: '5.9', title: "由 f′ 讀出 f", sub: "當你手上只有導函數時",
    body: `
      <p class="lede">AP 題目常常只給導函數的圖形。${I('p')} 在何處上升、何處彎曲,都能從中讀出;只有 ${I('p')} 的高度需要一個值,這裡是 ${I(`p(0) = ${M.P0}`)}。</p>
      ${D(R`p'(x) = \tfrac14\,x(x - 3)^2`)}
      <ul class="rules">
        <li>${I("x < 0")} 時 ${I(R`p' < 0`)},之後 ${I(R`p' > 0`)},但 ${I(R`p'(3) = 0`)} 除外:${I('p')} 先遞減,再遞增。</li>
        <li>在 ${I("x = 0")} 處,${I(R`p'`)} 由 − 變 +:相對極小值。</li>
        <li>在 ${I("x = 3")} 處,${I(R`p'`)} 碰到零但沒有穿越:沒有極值。</li>
        <li>${I(R`p'`)} 在 ${I(R`(-\infty, 1)`)} 與 ${I(R`(3, \infty)`)} 上遞增:${I('p')} 在那裡上凹,在 ${I('(1, 3)')} 上下凹。</li>
        <li>${I(R`p'`)} 在 ${I("x = 1")} 有最大值,在 ${I("x = 3")} 有最小值:${I('p')} 在這兩處都有反曲點。</li>
      </ul>
      <p>所以 ${I("x = 3")} 處的平坦點不是峰頂,而是切線水平的反曲點。${I('p')} 上的紅色切線,斜率永遠等於 ${I(R`p'`)} 上紅點所顯示的值。</p>`,
    cam: { target: [SC.read, 4.8, 0], az: 6, el: 4, dist: 34 }, lit: 'readKey', look: {}, scene: 'read',
    fig: "已知 p′,求 p",
  },
  {
    kicker: '5.10', title: "最佳化入門", sub: "要使一個量最大",
    body: `
      <p class="lede">最佳化問題要求某個量的最大值或最小值。把它寫成單一變數的函數,找出該變數的定義域,再用候選點檢定。</p>
      <p>一位農夫有 ${M.FENCE} m 的圍籬,要沿著河岸圍出一個矩形;靠河那一邊不需要圍籬。把與河相接的兩邊稱為 ${I('x')}。與河相對的那一邊用剩下的長度,即 ${I(R`${M.FENCE} - 2x`)}:</p>
      ${D(R`A(x) = x(${M.FENCE} - 2x) = ${M.FENCE}x - 2x^2`)}
      <p>其中 ${I(R`0 \le x \le ${M.FENCE / 2}`)}。於是</p>
      ${D(R`A'(x) = ${M.FENCE} - 4x = 0 \implies x = ${M.FX}`)}
      <table class="data">
        <tr><th>${I('x')} (m)</th><td>0</td><td>${M.FX}</td><td>${M.FENCE / 2}</td></tr>
        <tr><th>${I('A')} (m²)</th><td>0</td><td>${M.FAREA}</td><td>0</td></tr>
      </table>
      <p>最大的田地是 ${M.FX} m × ${M.FENCE - 2 * M.FX} m,面積 ${M.FAREA} m²。注意沿河的那一邊是其他邊的兩倍。田地與圖上的點會一起移動。</p>`,
    cam: { target: [SC.fence, 1.4, 0.4], az: -6, el: 26, dist: 31 }, lit: 'field', look: {}, scene: 'fence',
    fig: `${M.FENCE} m 的圍籬`,
  },
  {
    kicker: '5.11', title: "解最佳化問題", sub: "無蓋盒子",
    body: `
      <p class="lede">一張 ${M.SHEET} cm 的正方形紙片,從每個角剪掉邊長為 ${I('x')} 的正方形,再把四邊折起,做成一個無蓋的盒子。哪個 ${I('x')} 的容量最大?</p>
      <p>底面的邊長是 ${I(R`${M.SHEET} - 2x`)},高是 ${I('x')},所以</p>
      ${D(R`V(x) = x(${M.SHEET} - 2x)^2, \quad 0 \le x \le ${M.SHEET / 2}`)}
      <p>利用乘法法則與連鎖律,</p>
      ${D(R`\begin{aligned} V'(x) &= (${M.SHEET} - 2x)^2 - 4x(${M.SHEET} - 2x) \\ &= (${M.SHEET} - 2x)(${M.SHEET} - 6x) \end{aligned}`)}
      <p>${I(R`V' = 0`)} 出現在 ${I(`x = ${M.BX}`)} 與 ${I(`x = ${M.SHEET / 2}`)}(端點)。候選點如下:</p>
      <table class="data">
        <tr><th>${I('x')} (cm)</th><td>0</td><td>${M.BX}</td><td>${M.SHEET / 2}</td></tr>
        <tr><th>${I('V')} (cm³)</th><td>0</td><td>${M.BVOL}</td><td>0</td></tr>
      </table>
      <p>最大的盒子:深 ${M.BX} cm,底面為邊長 ${M.SHEET - 2 * M.BX} cm 的正方形,容量 ${M.BVOL} cm³。作為檢驗,${I(R`V' > 0`)} 在 ${I(`x = ${M.BX}`)} 之前,${I(R`V' < 0`)} 在其後,所以它是唯一的相對極大值,因此也是絕對最大值。</p>
      <p>太淺,盒子就成了托盤;太深,底面就消失了。</p>`,
    cam: { target: [SC.box, 2.6, -0.8], az: -18, el: 20, dist: 31 }, lit: 'box', look: {}, scene: 'box',
    fig: "最大的無蓋盒子",
  },
  {
    kicker: '5.12', title: "隱函數關係", sub: "不用 y = f(x) 也能求切線與極值",
    body: `
      <p class="lede">像 ${I(R`x^2 - xy + y^2 = ${M.K}`)} 這樣的曲線不是任何函數的圖形,但隱函數微分仍能求出它的斜率,而斜率仍能找出它的水平點與垂直點。</p>
      ${D(R`2x - y - xy' + 2yy' = 0`)}
      ${D(R`\frac{dy}{dx} = \frac{y - 2x}{2y - x}`)}
      <p><b>水平切線</b>:分子為 0,所以 ${I("y = 2x")}。代入後,${I(R`x^2 - 2x^2 + 4x^2 = 3`)},所以 ${I(R`x = \pm 1`)}:(1, 2) 與 (−1, −2)。</p>
      <p><b>垂直切線</b>:分母為 0(且分子不為 0),所以 ${I("x = 2y")}:${I(R`y = \pm1`)},位於 (2, 1) 與 (−2, −1)。</p>
      <p>(1, 2) 是最高點嗎?用商的微分法則再對 ${I(R`\frac{dy}{dx}`)} 微分一次。在 (1, 2) 處 ${I(R`y'`)} 與 ${I("y - 2x")} 都是 0,所以只剩一項:</p>
      ${D(R`\frac{d^2y}{dx^2} = \frac{(y' - 2)(2y - x)}{(2y - x)^2}`)}
      ${D(R`= \frac{(0 - 2)(4 - 1)}{(4 - 1)^2} = ${M.d2yTop < 0 ? '-' : ''}\tfrac{${Math.round(Math.abs(M.d2yTop) * 3)}}{3}`)}
      <p>是帽形:${I('y')} 在該處有相對極大值 2,這是在曲線上使用二階導數檢定。</p>`,
    cam: { target: [SC.impl, 0, 0], az: -6, el: 5, dist: 27 }, lit: 'implNow', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3",
  },
];

const at = (fn, x) => `${f2(fn(x))}`;
const now = (name, x, fn, dfn) => [[name, f2(x)], ['height', at(fn, x)], ['slope', at(dfn, x)]];
export const PLATES = {
  stackF: { text: `函數 f(x) = x³ − 6x² + 9x + 1。它上升到相對極大值 (${M.MAX[0]}, ${M.MAX[1]}),再下降到相對極小值 (${M.MIN[0]}, ${M.MIN[1]}),並在 (${M.INFL[0]}, ${M.INFL[1]}) 處改變凹向。`, facts: s => now('x', M.stackX(s.c), M.f, M.df) },
  stackD: { text: "f′ 是 f 的斜率。它在 f 平坦處為零(x = 1, 3),在 f 上升處為正,在 f 下降處為負。它的最低點在 x = 2,也就是 f 下降最快之處:反曲點。", facts: s => [['x', f2(M.stackX(s.c))], ['f′(x)', at(M.df, M.stackX(s.c))], ["所以 f 是", M.df(M.stackX(s.c)) > 0 ? 'increasing' : 'decreasing']] },
  stackDD: { text: "f″ 是 f′ 的斜率。在 2 的左側為負,此處 f 為凹向下;在右側為正,f 為凹向上。", facts: s => [['x', f2(M.stackX(s.c))], ['f″(x)', at(M.d2f, M.stackX(s.c))], ["所以 f 是", M.d2f(M.stackX(s.c)) > 0 ? "上凹" : "下凹"]] },
  stackNow: { text: "三張圖上的 x 相同。f 上的紅色切線,斜率等於 f′ 上圓點的高度;f′ 上的藍色切線,斜率等於 f″ 上圓點的高度。", facts: s => { const x = M.stackX(s.c); return [['x', f2(x)], ['f(x)', at(M.f, x)], ['f′(x)', at(M.df, x)], ['f″(x)', at(M.d2f, x)]]; } },
  mvtF: { text: "f 是多項式,所以在 [0, 4] 上連續,在 (0, 4) 上可微:均值定理適用。", facts: () => [['f(0)', `${M.f(0)}`], ['f(4)', `${M.f(4)}`]] },
  secant: { text: `割線連接區間的兩端。它的斜率就是平均變化率,(${M.f(M.MB)} − ${M.f(M.MA)})/(${M.MB} − ${M.MA}) = ${M.MS}。`, facts: () => [["平均變化率", `${M.MS}`]] },
  mvtC: { text: "在這兩個點,瞬時變化率等於平均變化率:f′(c) = 1。定理保證至少有一個;這個 f 有兩個。", facts: () => M.MC.map((c, i) => [`c${i + 1}`, `${f2(c, 3)}:f′ = ${f2(M.df(c), 3)}`]) },
  rolle: { text: "羅爾定理:f(0) = f(3) = 1,所以在 (0, 3) 內某處切線是水平的。就在 x = 1,也就是峰頂。", facts: () => [['f(0) = f(3)', `${M.f(0)}`], ['f′(1)', `${M.df(1)}`]] },
  mvtTan: { text: "切線在區間上滑動。它的斜率時升時降;有兩次經過割線的斜率,此時它與藍線平行。", facts: s => { const x = M.mvtX(s.c); return [['x', f2(x)], ['f′(x)', f2(M.df(x))], ["割線斜率", `${M.MS}`]]; } },
  interval: { text: `在閉區間 [${M.EA}, ${M.EB}] 上,f 連續,所以極值定理保證有絕對最大值與最小值。它們出現在端點與臨界點之中。`, facts: () => M.ECAND.map(([x, y]) => [`f(${x})`, g(y)]) },
  outside: { text: "在區間之外,f 繼續延伸:向右無限上升,向左無限下降,所以在全體實數上沒有絕對最大值或最小值。", facts: () => [['f(−0.5)', g(M.f(-0.5))], ['f(4.5)', g(M.f(4.5))]] },
  crit: { text: "臨界點:定義域內 f′ = 0(或 f′ 不存在)之處。這裡 f′ = 3(x − 1)(x − 3),在 1 與 3 為零。兩者都是相對極值;在這個區間上,它們也是絕對極值。", facts: () => [['f′(1)', `${M.df(1)}`], ['f(1)', `${M.f(1)}`], ['f′(3)', `${M.df(3)}`], ['f(3)', `${M.f(3)}`]] },
  level: { text: "一條水平線從區間上方落下。它第一個碰到圖形的高度是絕對最大值;最後一個碰到的是絕對最小值。", facts: s => { const y = M.evtY(s.c); return [["y 處的直線", f2(y)], ["與圖形相交", y <= M.f(M.C1) && y >= M.f(M.C2) ? 'yes' : 'no']]; } },
  incr: { text: "在 f′ > 0 處(軸上方的藍色區域),f 遞增(藍色曲線)。", facts: () => [['f′(0)', `${M.df(0)}`], ['f′(4)', `${M.df(4)}`]] },
  decr: { text: "在 f′ < 0 處(軸下方的紅色區域),f 遞減(紅色曲線)。", facts: () => [['f′(2)', `${M.df(2)}`]] },
  incD: { text: "f′(x) = 3(x − 1)(x − 3) 在 1 與 3 為零,正負號只可能在這裡改變。每個區間取一個測試值,就能判定正負號。", facts: s => [['x', f2(M.incX(s.c))], ['f′(x)', at(M.df, M.incX(s.c))]] },
  incNow: { text: "f 的切線與 f′ 上的圓點有相同的 x。切線向上,圓點在軸上方;切線向下,圓點在軸下方。", facts: s => { const x = M.incX(s.c), d = M.df(x); return [['x', f2(x)], ['f′(x)', f2(d)], ["f 是", d > 0 ? 'increasing' : 'decreasing']]; } },
  fdtG: { text: "g(x) = (x⁴ − 4x³)/9。下降時為紅色,開始上升後為藍色。它有兩個水平點,但只有一個極值。", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  fdtD: { text: "g′(x) = 4x²(x − 3)/9。因子 x² 的正負號不會改變,所以 g′ 在 0 處碰到零後仍為負;因子 (x − 3) 在 3 處使正負號反轉。", facts: s => [['x', f2(M.fdtX(s.c))], ['g′(x)', at(M.dg, M.fdtX(s.c))]] },
  shelf: { text: "在 x = 0,切線是水平的,但 g′ 在兩側都是負的:g 持續下降,只是經過一段平坦的台階。這是臨界點,不是極值。", facts: () => [['g′(−1)', g(M.dg(-1))], ['g′(0)', '0'], ['g′(1)', g(M.dg(1))]] },
  fdtMin: { text: "在 x = 3,g′ 由負變正:g 不再下降,開始上升。這是相對最小值,g(3) = −3。", facts: () => [['g′(2)', g(M.dg(2))], ['g′(3)', '0'], ['g′(4)', g(M.dg(4))], ['g(3)', g(M.g(3))]] },
  fdtNow: { text: "g 的切線與 g′ 上的圓點有相同的 x。", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  candH: { text: "h(x) = x − 2 sin x 在 [0, π] 上:先下降,再上升。它在閉區間上連續,所以絕對極值存在。", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  candidates: { text: "三個候選點:端點 0 與 π,以及 h′ = 0 的臨界點 π/3。比較它們的高度;最大的與最小的勝出。", facts: () => [['h(0)', f2(M.h(0), 3)], ['h(π/3)', f2(hmin, 3)], ['h(π)', f2(M.h(Math.PI), 3)]] },
  candNow: { text: "切線只在 π/3 是水平的。在右端點,它仍陡峭上升,但最大值正是在那裡。", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  concF: { text: "f 凹向下(f″ < 0)處為紅色,凹向上(f″ > 0)處為藍色。", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ['concave', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  inflect: { text: `在 (${M.INFL[0]}, ${M.INFL[1]}),f″ 改變正負號,所以凹性反轉。這裡也是 f′ 最小之處:f 在此下降得最快。`, facts: () => [['f″(2)', `${M.d2f(2)}`], ['f′(2)', `${M.df(2)}`]] },
  concD: { text: "f″(x) = 6x − 12:在 2 的左側為負,右側為正。", facts: s => [['x', f2(M.concX(s.c))], ['f″(x)', at(M.d2f, M.concX(s.c))]] },
  concNow: { text: "陰影間隙位於曲線與它的切線之間。凹向上時,曲線在切線上方(藍色);凹向下時,在切線下方(紅色)。", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ["曲線是", M.d2f(x) > 0 ? "在切線上方" : "在切線下方"]]; } },
  sdtF: { text: "f 在 1 與 3 有臨界點,此處 f′ = 0。二階導數檢驗只憑彎曲方向就能判定每一個點。", facts: () => [['f″(1)', `${M.d2f(1)}`], ['f″(3)', `${M.d2f(3)}`]] },
  sdtCrit: { text: "在 x = 1,f″ < 0:形如帽子,所以是相對最大值。在 x = 3,f″ > 0:形如杯子,是相對最小值。", facts: () => [['f(1)', `${M.f(1)} (max)`], ['f(3)', `${M.f(3)} (min)`]] },
  sdtNow: { text: "紅色拋物線在圓點處的高度、斜率與二階導數都和 f 相同:q(x) = f(a) + f′(a)(x − a) + ½f″(a)(x − a)²。它的開口方向就是 f″ 的正負號。", facts: s => { const x = M.sdtX(s.c); return [['a', f2(x)], ['f′(a)', at(M.df, x)], ['f″(a)', at(M.d2f, x)], ['opens', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  readD: { text: "p′(x) = x(x − 3)²/4 的圖形。在軸下方,p 下降;在軸上方,p 上升。p′ 上升處,p 凹向上;p′ 下降處,p 凹向下。", facts: s => [['x', f2(M.readX(s.c))], ['p′(x)', at(M.dp, M.readX(s.c))]] },
  readF: { text: "p 由左向右描繪,始終依 p′ 給出的斜率前進,並從 p(0) = 1 出發。每一個轉折與彎曲都是 p′ 造成的。", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  readKey: { text: "x = 0:p′ 由 − 變 +,p 有相對最小值。x = 1:p′ 達到峰值,所以 p 由凹向上轉為凹向下。x = 3:p′ 降到零後又上升,所以 p 有一個水平反曲點,不是極值。", facts: () => [['p′(0)', '0'], ['p′(1)', f2(M.dp(1))], ['p′(3)', '0'], ["p″(1)、p″(3)", '0, 0']] },
  readNow: { text: "p′ 上的圓點與 p 的切線有相同的 x:一個的高度就是另一個的斜率。", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  river: { text: "河流圍住一側,所以只有三邊需要圍籬。", facts: () => [['fence', `${M.FENCE} m`]] },
  field: { text: `兩邊長為 x,一邊長為 ${M.FENCE} − 2x。面積 x(${M.FENCE} − 2x) 在 x 的兩個極端都為零,中間最大。`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ["另一側", `${f2(M.FENCE - 2 * x, 1)} m`], ['area', `${f2(M.area(x), 0)} m²`]]; } },
  fence: { text: `不論 ${M.FENCE} m 如何分配,2x + (${M.FENCE} − 2x) = ${M.FENCE}。這個限制條件把兩個未知數變成一個。`, facts: s => { const x = M.fenceX(s.c); return [['sides', `2 × ${f2(x, 1)} m`], ['front', `${f2(M.FENCE - 2 * x, 1)} m`]]; } },
  areaGraph: { text: `A(x) = ${M.FENCE}x − 2x² 是開口向下的拋物線。它的切線在 x = ${M.FX} 處是水平的,也就是頂點:${M.FAREA} m²。`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ['A(x)', `${f2(M.area(x), 0)} m²`], ["A′(x)", `${f2(M.darea(x), 1)} m²/m`]]; } },
  sheet: { text: `這張 ${M.SHEET} cm 的紙板,從每個角剪掉一個邊長為 x 的紅色正方形。剩下的部分摺起來:x 成為高,${M.SHEET} − 2x 成為底邊。`, facts: s => [['x', `${f2(M.boxX(s.c), 2)} cm`]] },
  box: { text: "盒子:底為 (30 − 2x) 乘 (30 − 2x),高為 x。淺盒底大高小;深盒則相反。", facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['base', `${f2(M.SHEET - 2 * x)} cm`], ['volume', `${f2(M.vol(x), 0)} cm³`]]; } },
  volGraph: { text: `V(x) = x(30 − 2x)²。它的切線在 x = ${M.BX} 處是水平的(最大值,${M.BVOL} cm³),在 x = 15 處又是水平的,此時盒子沒有底。`, facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['V(x)', `${f2(M.vol(x), 0)} cm³`], ['V′(x)', `${f2(M.dvol(x), 1)} cm³/cm`]]; } },
  implC: { text: "x² − xy + y² = 3,是一個傾斜的橢圓。沒有單一的 y = f(x) 能畫出它,但隱函數微分能給出它在每一點的斜率。", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)); return [['point', `(${f2(x)}, ${f2(y)})`], ["x² − xy + y²", f2(M.F(x, y))]]; } },
  implH: { text: "水平切線出現在 dy/dx = 0 處:y − 2x = 0。直線 y = 2x 與曲線交於 (1, 2),即最高點,以及 (−1, −2),即最低點。", facts: () => [["在 (1, 2)", "dy/dx = 0"], ['d²y/dx²', "−2/3:極大值"]] },
  implV: { text: "鉛直切線出現在分母 2y − x = 0 處(且分子不為零):直線 x = 2y 與曲線交於 (2, 1) 與 (−2, −1),即最右點與最左點。", facts: () => [["在 (2, 1)", "dy/dx 未定義"], ["分子 y − 2x", `${M.VR[1] - 2 * M.VR[0]}`]] },
  implNow: { text: "一個點帶著它的切線沿曲線移動。斜率 (y − 2x)/(2y − x) 在頂部與底部為 0,在兩側則趨於無限大。", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)), d = 2 * y - x; return [['point', `(${f2(x)}, ${f2(y)})`], ['dy/dx', Math.abs(d) < 0.02 ? 'vertical' : f2(M.slope(x, y))]]; } },
};
