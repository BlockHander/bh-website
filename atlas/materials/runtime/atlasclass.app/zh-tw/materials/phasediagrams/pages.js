// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => f(x * 100, 0) + '%';
const C = M.CUNI, P = M.PBSN, X = M.PBSN_EX, F = M.FEC;

export const PAGES = [
  {
    kicker: "第 5 章", title: "相圖", sub: "槓桿定則、共晶與鋼",
    body: `
      <p class="lede">把銅和鎳一起熔化再冷卻。有一段時間,鍋裡同時有固體與液體,而且它們的成分不一樣。相圖能精確說出裡面有什麼。</p>
      <p>圖中冷卻一種銅–鎳合金。它的點(紅色)穿過相圖往下掉;當它進入中間的區域時,液體中出現固體晶粒(右邊的圓盤,是顯微鏡下看到的畫面),並不斷長大,直到液體消失。</p>
      <p><b>相圖</b>標出在每個溫度與成分下,哪些相是穩定的。從中可以讀出存在哪些相、每一相由什麼組成,以及各有多少。這三個答案決定了顯微組織,而顯微組織又決定了性質。這一章讀三張相圖:一種完全互溶的合金(銅–鎳)、一種有共晶的合金(鉛–錫,焊料),以及其中最重要的鐵–碳,也就是鋼的相圖。</p>
`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: "合金冷卻通過相圖",
  },
  {
    kicker: '5.1', title: "相與溶解度", sub: "能溶解多少,以及什麼是相",
    body: `
      <p class="lede">把糖攪進水裡,起初全都溶解了。超過某一點後,多出來的糖就沉在底部。那一點就是<b>溶解度極限</b>。</p>
      <p><b>組元</b>是組成合金的純物質(銅與鎳;糖與水)。<b>相</b>是系統中均勻的一部分,整體具有相同的結構與成分,並以界面與其他相隔開。糖漿是一個相;底部有固態糖的糖漿則是兩個相。</p>
      <p>溶解度極限取決於溫度。蔗糖在水中,20 °C 時溶解到 ${f(M.SUGAR20, 1)} wt%,100 °C 時溶解到 ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} wt%(紅線)。圖中冷卻一種 72 wt% 的混合物:在線以上它全是糖漿,一旦冷卻到約 ${f(M.SUGAR_72, 0)} °C 以下,固態糖就析出。</p>
      <p>當一個系統的自由能降到最低、而且不隨時間變化時,它就處於<b>平衡</b>。相圖顯示的是平衡;實際的加工往往進行得太快,達不到平衡,這一點在 5.9 的鋼中會再談到。</p>
`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: "糖在水中的溶解度極限",
  },
  {
    kicker: '5.2', title: "同晶系", sub: "銅與鎳以任何比例混合",
    body: `
      <p class="lede">銅與鎳彼此完全互溶,無論是液態還是固態。兩者都是 FCC,原子大小幾乎相同,電負度與價電子數也相近(第 2 章的休姆–羅塞瑞規則)。像它們這樣、整個範圍內只有一個固相的相圖,稱為<b>同晶系</b>。</p>
      <p>側邊是溫度,底部是成分,從純銅(熔點 ${C.tmCu} °C)到純鎳(${C.tmNi} °C)。兩條線把圖分開:</p>
      <ul><li>在<b>液相線</b>以上,合金全是液體,L;</li>
        <li>在<b>固相線</b>以下,它全是固體 α,一種置換型固溶體;</li>
        <li>兩者之間(紅色),固體與液體共存:α + L。</li></ul>
      <p>純金屬在單一溫度熔化;合金則在一個溫度範圍內熔化。圖中 ${C.c0} wt% Ni 的合金在約 ${f(M.CUNI_TL, 0)} °C(與液相線相交處)開始凝固,在約 ${f(M.CUNI_TS, 0)} °C(固相線處)完全凝固。</p>
      <p>緩慢冷卻時,每個晶粒在長大過程中靠擴散使成分均勻。快速冷卻時,晶粒中心的鎳比邊緣更多:這是<b>芯偏析</b>結構,重新加熱時,它可能在晶界處提前熔化。</p>
`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: "銅–鎳相圖",
  },
  {
    kicker: '5.3', title: "槓桿定則", sub: "每一相由什麼組成,各有多少",
    body: `
      <p class="lede">在單相區,答案很簡單:該相的成分就是合金的成分。在兩相區,要畫一條<b>連結線</b>。</p>
      <p>連結線是在所關心的溫度上穿過兩相區的水平線。在它與兩側邊界相交處,讀出兩個相的成分(藍色)。對 ${C.c0} wt% Ni 的合金在 ${C.tie} °C 時,液體含 <i>C</i><sub>L</sub> = ${C.cL} wt% Ni,固體含 <i>C</i><sub>α</sub> = ${C.cA} wt% Ni。</p>
      <p>各相的量由<b>槓桿定則</b>得出。把連結線看成一根在合金成分 <i>C</i><sub>0</sub> 處平衡的槓桿:每一相的分率,是<i>對側</i>槓桿的長度除以整根槓桿的長度。</p>
      <div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
      <p>所以在 ${C.tie} °C 時,合金以質量計是 ${pc(M.CUNI_W.a)} 的液體與 ${pc(M.CUNI_W.b)} 的固體。這個定則來自每種元素的守恆:兩個相中的鎳加起來必須等於合金中的鎳。</p>
`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: "1250 °C 時的連結線",
  },
  {
    kicker: '5.4', title: "二元共晶系", sub: "鉛與錫,以及焊料",
    body: `
      <p class="lede">鉛與錫在固態時不會完全互溶。鉛能溶入一點錫(α 相),錫能溶入一點鉛(β 相),兩者之間的固體則是兩者的混合物。</p>
      <p>鉛–錫相圖有三個單相區(L、α、β)與三個兩相區(α + L、β + L、α + β)。<b>固溶線</b>界定了每種固體最多能溶解多少:α 最多含 ${P.aMax} wt% Sn(在 ${P.tE} °C),冷卻時則更少。</p>
      <p>液相線從兩種金屬的熔點(鉛 ${P.tmPb} °C,錫 ${P.tmSn} °C)下降,並交會於<b>共晶點</b>(紅色),${P.cE} wt% Sn 與 ${P.tE} °C。這個成分的液體在單一溫度凍結,溫度比兩種金屬都低,同時變成兩種固體:</p>
      <div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
      <p>這個低而明確的熔點,就是鉛–錫焊料做成接近共晶成分的原因。</p>
      <p><b>範例。</b>一種 ${X.c0} wt% Sn 的合金在 ${X.t} °C 時位於 α + β 區。連結線給出 <i>C</i><sub>α</sub> = ${X.cA} 與 <i>C</i><sub>β</sub> = ${X.cB} wt% Sn,所以</p>
      <div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>
`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: "鉛–錫相圖",
  },
  {
    kicker: '5.5', title: "共晶顯微組織", sub: "層片,以及初生晶粒",
    body: `
      <p class="lede">在共晶點,液體同時變成兩種成分差異很大的固體。鉛與錫原子只需移動很短的距離,所以兩種固體並排長成交替的薄層:<b>共晶組織</b>。</p>
      <p>錫比共晶少的合金(<b>亞共晶</b>)冷卻方式不同。跟著圖中 ${X.c0} wt% Sn 的合金看:</p>
      <ul><li>在約 ${f(M.liqA(X.c0), 0)} °C 以上它全是液體;</li>
        <li>穿過液相線時,α 晶粒開始形成(紅色)。隨著它們長大,周圍的液體含錫越來越多,沿著液相線滑向共晶點;</li>
        <li>剛好在 ${P.tE} °C 以上時,剩下的液體具有共晶成分,在 ${P.tE} °C 時全部凍結成 α 與 β 的層片。</li></ul>
      <p>結果是被共晶包圍的<b>初生 α</b>(也稱為先共晶 α)。剛好高於共晶溫度時,槓桿定則給出各相的量,以 ${P.aMax} 與 ${P.cE} wt% Sn 為兩端:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
      <p>錫比共晶多的合金(<b>過共晶</b>)則以初生 β 做同樣的事。</p>
`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: "共晶中的初生 α",
  },
  {
    kicker: '5.6', title: "鐵–碳系統", sub: "肥粒鐵、沃斯田鐵與雪明碳鐵",
    body: `
      <p class="lede">鋼與鑄鐵是含碳的鐵。它們的相圖是工程中最重要的一張。</p>
      <p>純鐵加熱時會改變晶體結構:到 ${F.a3Fe} °C 為 BCC 的<b>肥粒鐵</b>(α),到 ${F.d} °C 為 FCC 的<b>沃斯田鐵</b>(γ),然後再次是 BCC 的 δ-肥粒鐵,直到熔點 ${F.tmFe} °C。碳能填進鐵原子之間的空隙(間隙型),在 FCC 的沃斯田鐵中(最多 ${F.gMax} wt% C,在 ${F.tEt} °C)遠比在 BCC 的肥粒鐵中(最多 ${F.aMax} wt%,在 ${F.tEd} °C)容易得多。</p>
      <p>超過鐵所能溶解的碳會形成<b>雪明碳鐵</b>,即碳化鐵 Fe<sub>3</sub>C,${F.cFe3C} wt% C:非常硬而脆。這張相圖從純鐵畫到 Fe<sub>3</sub>C,有兩個不變點:</p>
      <ul><li>一個<b>共晶</b>,在 ${F.cEt} wt% C 與 ${F.tEt} °C:L → γ + Fe<sub>3</sub>C;</li>
        <li>一個<b>共析</b>(紅色),在 ${F.cEd} wt% C 與 ${F.tEd} °C:γ → α + Fe<sub>3</sub>C。這裡是一個<i>固體</i>變成另外兩個固體。</li></ul>
      <p>含碳量最高 ${F.gMax} wt% 的鐵合金是<b>鋼</b>(大多數含碳不到 1 wt%);含碳 ${F.gMax} 到 ${F.cFe3C} wt% 的則是<b>鑄鐵</b>。</p>
`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: "鐵–碳化鐵相圖",
  },
  {
    kicker: '5.7', title: "波來鐵", sub: "鋼中的共析反應",
    body: `
      <p class="lede">把含碳剛好 ${F.cEd} wt% 的鋼冷卻通過 ${F.tEd} °C,它的沃斯田鐵就同時變成兩個相,呈片狀。</p>
      <p>含 ${F.cEd} wt% C 的沃斯田鐵變成幾乎不含碳的肥粒鐵(${F.aMax} wt%)與含 ${F.cFe3C} wt% 的雪明碳鐵。碳必須自行分離,它是在生長前緣以短距離跳躍來完成的:肥粒鐵(紙色)與雪明碳鐵(紅色)交替的片層一起長進沃斯田鐵。這種層狀結構就是<b>波來鐵</b>;在顯微鏡下它像珍珠母一樣閃爍。</p>
      <p>跨越共析點的槓桿定則給出它的組成:</p>
      <div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
      <p>約 ${pc(1 - M.PEARL_C)} 是肥粒鐵,所以肥粒鐵片的厚度約為雪明碳鐵片的八倍。波來鐵結合了有延性的肥粒鐵與堅硬的雪明碳鐵:比肥粒鐵強,比雪明碳鐵更有延性。緩慢冷卻時形成厚片(粗波來鐵);較快時形成薄片(細波來鐵),後者更強也更硬。</p>
`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: "波來鐵長進沃斯田鐵",
  },
  {
    kicker: '5.8', title: "亞共析鋼與過共析鋼", sub: "先共析肥粒鐵或雪明碳鐵,然後是波來鐵",
    body: `
      <p class="lede">大多數鋼的含碳量低於共析成分。它們先形成一些肥粒鐵,然後才是波來鐵。</p>
      <p>跟著圖中 ${M.FEC_C0} wt% C 的鋼看。在約 ${f(M.a3At(M.FEC_C0), 0)} °C 以上它全是沃斯田鐵,穿入 α + γ 區:肥粒鐵晶粒在沃斯田鐵的晶界處形成(紅色),剩下的沃斯田鐵含碳越來越多。剛好在 ${F.tEd} °C 以上時,那些沃斯田鐵含 ${F.cEd} wt% C,在 ${F.tEd} °C 時變成波來鐵。最先形成的肥粒鐵是<b>先共析肥粒鐵</b>。</p>
      <p>各相的量,由剛好低於 ${F.tEd} °C 時的槓桿定則得出:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
      <p>把所有的肥粒鐵(包括波來鐵中的)與所有的雪明碳鐵相比,從 ${F.aMax} 到 ${F.cFe3C} wt% C 的連結線給出 ${pc(M.TOT_A)} 的肥粒鐵與 ${pc(M.TOT_C)} 的雪明碳鐵。</p>
      <p><b>過共析</b>鋼的含碳量高於 ${F.cEd} wt%,它先沿著沃斯田鐵晶界形成<b>先共析雪明碳鐵</b>。在 ${M.FEC_C1} wt% C 時,它占鋼的 (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)},其餘變成波來鐵。碳越多,雪明碳鐵越多:更硬更強,延性更低。</p>
`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: "先共析肥粒鐵與波來鐵",
  },
  {
    kicker: '5.9', title: "鋼的熱處理", sub: "時間、溫度與麻田散鐵",
    body: `
      <p class="lede">相圖說的是給足時間後會形成什麼。熱處理則是不給它時間。</p>
      <p><b>等溫轉變圖</b>(TTT,即時間–溫度–轉變)是這樣做出來的:把沃斯田鐵的小試樣淬火到某個溫度,在那裡保溫,並計時轉變的過程。在對數時間尺度上,開始(紅色)與完成的曲線呈 C 形。剛好低於 ${M.TTT.tE} °C 時,轉變很慢,因為轉變的驅動力很小;在低溫時它很慢,因為碳擴散得很慢。最快的地方在兩者之間的<b>鼻尖</b>。(這裡的曲線是假想的,形狀像共析鋼的。)</p>
      <ul><li>保持在鼻尖以上(紅色路徑,${M.HOLD.t} °C),沃斯田鐵變成<b>粗波來鐵</b>;保持在剛好高於鼻尖處,則變成<b>細波來鐵</b>。</li>
        <li>保持在鼻尖以下,它變成<b>變韌鐵</b>:帶有雪明碳鐵顆粒的細小肥粒鐵針。</li>
        <li><b>淬火</b>越過鼻尖(藍色)到低於 <i>M</i><sub>s</sub> 時,就沒有時間擴散了。FCC 的沃斯田鐵剪切成<b>麻田散鐵</b>,這是一種體心正方的鐵,所有的碳都被困在裡面。這個變化不需要擴散,幾乎瞬間發生。</li></ul>
      <p>麻田散鐵是鋼中最硬、最強的顯微組織,也是最脆的。所以要<b>回火</b>:重新加熱到 250 至 650 °C 之間,細小的雪明碳鐵顆粒就會析出。<b>回火麻田散鐵</b>犧牲一點強度,換來多得多的延性與韌性,大多數高強度的鋼件就是這樣使用的。</p>
`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: "等溫轉變圖",
  },
];

export const PLATES = {
  limit: { text: "蔗糖在水中的溶解度極限:每個溫度下最多能溶解的量。", facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: "低於極限:一個相,糖漿。所有的糖都溶解了。", facts: () => [] },
  twophase: { text: "高於極限:兩個相,飽和糖漿與固態糖。", facts: () => [] },
  mixture: { text: "一種 72 wt% 糖的混合物,正在冷卻。熱的時候是澄清的糖漿,越過極限後就析出固態糖。", facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ["該處的極限", `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: "銅–鎳的液相線(上)與固相線(下),通過教科書中 1250 °C 的連結線畫出。", facts: () => [["Cu 熔點", `${C.tmCu} °C`], ["Ni 熔點", `${C.tmNi} °C`]] },
  alphaL: { text: "兩相區 α + L:位於這裡的合金一部分是固體,一部分是液體。", facts: () => [['at ' + C.c0 + " wt% Ni", `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `一種含 ${C.c0} wt% 鎳的銅合金,從熔體中緩慢冷卻。`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: "在合金的溫度下穿過 α + L 的連結線。它的兩端給出各相的成分;槓桿定則給出它們的量。", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} wt% Ni`], ['C_α', `${f(st.cA, 1)} wt% Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: "顯微鏡下的合金:固態 α 晶粒(紅色)在液體中長大,直到液體用完。", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: "鉛–錫相圖:下降到共晶點的液相線、固相線,以及界定 α 與 β 能溶解多少的固溶線。", facts: () => [["Pb 熔點", `${P.tmPb} °C`], ["Sn 熔點", `${P.tmSn} °C`], ["α 最大值", `${P.aMax} wt% Sn`], ["β 最小值", `${P.bMax} wt% Sn`]] },
  eutectic: { text: "共晶點:所有鉛–錫合金中最低的熔點。穿過它的等溫線,從 α 的溶解度極限延伸到 β 的溶解度極限。", facts: () => [['composition', `${P.cE} wt% Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `5.4 與 5.5 中的 ${X.c0} wt% Sn 合金,從熔體中冷卻。`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: "顯微鏡下:初生 α 晶粒(紅色),以及在 183 °C 之後圍繞它們的共晶,即 α 與 β 的細層(深色)。", facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: "鐵–碳化鐵相圖,畫成關鍵點之間的直線;左上角小小的 δ-肥粒鐵區域省略了。", facts: () => [["α 最大含碳量", `${F.aMax} wt%`], ["γ 最大含碳量", `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} wt% C`]] },
  eutectoid: { text: "共析點:這個成分的沃斯田鐵在單一溫度下變成肥粒鐵與雪明碳鐵。", facts: () => [['composition', `${F.cEd} wt% C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: "沃斯田鐵(γ)區:溶有碳的 FCC 鐵。鋼在熱處理之前會被加熱進入這個區域。", facts: () => [["α ↔ γ,純 Fe", `${F.a3Fe} °C`], ["γ 最大含碳量", `${F.tEt} °C 時 ${F.gMax} wt%`]] },
  steel: { text: `一種 ${M.FEC_C0} wt% C 的鋼,從沃斯田鐵緩慢冷卻。`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: "顯微鏡下:先共析肥粒鐵(紅色)先形成,然後剩下的沃斯田鐵變成波來鐵(深色層片)。", facts: () => [["先形成肥粒鐵", f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: "共析成分的沃斯田鐵,剛好低於 727 °C,在那裡它不再穩定。", facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: "肥粒鐵片:幾乎不含碳的 BCC 鐵。", facts: () => [["在波來鐵中", pc(1 - M.PEARL_C)]] },
  cementite: { text: "雪明碳鐵片,Fe₃C:硬而脆,幾乎帶走了所有的碳。", facts: () => [["在波來鐵中", pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: "碳原子在生長前緣跳過短短的距離,從新的肥粒鐵移向新的雪明碳鐵。", facts: () => [] },
  start: { text: "開始曲線:在每個保溫溫度下,轉變何時開始。假想。", facts: () => [['nose', `${M.TTT.nose} °C,約 ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: "完成曲線:轉變完成的時間。", facts: () => [] },
  ms: { text: "麻田散鐵開始溫度(實線)與它完成 90% 時的溫度(淡線)。假想的數值。", facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: "共析溫度:在它以上,沃斯田鐵是穩定的,什麼都不會轉變。", facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: "一次淬火:冷卻得夠快,避開了鼻尖,然後降到 M_s 以下。結果是麻田散鐵。", facts: () => [] },
  hold: { text: "冷卻到 650 °C 並保溫:鋼穿過開始曲線,再穿過完成曲線,變成粗波來鐵。", facts: () => [["之後開始", `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ["之後完成", `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};
