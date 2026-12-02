// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: "第 3 章", title: "力學性質", sub: "應力、應變與拉伸試驗",
    body: `
      <p class="lede">一種材料有多硬挺,負載多大才會永久彎曲,多大才會斷裂,過程中又會伸長多少?一個試驗就能回答這四個問題。</p>
      <p>在<b>拉伸試驗</b>中,一根圓棒的兩端被夾住,以穩定的速率拉伸,機器同時記錄力與伸長量。圖中執行了一次:棒材均勻地伸長,然後在某一處變細,形成<b>頸縮</b>,並在那裡斷裂。旁邊把記錄描成<b>應力–應變曲線</b>(紅色)。</p>
      <p>這一章先定義應力與應變,然後解讀這條曲線:彈性直線及其模數、帕松比所描述的側向收縮、降伏強度與抗拉強度、延性、彈性回復能與韌性、真應力、硬度,最後是設計者如何把分散的試驗結果轉成安全的工作應力。</p>
`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "拉伸試驗",
  },
  {
    kicker: '3.1', title: "應力與應變", sub: "每單位面積的負載,每單位長度的伸長",
    body: `
      <p class="lede">在相同負載下,粗棒比細棒能承受更多,長棒比短棒伸長更多。把尺寸除掉,就得到材料本身的性質。</p>
      <p><b>工程應力</b>是力除以原始截面積,<b>工程應變</b>是長度的變化除以原始長度:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>應力的單位是帕斯卡;1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>。應變沒有單位;常以百分比表示。</p>
      <p>圖中展示了三種對立方體施力的方式。<b>拉伸</b>把它拉長;<b>壓縮</b>是力反向的同一件事,應力為負。在<b>剪切</b>(紅色)中,力平行於表面:<b>剪應力</b>是 τ = <i>F</i>/<i>A</i><sub>0</sub>,面積取它們作用的那個面;<b>剪應變</b>是 γ = tan θ,即立方體傾斜角的正切。扭轉一根軸(<b>扭轉</b>)也是剪切。</p>
`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "拉伸、壓縮與剪切",
  },
  {
    kicker: '3.2', title: "彈性變形", sub: "虎克定律與彈性模數",
    body: `
      <p class="lede">在小應變下,大多數金屬遵守<b>虎克定律</b>:應力與應變成正比,卸載後棒材完全彈回。</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i> 是<b>彈性模數</b>,也稱楊氏模數:彈性直線的斜率,即材料的硬挺程度。它來自鍵:在 <i>r</i><sub>0</sub> 處的力–距離曲線越陡(第 1 章),<i>E</i> 就越高。</p>
      <table class="data"><tr><th>金屬</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>圖中把鋼、銅與鋁棒都加載到同樣的 ${M.ELAST.sigma} MPa:鋁的模數只有鋼的三分之一,所以伸長量是三倍。</p>
      <p><b>範例。</b>一根長 ${E1.L0} mm 的銅棒被拉到 ${E1.sigma} MPa,仍在彈性範圍內。它的伸長量:</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>
`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "一個應力下的三種模數",
  },
  {
    kicker: '3.3', title: "帕松比", sub: "被拉長時,它會變細",
    body: `
      <p class="lede">拉伸一根棒材,它就會變窄。側向應變與縱向應變的比值就是<b>帕松比</b>:</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>負號使 ν 為正:ε<sub><i>x</i></sub> 在拉伸時是負的。大多數金屬的 ν 在約 0.25 到 0.35 之間。對於各向同性材料,剪力模數可由 <i>E</i> 與 ν 得出:</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>範例。</b>一個直徑 ${E2.d0} mm 的黃銅圓柱沿著軸向被拉伸,直到直徑縮小 ${f(-E2.dd * 1000, 1)} µm。黃銅:ν = ${E2.nu},<i>E</i> = ${E2.E} GPa。需要多大的力?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>圖中把應變畫成實際大小的 200 倍;按真實比例,這個變化是看不見的。</p>
`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "變長與變細",
  },
  {
    kicker: '3.4', title: "塑性變形", sub: "降伏強度與抗拉強度",
    body: `
      <p class="lede">超過某一點後,棒材就不再彈回。這種永久的<b>塑性</b>變形,是原子滑移到新的鄰居旁,由差排帶動(第 2 章)。</p>
      <p>在大多數金屬中,從彈性到塑性的轉變是漸進的,所以<b>降伏強度</b> σ<sub><i>y</i></sub> 是以慣例定義的:從 ε = 0.002 起畫一條斜率為 <i>E</i> 的直線(<b>0.2% 偏移</b>,在右側插圖中為藍色,插圖放大了最初 1% 的應變),讀出它與曲線相交的位置。對這種假想的鋼,σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa。</p>
      <p>隨著塑性應變增加,金屬變得更強(<b>應變硬化</b>,第 4 章),應力持續上升到最大值,即<b>抗拉強度</b>:這裡 TS = ${f(M.SU, 0)} MPa,位於 ε = ${f(M.EU)}。棒材就在那裡開始頸縮。之後所有的伸長都集中在頸部,它能承受的負載下降,並在 ε = ${f(S.ef)} 時斷裂。</p>
      <p>設計時使用降伏強度:一個降伏的零件已經沒有完成它的任務。抗拉強度則是結構在開始解體之前所能承受的最大值。</p>
`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "解讀應力–應變曲線",
  },
  {
    kicker: '3.5', title: "延性、彈性回復能與韌性", sub: "能伸長多少,又能吸收多少能量",
    body: `
      <p class="lede"><b>延性</b>是材料在斷裂前能承受多少塑性變形。它有兩種表示方式:</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>對這種鋼,%EL = ${f(M.PCT_EL, 0)}%(斷裂時的塑性應變)。一個直徑 ${M.RA.d0} mm 的試片,斷裂後頸部直徑為 ${f(M.RA.df, 1)} mm,%RA = ${f(M.PCT_RA, 0)}%。伸長率低於約 5% 的材料稱為<b>脆性</b>材料。</p>
      <p><b>彈性回復能</b>(紅色,在插圖中)是材料以彈性方式吸收、卸載時又釋放出來的能量,即彈性部分下方的面積:</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p><b>韌性</b>(藍色)是斷裂所需的能量,即曲線下方的整個面積:這種鋼為 ${f(M.TOUGH, 0)} MJ/m<sup>3</sup>。旁邊假想的陶瓷幾乎一樣強,但斷裂時它的線下幾乎沒有面積:${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>。韌的材料需要同時有強度與延性。</p>
`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "作為面積的彈性回復能與韌性",
  },
  {
    kicker: '3.6', title: "真應力與真應變", sub: "負載除以實際存在的面積",
    body: `
      <p class="lede">工程應力是除以原始面積。頸縮之後,實際面積小得多,所以曲線下降並不表示金屬變弱了;而是頸部在越來越少的金屬上承受負載。</p>
      <p><b>真應力</b>使用瞬時面積 <i>A<sub>i</sub></i>;<b>真應變</b>則把每一小段伸長除以當時的長度後累加起來。在頸縮之前,體積守恆,</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>真曲線(紅色)一直上升到斷裂。在頸縮之前的塑性區,常用<b>霍洛蒙方程</b>來擬合,</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>其中 <i>n</i> 是<b>應變硬化指數</b>。這種鋼的 <i>K</i> = ${S.K} MPa,<i>n</i> = ${S.n}。頸縮開始於 ε<sub><i>T</i></sub> = <i>n</i> 處:在抗拉強度處,真應力是 ${f(M.SUT, 0)} MPa,而工程應力是 ${f(M.SU, 0)} MPa。</p>
`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "真應力與工程應力",
  },
  {
    kicker: '3.7', title: "硬度", sub: "抵抗小壓痕的能力",
    body: `
      <p class="lede"><b>硬度</b>衡量抵抗局部塑性變形的能力。把一個硬的壓頭以固定的負載壓進表面,然後量測壓痕的大小或深度:壓痕越小,材料越硬。這種試驗快速、便宜,而且幾乎不會破壞試件。</p>
      <p>在<b>布氏</b>試驗中,把一顆 ${H.D} mm 的鋼球壓進去,鋼材通常用 ${H.P} kg,然後量測壓痕直徑 <i>d</i>:</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p>其中 <i>P</i> 的單位是公斤,<i>D</i> 與 <i>d</i> 的單位是毫米。${f(H.d, 1)} mm 的壓痕對應 HB = ${f(M.HB_VAL, 0)}。</p>
      <p><b>洛氏</b>試驗在幾種尺度(HRB、HRC)上,由一個小負載與一個大負載讀出深度;<b>維氏</b>與<b>努氏</b>微硬度試驗使用鑽石錐體與小負載,用於薄層或單一晶粒。</p>
      <p>硬度與強度同步變化。對大多數鋼,TS (MPa) ≈ ${M.TS_HB} × HB,所以這種鋼的抗拉強度約為 ${f(M.TS_HB * M.HB_VAL, 0)} MPa。</p>
`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "布氏硬度試驗",
  },
  {
    kicker: '3.8', title: "變異與設計", sub: "從分散的試驗到安全的工作應力",
    body: `
      <p class="lede">對同一種鋼做二十次拉伸試驗,得不到一個數字。試片有細微的差異,試驗的設置也是如此。圖中畫出二十個假想的結果:平均 ${f(M.TEST_MEAN, 0)} MPa,標準差 ${f(M.TEST_SD, 0)} MPa。</p>
      <p>設計必須考慮這種分散、比預期更大的負載,以及失效的後果。做法是用<b>安全係數</b> <i>N</i> 去除降伏強度,得到<b>工作應力</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i> 通常在 1.2 到 4 之間:負載與材料都很清楚、而且重量重要時取較小值;失效代價高昂或危險時取較大值。</p>
      <p><b>範例。</b>一根 σ<sub><i>y</i></sub> = ${D.sy} MPa 的鋼棒,必須承受 ${(D.F / 1000).toFixed(0)} kN 的拉力,<i>N</i> = ${D.N}。它的最小直徑:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>
`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "試驗的分散與工作應力",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "一根圓形拉伸試片:兩個粗端被夾具夾住,中間是一段細的標距段。它在伸長時體積不變,所以會變細。", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "尚未"]]; } },
  pull: { text: "力,以穩定的速率把兩個夾具拉開。", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "試驗的記錄:工程應力對工程應變,隨棒材伸長而描出。", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["斷裂應變", f(S.ef)]] },
  tension: { text: "拉伸:沿軸向拉的力。立方體變長,體積不變,所以變細。", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "壓縮:沿軸向推的力。應力與應變都是負的。", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "剪切:作用在上下兩面、大小相等方向相反的力。立方體傾斜一個角度 θ。", facts: () => [['τ', 'F/A₀'], ['γ', "tan θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)},在 ${M.ELAST.sigma} MPa 下。應變就是應力除以模數。`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["1 m 的伸長量", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "範例中的黃銅圓柱。虛影是它原來的形狀。", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "縱向應變,沿著拉伸方向。", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "側向應變:直徑縮小的量是軸向應變的 ν 倍。", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "一種假想退火低碳鋼的工程應力–應變曲線:先是彈性,再是伴隨應變硬化的塑性,最後頸縮直到斷裂。", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "0.2% 偏移作圖法,位於最初 1% 的應變內:從 ε = 0.002 起、斜率為 E 的直線,在降伏強度處與曲線相交。", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["在 ε 時", f(M.EY, 4)]] },
  uts: { text: "抗拉強度:最高的工程應力。頸縮從這裡開始。", facts: () => [['TS', `${r0(M.SU)} MPa`], ["在 ε 時", f(M.EU, 3)]] },
  fracture: { text: "棒材在頸部斷裂。", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "韌性:到斷裂為止每單位體積吸收的能量,即曲線下方的整個面積。", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "彈性回復能:每單位體積以彈性方式儲存、卸載時回復的能量。", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "一種假想的脆性陶瓷:強、硬挺,一直到斷裂都保持彈性。", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "工程應力 F/A₀:在抗拉強度之後下降,因為頸部在更小的面積上承受負載。", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "真應力 F/Aᵢ 對真應變:一路上升。頸縮之後,畫的是延續下去的霍洛蒙定律。", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["頸縮時的 σ_T", `${r0(M.SUT)} MPa`]] },
  block: { text: "試件:它的表面必須平坦光滑,才能量測壓痕。", facts: () => [] },
  indenter: { text: "一顆硬化鋼或碳化鎢的球,在固定負載下壓入一段設定的時間。", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "留下的壓痕,用顯微鏡橫向量測。", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "同一種鋼的二十次降伏強度試驗(假想結果),以 10 MPa 為一組堆疊。", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["標準差", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "設計使用的降伏強度。", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "正在決定尺寸的鋼棒。", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "工作應力:降伏強度除以安全係數。", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};
