// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: "第 3 章", title: "酵素", sub: "反應有多快,又如何讓它變慢",
    body: `
      <p class="lede">細胞中幾乎每一個反應都由酵素催化。沒有酵素,大多數反應要花上好幾年;有了酵素,只需毫秒。</p>
      <p>圖中追蹤一個反應從受質(S)到產物(P)的自由能。灰色是沒有酵素的路徑;紅色是有酵素的路徑。兩者的起點與終點高度相同:酵素改變的是反應進行得多快,而不是進行到多遠。</p>
      <p>本章先探討酵素如何降低能障,再測量結果。<b>米氏方程式</b>描述反應速率如何隨受質濃度改變,其中的兩個常數 <i>K</i><sub>m</sub> 與 <i>V</i><sub>max</sub> 是每種酵素的特徵。換一種方式作圖,這些常數還能顯示<b>抑制劑</b>(包括許多藥物)如何作用。本章最後談不遵循這條簡單方程式的酵素:控制代謝途徑的<b>別構</b>酵素。</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "越過能障的兩條路徑",
  },
  {
    kicker: '3.1', title: "降低能量障壁", sub: "結合過渡態",
    body: `
      <p class="lede">反應速率取決於能障的高度,也就是活化能 Δ<i>G</i><sup>‡</sup>。酵素結合過渡態比結合受質更緊,因而降低能障。</p>
      <p>速率常數隨能障呈指數下降,所以在 ${M.T} K 時,能障每減少 ${f1(M.perTenfold)} kJ/mol,反應就快 10 倍:</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>例題。</b>圖中,酵素把能障從 ${B.uncat} 降到 ${B.cat} kJ/mol,降低了 ${ddG} kJ/mol。速率上升 <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)} 倍。真實的酵素使反應加快的倍數可達 10<sup>6</sup> 到 10<sup>17</sup>。</p>
      <p>整體的 Δ<i>G</i>(此處為 ${B.dG} kJ/mol)不變,所以平衡也不變:酵素使正反應與逆反應加快相同的倍數。</p>
      <p>活性位點如何做到這一點:</p>
      <ul>
        <li><b>結合能。</b>與受質的許多弱作用,只有在過渡態才能完全形成,這些作用抵償了扭曲所需的能量,並把反應基團固定在正確的位置。</li>
        <li><b>酸鹼催化。</b>組胺酸等側鏈提供或接收質子。</li>
        <li><b>共價催化。</b>側鏈與受質形成短暫的共價鍵。在胰凝乳蛋白酶中,Ser195 攻擊肽鍵,而這個鍵因 His57 與 Asp102 而變得易於反應:這就是<b>催化三聯體</b>。</li>
        <li><b>金屬離子</b>使受質定向並穩定電荷。</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "較低的活化能",
  },
  {
    kicker: '3.2', title: "米氏動力學", sub: "反應速率對受質濃度",
    body: `
      <p class="lede">酵素先結合受質,再轉化它:E + S ⇌ ES → E + P。隨著 [S] 升高,忙碌的酵素越來越多,直到全部都在忙,速率便趨於平緩。</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub> 是<b>初速率</b>,在累積許多產物之前測得。<b><i>V</i><sub>max</sub></b> 是每個酵素分子都被占用時的速率。<b><i>K</i><sub>m</sub></b>,即米氏常數,是使速率達到 <i>V</i><sub>max</sub> 一半的受質濃度:令 [S] = <i>K</i><sub>m</sub>,則 <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2。</p>
      <p>這條方程式建立在<b>穩態假設</b>上:[ES] 保持不變,因為它生成的速度與分解的速度一樣快。於是 <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>。當 <i>k</i><sub>2</sub> 遠小於 <i>k</i><sub>−1</sub> 時,<i>K</i><sub>m</sub> 趨近 ES 的解離常數,低 <i>K</i><sub>m</sub> 表示結合緊密;一般而言,它並非純粹的親和力。</p>
      <ul>
        <li>當 [S] 遠小於 <i>K</i><sub>m</sub> 時,速率幾乎與 [S] 成正比(一級)。</li>
        <li>當 [S] 遠大於 <i>K</i><sub>m</sub> 時,不論 [S] 多少,速率都幾乎等於 <i>V</i><sub>max</sub>(零級)。</li>
      </ul>
      <p><b>例題。</b>圖中的酵素(假設的)<i>K</i><sub>m</sub> = ${K.Km} µM,<i>V</i><sub>max</sub> = ${K.Vmax} µM/s。在 [S] = ${S4} µM,即 <i>K</i><sub>m</sub> 的 4 倍時,<i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s,為 <i>V</i><sub>max</sub> 的 ${Math.round(v4 / K.Vmax * 100)}%。</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "米氏曲線",
  },
  {
    kicker: '3.3', title: "週轉與效率", sub: "kcat 與 kcat/Km",
    body: `
      <p class="lede"><i>V</i><sub>max</sub> 取決於酵素的量。把這個量除掉,就得到酵素本身的性質:一個活性位點每秒轉化多少個受質。</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub> 是<b>週轉數</b>。<b>例題。</b>圖中 <i>V</i><sub>max</sub> 為 ${K.Vmax} µM/s,酵素為 ${M.E_TOTAL} µM,得 <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>:每個酵素分子每秒製造 ${M.kcat.toLocaleString('en-US')} 個產物,即每 ${1000 / M.kcat} ms 一個。</p>
      <table class="data">
        <tr><th>酵素</th><th>受質</th><th><i>k</i><sub>cat</sub>(s<sup>−1</sup>)</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>在細胞中,受質濃度通常遠低於 <i>K</i><sub>m</sub>。此時速率為 <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S],所以 <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>,即<b>專一性常數</b>,衡量酵素在低受質濃度下的效能,也可用來比較酵素對兩種受質的偏好。</p>
      <p>它不可能超過酵素與受質因擴散而相遇的速率,約為 10<sup>8</sup> 到 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>。有些酵素,包括乙醯膽鹼酯酶、碳酸酐酶、延胡索酸酶與磷酸丙糖異構酶,已接近這個上限:它們幾乎轉化每一個碰到的受質。它們是<b>催化完美</b>的酵素。</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "一個活性位點,持續週轉",
  },
  {
    kicker: '3.4', title: "雙倒數圖", sub: "萊恩威弗–伯克圖",
    body: `
      <p class="lede">對米氏方程式兩邊取倒數,就把曲線變成直線,使 <i>K</i><sub>m</sub> 與 <i>V</i><sub>max</sub> 容易讀出。</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>以 1/<i>v</i><sub>0</sub> 對 1/[S] 作圖:</p>
      <ul>
        <li><b>y 截距</b>是 1/<i>V</i><sub>max</sub>(受質無限多);</li>
        <li><b>x 截距</b>是 −1/<i>K</i><sub>m</sub>;</li>
        <li><b>斜率</b>是 <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub>。</li>
      </ul>
      <p>對圖中的酵素:y 截距 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM,x 截距 −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>,斜率 ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s。</p>
      <p>這種圖有個缺點:[S] 最低處的數據點最不精確,卻落在最遠的位置,對直線的拉扯最大。現在 <i>K</i><sub>m</sub> 與 <i>V</i><sub>max</sub> 已改由電腦直接對曲線擬合求得。雙倒數圖之所以留存,是因為它能一眼看出抑制劑如何作用,這就是下一頁的內容。</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "倒數使曲線變成直線",
  },
  {
    kicker: '3.5', title: "抑制劑", sub: "競爭性、反競爭性、混合性與不可逆",
    body: `
      <p class="lede">可逆抑制劑結合酵素後又會放開。它結合在哪裡,決定它改變哪個常數,而每一種都在雙倒數圖上留下自己的特徵。</p>
      <p>定義 <i>α</i> = 1 + [I]/<i>K</i><sub>I</sub>(結合 E)與 <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′(結合 ES)。</p>
      <table class="data">
        <tr><th>抑制劑</th><th>結合對象</th><th>表觀 <i>K</i><sub>m</sub></th><th>表觀 <i>V</i><sub>max</sub></th><th>直線</th></tr>
        <tr><td>競爭性</td><td>E(活性位點)</td><td><i>αK</i><sub>m</sub></td><td>不變</td><td>交於 y 軸</td></tr>
        <tr><td>反競爭性</td><td>僅 ES</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>平行</td></tr>
        <tr><td>混合性</td><td>E 與 ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>交於 y 軸左側</td></tr>
      </table>
      <p><b>競爭性</b>抑制劑可以被勝過:在足夠高的 [S] 下,酵素仍能達到 <i>V</i><sub>max</sub>。甲醇中毒就是這樣治療的,讓乙醇與甲醇競爭酒精脫氫酶。<i>α</i> = <i>α</i>′ 的混合性抑制稱為<b>非競爭性</b>:<i>V</i><sub>max</sub> 下降,但 <i>K</i><sub>m</sub> 不變。</p>
      <p><b>例題。</b>一個 <i>K</i><sub>I</sub> = ${M.KI} µM 的競爭性抑制劑,濃度為 10 µM,所以 <i>α</i> = 1 + 10/${M.KI} = ${alphaI}。表觀 <i>K</i><sub>m</sub> 加倍為 ${kmApp} µM;<i>V</i><sub>max</sub> 仍為 ${K.Vmax} µM/s。</p>
      <p><b>不可逆</b>抑制劑以共價鍵結合,或結合得太緊而永不離開。阿斯匹靈使環氧合酶的一個絲胺酸乙醯化;青黴素使建構細菌細胞壁的轉肽酶醯化。</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "抑制劑如何移動直線",
  },
  {
    kicker: '3.6', title: "調節酵素", sub: "別構調控與共價開關",
    body: `
      <p class="lede">控制一條途徑的酵素不遵循米氏動力學。它們的曲線是 S 形,而且其他分子能使曲線滑動。</p>
      <p><b>別構</b>酵素通常有多個次單元與多個活性位點,彼此協同,就像血紅蛋白的血基質一樣。它的速率在 [S] 的一小段範圍內陡升,所以受質的小小變化就會造成速率的大幅變化。由於它的曲線不是雙曲線,其半最大濃度稱為 <i>K</i><sub>0.5</sub>,而不是 <i>K</i><sub>m</sub>。</p>
      <p><b>效應物</b>(調節物)結合在遠離活性位點的<b>調節位點</b>。活化劑穩定活性形式,使曲線向左滑動;抑制劑則使它向右滑動。圖中(假設的數值)<i>K</i><sub>0.5</sub> 在 ${M.ALLO.act} 與 ${M.ALLO.inh} mM 之間移動。在受質為 ${M.ALLO.K} mM 時,即使受質完全沒變,速率也會在 <i>V</i><sub>max</sub> 的 ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% 與 ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% 之間擺動。</p>
      <p>抑制劑常是該途徑自己的終產物:這是<b>回饋抑制</b>。在<i>大腸桿菌</i>中,嘧啶途徑的終點 CTP 會抑制天冬胺酸轉胺甲醯酶,即該途徑的第一個專屬步驟;ATP 則活化它,使嘌呤與嘧啶的供應保持平衡。</p>
      <p>酵素也可藉由<b>共價修飾</b>來開關,最主要的是激酶對絲胺酸、蘇胺酸或酪胺酸的磷酸化(由磷酸酶移除);藉由把無活性的<b>酵素原</b>切成活性酵素(胰蛋白酶原變成胰蛋白酶);以及改變細胞所製造的酵素量。</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "效應物使曲線滑動",
  },
];

export const PLATES = {
  uncat: { text: "沒有酵素的反應:能障很高,所以每秒越過它的分子很少。", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "同一個反應在活性位點中進行:能障較低,因為酵素緊緊結合過渡態。", facts: () => [["Ea", `${B.cat} kJ/mol`], ["加快倍數", sci(up)]] },
  ea: { text: "活化能,從反應物量到各個峰頂。", facts: () => [["降低了", `${ddG} kJ/mol`], ["每 10 倍", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "整體的自由能變化:不受酵素影響,所以平衡也不變。", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "各個受質濃度下的初速率。雙曲線:低 [S] 時為一級,高 [S] 時為零級。", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmax:所有酵素都在忙。曲線趨近它,但永遠不會到達。", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km:使速率達到 Vmax 一半的受質濃度。", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "一個酵素分子。它的大部分是把活性位點維持在形狀中的支架。", facts: () => [["至今的週轉次數", `${LIVE.made}`]] },
  site: { text: "活性位點:一個口袋,內襯著能結合受質並進行催化的側鏈。", facts: () => [["見圖中", `每 ${M.ES.step} s 週轉一次`]] },
  substrates: { text: "受質(藍色)擴散進來並結合;產物(紅色)被釋出,位點再度空出。", facts: () => [] },
  none: { text: "未被抑制的酵素,在雙倒數圖上。", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "競爭性抑制劑:結合游離酵素的活性位點。表觀 Km 增為 α 倍;Vmax 不變,所以各線交於 y 軸。", facts: s => [['α', f2(M.alphaNow(s.c))], ["表觀 Km", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "反競爭性抑制劑:只結合 ES 複合體。Km 與 Vmax 都除以 α′,所以斜率不變,各線平行。", facts: s => [['α′', f2(M.alphaNow(s.c))], ["表觀 Vmax", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "沒有結合效應物的別構酵素:S 形曲線。", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "同一個酵素在效應物結合時。活化劑降低 K0.5;抑制劑提高它。", facts: s => [["目前的 K0.5", `${f1(M.kNow(s.c))} mM`]] },
};
