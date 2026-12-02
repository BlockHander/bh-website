// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: "第 4 章", title: "散射與穿隧", sub: "自由波包、位能階與位障",
    body: `
      <p class="lede">把球滾向一座它爬不上去的山丘，球每次都會滾回來。把電子射向一道它過不去的能量位障，有時卻會在位障另一側找到它。沒有什麼東西把它推過去；它的波根本沒有在牆前停下。</p>
      <p>圖中顯示的就是這個波：從左邊進來，大部分被反射，在位障內呈指數衰減，從右邊離開時變小了，但依然完整。穿過去的機率就是振幅平方的比值，稱為<b>透射係數</b> <i>T</i>。</p>
      <p>本章討論非束縛粒子：波包如何移動與擴散、位能中的一個階梯會造成什麼，位障如何被穿隧，以及穿隧所解釋的兩件事：能看見單一原子的顯微鏡，和重原子核的衰變。</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "穿牆而過的波",
  },
  {
    kicker: '4.1', title: "自由粒子", sub: "波包、群速度與擴散",
    body: `
      <p class="lede">當 <i>V</i> = 0 時，定態是平面波 <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>，ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>。平面波都無法歸一化，所以沒有一個是真正的粒子。粒子是一個<b>波包</b>，也就是涵蓋一段 <i>k</i> 範圍的疊加：</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>波包整體以<b>群速度</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i> 前進，也就是古典速度。它的波峰以相速度 ω/<i>k</i> 前進，只有群速度的一半，所以波峰會在波包中向後漂移（藍點相對於紅點）。</p>
      <p>由於每個 <i>k</i> 都以各自的速度前進，波包會擴散。初始寬度為 σ 的高斯波包，寬度會增加為</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>經過 2<i>m</i>σ<sup>2</sup>√3/ħ 的時間，寬度變為兩倍。起始時愈窄，動量的分布愈寬，擴散也愈快：這就是動態中的不確定性原理。</p>
      <p><b>例題。</b>一個電子的位置確定到 σ = ${M.EL.s} nm：2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s，不到一飛秒。一顆 ${M.BALL.m * 1000} g 的珠子位置確定到 1 μm：${sci(M.BALL_TSTAR)} s，約 ${sci(M.BALL_TSTAR / M.YEAR, 0)} 年，所以日常物體都待在原處不動。</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "波包的移動與擴散",
  },
  {
    kicker: '4.2', title: "位能階", sub: "在球會通過的地方卻發生反射",
    body: `
      <p class="lede">粒子遇到一個階梯：<i>x</i> &lt; 0 時 <i>V</i> = 0，<i>x</i> &gt; 0 時 <i>V</i> = <i>V</i><sub>0</sub>。把定態寫成入射波、反射波與透射波，並在階梯處讓 ψ 與 ψ′ 連續。</p>
      <p><b>在階梯之上</b>（<i>E</i> &gt; <i>V</i><sub>0</sub>），波數從 <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ 降為 <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ，部分波會被反射：</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>能量綽綽有餘的古典粒子一定會通過。當 <i>E</i> = 2<i>V</i><sub>0</sub> 時，<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2，<i>R</i> = ${M.STEP_R.toFixed(4)}：約有 3% 被反彈回來。在反射波與入射波重疊的地方，|ψ|<sup>2</sup> 會出現起伏。</p>
      <p><b>在階梯之下</b>（<i>E</i> &lt; <i>V</i><sub>0</sub>），全部都被反射，<i>R</i> = 1，但波仍然以 <i>e</i><sup>−κ<i>x</i></sup> 的形式進入階梯，其中 κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ。對於低於頂端 1 eV 的電子，穿透深度為 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm。在階梯前方，入射波與反射波形成駐波。</p>
      <p>這裡的 <i>T</i> 不是 |<i>t</i>|<sup>2</sup>：它是機率流的比值，其中包含速度，所以 <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>。當遠側的位能相同時（例如位障），速度相等，<i>T</i> = |<i>t</i>|<sup>2</sup>。</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "在階梯之上與之下",
  },
  {
    kicker: '4.3', title: "穿隧", sub: "穿過高得爬不上去的位障",
    body: `
      <p class="lede">現在有一個高度為 <i>V</i><sub>0</sub>、寬度為 <i>a</i> 的位障，且 <i>E</i> &lt; <i>V</i><sub>0</sub>。在位障內，ψ 是 <i>e</i><sup>κ<i>x</i></sup> 與 <i>e</i><sup>−κ<i>x</i></sup> 的混合，抵達遠側牆壁的部分激發出一個透射波。在兩面牆處連續匹配後，精確結果為</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>當 κ<i>a</i> ≫ 1 時，近似式成立。指數項就是一切：位障每變厚一個穿透深度，<i>T</i> 就乘上 <i>e</i><sup>−2</sup>（圖下方的曲線）。</p>
      <p><b>例題。</b>一個能量為 ${M.EB.E} eV 的電子遇到 ${M.EB.V0} eV 的位障：κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>。</p>
      <table class="data">
        <tr><th>寬度</th><th><i>T</i> 精確值</th><th>近似值</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>寬度加倍，<i>T</i> 約減為原來的 1/${f(M.EB_T05 / M.EB_T10, 0)}。同樣情況下的質子，κ 大了 √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43 倍，對 0.5 nm 的位障，<i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup>：穿隧屬於輕粒子與薄位障。</p>
      <p>能量全程守恆：透射波的能量與入射波相同，只是到達的量變少了。穿隧不過是波在位障處本來就會做的事。</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "位障愈厚，穿過的部分呈指數減少",
  },
  {
    kicker: '4.4', title: "掃描穿隧顯微鏡", sub: "用穿隧電流看見原子",
    body: `
      <p class="lede">1981 年，蓋爾德·賓寧與海因里希·羅雷爾在蘇黎世的 IBM，把一根尖銳的金屬探針懸在導電表面上方零點幾奈米處，並施加一個小電壓。電子穿隧過真空間隙，這道位障的高度約為一個功函數，而電流隨間隙 <i>d</i> 以 <i>e</i><sup>−2κ<i>d</i></sup> 變化。</p>
      <p>功函數 φ ≈ ${M.STM.phi} eV 時，κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>，所以</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>把探針再靠近 0.1 nm，約為一個原子寬度的三分之一，電流就增加到近九倍。這種靈敏度就是全部的訣竅。掃描時，回饋迴路會上下移動探針以維持電流不變，逐行記錄下來的探針高度，就是逐個原子的表面地圖（紅色軌跡）。</p>
      <p>由於幾乎所有電流都從探針最末端的單一原子通過，解析度遠比探針本身細微。賓寧與羅雷爾因此共同獲得 1986 年諾貝爾物理學獎。探針還能推動單一原子：1989 年，IBM 的團隊用 35 個氙原子排出了「IBM」。</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "能感受原子的探針",
  },
  {
    kicker: '4.5', title: "α 衰變", sub: "伽莫夫的解釋",
    body: `
      <p class="lede">重原子核內的 α 粒子（兩個質子與兩個中子）被強力束縛，形成一個寬度只有幾飛米的位能井。在核外，剩下的原子核以庫侖力排斥它，形成一道比 α 粒子能量高出許多 MeV 的位障。</p>
      <p>以古典觀點，α 粒子絕不可能離開。1928 年，喬治·伽莫夫，以及獨立研究的羅納德·格尼與愛德華·康登，把它當成在核內來回反射的波，每次反射都有微小的機率穿隧而出。這個機率是 <i>e</i><sup>−2γ</sup>，其中 γ = ∫κ <i>dr</i> 沿位障積分，而 κ 取決於能量低於位障頂端多少。</p>
      <p>能量的微小變化會改變位障的厚度，指數函數又把它放大成壽命上的巨大差異：</p>
      <table class="data">
        <tr><th>原子核</th><th>α 粒子能量</th><th>半衰期</th></tr>
        <tr><td>釙-212</td><td>${M.PO.E} MeV</td><td>約 ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>鈾-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} 年</td></tr>
      </table>
      <p>能量只差約兩倍，半衰期卻相差約 ${sci(M.ALPHA_RATIO, 0)} 倍。蓋革–努塔爾定則是 1911 年從數據中發現的（α 粒子能量愈高，半衰期的對數就急遽下降），這個解釋足足等了 17 年。</p>
      <p>同樣的穿隧倒過來，就是太陽發光的方式：太陽核心的質子沒有足夠的能量翻過彼此的庫侖位障，只能靠穿隧通過而發生融合。</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "α 粒子穿過庫侖位障洩漏出去",
  },
];

export const PLATES = {
  dens: { text: "自由波包的機率密度：它以古典速度前進，並在途中擴散。", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "ψ 的實部：波包內的波峰。前端的波峰較短，因為較快的成分聚集在那裡。", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "紅色：波包的中心，以群速度 ħk/m 前進。藍色：一個波峰，以相速度 ħk/2m 前進，所以它會在波包中向後滑動。", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "波包的寬度，以 σ√(1 + (ħt/2mσ²)²) 增加。", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["t = 0 時的 σ", `${M.FREE.s}`]] },
  above: { text: "一個能量為階梯高度兩倍的波。大部分繼續前進，但速度較慢（波長較長）；約 3% 被反射，重疊處使 |ψ|² 出現起伏。", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "一個能量為階梯高度一半的波。全部被反射，形成駐波，但 ψ 以衰減尾巴的形式進入階梯。", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "一個高度為粒子能量兩倍的矩形位障，其寬度不斷變化。", facts: s => [["寬度 a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "定態散射態，其實部隨時間旋轉：左側是入射加反射，中間是衰減的混合，右側是較小的透射波。", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²：左側入射波與反射波干涉而起伏，穿過位障時下降，右側只有一個波行進，所以是平的。", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "E = V₀/2 時，精確的透射率對位障寬度的關係。寬度每增加一個單位，透射率約減為 e^(−2κ) 倍。", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "導電表面：一排原子，每個原子都是電子密度中的一個凸起。", facts: () => [["功函數", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "一根尖銳的金屬探針，末端只有一個原子，懸在表面上方零點幾奈米處。", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "電子穿隧過真空間隙。電流以 e^(−2κd) 下降：每 0.1 nm 約減為近九分之一。", facts: () => [["每 0.1 nm", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "回饋讓電流保持不變時的探針高度：原子的輪廓。", facts: s => [["探針位置", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "α 粒子的位能：核內是深位能井（強力），核外是以 1/r 下降的庫侖位障。", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "α 粒子的能量：低於位障頂端，所以在古典上被困住。", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "α 粒子的波，示意圖：在內部振盪，穿過位障時衰減，再以一個小的向外傳播的波離開。", facts: () => [["每次反彈逃出的機率", "e^(−2∫κ dr)"]] },
};
