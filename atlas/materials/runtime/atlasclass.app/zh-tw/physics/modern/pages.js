// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: "第 19 章", title: "近代物理", sub: "光子、原子與原子核",
    body: `
      <p class="lede">1900 年前後,光與原子不再依照波與粒子的物理所預期的方式運作。光竟是以一份一份的能量到達。原子裡的電子竟只能待在某些特定的能階上。原子核竟會在隨機的時刻裂開。</p>
      <p>圖中,氫原子的電子從第 3 能階掉到第 2 能階。它失去 ${f(M.dE(3, 2), 2)} eV,這份能量以單一光子的形式離開,波長 ${f(M.lamOf(M.dE(3, 2)), 0)} nm:紅光。宇宙中任何地方的每個氫原子放出的都是這個顏色,天文學家就是靠它在恆星中找到氫。</p>
      <p>本章沿著這個想法從光走到原子核:光子與物質波、原子的能階及其產生的光譜、熱物體的光輝、光把電子從金屬中打出、光子從電子上彈開,最後是原子核本身,它在分裂、融合或衰變時會釋放能量。</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "電子掉了一階",
  },
  {
    kicker: '19.1', title: "量子理論與波粒二象性", sub: "光以光子的形式出現,物質具有波長",
    body: `
      <p class="lede">光是波:它會繞射也會干涉。但它被吸收與放出時是一份一份的,稱為<b>光子</b>。光子沒有質量也沒有電荷,所帶的能量由它的頻率決定:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> 是普朗克常數,為 ${sci(M.H)} J·s 或 ${sci(M.H_EV)} eV·s。以 eV 與 nm 為單位時,<i>hc</i> = ${M.HC} eV·nm,這讓光子能量很容易求得。</p>
      <p><b>例題。</b>波長 ${M.PH.lam} nm 的綠光:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>由 <i>hc</i>/λ = ${M.HC}/${M.PH.lam} 也得到同樣結果。在玻璃中(<i>n</i> = ${M.PH.n.toFixed(2)}),光子減速為 <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s,波長縮短為 ${f(M.PH_LAMG, 0)} nm,但頻率不變,所以能量也不變。</p>
      <p>光子也帶有動量,<i>p</i> = <i>h</i>/λ。德布羅意把這個想法反過來:任何動量為 <i>p</i> 的粒子都有波長</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>速率為 ${sci(M.EL.v)} m/s 的電子,<i>p</i> = ${sci(M.EL_P)} kg·m/s,λ = ${sci(M.EL_LAM)} m,與晶體中原子的間距相近,所以晶體能使電子繞射。一顆棒球(${M.BALL.m} kg,速率 ${f(M.BALL.v, 0)} m/s)的 λ = ${sci(M.BALL_LAM)} m,小到根本看不出來。</p>
      <p>把電子一個一個射向兩條狹縫。每個電子都落在單一一點,像粒子一樣。但這些點逐漸堆出明暗條紋,位置恰好就是通過兩條狹縫的波會干涉的地方。單靠任何一種圖像都不是完整的真相:這就是<b>波粒二象性</b>。量子理論還說,受束縛系統(例如被原子束縛的電子)的能量只能取某些特定的值。</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "電子一個一個堆出干涉條紋",
  },
  {
    kicker: '19.2', title: "原子結構的波耳模型", sub: "軌道恰好容納整數個波長",
    body: `
      <p class="lede">原子有一個微小而緻密的原子核,由質子與中子組成,電子環繞在外。原子核記作 <sup><i>A</i></sup><sub><i>Z</i></sub>X:<i>Z</i> 是質子數(決定是哪個元素),<i>A</i> 是質子數加中子數。同一元素的同位素 <i>Z</i> 相同而 <i>A</i> 不同。電子數多於或少於質子數的原子稱為離子。</p>
      <p>在波耳的氫原子模型中,電子繞著質子做圓周運動,讓它持續轉動的是庫侖力:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>只有某些圓是允許的:圓周長恰為電子德布羅意波長的整數倍,這樣它的波才能首尾相接,形成駐波:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>例題。</b>最小的軌道 <i>r</i> = ${sci(M.R1)} m。由力的方程式解出速率,再求波長:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>圓周長正好是一個波長:這就是 <i>n</i> = 1 的軌道。接下來的軌道半徑是它的 4 倍與 9 倍,分別容納 2 個與 3 個波長。</p>
      <p>每個允許的軌道都有自己的能量。對氫而言:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>能量是負的,因為電子被束縛:零表示電子剛好脫離原子。這裡使用此模型只是為了它的能階;它並不說明軌域的形狀。</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "容納 1、2 與 3 個波長的軌道",
  },
  {
    kicker: '19.3', title: "發射光譜與吸收光譜", sub: "每次能階間的躍遷放出或吸收一個光子",
    body: `
      <p class="lede">原子中的電子只能在得到或失去恰好等於兩能階之間的能量時改變能階。以光進行時,由一個光子帶著這份能量:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p><b>能階圖</b>把每個能階畫成一根位在其能量處的橫桿。往下掉一階會<b>放出</b>一個光子;往上爬一階會<b>吸收</b>一個光子,而且只有能量剛好符合能隙的光子才會被吸收。其他光子直接穿過。</p>
      <p><b>例題。</b>圖中,一個氫原子的電子從第 2 能階出發:</p>
      <table class="data">
        <tr><th>躍遷</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "吸收,藍綠色" : M.lamOf(M.dE(a, b)) > 700 ? "放出,紅外線" : "放出,紅色"}</td></tr>`).join('')}
      </table>
      <p>吸收的能量 ${f(M.dE(2, 4), 2)} eV,等於兩次下降放出的能量 ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}。</p>
      <p>單一元素的熱氣體只會在它自己各個躍遷的波長上發光:這是由亮線組成的<b>發射光譜</b>。白光穿過同一元素的冷氣體時,恰好失去這些波長:這是<b>吸收光譜</b>,在連續色帶上出現暗線。每個元素都有自己的一組能階,所以它的譜線可以用來辨識它。</p>
      <p>把電子完全移走所需的能量稱為<b>游離能</b>。從基態出發時最大:氫從 <i>n</i> = 1 為 ${f(M.IONIZE, 1)} eV,從 <i>n</i> = 2 只需 ${f(-L[1], 2)} eV。</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "吸收一個光子,放出兩個",
  },
  {
    kicker: '19.4', title: "黑體輻射", sub: "熱物體的光輝只取決於它的溫度",
    body: `
      <p class="lede"><b>黑體</b>會吸收落在它上面的所有輻射。受熱時,它會發出連續光譜,光譜的形狀只取決於溫度,與它由什麼構成無關。恆星、燈絲與你的皮膚都很接近黑體。</p>
      <p>隨著溫度上升,黑體在每個波長上放出的都更多,而且峰值移向較短的波長:火鉗先是暗紅色,然後橙色,再變成白色。<b>維恩定律</b>指出峰值的位置:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>max</sub></th></tr>
        <tr><td>太陽表面</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm,可見光</td></tr>
        <tr><td>燈絲</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm,紅外線</td></tr>
        <tr><td>人</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm,紅外線</td></tr>
      </table>
      <p>輻射的總功率,即曲線下的面積乘以表面積,與溫度的四次方成正比(<b>史特凡-波茲曼定律</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>例題。</b>太陽是半徑 ${sci(M.SUN.R)} m、溫度 ${M.SUN.T} K 的球體:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>溫度加倍,功率變為 2<sup>4</sup> = 16 倍。波動理論曾預測黑體在短波長處會無限制地輻射。普朗克假設能量是以 <i>hf</i> 為單位一份一份放出的,修正了這條曲線:這是量子理論的第一步。</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "愈熱,愈亮,也愈藍",
  },
  {
    kicker: '19.5', title: "光電效應", sub: "一個光子釋放一個電子",
    body: `
      <p class="lede">光照在乾淨的金屬上,可以把電子從金屬中打出來。它這樣做的方式,無法用光是波來解釋:</p>
      <p>頻率低於<b>臨界頻率</b>時,不論光多亮,都沒有電子跑出來。高於臨界頻率時,即使是很暗的光,電子也會立刻出現。電子的最大動能取決於頻率,而不是亮度;光愈亮,釋放出的電子愈多,但不會愈快。</p>
      <p>愛因斯坦的解釋:每個光子把它全部的能量 <i>hf</i> 交給一個電子。要釋放電子,至少需要金屬的<b>功函數</b> φ,剩下的就成為動能:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>例題。</b>某金屬的 φ = ${f(M.PE.phi, 2)} eV。求它的臨界值,以及波長 ${M.PE.lamA} nm 與 ${M.PE.lamB} nm 的光會有什麼結果:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>波長 ${M.PE.lamB} nm 的光子,不論多亮都無法釋放電子;能起作用的最長波長是 ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm。</p>
      <p>要測量 <i>K</i><sub>max</sub>,在間隙兩端加上電壓,把電子推回去,並逐漸升高,直到電流剛好停止。在這個<b>截止電位</b>下,連最快的電子也被擋回:<i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>max</sub>,所以在 ${M.PE.lamA} nm 時 Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V。</p>
      <p><i>K</i><sub>max</sub> 對 <i>f</i> 的圖是一條斜率為 <i>h</i> 的直線,對每種金屬都一樣。它在臨界頻率 <i>f</i><sub>0</sub> 處與 <i>f</i> 軸相交,向後延長則在 −φ 處與 <i>K</i> 軸相交。</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "低於臨界頻率就沒有電子",
  },
  {
    kicker: '19.6', title: "康普頓散射", sub: "光子從電子上彈開",
    body: `
      <p class="lede">X 射線被固體中的電子散射後,波長比射入時更長,而且偏折得愈厲害,波長愈長。波會以自己原來的波長散射。碰撞並釋出能量的粒子則不會。</p>
      <p>康普頓把它當成光子與靜止的自由電子之間的碰撞,能量與動量都守恆,光子使用 <i>E</i> = <i>hf</i> 與 <i>p</i> = <i>h</i>/λ。散射後的光子能量較少,因此波長較長,增加量為</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>其中 θ 是光子轉過的角度。<i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m,所以只有短波長的 X 射線與伽瑪射線才會有明顯的位移。</p>
      <p><b>例題。</b>一個 ${f(M.CO.lam, 4)} nm 的 X 射線光子散射了 θ = ${M.CO.th}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>電子反彈時帶走光子失去的 ${f(M.CO_KE, 1)} keV。動量是向量,在兩個軸上都守恆。光子沿 <i>x</i> 方向射入,<i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s,沿 <i>y</i> 方向離開,<i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s,所以電子必須帶有(單位 kg·m/s)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>電子朝 <i>x</i> 軸下方 ${f(M.CO_PHI, 1)}° 的方向離去。在動量圖中,光子散射前的動量,等於光子散射後的動量加上電子的動量,首尾相接。</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "二維中的動量守恆",
  },
  {
    kicker: '19.7', title: "核分裂與核融合", sub: "消失的質量變成能量",
    body: `
      <p class="lede">原子核中的質子彼此排斥,原子核卻能維持在一起。把它維繫住的是<b>強力</b>,它吸引每個核子與鄰近的核子。核反應只是重新排列核子;它保持核子數、電荷、動量與能量守恆,並把質量也算作能量:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>如果生成物的質量比反應物少,消失的質量就變成了能量,以生成物的動能或光子的形式帶走。</p>
      <p><b>核融合</b>把輕原子核結合起來。氘與氚融合成氦與一個中子:</p>
      <table class="data">
        <tr><th>之前 (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>之後 (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>兩個生成物以大小相等、方向相反的動量飛開,所以輕的中子帶走大部分能量:${M.FU_KN.toFixed(1)} MeV,氦則帶走 ${M.FU_KHE.toFixed(1)} MeV。</p>
      <p><b>核分裂</b>把重原子核分開。鈾-235 吸收一個慢中子後可以分裂:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>核子數(236)與電荷(92)都平衡。質量(${M.MU.U235}、${M.MU.Ba141} 與 ${M.MU.Kr92} u)留下 Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u,也就是一個原子核放出 ${f(M.FI_E, 0)} MeV(${sci(M.FI_J)} J)。粒子撞擊原子核而引發的分裂是<b>誘發</b>核分裂(如這裡);不穩定的原子核自行分裂則是<b>自發</b>核分裂。這 3 個中子可以接著使更多原子核分裂。</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "一個原子核分裂;兩個原子核融合",
  },
  {
    kicker: '19.8', title: "核衰變與半衰期", sub: "對單一原子核是隨機的,對大量原子核則可預測",
    body: `
      <p class="lede">不穩定的原子核可以不受外力推動,自行變成一個或多個不同的原子核,或變成同一原子核較低的能階。這就是<b>放射性衰變</b>。</p>
      <p>任何一個原子核何時會衰變是無法預測的:同位素的每個原子核在每一秒內衰變的機率都相同,與它存在了多久無關。當原子核很多時,這個機率使剩下的數量以可預測的方式減少。<b>半衰期</b> <i>t</i><sub>½</sub> 是其中一半衰變所需的時間:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ 是<b>衰變常數</b>。每經過一個半衰期,剩下的數量就減半,所以這條定律也可以寫成 <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>。</p>
      <p><b>例題。</b>某個假想同位素的 <i>t</i><sub>½</sub> = ${f(M.DEC.half)} h,樣品一開始有 ${sci(M.EX.N0, 1)} 個原子核:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} h 是三個半衰期,剩下八分之一。${f(M.EX.t2)} h 不是半衰期的整數倍,所以需要用指數式。</p>
      <p>圖中追蹤 ${M.DEC.N0} 個原子核。經過一個半衰期後,剩下 ${M.decCount(M.DEC.half)} 個,並不剛好是 ${M.DEC.N0 / 2} 個:原子核少時,偶然性就會顯現。任何真實樣品都有數十億個原子核,曲線就幾乎完全依照預測。半衰期從不到一秒到數十億年不等。</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "每經過一個半衰期就剩下一半",
  },
  {
    kicker: '19.9', title: "放射性衰變的種類", sub: "α、β 與 γ",
    body: `
      <p class="lede">原子核以哪種方式衰變,取決於同位素。在每一種衰變中,核子數與電荷在衰變前後都相同。</p>
      <p><b>α 衰變。</b>原子核放出一個 α 粒子,也就是氦-4 原子核:2 個質子與 2 個中子。<i>A</i> 減少 4,<i>Z</i> 減少 2。</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>β⁻ 衰變。</b>原子核中的一個中子變成質子,同時放出一個電子與一個反微中子。<i>A</i> 不變,<i>Z</i> 增加 1。</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>β⁺ 衰變。</b>一個質子變成中子,同時放出一個<b>正電子</b>(電子的反粒子:質量相同,電荷為 +<i>e</i>)與一個微中子。<i>Z</i> 減少 1。</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>γ 衰變。</b>處於激發態的原子核(常在 α 或 β 衰變之後)掉到較低的能階,並放出一個高能光子。<i>A</i> 與 <i>Z</i> 都不變。</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>微中子不帶電,質量幾乎為零,與物質幾乎不發生作用。在 β 衰變中,它們帶走一部分能量,並維持<b>輕子數</b>平衡:電子或正電子與它的微中子分別算作 +1 與 −1。</p>
      <table class="data">
        <tr><th>衰變</th><th>放出</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> 與一個反微中子</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> 與一個微中子</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>一個光子</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "α、β⁻、β⁺、γ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `一個綠光光子,${M.PH.lam} nm。不論光如何擴散或變暗,它都是一次吸收一個光子,每個光子的能量都相同。`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "兩條窄狹縫。每個電子都像波一樣從兩條狹縫擴散出去,並在屏幕上的一點被找到。", facts: () => [["電子 λ", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "正面看的屏幕。每個點是一個到達的電子。一個一個看起來是隨機的;合在一起,就形成波會形成的條紋。", facts: s => [["目前的電子數", `${M.dualN(s.c)}`]] },
  nucleus: { text: "氫的原子核:一個質子。它用庫侖力抓住電子。", facts: () => [['charge', '+e'], ["n = 1 時的力", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "允許的軌道:它的周長容納整數個電子波長,所以波能首尾相接。", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["環繞一圈的波長數", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "電子。朝向質子(灰色)的庫侖吸引力就是使它的速度(藍色)轉彎的向心力。", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "依比例畫出的氫能階。零表示電子剛好脫離;能階的間隔向零靠近而變小。", facts: s => [["目前的能階", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["從 n = 1 游離所需", eV(M.IONIZE, 1)]] },
  atomE: { text: "電子,位於某一能階,或在兩個能階之間躍遷。", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "電子下降時放出的光子。每個光子帶有的能量恰好等於兩能階之間的差。", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "一個能量剛好等於能階 2 到 4 之間能隙的光子,被吸收了。能量不符合任何能隙的光子會直接穿過。", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "氫光譜的可見光部分:發射時是亮線,吸收時則是相同波長缺失。全都終止或起始於能階 2。", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "黑體光譜:每個波長上輻射的功率。它的形狀只由溫度決定。", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "曲線的峰值,位於 λmax = b/T。溫度升高時,它移向較短的波長。", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "曲線下的面積:每平方公尺輻射的總功率 σT⁴。它與 T 的四次方成正比。", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "可見光帶,400 到 700 nm。低於約 4000 K 時,大部分的光是紅外線。", facts: () => [] },
  metal: { text: `一個乾淨的金屬表面,功函數 φ = ${M.PE.phi.toFixed(2)} eV:釋放它的一個電子所需的最小能量。`, facts: () => [['φ', eV(M.PE.phi)], ["臨界值 f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "光以光子的形式到達,每個光子的能量為 hf。頻率愈高:每個光子的能量愈大,波長愈短。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "電子被打出,每個光子打出一個,動能最多為 hf − φ。低於臨界值時,一個也沒有。", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "沒有電子被釋放"]]; } },
  kgraph: { text: "K_max 對頻率:一條斜率為 h 的直線。它在臨界值處與 f 軸相交,向後延長則在 −φ 處與 K 軸相交。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `射入的 X 射線光子,${f(M.CO.lam, 4)} nm。`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `散射的光子,轉過 ${M.CO.th}°:能量較少,所以波長較長。`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "電子,原本靜止,帶著光子失去的能量與動量被打飛。", facts: () => [["動能", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `x 軸下方 ${f(M.CO_PHI, 1)}°`]] },
  pdiag: { text: "散射前的動量 = 散射後的動量。射入光子的動量(紅色),等於散射光子與電子(藍色)的動量首尾相接之和。", facts: () => [["碰撞前的 p", `${sci(M.CO_P0)}`], ["p′ 光子", `${sci(M.CO_P2)}`], ["p 電子", `${sci(M.CO_PE)}`]] },
  fission: { text: "鈾-235 吸收一個中子,分裂成鋇-141、氪-92 與三個中子。", facts: () => [["損失的質量", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "氘(1 個質子、1 個中子)與氚(1 個質子、2 個中子)融合成氦-4 與一個中子。", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["中子得到", `${M.FU_KN.toFixed(1)} MeV`], ["氦得到", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "核融合前後的質量,從 5.000 u 往上。紅色的部分是變成能量的質量。", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `一種假想同位素的 ${M.DEC.N0} 個原子核。紅色:尚未衰變。下一個輪到哪一個完全是機率。`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt):剩下的數量,每個半衰期減半。藍點是樣品中的計數。", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "鈾-238 放出一個 α 粒子,也就是氦-4 原子核,變成釷-234。", facts: () => ab('alpha') },
  betam: { text: "在碳-14 中,一個中子變成質子,放出一個電子與一個反微中子。原子核變成氮-14。", facts: () => ab('betam') },
  betap: { text: "在鈉-22 中,一個質子變成中子,放出一個正電子與一個微中子。原子核變成氖-22。", facts: () => ab('betap') },
  gamma: { text: "一個由 β 衰變留下的激發態鎳-60 原子核,掉到基態並放出一個伽瑪射線光子。", facts: () => ab('gamma') },
};
