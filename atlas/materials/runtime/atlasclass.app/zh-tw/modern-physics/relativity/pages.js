// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const us = x => (x * 1e6).toFixed(2);

export const PAGES = [
  {
    kicker: "第 1 章", title: "時間與長度", sub: "運動中的時鐘與尺會發生什麼事",
    body: `
      <p class="lede">兩個時鐘以相同方式製成:一個光脈衝在兩面鏡子之間來回反射,每來回一趟就是一次滴答。一個靜止不動,另一個以 ${M.LC.beta}<i>c</i> 的速率經過。從地面看,運動時鐘的光脈衝每次滴答要走更遠的路,而速率相同,所以運動的時鐘走得慢。</p>
      <p>圖中,當靜止的時鐘滴答了 ${M.LC.run / M.LC.P} 次時,運動的那個滴答了 ${M.LC.run / M.LC_PM} 次。它沒有任何毛病:任何跟著它一起運動的時鐘,包括乘客的心跳,都以相同的倍數變慢,這個倍數是 ${f(M.LC_G, 2)}。</p>
      <p>這一章從兩個假設出發,一路推到三個曾經看似不可能的結果:運動的時鐘走得慢、運動的物體變短,以及對一位觀察者同時發生的兩個事件,對另一位觀察者可能不同時發生。</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "一個靜止的光時鐘與一個以 0.6c 運動的光時鐘",
  },
  {
    kicker: '1.1', title: "兩個假設", sub: "物理定律與光速,對每個人都相同",
    body: `
      <p class="lede">1905 年以前,人們認為光是一種在看不見的介質,也就是<b>乙太</b>中傳播的波,就像聲音是空氣中的波。地球在太空中以約 30 km/s 的速率運動,所以光在實驗室裡朝不同方向,應該會跑得較快或較慢,就像聲音在風中那樣。</p>
      <p>1887 年,邁克生與莫立測試了這一點。他們的干涉儀把一束光分成互相垂直的兩臂,再讓它們重新合在一起,形成明暗條紋的圖樣。轉動儀器會改變哪一臂面向乙太風,並使條紋移動。每臂的光程約 ${M.MM.L} m:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>他們看到的不到那個值的二十分之一:完全沒有乙太風。愛因斯坦把這個結果當作定律,並以兩個<b>假設</b>建立了一套理論:</p>
      <ol>
        <li>物理定律在每個<b>慣性參考系</b>中都相同,也就是對每位以等速度運動的觀察者都相同。沒有任何實驗能分辨哪一個「真正」靜止。</li>
        <li>光在真空中的速率在每個慣性參考系中都相同,<i>c</i> = ${sci(M.C, 3)} m/s,與光源或觀察者的運動無關。</li>
      </ol>
      <p>第二個假設聽起來無害,但它的意思是:互相有相對運動的兩位觀察者,對同一道閃光量到的速率相同。因為速率是距離除以時間,所以他們對距離與時間的看法一定不同。本章其餘部分就是算出差了多少。</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "干涉儀轉動;條紋不移動",
  },
  {
    kicker: '1.2', title: "時間膨脹", sub: "運動的時鐘慢了 γ 倍",
    body: `
      <p class="lede">在光時鐘中,兩面鏡子相距 <i>L</i>。在時鐘本身的參考系中,一次滴答需要 Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>。這是<b>固有時間</b>:由兩個事件都在場的時鐘所量到的兩事件之間的時間。</p>
      <p>從地面看,時鐘以 <i>v</i> 運動;在半次滴答中,脈衝往上走,而時鐘移動了 <i>v</i>Δ<i>t</i>/2。依第二個假設,脈衝以 <i>c</i> 沿著直角三角形的斜邊前進:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ 稱為<b>勞侖茲因子</b>,靜止時為 1,當 <i>v</i> 趨近 <i>c</i> 時無限增大:</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>例題。</b>一艘船以 ${M.EX1.beta}<i>c</i> 航行,所以 γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}。當船上的時鐘走過 ${f(M.EX1.ship, 2)} 年時,地球上走過 ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} 年。</p>
      <p>這個效應是對稱的:每位觀察者都發現對方的時鐘走得慢。這並不矛盾,因為比較兩個分開的時鐘,需要一個規則來決定那裡的「同時」是什麼,而 1.5 節會說明,觀察者對此的看法正好不同。</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "運動的脈衝走較長的斜線",
  },
  {
    kicker: '1.3', title: "緲子:實測時間膨脹", sub: "活得太久的粒子",
    body: `
      <p class="lede">宇宙射線撞擊大氣層頂端,會產生<b>緲子</b>,它是電子較重的親戚。靜止的緲子以平均壽命 τ = ${f(M.MU.tau * 1e6, 3)} μs 衰變。</p>
      <p>在 ${f(M.MU.H / 1000, 0)} km 高處產生、速率為 ${M.MU.beta}<i>c</i> 的緲子,依地面的時鐘,需要</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>才能到達地面:${f(M.MU_LIVES, 1)} 個壽命。如果沒有時間膨脹,存活的比例會是 <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)},基本上一個也沒有。事實上有很多到達了地面。緲子自己的時鐘慢了 γ = ${f(M.MU_G, 1)} 倍,所以它只經歷了</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>約有五分之一存活。圖中有 ${M.MU.n} 個緲子開始下落。左側,每個緲子依地面的時鐘活一個自己的壽命;右側則長了 γ 倍。${M.MU.n} 個中有 ${M.MU_REACH} 個到達地面。</p>
      <p>弗里施與史密斯在 1963 年做了這個實驗,在華盛頓山頂與海平面計數緲子。下降後存活的遠多於緲子壽命所允許的,多出的倍數正是時間膨脹所預測的。粒子加速器每天都看到相同的現象:快速的不穩定粒子壽命長了 γ 倍。</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "緲子穿過 10 km 的空氣,有與沒有時間膨脹的比較",
  },
  {
    kicker: '1.4', title: "長度收縮", sub: "運動的物體沿運動方向變短",
    body: `
      <p class="lede">從緲子的角度看,它是靜止的,而地面以 ${M.MU.beta}<i>c</i> 衝向它。它活的是平常的 ${f(M.MU.tau * 1e6, 2)} μs。要讓它仍能到達地面,在它的參考系中大氣必須變薄:${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m,它用 ${us(M.MU_TP)} μs 走完。</p>
      <p>一般而言,<b>固有長度</b>為 <i>L</i><sub>0</sub> 的物體(也就是它在靜止的參考系中的長度),在它以 <i>v</i> 運動的參考系中長度較短:</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>只有沿運動方向的長度會收縮。垂直於運動方向的長度對兩位觀察者都一樣;否則兩人就能分辨誰在運動,這違反第一個假設。</p>
      <p><b>例題。</b>一艘靜止時長 ${M.LEN.L0} m 的船,以 ${M.EX4.beta}<i>c</i> 經過(γ = ${f(M.gamma(M.EX4.beta), 3)})。從地面量,它長 ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m。</p>
      <p>量運動物體的長度,就是在同一時刻標出它的兩端。圖中船速掃升到 ${M.LEN.bmax}<i>c</i> 再回來,它在地面尺上的長度隨 γ 縮短又恢復。</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "一艘 100 m 長的船,沿運動方向收縮",
  },
  {
    kicker: '1.5', title: "同時的相對性", sub: "「同時」取決於參考系",
    body: `
      <p class="lede">閃電打在運動中列車的兩端。站在正中間的地面觀察者看到兩道閃光同時到達,而且因為兩道光走了相同的距離、速率也相同,他斷定兩次雷擊是<b>同時</b>的。</p>
      <p>列車中央的乘客正朝向前方的閃光、遠離後方的閃光。她先遇到前方的閃光。在她的參考系中,她也位於兩次雷擊的正中間,而兩道光都以 <i>c</i> 前進,所以她同樣正確地斷定,前方先被擊中。</p>
      <p>兩人都對。在一個參考系中同時發生、但地點不同的兩個事件,在沿著連線方向運動的參考系中就不同時。位於前方(該參考系朝向的那一端)的事件先發生,早了</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>其中 Δ<i>x</i> 是兩個事件同時發生的參考系中,它們之間的距離。</p>
      <p><b>例題。</b>兩次雷擊在地面上相距 ${M.EX5.L} m,列車以 ${M.EX5.beta}<i>c</i> 運動(γ = ${f(M.EX5_G, 2)})。在列車的參考系中,前方的雷擊先發生,早了</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>這就化解了 1.2 節的疑問。每位觀察者說對方的時鐘走得慢,都靠「在同一時刻」讀兩個時鐘,而兩人對那是哪些時刻看法不同。</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "對地面是同時,對列車則不是",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "一個靜止的光時鐘:光脈衝在兩面鏡子之間來回反射。每來回一趟是一次滴答,固有時間為 2L/c。", facts: s => [["本次循環的滴答數", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["圖中的滴答", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "同一個時鐘以 0.6c 運動。從地面看,它的脈衝以相同的速率走較長的斜線,所以每次滴答要長 γ 倍的時間。", facts: s => [['γ', f(M.LC_G, 2)], ["圖中的滴答", `${f(M.LC_PM, 1)} s`], ["本次循環的滴答數", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "從地面看到的運動脈衝路徑。半次滴答是一個直角三角形:往上 L、水平 vΔt/2、斜邊 cΔt/2。", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "邁克生與莫立的干涉儀(1887 年),放在漂浮於水銀上的石板上,這樣就能在觀察條紋的同時平順地轉動。", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["每臂的光程", `約 ${M.MM.L} m`]] },
  wind: { text: "地球的軌道速度。如果光是在乙太中傳播,這就會是吹過儀器的乙太風。", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "儀器轉動時,乙太風應該造成的條紋位移(灰色),以及實際看到的(紅色):沒有位移。", facts: s => [["預期值,峰到峰", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "低於 0.02"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "如果時間不膨脹,每個緲子依地面的時鐘約只活 2.2 μs,只走約 660 m:幾乎沒有一個能到達地面。", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["一個壽命內走的距離", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "實測結果:每個緲子的時鐘慢了 γ ≈ 10 倍,所以在地面的參考系中它活得長十倍,約有五分之一到達地面。", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["預期到達", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "一艘靜止長度為 100 m 的船,由地面量得:沿運動方向縮短為 1/γ,垂直方向不變。", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "船的固有長度:它在靜止的參考系中的長度。其他任何觀察者量到的都比較短。", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "勞侖茲因子 γ = 1/√(1 − v²/c²)。在約 0.1c 以下,它與 1 相差不到百分之半,所以日常生活從不會顯現這些效應。", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "站在地面上、位於兩次雷擊地點正中間的觀察者。兩道閃光同時到達她,所以對她而言,兩次雷擊是同時的。", facts: () => [["閃光到達", `兩者都在 ${f(M.TR_MID, 2)} s 後(圖中)`]] },
  train: { text: "列車與在中央的乘客,以 0.6c 向右運動。後方的閃光還沒追上,她就先碰到前方的閃光。", facts: () => [["前方閃光在", `${f(M.TR_FRONT, 2)} s 後(圖中)`], ["後方閃光在", `${f(M.TR_BACK, 2)} s 後(圖中)`]] },
  flashes: { text: "每次雷擊的光,在每個參考系中都以 c 前進。對列車而言,前方的雷擊先發生。", facts: () => [["例題中的 Δt′", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
