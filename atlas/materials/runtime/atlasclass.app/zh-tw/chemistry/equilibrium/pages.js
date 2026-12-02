// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = "H<sub>2</sub>", I2 = "I<sub>2</sub>", N2O4 = "N<sub>2</sub>O<sub>4</sub>", NO2 = "NO<sub>2</sub>", AG = "Ag<sup>+</sup>", CL = "Cl<sup>−</sup>";
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: "第 7 章", title: "平衡", sub: "正逆反應達到平衡",
    body: `
      <p class="lede">許多反應不會進行到完全。它們同時朝兩個方向進行,最後停在兩個方向速率相等的狀態:<b>化學平衡</b>。</p>
      <p>容器中有 ${AB.N} 個分子,一開始都是 A(藍色)。A 變成 B(紅色),B 又變回 A:A ⇌ B。一開始只有正反應能發生。隨著 B 增加,逆反應加快,直到 A 變成 B 的頻率與 B 變成 A 的頻率完全相同。</p>
      <p>從此之後,數量幾乎不再變動,大約是 ${AB.N * AE} 個 A 對 ${AB.N * BE} 個 B,但單一分子仍會不斷轉換。從外表看不出任何差異,但反應並沒有停止。</p>
      <p>本章會說明平衡的意義,用 <i>Q</i> 與 <i>K</i> 來衡量平衡,計算平衡時的量,預測平衡如何回應外界干擾,並把同樣的概念應用到鹽類在水中的溶解。</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "密閉容器中的 A ⇌ B",
  },
  {
    kicker: '7.1', title: "平衡是動態的", sub: "速率相等,量不變",
    body: `
      <p class="lede">當一個可逆過程的正反應速率與逆反應速率相等時,就達到<b>平衡</b>。此時各物質的量維持不變,但兩個過程仍持續進行。</p>
      <p>密封瓶中的水會蒸發也會凝結;飽和溶液中的鹽會溶解也會沉澱;液體上方的氣體會溶入也會逸出。只有在沒有物質能離開的封閉系統中,才能達到穩定狀態。</p>
      <p>圖中,A ⇌ B 的正反應速率為 <i>k</i><sub>f</sub>[A],逆反應速率為 <i>k</i><sub>r</sub>[B],其中</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p>在 <i>t</i> = 0 時,[A] = ${AB.total.toFixed(2)} M,[B] = 0:正反應速率為 ${f(M.rateF(AB.total), 3)} M/s,逆反應速率為 0。隨著 A 被消耗,正反應速率下降;隨著 B 增加,逆反應速率上升。兩者在 ${f(M.RATE_EQ, 3)} M/s 相遇,此時 [A] = ${f(AE)} M,[B] = ${f(BE)} M。</p>
      <p>相等的是<i>速率</i>,不是<i>濃度</i>:這裡 B 的量是 A 的三倍。平衡時,所有反應物與生成物都存在,而可觀察的性質(顏色、壓力、固體質量)不再改變。</p>`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "速率相遇,濃度趨於平穩",
  },
  {
    kicker: '7.2', title: "反應往哪個方向進行", sub: "較快的方向佔上風,直到速率相等",
    body: `
      <p class="lede">若正反應速率大於逆反應速率,整體而言反應物會轉變為生成物。若逆反應速率較大,生成物會轉變為反應物。若兩者相等,就沒有淨變化:系統處於平衡。</p>
      <p>圖中從相反的兩側,將同一個反應進行兩次:</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>正反應速率</th><th>逆反應速率</th><th>淨變化</th></tr>
        <tr><td>第 1 次</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>第 2 次</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>速率單位為 M/s。第 1 次生成 B,第 2 次生成 A,兩者最後都停在 [A] = ${f(AE)} M 與 [B] = ${f(BE)} M。只要原子相同、體積相同、溫度相同,不論從哪個方向出發,都會到達同一個平衡。</p>
      <p>在濃度對時間的圖上,平衡就是每條曲線都變平的地方。曲線不一定相交:交叉只表示兩種濃度剛好在那一刻相等。</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "兩次實驗,同一個平衡",
  },
  {
    kicker: '7.3', title: "反應商與 K", sub: "混合物目前的位置,以及它前進的方向",
    body: `
      <p class="lede">對於反應 <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D,<b>反應商</b>是生成物除以反應物,各項取其係數的次方:</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i> 在任何時刻都可以算出。到達平衡時,它會變成一個固定值,即<b>平衡常數</b> <i>K</i>,它只與反應和溫度有關。對氣體而言,用分壓可得 <i>Q</i><sub>p</sub> 與 <i>K</i><sub>p</sub>。</p>
      <p><b>純固體與純液體不列入</b>,作為溶劑的水也不列入:它們的濃度不會改變。對於 CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g),<i>K</i><sub>c</sub> = [CO<sub>2</sub>],<i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>。</p>
      <p>比較 <i>Q</i> 與 <i>K</i>,就能知道混合物往哪個方向進行:</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>生成物太少:淨反應向正向</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>生成物太多:淨反應向逆向</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>達到平衡:無淨變化</td></tr>
      </table>
      <p>在圖中(對數刻度),第 1 次從 <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} 開始並上升;第 2 次從 ${f(M.Qab(S2), 0)} 開始並下降。兩者都停在 <i>K</i> = [B]/[A] = ${M.K_AB}。<i>K</i> 的值不寫單位。</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q 趨向 K",
  },
  {
    kicker: '7.4', title: "計算 K", sub: "由平衡時測得的量求得",
    body: `
      <p class="lede">待系統達到平衡後,測量每一種濃度(或分壓),代入表示式,得到的結果就是 <i>K</i>。</p>
      <p>H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g),在 430 °C 下,三次起始條件不同的實驗 (M):</p>
      <table class="data">
        <tr><th></th><th>起始 [${H2}]、[${I2}]、[HI]</th><th>平衡 [${H2}]、[${I2}]、[HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>以實驗 1 為例:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>不論起始量為何,甚至只從 HI 開始,每個實驗在資料精確度範圍內都得到相同的 <i>K</i>。圖中的長條會穩定在這些值。</p>
      <p><b>由壓力計算。</b>一個裝有 ${N2O4} 與 ${NO2} 的燒瓶在平衡時,<i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm,<i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm,所以 <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}。</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "三種起始條件,同一個 K",
  },
  {
    kicker: '7.5', title: "K 的大小", sub: "哪一側較佔優勢",
    body: `
      <p class="lede"><i>K</i> 大表示平衡時偏向生成物;<i>K</i> 小表示偏向反應物。</p>
      <p>對於 A ⇌ B,<i>K</i> = [B]/[A] 就是平衡時分子數的比。每個方格中有 ${M.MAG.N}:</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>分子不斷交換身分,一個 A 換成一個 B,所以比值維持不變。實際的 <i>K</i> 值範圍要大得多:</p>
      <table class="data">
        <tr><th>反應,25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p>當 <i>K</i> ≫ 1 時,反應基本上進行到完全;當 <i>K</i> ≪ 1 時,幾乎不會生成產物。</p>
      <p><i>K</i> 並不說明反應的快慢。氫與氧混合後可以放上好幾年;<i>K</i> 只告訴你它們最終會到達哪裡。</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9、1 與 1/9",
  },
  {
    kicker: '7.6', title: "組合平衡", sub: "反向、相乘、相加",
    body: `
      <p class="lede">當反應被反轉、倍數改變或相加時,平衡常數依三條規則改變:</p>
      <table class="data">
        <tr><th>對方程式的改變</th><th>新的 <i>K</i></th></tr>
        <tr><td>反轉</td><td>1/<i>K</i></td></tr>
        <tr><td>每個係數乘以 <i>n</i></td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>兩個方程式相加</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>每一條都可由表示式推得。反轉會把分數上下顛倒。係數加倍會使每一項平方。相加則把兩個分數乘在一起,共有的物種會相消。</p>
      <p><b>範例。</b>(1) A ⇌ B,<i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)};(2) B ⇌ C,<i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}。</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>在圖的對數刻度上,相加反應就是把箭頭相加,反轉就是翻轉一支箭頭,加倍就是疊上一份相同的箭頭。</p>`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "對數尺度上的 K",
  },
  {
    kicker: '7.7', title: "平衡濃度", sub: "ICE 表",
    body: `
      <p class="lede">已知 <i>K</i> 與起始量,可用 <b>ICE 表</b>(起始、變化、平衡)求出平衡時的量。</p>
      <p>7.4 的實驗 1 以各 ${HX[0][0].toFixed(3)} M 的 ${H2} 與 ${I2} 開始。設有 <i>x</i> M 的 ${H2} 反應,係數決定各物質的變化量:</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>所以 [${H2}] = [${I2}] = ${p3(eh)} M,[HI] = ${p3(ec)} M,與 7.4 中測得的值相同。</p>
      <p><b>當 <i>K</i> 很小時。</b>${N2O4}(g) ⇌ 2${NO2}(g),<i>K</i><sub>c</sub> = ${sci(M.SMALL.K)},從 ${M.SMALL.n0.toFixed(2)} M ${N2O4} 開始:4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>。反應掉的很少,所以取 ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}:<i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}。這是 ${M.SMALL.n0.toFixed(2)} 的 ${f(M.SMALL.pct, 1)}%,小到可以放心採用近似(精確答案為 ${f(M.SMALL.xExact, 4)})。</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "起始、變化、平衡",
  },
  {
    kicker: '7.8', title: "平衡的圖像", sub: "計算粒子數",
    body: `
      <p class="lede">封閉容器的粒子圖可以像數據一樣解讀:數出每種粒子的數量,再計算 <i>Q</i>。</p>
      <p>對於 A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g),<i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>])。每個濃度等於粒子數除以體積。兩側的分子數相同,體積會約掉,所以可以直接代入粒子數:</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "另一種混合物"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>中間的容器處於平衡:${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>。每個容器都有相同的 ${2 * M.PART.boxes[0][0]} 個 A 原子和 ${2 * M.PART.boxes[0][1]} 個 B 原子,只是排列不同。</p>
      <p>左邊的容器(<i>Q</i> = 0 &lt; <i>K</i>)會生成 AB。右邊的容器(<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>)會使 AB 轉回 A<sub>2</sub> 和 B<sub>2</sub>,一次減少一對 AB,直到與中間的容器相同。</p>
      <p>處於平衡的粒子圖,一定同時有反應物粒子和生成物粒子;各有多少,反映 <i>K</i> 的大小。</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB,計數",
  },
  {
    kicker: '7.9', title: "勒沙特列原理", sub: "平衡會抵抗改變",
    body: `
      <p class="lede"><b>勒沙特列原理</b>:處於平衡的系統受到干擾時,會朝著部分抵消該干擾的方向移動。</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) 的 Δ<i>H</i>° = +57.2 kJ/mol:正反應為吸熱反應。${NO2} 是棕色,${N2O4} 是無色,所以每次平衡移動都會呈現為顏色變化。圖中施加三種擾動(M):</p>
      <table class="data">
        <tr><th>擾動</th><th>移動方向</th><th>新的 [${N2O4}]、[${NO2}]</th></tr>
        <tr><td>加入 ${NO2}</td><td>朝 ${N2O4} 方向</td><td>${f(NS.s1[0], 3)}、${f(NS.s1[1], 3)}</td></tr>
        <tr><td>體積減半</td><td>朝氣體分子數較少的方向:${N2O4}</td><td>${f(NS.s2[0], 3)}、${f(NS.s2[1], 3)}</td></tr>
        <tr><td>升高溫度</td><td>朝吸熱方向:${NO2}</td><td>${f(NS.s3[0], 3)}、${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>加入的 ${NO2} 只會被部分消耗:[${NO2}] 最後會穩定在高於起始值的位置。體積減半使兩個濃度都加倍,之後的移動會消除一部分多出來的擁擠。</p>
      <p>其他擾動:</p>
      <table class="data">
        <tr><td>移除生成物,或加入反應物</td><td>朝生成物方向移動</td></tr>
        <tr><td>降低溫度</td><td>朝放熱方向移動</td></tr>
        <tr><td>加入催化劑</td><td>不移動;只是更快達到平衡</td></tr>
        <tr><td>在定容下加入惰性氣體</td><td>不移動;濃度都不變</td></tr>
        <tr><td>兩側氣體莫耳數相等時改變體積</td><td>不移動</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "三種擾動,三種移動",
  },
  {
    kicker: '7.10', title: "用 Q 看勒沙特列原理", sub: "擾動使 Q 或 K 改變,系統隨之移動",
    body: `
      <p class="lede">7.9 的每一次移動都遵循 7.3 的規則:擾動使 <i>Q</i> ≠ <i>K</i>,反應會一直進行到兩者再次相等。</p>
      <p>對於 ${N2O4} ⇌ 2${NO2},<i>Q</i> = [${NO2}]²/[${N2O4}],起始溫度下 <i>K</i> = ${M.NO.K1.toFixed(2)}。</p>
      <table class="data">
        <tr><th>擾動</th><th>剛施加後的 <i>Q</i></th><th><i>K</i></th><th>結果</th></tr>
        <tr><td>加入 ${NO2}</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>:逆向</td></tr>
        <tr><td>體積減半</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>:逆向</td></tr>
        <tr><td>加熱</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>:正向</td></tr>
      </table>
      <p>體積減半使每個濃度加倍。分子是平方,分母不是,所以 <i>Q</i> 變為兩倍:(2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>。</p>
      <p>改變濃度或體積會改變 <i>Q</i>,但不會改變 <i>K</i>。只有改變溫度才會改變 <i>K</i>。這裡加熱使 <i>K</i> 增大,因為正反應是吸熱反應。對放熱反應來說,加熱會使 <i>K</i> 減小。</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q 偏離 K,再回到 K",
  },
  {
    kicker: '7.11', title: "溶解度平衡", sub: "溶度積 Ksp",
    body: `
      <p class="lede">在<b>飽和溶液</b>中,固體溶解的速率等於離子在其上重新結合的速率。這個平衡常數稱為<b>溶解度積</b>,<i>K</i><sub>sp</sub>。</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)。固體不寫入表示式:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p><b>莫耳溶解度</b> <i>s</i> 是每公升溶解的固體莫耳數。每莫耳 AgCl 產生一個 ${AG} 和一個 ${CL},所以 <i>s</i>² = <i>K</i><sub>sp</sub>,<i>s</i> = ${sci(M.S_AGCL, 3)} M。</p>
      <p><b>不同的離子比。</b>Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq),<i>K</i><sub>sp</sub> = ${sci(M.KSP.Ag2CrO4)}。令 [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i>,[${AG}] = 2<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> 的 <i>K</i><sub>sp</sub> 較小,但溶解得更多。只有離子比相同的鹽,才能直接用 <i>K</i><sub>sp</sub> 比較溶解度大小;否則要比較 <i>s</i>。</p>
      <p>反過來也可以:由測得的溶解度可求出 <i>K</i><sub>sp</sub>。</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "飽和 AgCl",
  },
  {
    kicker: '7.12', title: "共同離子效應", sub: "已存在的離子會降低溶解度",
    body: `
      <p class="lede">鹽在已含有其中一種離子的溶液中,溶解度會較低。</p>
      <p>把 AgCl 溶於 ${M.KSP.NaCl.toFixed(2)} M NaCl,而不是水中。NaCl 提供的 ${CL} 會使 AgCl(s) ⇌ ${AG} + ${CL} 朝固體方向移動,正如勒沙特列原理所預測。<i>K</i><sub>sp</sub> 不變,但溶解度會改變:</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> 非常小,所以 ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}。在水中 <i>s</i> = ${sci(M.S_AGCL, 2)} M,因此同離子使溶解度降低約 ${Math.round(M.COMMON_RATIO / 100) * 100} 倍。</p>
      <p>圖中右邊的燒杯擠滿了 ${CL} 和 Na<sup>+</sup>,從晶體離開的 ${AG} 很快又被捕獲回去。</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "AgCl 在水中與在 NaCl 中",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["正向 − 逆向", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `封閉容器:沒有東西能進出,所以 ${AB.N} 分子只能彼此互相轉變。封閉系統才能讓可逆反應達到平衡。`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "A 分子,即反應物。每個 A 分子會隨機轉變為 B,機率與 kf 成正比;A 越多,B 生成得越快。", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["正向速率 kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "B 分子,即生成物。每個 B 分子會轉回 A,機率與 kr 成正比。剛發生轉變的分子會短暫脹大。", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["逆向速率 kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A] 下降、[B] 上升,直到兩者都趨於虛線所示的值。平衡時它們保持不變,但不一定相等。", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["平衡時", `${f(AE)} M、${f(BE)} M`]]; } },
  rates: { text: "正反應速率 kf[A] 隨 A 被消耗而下降;逆反應速率 kr[B] 隨 B 累積而上升。兩者相交處不再有淨變化:這就是平衡。", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["平衡時", `各為 ${f(M.RATE_EQ, 3)} M/s`]]; } },
  run1: { text: "實驗組 1 一開始以 A 為主。正反應速率較大,所以 B 生成,直到兩個速率相等。", facts: s => dirQ(s.c, 0) },
  run2: { text: "實驗組 2 一開始以 B 為主。逆反應速率較大,所以 A 生成。它最後會停在與實驗組 1 相同的位置。", facts: s => dirQ(s.c, 1) },
  kline: { text: `K 是 Q 在平衡時的值:在此溫度下,這個反應的 K 為 ${M.K_AB}。線以下 Q < K,反應正向進行;線以上則逆向進行。`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["平衡時的 [B]/[A]", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "實驗 1:H₂ 與 I₂ 的量相等,沒有 HI。HI 逐漸生成,直到 Q 達到 K。", facts: hiF(0) },
  exp2: { text: "實驗 2:H₂ 的量是 I₂ 的兩倍。I₂ 幾乎全被用完,但得到相同的 K。", facts: hiF(1) },
  exp3: { text: "實驗 3:只有 HI。Q 一開始為無限大,反應逆向進行,最後得到相同的 K。", facts: hiF(2) },
  ice: { text: "實驗 1 隨時間的變化。H₂ 與 I₂ 同步下降(起始量相等,係數相等);HI 的上升速度是它們的兩倍。", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "ICE 表的 C 列:H₂ 與 I₂ 各減少 x,HI 增加 2x,依係數比 1 : 1 : 2。", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["平衡時的 [H₂]", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9:平衡時 B 的量是 A 的九倍。有利於生成物。", facts: magF(0) },
  oneK: { text: "K = 1:平衡時 A 與 B 的量相等。", facts: magF(1) },
  smallK: { text: "K = 1/9:A 的量是 B 的九倍。有利於反應物,但總是會有一些生成物。", facts: magF(2) },
  step1: { text: "反應 (1),A ⇌ B。它的箭頭是 log K₁:反應反向時會變號,反應加倍時它也加倍。", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "反應 (2),B ⇌ C,或反應 (1) 的第二份。接在反應 (1) 之後。", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "總反應。在對數尺度上,它的 K 是上方各箭頭之和:反應相加,K 相乘。", facts: s => [['now', ["A ⇌ C:K₁K₂", "B ⇌ A:1/K₁", "2A ⇌ 2B:K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "只有 A₂ 和 B₂:Q = 0,小於 K,所以會生成 AB。", facts: partF(0) },
  equil: { text: "平衡時:使 Q = K 的數量。分子仍在反應,但 AB 生成的速率等於分解的速率。", facts: partF(1) },
  other: { text: "原子相同,但 AB 比平衡時更多:Q > K,所以 AB 會分解為 A₂ 和 B₂。", facts: partF(2) },
  n2o4: { text: "N₂O₄,無色。加入 NO₂ 或體積減半時會增加;加熱混合物時會減少。", facts: noF },
  no2: { text: "NO₂,棕色。每個 N₂O₄ 生成兩個,並吸收熱。每一種擾動都會改變它,而系統會部分抵消這種改變。", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]。加入 NO₂ 或使體積減半,會使 Q 大於 K;反應便逆向進行,直到 Q = K。", facts: noF },
  kno: { text: "濃度與體積改變時,K 不變。加熱會使 K 增大,因為正反應是吸熱反應;此時 Q 小於 K,會生成更多 NO₂。", facts: () => [["加熱前的 K", f(M.NO.K1)], ["加熱後的 K", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "純水中的飽和 AgCl:底部是固體,溶液中是離子,溶解與沉澱的速率相同。", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ["莫耳溶解度", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "固體 AgCl,離子晶格。它的「濃度」不會改變,所以不列入 Ksp;只要有固體存在,量多少都可以。", facts: () => [["Ksp = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "溶液中的 Ag⁺(藍)與 Cl⁻(紅)。離子離開晶體,也有離子回到晶體上;在飽和溶液中,兩者速率相等。", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "0.10 M NaCl 中的飽和 AgCl。Ksp 相同,但溶解的 AgCl 少得多。", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "NaCl 溶液中的固體 AgCl。離開的離子較少,因為任何離開的 Ag⁺ 很快就會遇上 Cl⁻。", facts: () => [["此處的溶解度", `${sciP(M.S_COMMON)} M`], ["在水中", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "為數不多的 Ag⁺ 離子。NaCl 使 [Cl⁻] 固定在約 0.10 M,所以 [Ag⁺] 必為 Ksp/0.10。", facts: () => [["[Ag⁺] = Ksp/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "來自溶解 NaCl 的 Na⁺(灰)與 Cl⁻。Cl⁻ 是共同離子;Na⁺ 不參與。", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["溶解度下降", `約 ${Math.round(M.COMMON_RATIO / 100) * 100}×`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
