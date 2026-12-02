// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: "第2章", title: "缺陷與擴散", sub: "沒有晶體是完美的,而且原子會移動",
    body: `
      <p class="lede">第 1 章的完美晶體並不存在。每個真實的晶體都有缺少的原子、多出的原子、外來的原子與錯位的平面,而這些瑕疵決定了它大部分的行為。</p>
      <p>圖中顯示其中兩種在運作。左邊,一個晶格位置是空的:一個<b>空缺</b>。鄰近的原子(紅色)一次又一次跳進去,空缺就往相反的方向游走。右邊,一個小原子(藍色)位於較大原子之間的空隙中,並在空隙間跳動。</p>
      <p>兩者都是<b>擴散</b>:原子在固體中移動。鋼的表面硬化、摻雜物進入矽,以及高溫金屬會慢慢變化,都是靠它。</p>
      <p>本章先列出缺陷,包括點、線與界面缺陷,然後測量擴散:菲克定律,以及擴散隨溫度急遽加快的方式。</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "移動中的空缺與間隙原子",
  },
  {
    kicker: '2.1', title: "空缺", sub: "有多少位置是空的",
    body: `
      <p class="lede"><b>空缺</b>是沒有原子的晶格位置。空缺不是製造的錯誤:絕對零度以上的每個晶體都必然有一些,因為它們增加的無序會降低晶體的自由能。它們的平衡數量隨溫度急遽上升:</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> 是原子位置的數目,<i>Q<sub>v</sub></i> 是形成一個空缺的能量,<i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(atom·K) 是波茲曼常數,<i>T</i> 以克耳文為單位。</p>
      <p><b>範例:${V.tC} °C 的銅。</b><i>Q<sub>v</sub></i> = ${V.Qv} eV/atom;在這個溫度下 ρ = ${V.rho} g/cm<sup>3</sup>,<i>A</i> = ${V.A} g/mol。每立方公尺的位置數:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>約有 ${sci(M.VAC_FR)} 的位置是空的,大約每 ${Math.round(1 / M.VAC_FR / 100) * 100} 個就有一個。在室溫下,平衡時的比例接近 ${sci(M.VAC_RT, 1)}。原子也可以被擠進位置之間的空隙:這是<b>自間隙原子</b>,在金屬中罕見得多,因為它使晶格扭曲得太厲害。</p>`,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "空缺對溫度",
  },
  {
    kicker: '2.2', title: "固體中的雜質", sub: "固溶體,以及如何計算成分",
    body: `
      <p class="lede">純金屬在使用中很少見;大多數是<b>合金</b>,刻意溶入了其他元素。當加入的原子能放進母體的晶體而不形成新結構時,結果就是<b>固溶體</b>。</p>
      <p>在<b>置換式</b>固溶體中,溶質原子(紅色,左)取代母體原子的位置。<b>休姆-羅瑟里規則</b>說明何時能在很大的範圍內做到這一點:原子半徑相差約 ±${M.HR.size}% 以內、晶體結構相同、電負度相近,以及價數相近。</p>
      <table class="data">
        <tr><th>母體、溶質</th><th>半徑差</th><th>結構</th><th>電負度</th><th>結果</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>在<b>間隙式</b>固溶體中,小原子(紅色,右)位於母體原子之間的空隙中。鐵中的碳是關鍵的例子:它使晶格受到應變,所以溶入的很少,而這一點點就造就了鋼。</p>
      <p>成分以<b>重量百分比</b>或<b>原子百分比</b>表示。要從重量百分比換算成原子百分比,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>對鋁中 ${M.ALCU.C} wt% 的銅:${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} at% Cu:原子數比重量所顯示的少,因為銅原子比較重。</p>`,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "置換式與間隙式固溶體",
  },
  {
    kicker: '2.3', title: "差排", sub: "線缺陷,以及金屬如何彎曲",
    body: `
      <p class="lede"><b>差排</b>是一種線缺陷:一排原子,周圍的晶格在此對不齊。在<b>刃差排</b>中,一個多出的半平面原子(紅色)楔入晶體,終止於差排線,以 ⊥ 標示。</p>
      <p>把晶體的上方往一個方向推,下方往另一個方向推(藍色)。差排不需要整個上半部一次滑動。相反地,多出的半平面旁邊的鍵一次一排地換伴,差排就沿著<b>滑移面</b>滑動。當它離開晶體時,上半部就移動了一個原子間距。</p>
      <p>這個間距就是<b>伯格斯向量</b> <b><i>b</i></b>:晶格扭曲的大小與方向。在刃差排中,<b><i>b</i></b> 垂直於差排線;在<b>螺旋差排</b>中則與它平行,晶面像斜坡一樣繞著線螺旋上升。大多數真實的差排是<b>混合型</b>。在 FCC 的銅中,<b><i>b</i></b> 是面對角線的一半:<i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm。</p>
      <p>一次移動一排,所需的力只是滑動整個平面所需力的一小部分,這就是為什麼真實金屬在比完美晶體所需低數百到數千倍的應力下就降伏。塑性變形<i>就是</i>差排的運動(第 4 章)。</p>`,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "滑動中的刃差排",
  },
  {
    kicker: '2.4', title: "晶界與晶粒大小", sub: "界面缺陷,以及如何看見它們",
    body: `
      <p class="lede">面狀的缺陷有幾種:自由<b>表面</b>,在那裡原子一側缺少鄰居;<b>晶界</b>,兩個不同取向的晶粒在此相遇;以及<b>雙晶界</b>,一側的晶格是另一側的鏡像。</p>
      <p>晶界上的原子鍵結較不緊密,所以晶界有能量,而且比內部的晶粒更容易起反應。把金屬拋光後用酸蝕刻,晶界會先被侵蝕:在顯微鏡下它們呈現為暗線(圖中),每個被圍起來的形狀就是一個晶粒。</p>
      <p>晶粒大小以 <b>ASTM 晶粒度號數</b> <i>G</i> 表示:在 100× 放大下,每平方英寸的影像中有 <i>n</i> 個晶粒,其中</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p><i>G</i> 越大,表示晶粒越多、越小。對 <i>G</i> = ${M.ASTM.G},在 100× 下 <i>n</i> = ${M.ASTM_N} 個晶粒/in<sup>2</sup>。在另一個放大倍率 <i>M</i> 下,乘以 (100/<i>M</i>)<sup>2</sup>:在 ${M.ASTM.mag}× 時是 ${f(M.ASTM_NM, 1)} 個晶粒/in<sup>2</sup>。</p>`,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "顯微照片中的晶界",
  },
  {
    kicker: '2.5', title: "擴散機制", sub: "原子如何從一個位置到下一個位置",
    body: `
      <p class="lede">原子每秒在它的位置附近振動數十億次。偶爾它會得到足夠的能量,斷開鍵結並跳走。兩種機制承擔了金屬中大部分的擴散。</p>
      <p><b>空缺擴散</b>(左):一個原子與相鄰的空缺交換位置。原子與空缺朝相反方向流動。母體原子就是這樣移動(<b>自擴散</b>),置換式溶質也是這樣移動,所以它的速率取決於有多少空缺,而空缺數量隨溫度上升(2.1)。</p>
      <p><b>間隙擴散</b>(右):碳、氫或氮等小原子(藍色)從一個間隙跳到下一個間隙。總有空的間隙可以跳進去,而且小原子比較容易擠過去,所以間隙擴散通常比空缺擴散快得多。</p>
      <p>兩者都需要<b>活化能</b>:途中擠過鄰近原子所需的能量。正是這一點,使擴散對溫度如此敏感(2.8)。</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "空缺與間隙擴散",
  },
  {
    kicker: '2.6', title: "穩態擴散", sub: "菲克第一定律",
    body: `
      <p class="lede">原子朝每個方向跳動,但在原子較多的一側,從該側跳出去的比跳進來的多。淨流動順著濃度梯度而下。</p>
      <p><b>擴散通量</b> <i>J</i> 是單位時間內通過單位面積的質量(或原子數)。當分布不隨時間改變,也就是<b>穩態</b>時,<b>菲克第一定律</b>成立:</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> 是<b>擴散係數</b>(m<sup>2</sup>/s)。負號:原子流向濃度較低之處。</p>
      <p><b>範例。</b>碳在 700 °C 下擴散穿過一塊鋼板,此時 <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s。在富碳表面下 ${F1.x[0] * 1e3} 與 ${F1.x[1] * 1e3} mm 處,濃度為 ${F1.C[0]} 與 ${F1.C[1]} kg/m<sup>3</sup>:</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>氫的純化就是這樣運作的:只有氫能快速擴散穿過一張薄鈀片,所以另一側的氣體是純的。</p>`,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "穩態擴散穿過一塊板",
  },
  {
    kicker: '2.7', title: "非穩態擴散", sub: "菲克第二定律,與表面硬化",
    body: `
      <p class="lede">實務上大多數擴散並不穩定:分布會隨時間改變。這時由<b>菲克第二定律</b>支配,</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>對一個從 <i>C</i><sub>0</sub> 開始的厚固體,表面維持在 <i>C<sub>s</sub></i>,解會用到<b>誤差函數</b> erf:</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p><b>滲碳</b>是把鋼浸在富碳氣體中,使鋼的表面變硬。<b>範例。</b>一種 ${CB.C0} wt% C 的鋼在 ${CB.tC} °C,表面維持在 ${CB.Cs} wt% C。要多久才能在 ${CB.x * 1e3} mm 深處達到 ${CB.Cx} wt% C?碳在 ${CB.tC} °C 的 FCC 鐵中,<i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s(出自 2.8):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>圖中讓時鐘走動:紅色的分布向內沉,並在 ${f(M.CARB_T / 3600, 1)} h 時於 ${CB.x * 1e3} mm 處(藍色)越過 ${CB.Cx} wt%。深度以 √(<i>Dt</i>) 增長:深度加倍要花 4 倍的時間。</p>`,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "碳擴散進入鋼",
  },
  {
    kicker: '2.8', title: "溫度與擴散係數", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">每一次跳動都需要活化能,所以擴散係數隨溫度呈指數上升:</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>把 log <i>D</i> 對 1/<i>T</i> 作圖,每一組都得到一條直線,斜率為 −<i>Q<sub>d</sub></i>/2.3<i>R</i>:線越陡,活化能越大。</p>
      <table class="data">
        <tr><th>擴散原子</th><th>母體</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th>900 °C 時的 <i>D</i></th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>間隙式的碳,擴散速度比鐵在自己晶格中的擴散快許多個數量級。而且碳在 BCC 鐵中比在 FCC 鐵中移動得更快:BCC 晶格堆積得較不緊密。(在 900 °C 時鐵是 FCC;該溫度下的 BCC 列是它們的線外推而得。)</p>
      <p><b>範例。</b>碳在 ${CB.tC} °C 的 FCC 鐵中:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>`,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "擴散的阿瑞尼斯圖",
  },
];

export const PLATES = {
  vacancy: { text: "一個由相同原子組成的晶格,有一個位置是空的。每當鄰近原子跳進去,空位就移動一次。", facts: () => [["空缺比例,1000 °C 的 Cu", sci(M.VAC_FR)]] },
  jumper: { text: "現在正在跳的原子:它斷開鍵結,擠過兩個鄰居之間,落進空缺。", facts: () => [['mechanism', "空缺擴散"]] },
  interstitial: { text: "一個小原子在較大原子晶格的空隙中,從一個空隙跳到另一個空隙。不需要空缺。", facts: () => [['mechanism', "間隙擴散"], ['examples', "金屬中的 C、H、N"]] },
  vcurve: { text: "銅(Q_v = 0.9 eV)的平衡空缺比例 exp(−Q_v/kT),以對數刻度表示。", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "計算範例:1000 °C 的銅。", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "銅中的鎳:大小相近,都是 FCC,電負度與價數也相近。它們可以任何比例混合。", facts: () => [["半徑差", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "BCC 鐵中的碳:碳原子位於空隙中。這些空隙比碳原子還小,所以溶入的非常少。", facts: () => [["最大溶解度", "0.022 wt% C"]] },
  crystal: { text: "沿著差排線的方向端視一個晶體:每個點是一柱原子。", facts: () => [] },
  halfplane: { text: "多出的半平面原子。它終止之處就是差排線;周圍的晶格在上方被壓縮,在下方被拉伸。", facts: () => [["伯格斯向量", "垂直於線(刃型)"], ["b,銅", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "作用在晶體上的剪應力。它推動差排沿著滑移面前進,一次一排鍵。", facts: () => [] },
  micro: { text: "顯微鏡下被蝕刻的金屬表面。晶界蝕刻得較快,所以呈現為暗線。", facts: () => [["ASTM G", "n = 2^(G−1) 個/in² (100×)"]] },
  onegrain: { text: "一個晶粒:一個單晶,四面都被其他取向的晶粒截斷。", facts: () => [] },
  plate: { text: "一塊鋼板,一側是富碳氣體,另一側是貧碳氣體,維持在那裡,直到分布不再改變。", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "板中的碳原子,左邊較多。每一個都隨機移動;淨流動朝右。", facts: () => [] },
  profile: { text: "在穩態時,濃度橫越板呈直線下降。兩個點是測量點。", facts: () => [['dC/dx', `每 mm ${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³`]] },
  flux: { text: "通量:在穩態中,每個深度都相同。", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "碳從維持在 1.20 wt% C 的表面進入鋼。分布是一個誤差函數,隨 √(Dt) 展開。", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["0.5 mm 處的 C", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "目標:0.5 mm 處達到 0.80 wt% C。藍色曲線是達到該目標那一刻的分布。", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["950 °C 時的 D", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[0]} 在 ${d[1]} 中擴散:${d[4] ? 'interstitial' : "透過空缺"}。`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["900 °C 時的 D", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
