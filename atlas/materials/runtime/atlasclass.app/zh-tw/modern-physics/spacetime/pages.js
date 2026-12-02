// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const us = x => (x * 1e6).toFixed(2);
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "第2章", title: "時空", sub: "事件、世界線與勞侖茲轉換",
    body: `
      <p class="lede">每一件事都有地點與時間:稱為<b>事件</b>。第 1 章發現,相對運動的觀察者對兩者的看法不同。這一章找出把一位觀察者的座標換成另一位的座標的精確規則,以及所有人都同意的那一個量。</p>
      <p>圖是一張<b>時空圖</b>:橫軸是位置 <i>x</i>,縱軸是時間,以 <i>ct</i> 來量,使兩者都以公里為單位,而光沿 45° 前進。紅點是一個事件。當第二個參考系加速到 ${M.EV.beta}<i>c</i> 時,它的座標軸(藍色)像剪刀合起來一樣朝光線傾斜,事件在其中得到新的座標。</p>
      <p>從這一張圖可以得出勞侖茲轉換、不變的時空間隔、速度相加卻永遠不超過 <i>c</i> 的方式、光的都卜勒位移,以及雙生子悖論的解答。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "兩個參考系中的同一事件",
  },
  {
    kicker: '2.1', title: "勞侖茲轉換", sub: "從一個參考系的座標到另一個的座標",
    body: `
      <p class="lede">參考系 S′ 以速度 <i>v</i> 沿著參考系 S 的 <i>x</i> 軸運動,兩者的原點在 <i>t</i> = <i>t</i>′ = 0 時重合。S 中位於 (<i>x</i>, <i>t</i>) 的事件,在 S′ 中位於</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>而 <i>y</i>′ = <i>y</i>,<i>z</i>′ = <i>z</i>。要換回去,把加撇號互換,並把 <i>v</i> 的正負號反過來。在低速時 γ ≈ 1,而 <i>vx</i>/<i>c</i><sup>2</sup> 很小,就剩下伽利略的 <i>x</i>′ = <i>x</i> − <i>vt</i>,<i>t</i>′ = <i>t</i>。</p>
      <p>時間膨脹、長度收縮與同時的相對性,全都從這兩行式子推出。項 <i>vx</i>/<i>c</i><sup>2</sup> 就是同時性:在同一個 <i>t</i> 但 <i>x</i> 不同的事件,會得到不同的 <i>t</i>′。</p>
      <p><b>例題。</b>在 S 中,一個事件發生在 <i>x</i> = ${M.EV.x} m,<i>t</i> = ${f(M.EV.t * 1e6, 2)} μs。S′ 以 ${M.EV.beta}<i>c</i> 運動,所以 γ = ${f(M.EV_G, 2)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>圖中,事件的 S 座標是平行於格線(灰色)讀出的;它的 S′ 座標則平行於傾斜的座標軸(藍色)讀出。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "事件在 S 與 S′ 中的座標",
  },
  {
    kicker: '2.2', title: "時空圖", sub: "世界線、光線與傾斜的座標軸",
    body: `
      <p class="lede">在時空圖上,物體描出一條<b>世界線</b>。靜止的物體是一條垂直線;等速運動的物體是一條自垂直線傾斜的直線;光是一條 45° 的線。因為沒有東西比光快,所以每條世界線都比 45° 陡。</p>
      <p>運動參考系的時間軸(<i>ct</i>′,即 <i>x</i>′ = 0 處)是它的原點的世界線:即直線 <i>x</i> = <i>vt</i>,偏離垂直線的角度,其正切為 β = <i>v</i>/<i>c</i>。它的空間軸(<i>x</i>′,即 <i>t</i>′ = 0 處)是直線 <i>ct</i> = β<i>x</i>,偏離水平線的角度相同。兩條軸都向光線靠攏,而光線在每個參考系中都保持 45°:這就是第二個假設,畫了出來。</p>
      <p>平行於 <i>x</i>′ 軸的線,是 S′ 的「現在」線。它們不是水平的,這就是同時的相對性的圖像:在一條水平線上的事件(在 S 中同時),在 S′ 中位於不同的「現在」線上。</p>
      <p>加撇座標軸的單位被拉長了:珠子標出 <i>ct</i>′ 與 <i>x</i>′ 為 0.5 與 1 km 處,位於 (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km,依此類推。頁面上的長度不能在兩個參考系之間直接比較,只有事件可以。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "運動參考系的座標軸向光線靠攏",
  },
  {
    kicker: '2.3', title: "時空間隔", sub: "每個參考系都同意的唯一間距",
    body: `
      <p class="lede">觀察者對兩個事件之間的 Δ<i>x</i> 與 Δ<i>t</i> 看法不同,但他們都同意<b>時空間隔</b>:</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(在三維中再加上 −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup>)。代入勞侖茲轉換,結果保持不變。</p>
      <p><b>例題。</b>對於原點與 2.1 節的事件:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>間隔把事件對分為三類:</p>
      <ul>
        <li><b>類時</b>(<i>s</i><sup>2</sup> &gt; 0):其中一個事件在另一個的光錐之內。物體可以同時經過兩者,所以所有參考系對它們的先後順序看法一致,在兩者之間攜帶的時鐘讀出固有時間 <i>s</i>/<i>c</i>:這裡是 ${us(M.TAU_EV)} μs,即在以 ${(M.REST_B).toFixed(3)}<i>c</i> 運動、兩事件發生在同一地點的參考系中。</li>
        <li><b>類光</b>(<i>s</i><sup>2</sup> = 0):只有光能把它們連起來。</li>
        <li><b>類空</b>(<i>s</i><sup>2</sup> &lt; 0):相距太遠,任何訊號都連不上。相距 ${M.SP.x} m 和 ${f(M.SP.t * 1e6, 2)} μs 的事件是類空的,因為光在那段時間只走 ${(M.C * M.SP.t).toFixed(0)} m。不同的參考系可能看到兩種先後順序,所以兩者都不可能是對方的原因。</li>
      </ul>
      <p>圖中,當參考系的速率從 ${f(M.INT.lo)}<i>c</i> 掃到 ${M.INT.hi}<i>c</i> 時,事件沿著它的雙曲線 (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup> 滑動,絕不離開。</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "每個參考系都把事件放在同一條雙曲線上",
  },
  {
    kicker: '2.4', title: "速度相加", sub: "沒有任何東西超過光速",
    body: `
      <p class="lede">火箭相對於地面以 <i>v</i> 運動,並向前發射一個相對於火箭速率為 <i>u</i>′ 的探測器。伽利略會直接相加:<i>u</i> = <i>u</i>′ + <i>v</i>。勞侖茲轉換給的則是</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>例題。</b><i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>而不是 1.2<i>c</i>。即使是 ${M.EX4.u}<i>c</i> 加 ${M.EX4.v}<i>c</i>,和也是 ${M.EX4_U.toFixed(4)}<i>c</i>。如果探測器是光脈衝,<i>u</i>′ = <i>c</i>,則</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>對任何 <i>v</i> 都成立:這又是第二個假設。在日常的速率下,分母非常接近 1,所以伽利略的加法到很多位小數都是對的。</p>
      <p>圖中,探測器(紅色)以相對於地面 ${M.ADD_U.toFixed(3)}<i>c</i> 的速率離開火箭,稍微落後於同時發射的光脈衝。依伽利略算出的 1.2<i>c</i> 探測器(灰色)會跑贏光。圖表畫出每個 <i>u</i>′ 的和:它彎下去,永遠不會越過 <i>c</i>。</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c 加 0.6c 等於 0.882c",
  },
  {
    kicker: '2.5', title: "相對論都卜勒效應", sub: "運動波源的光,頻率會發生位移",
    body: `
      <p class="lede">波源以速率 <i>v</i> 朝觀察者運動,在自己的參考系中發出頻率為 <i>f</i><sub>s</sub> 的光。兩個效應合在一起:每個波峰發出時都比前一個更靠近觀察者,使波峰擠在一起;而波源的時鐘慢了 γ 倍。合起來是:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>若波源遠離,就把 β 的正負號反過來。與聲音不同,結果只取決於相對速度:沒有一個介質可以讓人相對它靜止。</p>
      <p>圖中波源以 ${M.DOP.beta}<i>c</i> 運動。前方的頻率乘以 √(1.5/0.5) = ${M.DOP_UP.toFixed(2)}(<b>藍移</b>);後方則乘以 ${M.DOP_DN.toFixed(3)}(<b>紅移</b>)。</p>
      <p><b>例題。</b>氫的紅線是 ${M.HA.lam} nm。一個以 ${M.HA.beta.toFixed(3)}<i>c</i> 遠離的星系,看到它在</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(波長與 1/<i>f</i> 成正比,所以倍數要顛倒)。在低速時,位移接近 β:λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm。宇宙膨脹就是靠測量星系的紅移發現的。</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "波峰在運動波源的前方擠在一起",
  },
  {
    kicker: '2.6', title: "雙生子悖論", sub: "旅行者回家時比較年輕",
    body: `
      <p class="lede">一位雙胞胎留在地球。另一位以 ${M.TW.beta}<i>c</i>(γ = ${f(M.TW_G, 3)})飛向 ${M.TW.d} 光年外的一顆星,再直接飛回來。</p>
      <p>依地球的時鐘,這趟旅程需要 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} 年。旅行者的時鐘慢了 γ 倍,所以她只老了 ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} 年。在她的參考系中,距離收縮為單程 ${f(M.TW_LC)} ly,以 ${M.TW.beta}<i>c</i> 走完需要 ${f(M.TW_TRIP / 2)} 年:答案相同。</p>
      <p>悖論在於:飛行期間,每位雙胞胎都看到對方的時鐘走得慢。為什麼情況不對稱?因為旅行者掉了頭。留在地球的雙胞胎始終在同一個慣性參考系中;旅行者用了兩個,並在它們之間切換。圖顯示了這個效應。她去程的「現在」線,在折返時與地球的世界線相交於 ${f(M.TW_OUT)} 年;回程時,相交於 ${f(M.TW_IN)} 年。其間的 ${f(M.TW_IN - M.TW_OUT)} 年,就是她換參考系時跳過的地球年。</p>
      <p>在時空圖上,沿一條世界線的固有時間,以直線最長:兩個事件之間不加速的運動,使老化達到最大。繞著地球飛行的客機上的時鐘(哈菲爾與基廷,1971 年)與 GPS 衛星的時鐘,都證實了這個效應。</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "一位雙胞胎十年,另一位六年",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "光的世界線:x = ±ct。在每個參考系的圖上都是 45°,因為光速在所有參考系中都相同。", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "以 βc 運動的參考系 S′ 的座標軸。它的時間軸是它的原點的世界線;它的空間軸是它在 t′ = 0 時的「現在」線。兩條軸都朝光線傾斜,傾角的正切為 β。", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "一個事件,及它在每個參考系中的座標。", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["S 中的 x、t", `${M.EV.x} m,${us(M.EV.t)} μs`], ["S′ 的 β", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "原點事件的光錐。在它內部的事件(紅色底色),可以從原點以比光慢的方式到達;在外部的,則什麼都到不了。", facts: () => [] },
  hyper: { text: "所有 (ct)² − x² 等於這個事件的 s² 的點。不論用哪個參考系,事件的座標都落在這條線上。", facts: () => [['s', `${M.S.toFixed(0)} m`], ["固有時間 s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "事件與它在以 β 運動的參考系中的座標。它的 x 與 ct 隨參考系改變;它與原點之間的間隔則不變。", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "原點光錐之外的事件:Δx 大於 cΔt。不同參考系對這類事件的先後順序看法不同,所以兩者都不可能是對方的原因。", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km²(負值)`]] },
  rocket: { text: "一枚相對於地面以 0.6c 運動的火箭。", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "相對於火箭以 0.6c 向前發射的探測器。相對於地面,它的速率是 c 的 (0.6 + 0.6)/(1 + 0.36)。", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "如果速率直接相加,探測器會到達的位置:1.2c,在光的前方。沒有東西會這樣。", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "從火箭向前發射的光脈衝。它相對於火箭與地面,速率都是 c。", facts: () => [['u', 'c']] },
  addcurve: { text: "從以 0.6c 運動的火箭,以各個發射速率 u′ 發射時的地面速率 u:相對論的和(黑色)彎下去,在 u′ = c 時碰到 c;伽利略的直線(灰色)則越過它。", facts: () => [["在 u′ = 0.6c", `${M.ADD_U.toFixed(3)}c`], ["在 u′ = c", 'c']] },
  source: { text: "以 0.5c 運動的光源,以它自己(膨脹後)的時間等間隔地發出波峰。", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "每個波峰從離開時波源所在的位置以 c 向外擴散。前方擠在一起;後方則被拉開。", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "前方的觀察者看到較高的頻率(藍移),後方的看到較低的頻率(紅移)。", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "留在地球的雙胞胎:全程在同一個慣性參考系中,一條直的世界線。每顆灰色珠子是她時鐘上的一年。", facts: s => [["地球年", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `旅行的雙胞胎:以 ${M.TW.beta}c 出發,折返,以 ${M.TW.beta}c 回來。每顆藍色珠子是她時鐘上的一年,間隔為 γ = ${M.TW_G.toFixed(3)} 個地球年。`, facts: s => [["她的年數", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "旅行者在轉向前後的同時線。換參考系使它們甩動,跳過了其間的地球年。", facts: () => [["地球上的去程「現在」", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};
