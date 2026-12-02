// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "第 1 章", title: "飛行中的空氣", sub: "相對風",
    body: `
      <p class="lede"><b>空氣動力學</b>研究空氣對穿過它的物體所施的力：托住飛機的升力，以及拖住它的阻力。</p>
      <p>只有<i>相對</i>運動才重要。機翼以 ${M.AIRSPEED} m/s 飛過靜止的空氣，受到的力，和靜止的機翼在空氣以 ${M.AIRSPEED} m/s 吹過時受到的力完全一樣。所以空氣動力學家坐在機翼上看空氣流過：迎面而來的空氣就是<b>相對風</b>，也稱<b>自由流</b>，速度為 <i>V</i><sub>∞</sub>。風洞就是把這個想法用鋼鐵造出來。</p>
      <p>用的工具和<a href="/atlas/atlas/zh-tw/physics/fluids/">流體</a>一章相同：壓力、連續性，以及沿流線的白努利方程式。本書把它們用在機翼上，並加上空氣有而水幾乎沒有的特性：密度隨高度改變，接近音速時還會被壓縮。</p>
      <p>翼剖面畫出它的<b>弦線</b>，從機頭到機尾；弦線與相對風之間的夾角是<b>攻角</b> α，這裡是 ${f(M.WIND.alpha * 180 / Math.PI, 0)}°。</p>
      <p class="hintline">每個藍點是一團空氣，沿著流場的精確流線移動。點擊翼剖面，看看它是什麼。</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "風中的翼剖面",
  },
  {
    kicker: '1.1', title: "標準大氣", sub: "越高越稀薄、越冷",
    body: `
      <p class="lede">飛機受的力和它所在空氣的密度成正比，而在爬升到巡航高度的途中，密度會降到一半以上。工程師依一個共同約定的平均值來設計：<b>標準大氣</b>（美國標準大氣，1976）。</p>
      <p>空氣是理想氣體，每一層都撐著它上方空氣的重量：</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>空氣的 <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K)。在<b>對流層</b>中，溫度每升高 1 km 下降 ${f(M.LAPSE * 1000, 1)} K，一直到 ${M.TROPO / 1000} km 的對流層頂；再往上到 20 km，溫度維持在 ${f(M.T11, 2)} K。</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>密度在約 ${f(M.RHO_HALF / 1000, 1)} km 處減半。在 11 km 處，客機的機翼遇到的空氣密度只有跑道上的 ${f(A11.rho / A0.rho * 100, 0)}%，所以要產生同樣的升力就得飛得更快。</p>
      <p class="hintline">左：溫度。右：密度（藍）與壓力（灰），以海平面值的比例表示。</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "到 20 km 的標準大氣",
  },
  {
    kicker: '1.2', title: "動壓", sub: "皮托管量到的量",
    body: `
      <p class="lede">讓空氣停下來，它的壓力會增加 ½ρ<i>V</i>²。這個量有個名字，叫<b>動壓</b>，幾乎每一種空氣動力都寫成一個係數乘以它：</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p><b>皮托靜壓管</b>可以直接讀出它。管頭的小孔迎著風：那裡的空氣被停住（<b>駐點</b>），小孔感受到的是<b>總壓</b> <i>p</i><sub>0</sub>。管側的小孔感受到未受擾動的<b>靜壓</b> <i>p</i>。兩者的差就是 <i>q</i>，所以（在低速時）</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>在海平面，${M.PITOT.vMin} m/s 給出 <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa（${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm 水柱）；${M.PITOT.vMax} m/s 給出 ${g(M.qAt(M.PITOT.vMax))} Pa（${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm）。速度變成四倍，壓力變成十六倍。</p>
      <p>空速表用海平面的密度把 <i>q</i> 換成速度。在高空它讀數偏低：10 km 處指示的 ${M.EAS} m/s，真實速度是 ${f(M.tasFor(M.EAS, 10000), 0)} m/s。但機翼感受到的是 <i>q</i>，所以飛行員依它飛行。</p>
      <p class="hintline">總壓那一側被壓低，靜壓那一側上升。點擊管子看讀數。</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "皮托靜壓管與它的壓力計",
  },
  {
    kicker: '1.3', title: "馬赫數", sub: "速度與音速之比",
    body: `
      <p class="lede">空氣可以被壓縮，氣流壓縮它的程度，取決於它的速度與壓力訊息傳播的速度（<b>音速</b>）之比：</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>空氣的 γ = ${M.GAMMA}。它只和溫度有關：海平面是 ${f(A0.a, 1)} m/s，11 km 以上的冷空氣中是 ${f(A11.a, 1)} m/s。</p>
      <p>所以同樣的速度，在高空的<b>馬赫數</b>更高。一架保持 ${M.MACH.V} m/s 的噴射機，從跑道上的 <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} 爬升到對流層頂以上的 <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)}。</p>
      <table class="data">
        <tr><th>流域</th><th><i>M</i></th></tr>
        <tr><td>近似不可壓縮</td><td>低於 0.3</td></tr>
        <tr><td>亞音速</td><td>0.3 到約 0.8</td></tr>
        <tr><td>穿音速</td><td>約 0.8 到 1.2</td></tr>
        <tr><td>超音速</td><td>1.2 到 5</td></tr>
        <tr><td>極音速</td><td>高於約 5</td></tr>
      </table>
      <p>第 5 章討論 <i>M</i> = 1 以後會發生什麼事。</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "音速隨高度下降",
  },
  {
    kicker: '1.4', title: "雷諾數", sub: "為什麼模型不是縮小的飛機",
    body: `
      <p class="lede">空氣也有一點黏。黏性有多重要，由<b>雷諾數</b>來衡量，它是空氣慣性力與黏滯力之比：</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>對機翼來說，<i>L</i> 是弦長。在海平面，黏度 μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s，所以弦長 ${M.RE.chord} m 的機翼在 ${M.RE.V} m/s 時，<i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} 百萬。形狀相同、<i>Re</i> 相同、<i>M</i> 也相同的兩個流動，就是同一個流動按比例縮放：風洞就是靠這一點才行得通。</p>
      <p>問題在於：1:10 的模型以同樣速度吹風，<i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} 百萬，小了十倍，它表面那層薄薄的空氣表現就不同了（第 3 章）。若用速度去配 <i>Re</i>，要 ${M.V_MATCH} m/s，馬赫數 ${f(M.M_MATCH, 2)}：馬赫數就錯了。出路是用更稠密的空氣：在 ${M.P_MATCH} 大氣壓下（溫度相同），ρ 大 ${M.P_MATCH} 倍，<i>Re</i> 就配上了。大型研究風洞會把空氣加壓，或把它冷卻，來提高密度。</p>
      <p class="hintline">模型的空氣（右）繞過小十倍的物體時，速度要快十倍：花樣相同，但黏性流動不同。</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "機翼與它 1:10 的模型",
  },
];

export const PLATES = {
  wing: { text: `這個剖面是儒可夫斯基翼，它的理想流可以用精確的式子寫出；圖中的空氣就是依這個精確解畫出的。遠在前方，空氣以 <i>V</i><sub>∞</sub> 沿直線流動；靠近剖面時，流線彎曲並聚攏。力來自壓力在這些地方的變化。`,
    facts: () => [["自由流速度", `${M.AIRSPEED} m/s`], ["攻角", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "機翼的視角：空氣在動，機翼不動"]] },
  isa: { text: `溫度在對流層中線性下降，在 11 km 以上維持不變。壓力下降，是因為每一層都載著它上方空氣的重量；密度則由 <i>p</i> = ρ<i>RT</i> 得出。`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa`], ['ρ', `${f(a.rho, 4)} kg/m³ = 海平面的 ${f(a.rho / M.SL.rho * 100, 1)}%`]]; } },
  pitot: { text: `頭部的孔看到的是被停住的空氣：總壓。側面的孔看到的是氣流本身的壓力。兩者之間的壓力計裡有一段水柱，它的重量平衡這個差值 ½ρ<i>V</i>²。`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["空速 V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa`], ["水柱 Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["換算回速度 √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `音速隨溫度變化：在對流層中跟著下降，以上則維持不變。噴射機的速度固定，所以它的馬赫數隨高度上升。`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `形狀相同、空氣相同、速度相同；只有大小不同，所以 <i>Re</i> 差了十倍。要讓模型的流動真正等同機翼的流動，要把 ρ 提高十倍（或把 μ 降低十倍），而不是提高速度，因為那樣會改變馬赫數。`,
    facts: () => [["實體大小：ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["模型：ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["要配上的速度", `${M.V_MATCH} m/s（M ${f(M.M_MATCH, 2)}）`], ["要配上的密度", `${M.P_MATCH} × 海平面`]] },
};
