// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "第 8 章", title: "酸與鹼", sub: "質子的給予與接受",
    body: `
      <p class="lede">酸會給出質子,也就是 H<sup>+</sup> 離子;鹼則接受質子。本章的每個反應,都只是這一步。</p>
      <p>圖中,氫氧化鈉從滴定管滴入醋酸。每個 OH<sup>−</sup> 從一個 ${HA} 分子上取走一個質子,圖形記錄加入鹼時 pH 的變化:一開始上升緩慢,酸用完時突然陡升,之後又趨於緩慢。</p>
      <p>本章先從水談起,水分子之間會互相傳遞質子,接著介紹 pH 值標度。然後是強酸與弱酸、結構如何決定酸的強度、滴定,以及緩衝溶液:加入酸或鹼時能維持 pH 穩定的混合物。最後談 pH 如何影響物質的溶解。</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "滴定的進行過程",
  },
  {
    kicker: '8.1', title: "水、pH 與 pOH", sub: "水把質子傳給自己",
    body: `
      <p class="lede">在純水中,偶爾會有一個分子把質子交給另一個分子:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>其平衡常數稱為<b>水的離子積常數</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>在純水中,離子成對產生,所以 [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M。兩者相等時溶液為<b>中性</b>,[${H3O}] 較大時為<b>酸性</b>,[${OH}] 較大時為<b>鹼性</b>。每一種水溶液都含有這兩種離子,而它們的乘積永遠等於 <i>K</i><sub>w</sub>。</p>
      <p>這麼小的濃度用對數表示:<b>pH</b> = −log[${H3O}],<b>pOH</b> = −log[${OH}]。對 <i>K</i><sub>w</sub> 取 −log,可得 25 °C 時 pH + pOH = 14.00:圖中紅色與藍色的長條加起來永遠是 14。pH 差 1 個單位,[${H3O}] 就差 10 倍。</p>
      <p><b>例題。</b>[${H3O}] = ${sci(x1)} M:pH = ${f(M.p(x1))},pOH = ${f(14 - M.p(x1))},[${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M。pH 的小數位數,與濃度的有效數字位數相同。</p>
      <table class="data">
        <tr><th>溫度</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>純水的 pH</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>離子化會吸熱,所以 <i>K</i><sub>w</sub> 隨溫度升高而變大。50 °C 的水 pH 為 ${f(M.neutralPH(M.KW_T[2][1]))},但仍是中性,因為 [${H3O}] 仍等於 [${OH}]。pH 7 只有在 25 °C 時才代表中性。</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "自解離與 pH 值標度",
  },
  {
    kicker: '8.2', title: "強酸與強鹼", sub: "完全解離",
    body: `
      <p class="lede"><b>強酸</b>在水中完全離子化,不剩下酸的分子,只有離子:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>所以 [${H3O}] 就等於酸的濃度。左邊的瓶子是 ${M.ION.c.toFixed(2)} M HCl:它的 ${M.ION.n} 個化學式單位全都變成 ${H3O} 與 Cl<sup>−</sup>,pH 為 −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}。</p>
      <p>必須記住的強酸:HCl、HBr、HI、HNO<sub>3</sub>、HClO<sub>4</sub> 與 H<sub>2</sub>SO<sub>4</sub>(第一個質子)。強鹼:第 1 族的氫氧化物(LiOH、NaOH、KOH …)以及 Ca、Sr、Ba 的氫氧化物。它們完全解離,每個 Ba(OH)<sub>2</sub> 會產生兩個 OH<sup>−</sup>。</p>
      <table class="data">
        <tr><th>溶液</th><th>[${H3O}] 或 [${OH}]</th><th>pH</th></tr>
        <tr><td>${M.EX2.hno3.toFixed(3)} M HNO<sub>3</sub></td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>${M.EX2.baoh2.toFixed(4)} M Ba(OH)<sub>2</sub></td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>對於鹼,先求 [${OH}],再求 pOH,最後 pH = 14.00 − pOH。</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "強酸與弱酸的比較",
  },
  {
    kicker: '8.3', title: "弱酸與弱鹼", sub: "只解離一小部分,達成平衡",
    body: `
      <p class="lede"><b>弱酸</b>只有部分離子化。大部分分子維持完整,離子化是一個平衡,其<b>酸解離常數</b>為 <i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>例題。</b>右邊的瓶子是 ${M.ION.c.toFixed(2)} M 醋酸。令 <i>x</i> = [${H3O}] = [${AC}]。因為 <i>K</i><sub>a</sub> 很小,<i>x</i> 比 ${M.ION.c.toFixed(2)} 小得多,所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>檢查這個簡化:<i>x</i> 是 ${M.ION.c.toFixed(2)} 的 ${f(100 * M.APPROX_X / M.ION.c, 1)}%,小於 5%,所以忽略它是安全的(精確求解得 pH ${f(M.WEAK_PH)})。<b>離子化百分率</b> 100<i>x</i>/[HA]<sub>0</sub> 為 ${f(M.WEAK_PCT, 1)}%。濃度與 HCl 相同,但 pH 是 ${f(M.p(M.APPROX_X))},而不是 ${f(M.STRONG_PH)}。在瓶中,任一時刻 ${M.ION.n} 個分子中最多只有一個是解離的;長時間平均則為 ${f(M.WEAK_PCT, 1)}%。</p>
      <p>把酸稀釋 10 倍,成為 ${M.DILUTE.c.toFixed(3)} M,離子化百分率升到 ${f(M.DILUTE_PCT, 1)}%,不過 [${H3O}] 會下降。</p>
      <p><b>弱鹼</b>會從水中取得質子,其<b>鹼解離常數</b>為 <i>K</i><sub>b</sub>。對於 ${M.NH3.c.toFixed(2)} M NH<sub>3</sub>,<i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M,pOH = ${f(M.p(M.NH3_OH))},pH = ${f(M.NH3_PH)}。</p>
      <p>對於一對酸與其共軛鹼,<i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>:醋酸根的 <i>K</i><sub>b</sub> 為 ${sci(M.KB_AC)}。酸越強,其共軛鹼越弱。</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "強酸與弱酸的比較",
  },
  {
    kicker: '8.4', title: "酸鹼反應", sub: "質子易手",
    body: `
      <p class="lede">在<b>布忍斯特–洛瑞</b>反應中,酸給出質子,鹼接受質子。圖中,氫氧根從醋酸取得質子:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>酸剩下的部分 ${AC} 是它的<b>共軛鹼</b>;鹼則變成它的<b>共軛酸</b> H<sub>2</sub>O。一組共軛酸鹼對相差一個 H<sup>+</sup>。藍色的雲代表負電荷:它一開始在氫氧根上,最後由醋酸根的兩個 O 原子共享。水可以當酸,也可以當鹼:它是<b>兩性物質</b>。</p>
      <p>酸與強鹼的反應,或鹼與強酸的反應,基本上會進行到完全。所以先做化學計量,再處理平衡。在莫耳數相等的那一點:</p>
      <table class="data">
        <tr><th>混合</th><th>淨離子方程式</th><th>溶液</th></tr>
        <tr><td>強酸 + 強鹼</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>中性,pH 7</td></tr>
        <tr><td>弱酸 + 強鹼</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>鹼性:A<sup>−</sup> 是弱鹼</td></tr>
        <tr><td>強酸 + 弱鹼</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>酸性:BH<sup>+</sup> 是弱酸</td></tr>
      </table>
      <p>弱酸與弱鹼寫成分子,強酸與強鹼寫成離子,Na<sup>+</sup> 這類旁觀離子則省略。</p>
      <p><b>部分中和。</b>把 ${M.MIX4.va.toFixed(1)} mL 的 ${M.MIX4.ca.toFixed(2)} M ${HA} 與 ${M.MIX4.vb.toFixed(1)} mL 的 ${M.MIX4.cb.toFixed(2)} M NaOH 混合:酸有 ${(M.mix4.na * 1000).toFixed(1)} mmol,OH<sup>−</sup> 有 ${(M.mix4.nb * 1000).toFixed(1)} mmol。鹼被用完,剩下 ${(M.mix4.HA * 1000).toFixed(1)} mmol 的 ${HA} 與 ${(M.mix4.A * 1000).toFixed(1)} mmol 的 ${AC}:這是弱酸與其共軛鹼,也就是<b>緩衝溶液</b>(8.8),pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}。</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "質子易手",
  },
  {
    kicker: '8.5', title: "滴定", sub: "讀懂滴定曲線",
    body: `
      <p class="lede">在<b>滴定</b>中,把已知濃度的鹼加入酸中,直到與酸完全反應:這就是<b>當量點</b>,此時加入的鹼的莫耳數 = 起初酸的莫耳數。</p>
      <p>這裡用 ${T.Cb.toFixed(3)} M NaOH 滴定 ${T.Va.toFixed(1)} mL 的 ${T.Ca.toFixed(3)} M ${HA}。當量點在</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>加入的 NaOH</th><th>燒瓶中的物質</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>只有弱酸</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL,半當量點</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL,當量點</td><td>只有 ${M.EQ_A.toFixed(4)} M ${AC}</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>過量 OH<sup>−</sup>,${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>當量點之前,燒瓶中同時有酸與其共軛鹼,是一種緩衝溶液,所以 pH 上升緩慢。到一半時,有一半的酸已轉變,[HA] = [A<sup>−</sup>],所以 pH = p<i>K</i><sub>a</sub>(藍色):可由曲線在此處讀出 p<i>K</i><sub>a</sub>。到當量點時只剩醋酸根,是一種弱鹼:[${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M,所以 pH 為 ${f(M.PH_EQ)},高於 7。燒瓶中的酚酞在 pH ${T.ind} 以上變成粉紅色(此處為紅色),正好落在陡升處。</p>
      <p>強酸以強鹼滴定,在 pH 7 達到當量點;弱鹼以強酸滴定,則低於 7。二質子酸如 H<sub>2</sub>SO<sub>3</sub> 有兩個當量點,第二個所需的鹼量與第一個相同。</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "用 NaOH 滴定弱酸",
  },
  {
    kicker: '8.6', title: "結構與酸的強度", sub: "為什麼有些質子比較容易離開",
    body: `
      <p class="lede">酸釋出質子的難易,取決於 H 被束縛得多緊,以及質子離開後共軛鹼有多穩定。</p>
      <p><b>H–X 酸。</b>沿著 17 族往下,鹵素原子變大,H–X 鍵變長、變弱,酸性也變強。這裡鍵能比極性更重要:F 的電負度最大,但 HF 卻是其中唯一的弱酸。</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>H–X 鍵焓 (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>在水中</th>${M.HX.map(([, , k]) => `<td>${k ? `弱酸,<i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>含氧酸</b>的 H 接在 O 上。電負度較大的中心原子會把電子密度從 O–H 鍵拉走,並使留下的負電荷更穩定:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>X 的電負度</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>中心原子上的 O 原子越多,效果相同,而且更強。圖中每個酸都失去質子(紅色),藍色雲團顯示共軛鹼的負電荷所在位置:ClO<sup>−</sup> 中在一個 O 上,ClO<sub>2</sub><sup>−</sup> 中由兩個 O 共有,ClO<sub>3</sub><sup>−</sup> 中由三個 O 共有。經由共振而分散的電荷較穩定,因此 HOCl(<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)})是弱酸,HClO<sub>2</sub>(<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)})強得多,而 HClO<sub>3</sub> 與 HClO<sub>4</sub> 是強酸。</p>
      <p><b>羧酸。</b>乙酸(p<i>K</i><sub>a</sub> ${PKA})的酸性遠強於乙醇(p<i>K</i><sub>a</sub> 約 16),雖然兩者都是從 O–H 失去 H:乙酸根的電荷經由共振由兩個 O 原子共有,而乙氧離子的電荷只在一個 O 上。</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl、HClO₂ 與 HClO₃ 失去質子",
  },
  {
    kicker: '8.7', title: "pH 與 pKa", sub: "哪一種形式占優勢",
    body: `
      <p class="lede">比較溶液的 pH 與其中某個酸的 p<i>K</i><sub>a</sub>,就能知道這個酸的哪一種形式占多數。</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]:大多為質子化形式</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]:大多為去質子化形式</td></tr>
      </table>
      <p>pH 每偏離 p<i>K</i><sub>a</sub> 一個單位,[A<sup>−</sup>]/[HA] 就再變為 10 倍。對乙酸(p<i>K</i><sub>a</sub> ${PKA})而言,在 pH ${f(M.PKA - 1)} 時,酸的形式占 ${f(100 * M.fracHA(M.PKA - 1), 0)}%;在 pH ${f(M.PKA + 1)} 時,占 ${f(100 * M.fracHA(M.PKA + 1), 0)}%。</p>
      <p>圖中紅線掃過各個 pH。黑色曲線是仍為質子化形式的乙酸所占比例,藍色是乙酸根形式的比例;兩條曲線在 p<i>K</i><sub>a</sub> 處相交。二十個分子的托盤用來計數。</p>
      <p><b>指示劑。</b>酸鹼指示劑是一種弱酸 HIn,它的兩種形式顏色不同。它大約在指示劑的 p<i>K</i><sub>a</sub> ± 1 範圍內變色。進行滴定時,要選變色範圍包含當量點 pH 的指示劑:</p>
      <table class="data">
        <tr><th>指示劑</th><th>變色的 pH 範圍</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>用 NaOH 滴定乙酸(當量點在 pH ${f(M.PH_EQ)})needs 要用酚酞;甲基紅會在到達當量點之前很早就變色。</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "醋酸與醋酸根隨 pH 的變化",
  },
  {
    kicker: '8.8', title: "緩衝溶液", sub: "讓 pH 維持穩定",
    body: `
      <p class="lede"><b>緩衝溶液</b>含有大量的弱酸及其共軛鹼。加入少量強酸或強鹼,它的 pH 幾乎不變。</p>
      <p>兩個成分各自負責處理一種外來物,把強酸或強鹼變成弱酸或弱鹼:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>容器體積為 ${M.BUF.V.toFixed(2)} L,兩種成分各含 ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol;圖中每個分子代表 ${M.BUF.mol.toFixed(3)} mol,每個藍色雲團標示一個乙酸根。三個 H<sub>3</sub>O<sup>+</sup> 落入並被消耗;接著是三個 OH<sup>−</sup>。</p>
      <table class="data">
        <tr><th>加入 1.00 L</th><th>緩衝溶液</th><th>純水</th></tr>
        <tr><td>不加</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>加入 HCl 後,乙酸根降為 ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol,乙酸增為 ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol。加入的酸現在成了弱酸,幾乎不解離,而且兩個成分的比值幾乎沒變,所以 pH 只下降 ${f(M.PKA - M.BUF_ACID)}。同樣的酸加入水中,pH 會下降五個單位。</p>
      <p>強酸與它的鹽(例如 HCl 與 NaCl)不是緩衝溶液:Cl<sup>−</sup> 的鹼性太弱,無法消耗 H<sub>3</sub>O<sup>+</sup>。</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "緩衝溶液能吸收酸與鹼",
  },
  {
    kicker: '8.9', title: "亨德森–哈塞爾巴爾赫方程式", sub: "由比值求 pH",
    body: `
      <p class="lede">將 <i>K</i><sub>a</sub> 運算式兩邊取 −log,再解出 pH:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>緩衝溶液的 pH 由兩個成分的<i>比值</i>決定。兩者量相等時 pH = p<i>K</i><sub>a</sub>;鹼是酸的十倍時為 p<i>K</i><sub>a</sub> + 1;鹼是酸的十分之一時為 p<i>K</i><sub>a</sub> − 1。圖中比值來回變動,點沿著通過 p<i>K</i><sub>a</sub>、斜率為 1 的直線上下滑動。</p>
      <p>要用與外加強酸或強鹼反應之後的量。兩個成分在同一體積中,所以莫耳數的比值與莫耳濃度的比值效果相同。</p>
      <p><b>範例。</b>${EX9A()} </p>
      <p><b>設計緩衝溶液。</b>要用乙酸和乙酸鈉配出 pH ${M.EX9.target.toFixed(2)}:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>選擇 p<i>K</i><sub>a</sub> 與所需 pH 相差約 1 以內的酸。用水稀釋緩衝溶液,比值不變,所以 pH 也不變。</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "pH 對共軛酸鹼比值的關係",
  },
  {
    kicker: '8.10', title: "緩衝容量", sub: "緩衝溶液能承受多少",
    body: `
      <p class="lede"><b>緩衝容量</b>是指緩衝溶液在 pH 劇烈變化之前,能承受多少強酸或強鹼。它隨兩個成分的量增加而增大。</p>
      <p>圖中的兩個緩衝溶液 pH 相同,都是 ${PKA},因為各自含等量的 ${HA} 與 ${AC}。一個每種成分為 ${M.CAP.lo.toFixed(3)} M,另一個為 ${M.CAP.hi.toFixed(2)} M。兩者都加入 HCl。每個 H<sub>3</sub>O<sup>+</sup> 會用掉一個乙酸根;乙酸根用完後,後來的酸沒有東西可反應,pH 便快速下降。稀的緩衝溶液在每公升 ${M.CAP.lo.toFixed(3)} mol 時用完,濃的在 ${M.CAP.hi.toFixed(2)} 時用完。</p>
      <table class="data">
        <tr><th>每公升加入 ${M.CAP.ex.toFixed(3)} mol HCl 後</th><th>pH</th></tr>
        <tr><td>${M.CAP.lo.toFixed(3)} M 緩衝溶液</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>${M.CAP.hi.toFixed(2)} M 緩衝溶液</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>純水</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>比值也很重要。緩衝溶液對酸的容量就是它的 A<sup>−</sup> 量;對鹼的容量就是它的 HA 量。兩者等量時,抵抗酸與鹼的能力相同;A<sup>−</sup> 多於 HA 時,能承受的酸比鹼多。</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "兩個緩衝溶液,pH 相同,濃度相差十倍",
  },
  {
    kicker: '8.11', title: "pH 與溶解度", sub: "酸能溶解弱鹼的鹽",
    body: `
      <p class="lede">陰離子是弱鹼的鹽,在 pH 下降時溶解得更好。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup> 是弱酸 HF 的共軛鹼。在酸中,H<sub>3</sub>O<sup>+</sup> 會把 F<sup>−</sup> 以 HF 的形式從溶液中移除。這降低了 [F<sup>−</sup>],使 <i>Q</i> 小於 <i>K</i><sub>sp</sub>,於是有更多固體溶解(勒沙特列原理)。圖中,在中性水裡的晶體偶爾失去一個離子,又把它收回;在酸中,每個離開的 F<sup>−</sup> 都被抓成 HF,晶體便溶解了。</p>
      <table class="data">
        <tr><th>在酸中溶解度較大</th><td>鹼性陰離子的鹽:OH<sup>−</sup>、F<sup>−</sup>、CO<sub>3</sub><sup>2−</sup>、PO<sub>4</sub><sup>3−</sup>、S<sup>2−</sup>(Mg(OH)<sub>2</sub>、CaF<sub>2</sub>、CaCO<sub>3</sub> …)</td></tr>
        <tr><th>不受 pH 影響</th><td>強酸共軛鹼的鹽:Cl<sup>−</sup>、Br<sup>−</sup>、I<sup>−</sup>(AgCl、PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>同樣的推理反過來也成立:提高 pH 會加入 OH<sup>−</sup>(同離子),使 Mg(OH)<sub>2</sub> 的溶解度變小。這裡重要的是變化的方向,不需要計算在特定 pH 下的溶解度。</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "CaF₂ 在中性水與酸中",
  },
];
function EX9A() {
  return `某緩衝溶液含 ${M.EX9.A.toFixed(2)} M CH<sub>3</sub>COONa 與 ${M.EX9.HA.toFixed(2)} M ${HA}:pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}。`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `滴定管可放出定量的滴定液。它裝有 ${T.Cb.toFixed(3)} M NaOH;加入的體積由刻度讀出。`, facts: s => [["加入的 NaOH", `${M.titrV(s).toFixed(1)} mL`], ["加入的 OH⁻ (mol)", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL 的 ${T.Ca.toFixed(3)} M 乙酸(${(T.Ca * T.Va).toFixed(2)} mmol),加一滴酚酞,酚酞在 pH ${T.ind} 以上會變成粉紅色。`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["剩餘的 CH₃COOH", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["生成的 CH₃COO⁻", `${Math.min(nA, nB).toFixed(2)} mmol`], ["過量的 OH⁻", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "滴定曲線:通過緩衝區時緩慢上升,在當量點急遽跳升,之後是過量鹼造成的緩慢上升。", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "到達當量點的一半時,一半的酸已變成乙酸根:[HA] = [A⁻],所以 pH = pKa。pKa 就是這樣從曲線上讀出的。", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "在當量點,所有的酸都已反應。只剩下乙酸根這個弱鹼,所以 pH 大於 7。", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "液態水。在 25 °C 時,任何時刻每十億個分子中只有約兩個發生解離。", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "自解離:一個水分子把質子(紅色)給另一個水分子,形成 H₃O⁺ 與 OH⁻。逆反應(中和)在平衡時同樣頻繁地發生。", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "25 °C 時的 pH 與 pOH:無論是什麼溶液,pH + pOH = 14.00,因為 [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴。", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "強酸完全解離:燒杯中只有 H₃O⁺ 和 Cl⁻,沒有 HCl 分子。", facts: () => [["[HCl] 配製濃度", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "弱酸只有少部分解離;分子不斷分開又重新結合,形成平衡。藍色雲團標示出存在中的醋酸根離子。", facts: s => [["目前已解離", `${M.ionizedNow(s)} of ${M.ION.n}`], ["平均而言", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "醋酸 CH₃COOH 把 O–H 上的 H 給了氫氧根,變成醋酸根 CH₃COO⁻,也就是它的共軛鹼。電荷由兩個 O 原子共同分擔。", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "氫氧根是強鹼,接受質子後變成水,也就是它的共軛酸。", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "質子,H⁺。它從酸移到鹼;在布忍斯特–洛瑞反應中,其他東西都不會換夥伴。", facts: () => [['acid', "提供 H⁺"], ['base', "接受 H⁺"]] },
  hocl: { text: "次氯酸。H 離開後,ClO⁻ 上的負電荷落在一個 O 上:是弱酸。", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["Cl 上的 O 原子", '1']] },
  hclo2: { text: "亞氯酸。ClO₂⁻ 上的電荷因共振由兩個 O 原子共同分擔:酸性強得多。", facts: () => [["Ka", '1.1 × 10⁻²'], ["Cl 上的 O 原子", '2']] },
  hclo3: { text: "氯酸。ClO₃⁻ 上的電荷分散在三個 O 原子上:是強酸。", facts: () => [["Ka", "大(強)"], ["Cl 上的 O 原子", '3']] },
  fractions: { text: "醋酸在各種形態中所占的分率與 pH 的關係。在 pH = pKa 處兩者相等。", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "二十個醋酸分子在掃描的 pH 下:有多少個仍帶著質子。", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `20 個中有 ${Math.round(20 * M.fracHA(pH))} 個`]]; } },
  buffer: { text: "醋酸–醋酸根緩衝溶液。醋酸根(藍色雲團)會吸收加入的 H₃O⁺;醋酸則提供質子給加入的 OH⁻。", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "先加強酸,再加強鹼,每次 0.010 mol。每一種都被轉變成水和緩衝溶液中的弱性夥伴。", facts: s => [["淨吸收的質子", `${M.bufNet(s)}`]] },
  gauge: { text: "緩衝溶液的 pH(紅色),與加入相同量時純水的 pH(灰色)並列比較。", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]):一條斜率為 1、通過 pKa 的直線。", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["對數比值", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "醋酸(灰色)與醋酸根(藍色)的濃度,總和始終為 0.20 M。", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "兩種成分各為 0.050 M 的緩衝溶液。在每公升 0.050 mol 的醋酸根用完之前,pH 都維持在 4.74 附近。", facts: s => { const x = M.capX(s); return [["加入的 HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "兩種成分各為 0.50 M 的緩衝溶液:pH 相同,緩衝容量是十倍。", facts: s => { const x = M.capX(s); return [["加入的 HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "各緩衝溶液中剩下的醋酸根。對酸的緩衝容量就是這個量:降到零時,緩衝溶液就失效了。", facts: s => { const x = M.capX(s); return [["0.050 M 緩衝溶液", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["0.50 M 緩衝溶液", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "CaF₂ 在中性水中:少數離子離開晶體,又回到晶體。溶解與沉澱達成平衡,溶解量很少。", facts: () => [['pH', '7']] },
  acid: { text: "CaF₂ 在酸中:每個離開的 F⁻ 遇到 H₃O⁺ 變成 HF,無法回到晶體,所以晶體持續溶解。", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
