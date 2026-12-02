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
    kicker: "2장", title: "시공간", sub: "사건, 세계선, 로런츠 변환",
    body: `
      <p class="lede">모든 일에는 장소와 시각이 있습니다. 이것이 <b>사건</b>입니다. 1장에서 서로 상대 운동하는 관측자들은 둘 다에 대해 의견이 다르다는 것을 알았습니다. 이 단원은 한 관측자의 좌표를 다른 관측자의 좌표로 바꾸는 정확한 규칙과, 모두가 동의하는 단 하나의 것을 찾아냅니다.</p>
      <p>그림은 <b>시공간 도표</b>입니다. 가로는 위치 <i>x</i>, 세로는 시간이며, <i>ct</i>로 재서 둘 다 킬로미터 단위가 되고 빛은 45°로 달립니다. 빨간 점이 하나의 사건입니다. 두 번째 좌표계가 ${M.EV.beta}<i>c</i>까지 빨라지면, 그 축(파란색)은 가위가 닫히듯 빛선 쪽으로 기울고, 사건은 그 좌표계에서 새 좌표를 얻습니다.</p>
      <p>이 한 장의 그림에서 로런츠 변환, 불변 간격, 속도가 <i>c</i>를 넘지 않고 더해지는 방식, 빛의 도플러 이동, 쌍둥이 역설의 해결이 모두 나옵니다.</p>
    `,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "두 좌표계에서 본 한 사건",
  },
  {
    kicker: '2.1', title: "로런츠 변환", sub: "한 좌표계의 좌표에서 다른 좌표계의 좌표로",
    body: `
      <p class="lede">좌표계 S′이 좌표계 S의 <i>x</i>축을 따라 속도 <i>v</i>로 움직이고, 두 원점이 <i>t</i> = <i>t</i>′ = 0에서 일치한다고 합시다. S에서 (<i>x</i>, <i>t</i>)에 있는 사건은 S′에서 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>그리고 <i>y</i>′ = <i>y</i>, <i>z</i>′ = <i>z</i>입니다. 반대로 바꾸려면 프라임을 서로 바꾸고 <i>v</i>의 부호를 바꿉니다. 낮은 속력에서는 γ ≈ 1이고 <i>vx</i>/<i>c</i><sup>2</sup>은 아주 작아서, 갈릴레이의 <i>x</i>′ = <i>x</i> − <i>vt</i>, <i>t</i>′ = <i>t</i>만 남습니다.</p>
      <p>시간 지연, 길이 수축, 동시성의 상대성은 모두 이 두 식에서 나옵니다. <i>vx</i>/<i>c</i><sup>2</sup> 항이 동시성입니다. <i>t</i>가 같고 <i>x</i>가 다른 사건들은 서로 다른 <i>t</i>′을 갖게 됩니다.</p>
      <p><b>예제.</b> S에서 한 사건이 <i>x</i> = ${M.EV.x} m, <i>t</i> = ${f(M.EV.t * 1e6, 2)} μs에 일어납니다. S′은 ${M.EV.beta}<i>c</i>로 움직이므로 γ = ${f(M.EV_G, 2)}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>그림에서 사건의 S 좌표는 격자(회색)와 나란하게 읽고, S′ 좌표는 기울어진 축(파란색)과 나란하게 읽습니다.</p>
    `,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "S와 S′에서 본 사건의 좌표",
  },
  {
    kicker: '2.2', title: "시공간 도표", sub: "세계선, 빛선, 기울어진 축",
    body: `
      <p class="lede">시공간 도표에서 물체는 <b>세계선</b>을 그립니다. 정지한 물체는 수직선이고, 일정한 속력으로 움직이는 물체는 수직에서 기울어진 직선이며, 빛은 45°의 선입니다. 빛보다 빠른 것은 없으므로 모든 세계선은 45°보다 가파릅니다.</p>
      <p>움직이는 좌표계의 시간 축(<i>x</i>′ = 0인 <i>ct</i>′)은 그 원점의 세계선, 곧 <i>x</i> = <i>vt</i>인 직선으로, 수직에서 탄젠트가 β = <i>v</i>/<i>c</i>인 각만큼 기울어져 있습니다. 공간 축(<i>t</i>′ = 0인 <i>x</i>′)은 <i>ct</i> = β<i>x</i>인 직선으로, 수평에서 같은 각만큼 기울어져 있습니다. 두 축은 빛선 쪽으로 좁혀 들고, 빛선은 모든 좌표계에서 45°로 유지됩니다. 두 번째 가정을 그림으로 그린 것입니다.</p>
      <p><i>x</i>′ 축과 나란한 직선은 S′의 “지금”을 나타내는 선입니다. 이 선들은 수평이 아니며, 이것이 동시성의 상대성을 그림으로 보여 줍니다. 한 수평선 위의 사건들(S에서 동시)은 S′에서 서로 다른 “지금” 선 위에 놓입니다.</p>
      <p>프라임 축의 눈금은 늘어나 있습니다. 구슬은 <i>ct</i>′와 <i>x</i>′의 0.5 km와 1 km를 표시하며, (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km 등에 놓입니다. 두 좌표계 사이에서 종이 위의 길이는 직접 비교할 수 없고, 사건만 비교할 수 있습니다.</p>
    `,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "움직이는 좌표계의 축이 빛선 쪽으로 좁혀 든다",
  },
  {
    kicker: '2.3', title: "시공간 간격", sub: "모든 좌표계가 동의하는 단 하나의 간격",
    body: `
      <p class="lede">관측자들은 두 사건 사이의 Δ<i>x</i>와 Δ<i>t</i>에 대해서는 의견이 다르지만, <b>시공간 간격</b>에는 모두 동의합니다.</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(3차원에서는 −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup>을 더합니다.) 로런츠 변환을 대입하면 값이 변하지 않습니다.</p>
      <p><b>예제.</b> 2.1절의 원점과 그 사건에 대해:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>간격은 사건 쌍을 세 종류로 나눕니다.</p>
      <ul>
        <li><b>시간꼴</b>(<i>s</i><sup>2</sup> &gt; 0): 한 사건이 다른 사건의 빛원뿔 안에 있습니다. 한 물체가 두 사건에 모두 있을 수 있으므로 모든 좌표계가 그 순서에 동의하며, 둘 사이를 오가는 시계는 고유 시간 <i>s</i>/<i>c</i>를 가리킵니다. 여기서는 두 사건이 한곳에서 일어나는 ${(M.REST_B).toFixed(3)}<i>c</i>로 움직이는 좌표계에서 ${us(M.TAU_EV)} μs입니다.</li>
        <li><b>빛꼴</b>(<i>s</i><sup>2</sup> = 0): 빛만이 둘을 이을 수 있습니다.</li>
        <li><b>공간꼴</b>(<i>s</i><sup>2</sup> &lt; 0): 어떤 신호로도 닿을 수 없을 만큼 멀리 떨어져 있습니다. ${M.SP.x} m, ${f(M.SP.t * 1e6, 2)} μs 떨어진 사건은 공간꼴입니다. 그 시간에 빛은 ${(M.C * M.SP.t).toFixed(0)} m밖에 가지 못하기 때문입니다. 좌표계에 따라 순서가 달리 보일 수 있으므로, 어느 쪽도 다른 쪽의 원인이 될 수 없습니다.</li>
      </ul>
      <p>그림에서 좌표계의 속력이 ${f(M.INT.lo)}<i>c</i>에서 ${M.INT.hi}<i>c</i>까지 변하는 동안, 사건은 쌍곡선 (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup>을 따라 미끄러지며 그 곡선을 벗어나지 않습니다.</p>
    `,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "모든 좌표계는 사건을 같은 쌍곡선 위에 놓는다",
  },
  {
    kicker: '2.4', title: "속도의 덧셈", sub: "어떤 것도 빛의 속력을 넘지 못한다",
    body: `
      <p class="lede">로켓이 지면에 대해 <i>v</i>로 움직이며, 로켓에 대해 <i>u</i>′의 속력으로 앞으로 탐사선을 쏩니다. 갈릴레이라면 <i>u</i> = <i>u</i>′ + <i>v</i>로 더했을 것입니다. 로런츠 변환은 대신 다음을 줍니다.</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>예제.</b> <i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>1.2<i>c</i>가 아닙니다. ${M.EX4.u}<i>c</i>와 ${M.EX4.v}<i>c</i>를 더해도 합은 ${M.EX4_U.toFixed(4)}<i>c</i>입니다. 탐사선이 빛 펄스라면 <i>u</i>′ = <i>c</i>이고,</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>어떤 <i>v</i>에 대해서도 같습니다. 다시 두 번째 가정입니다. 일상적인 속력에서는 분모가 1에 아주 가까워서, 갈릴레이의 합이 소수점 아래 여러 자리까지 맞습니다.</p>
      <p>그림에서 탐사선(빨간색)은 지면에 대해 ${M.ADD_U.toFixed(3)}<i>c</i>로 로켓을 떠나며, 함께 쏜 빛 펄스보다 조금 뒤에 있습니다. 갈릴레이의 1.2<i>c</i>(회색)로 날아가는 탐사선은 빛을 앞지를 것입니다. 그래프는 모든 <i>u</i>′에 대한 합을 보여 줍니다. 곡선은 휘어져 <i>c</i>를 넘지 않습니다.</p>
    `,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c에 0.6c를 더하면 0.882c",
  },
  {
    kicker: '2.5', title: "상대론적 도플러 효과", sub: "움직이는 광원의 빛은 진동수가 이동한다",
    body: `
      <p class="lede">광원이 관측자를 향해 속력 <i>v</i>로 움직이며, 자신의 좌표계에서 진동수 <i>f</i><sub>s</sub>인 빛을 냅니다. 두 효과가 합쳐집니다. 각 마루는 앞의 마루보다 관측자에게 더 가까운 곳에서 방출되어 마루들이 촘촘해지고, 광원의 시계는 γ만큼 느리게 갑니다. 이를 합치면:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>멀어지는 광원이라면 β의 부호를 바꿉니다. 소리와 달리 결과는 상대 속도에만 의존합니다. 정지해 있을 기준이 되는 매질이 없기 때문입니다.</p>
      <p>그림에서 광원은 ${M.DOP.beta}<i>c</i>로 움직입니다. 앞쪽에서는 진동수가 √(1.5/0.5) = ${M.DOP_UP.toFixed(2)}배(<b>청색 이동</b>)가 되고, 뒤쪽에서는 ${M.DOP_DN.toFixed(3)}배(<b>적색 이동</b>)가 됩니다.</p>
      <p><b>예제.</b> 수소의 붉은 선은 ${M.HA.lam} nm입니다. ${M.HA.beta.toFixed(3)}<i>c</i>로 멀어지는 은하에서는 이 선이 다음 파장으로 나타납니다.</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(파장은 1/<i>f</i>에 비례하므로 인자가 뒤집힙니다.) 낮은 속력에서는 이동량이 β에 가깝습니다. λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm입니다. 은하의 적색 이동을 측정하여 우주의 팽창이 발견되었습니다.</p>
    `,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "움직이는 광원 앞에서 마루가 촘촘해진다",
  },
  {
    kicker: '2.6', title: "쌍둥이 역설", sub: "여행자는 더 젊어져서 돌아온다",
    body: `
      <p class="lede">쌍둥이 중 한 명은 지구에 남습니다. 다른 한 명은 ${M.TW.d} 광년 떨어진 별까지 ${M.TW.beta}<i>c</i>(γ = ${f(M.TW_G, 3)})로 날아갔다가 곧장 돌아옵니다.</p>
      <p>지구의 시계로 여행은 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)}년 걸립니다. 여행자의 시계는 γ만큼 느리게 가므로 그녀는 ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)}년 늙습니다. 그녀의 좌표계에서는 거리가 편도 ${f(M.TW_LC)} ly로 수축하며, ${M.TW.beta}<i>c</i>로 가면 ${f(M.TW_TRIP / 2)}년 걸립니다. 같은 답입니다.</p>
      <p>역설은 이렇습니다. 비행하는 동안 각 쌍둥이는 상대의 시계가 느리게 간다고 봅니다. 그런데 왜 상황이 대칭적이지 않을까요? 여행자가 방향을 바꾸기 때문입니다. 지구의 쌍둥이는 하나의 관성계에 머물지만, 여행자는 두 개를 쓰며 그 사이를 바꿉니다. 도표가 이 효과를 보여 줍니다. 갈 때 그녀의 “지금” 선은 방향을 바꾸는 순간 지구의 세계선과 ${f(M.TW_OUT)}년에서 만나고, 돌아올 때는 ${f(M.TW_IN)}년에서 만납니다. 그 사이의 ${f(M.TW_IN - M.TW_OUT)}년은 좌표계를 바꾸면서 그녀가 건너뛰는 지구의 시간입니다.</p>
      <p>시공간 도표에서 세계선을 따라 잰 고유 시간은 직선일 때 가장 깁니다. 두 사건 사이에서 가속하지 않는 운동이 나이 듦을 최대로 만듭니다. 여객기에 실어 세계를 일주한 시계(하펠레와 키팅, 1971)와 GPS 위성의 시계가 이 효과를 확인해 줍니다.</p>
    `,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "한 쌍둥이는 십 년, 다른 쌍둥이는 육 년",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "빛의 세계선: x = ±ct. 빛의 속력이 모든 좌표계에서 같으므로, 어느 좌표계의 도표에서도 45°이다.", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "βc로 움직이는 좌표계 S′의 축. 시간 축은 그 원점의 세계선이고, 공간 축은 t′ = 0일 때의 “지금” 선이다. 둘 다 탄젠트가 β인 각만큼 빛선 쪽으로 기운다.", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "각 좌표계에서의 좌표를 가진 하나의 사건.", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["S에서의 x, t", `${M.EV.x} m, ${us(M.EV.t)} μs`], ["S′의 β", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "원점 사건의 빛원뿔. 그 안쪽의 사건(붉은 색조)에는 빛보다 느린 무언가로 원점에서 도달할 수 있고, 바깥쪽에는 어떤 것으로도 도달할 수 없다.", facts: () => [] },
  hyper: { text: "(ct)² − x²이 이 사건의 s²과 같은 모든 점. 어느 좌표계를 쓰든 사건의 좌표는 이 곡선 위에 있다.", facts: () => [['s', `${M.S.toFixed(0)} m`], ["고유 시간 s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "β로 움직이는 좌표계에서의 좌표로 그린 사건. x와 ct는 좌표계에 따라 변하지만, 원점으로부터의 간격은 변하지 않는다.", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "원점의 빛원뿔 바깥의 사건: Δx가 cΔt보다 크다. 좌표계마다 이런 사건들의 순서가 다르게 보이므로, 어느 쪽도 다른 쪽의 원인이 될 수 없다.", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km² (음수)`]] },
  rocket: { text: "지면에 대해 0.6c로 움직이는 로켓.", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "로켓에 대해 0.6c로 앞으로 쏜 탐사선. 지면에 대해서는 c의 (0.6 + 0.6)/(1 + 0.36)배로 움직인다.", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "속력이 그냥 더해진다면 탐사선이 있을 곳: 1.2c, 빛보다 앞. 이런 일은 없다.", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "로켓에서 앞으로 쏜 빛 펄스. 로켓에 대해서도 지면에 대해서도 c로 움직인다.", facts: () => [['u', 'c']] },
  addcurve: { text: "0.6c로 움직이는 로켓에서 각 발사 속력 u′에 대한 지면 속력 u: 상대론적 합(검정)은 휘어져 u′ = c에서 c에 이르고, 갈릴레이의 직선(회색)은 c를 넘는다.", facts: () => [["u′ = 0.6c일 때", `${M.ADD_U.toFixed(3)}c`], ["u′ = c일 때", 'c']] },
  source: { text: "0.5c로 움직이는 광원이 자신의 (지연된) 시간으로 같은 간격마다 마루를 방출한다.", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "각 마루는 떠날 때 광원이 있던 곳에서 c로 퍼져 나간다. 앞쪽에서는 촘촘해지고 뒤쪽에서는 벌어진다.", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "앞쪽의 관측자는 더 높은 진동수(청색 이동)를, 뒤쪽의 관측자는 더 낮은 진동수(적색 이동)를 본다.", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "지구에 있는 쌍둥이: 내내 하나의 관성계, 직선 세계선. 회색 구슬 하나가 그녀의 시계로 1년이다.", facts: s => [["지구의 해", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `여행하는 쌍둥이: ${M.TW.beta}c로 가서 방향을 바꾸고 ${M.TW.beta}c로 돌아온다. 파란 구슬 하나가 그녀의 시계로 1년이며, 지구의 시간으로는 γ = ${M.TW_G.toFixed(3)}년 간격이다.`, facts: s => [["그녀의 해", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "방향을 바꾸기 직전과 직후 여행자의 동시성 선. 좌표계를 바꾸면 이 선이 휙 돌아가면서 그 사이의 지구 시간을 건너뛴다.", facts: () => [["지구에서의 가는 길 “지금”", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};
