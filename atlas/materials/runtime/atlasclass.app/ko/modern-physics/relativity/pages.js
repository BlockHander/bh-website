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
    kicker: "1장", title: "시간과 길이", sub: "움직이는 시계와 자는 어떻게 되는가",
    body: `
      <p class="lede">똑같이 만든 시계 두 개가 있습니다. 두 거울 사이에서 빛 펄스가 오가며, 왕복 한 번이 똑딱 한 번입니다. 하나는 가만히 서 있습니다. 다른 하나는 ${M.LC.beta}<i>c</i>로 옆을 지나갑니다. 지상에서 보면 움직이는 시계의 펄스는 똑딱마다 같은 속력으로 더 먼 거리를 가야 하므로, 움직이는 시계는 느리게 갑니다.</p>
      <p>그림에서 정지한 시계가 ${M.LC.run / M.LC.P}번 똑딱이는 동안 움직이는 시계는 ${M.LC.run / M.LC_PM}번 똑딱입니다. 시계에 이상이 있는 것이 아닙니다. 함께 움직이는 모든 시계, 승객의 심장 박동까지도 같은 비율 ${f(M.LC_G, 2)}만큼 느려집니다.</p>
      <p>이 단원은 두 가지 가정에서 출발하여 한때 불가능해 보였던 세 가지 결과로 이어집니다. 움직이는 시계는 느리게 가고, 움직이는 물체는 더 짧으며, 한 관측자에게 같은 시각인 두 사건이 다른 관측자에게는 다른 시각에 일어날 수 있다는 것입니다.</p>
    `,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "정지한 빛시계와 0.6c로 움직이는 빛시계",
  },
  {
    kicker: '1.1', title: "두 가지 가정", sub: "물리 법칙과 빛의 속력은 모두에게 같다",
    body: `
      <p class="lede">1905년 이전에는 빛이 소리가 공기 속에서 파동인 것처럼 눈에 보이지 않는 매질, 곧 <b>에테르</b> 속의 파동이라고 생각했습니다. 지구는 우주 공간을 약 30 km/s로 움직이므로, 바람 속의 소리처럼 빛도 방향에 따라 실험실을 가로지르는 속력이 더 빠르거나 느려야 합니다.</p>
      <p>1887년 마이컬슨과 몰리가 이를 시험했습니다. 그들의 간섭계는 빛줄기를 직각인 두 팔로 나눈 뒤 다시 합쳐 밝고 어두운 무늬를 만들었습니다. 장치를 돌리면 에테르 바람을 마주하는 팔이 바뀌어 무늬가 이동해야 합니다. 각 팔의 빛 경로가 약 ${M.MM.L} m일 때:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>실제로 본 것은 그 값의 이십분의 일도 되지 않았습니다. 에테르 바람은 전혀 없었던 것입니다. 아인슈타인은 이 결과를 법칙으로 받아들여 두 가지 <b>가정</b> 위에 이론을 세웠습니다.</p>
      <ol>
        <li>물리 법칙은 모든 <b>관성계</b>, 곧 등속으로 움직이는 모든 관측자에게 같습니다. 어느 쪽이 “진짜로” 정지해 있는지는 어떤 실험으로도 알 수 없습니다.</li>
        <li>진공에서 빛의 속력은 <i>c</i> = ${sci(M.C, 3)} m/s로 모든 관성계에서 같으며, 광원이나 관측자의 운동과 관계없습니다.</li>
      </ol>
      <p>두 번째는 별것 아닌 것처럼 들리지만, 서로에 대해 움직이는 두 관측자가 같은 빛의 섬광에 대해 같은 속력을 측정한다는 뜻입니다. 속력은 거리를 시간으로 나눈 것이므로, 두 관측자는 거리와 시간에 대해 의견이 달라야 합니다. 이 단원의 나머지는 얼마나 다른지를 계산합니다.</p>
    `,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "간섭계가 돌아도 무늬는 이동하지 않는다",
  },
  {
    kicker: '1.2', title: "시간 지연", sub: "움직이는 시계는 γ만큼 느리게 간다",
    body: `
      <p class="lede">빛시계에서 거울 사이의 거리를 <i>L</i>이라 합니다. 시계 자신의 좌표계에서 똑딱 한 번은 Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>입니다. 이것이 <b>고유 시간</b>, 곧 두 사건이 모두 일어나는 장소에 있는 시계가 잰 두 사건 사이의 시간입니다.</p>
      <p>지상에서 보면 시계는 <i>v</i>로 움직이고, 똑딱 절반 동안 펄스가 위로 가는 사이 시계는 <i>v</i>Δ<i>t</i>/2만큼 움직입니다. 펄스는 두 번째 가정에 따라 <i>c</i>의 속력으로 직각삼각형의 빗변을 달립니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p><b>로런츠 인자</b> γ는 정지해 있을 때 1이고, <i>v</i>가 <i>c</i>에 가까워지면 한없이 커집니다.</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>예제.</b> 우주선이 ${M.EX1.beta}<i>c</i>로 이동하므로 γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}입니다. 우주선의 시계로 ${f(M.EX1.ship, 2)}년이 지나는 동안 지구에서는 ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)}년이 지납니다.</p>
      <p>이 효과는 대칭적입니다. 각 관측자는 상대의 시계가 느리다고 봅니다. 이는 모순이 아닙니다. 떨어져 있는 두 시계를 비교하려면 그곳에서 “같은 시각”이 무엇인지에 대한 규칙이 필요한데, 1.5절에서 보듯 관측자들은 바로 그 점에서 의견이 다르기 때문입니다.</p>
    `,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "움직이는 펄스는 더 긴 빗변을 달린다",
  },
  {
    kicker: '1.3', title: "뮤온: 측정된 시간 지연", sub: "너무 오래 사는 입자",
    body: `
      <p class="lede">우주선이 대기 상층에 부딪히면 전자의 무거운 사촌인 <b>뮤온</b>이 만들어집니다. 정지한 뮤온은 평균 수명 τ = ${f(M.MU.tau * 1e6, 3)} μs로 붕괴합니다.</p>
      <p>${f(M.MU.H / 1000, 0)} km 상공에서 만들어져 ${M.MU.beta}<i>c</i>로 내려오는 뮤온이 지상의 시계로 걸리는 시간은</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>이며, 지상에 닿기까지 수명의 ${f(M.MU_LIVES, 1)}배입니다. 시간 지연이 없다면 살아남는 비율은 <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)}로, 사실상 하나도 없습니다. 그런데 실제로는 많이 도착합니다. 뮤온 자신의 시계는 γ = ${f(M.MU_G, 1)}만큼 느리게 가므로, 뮤온이 겪는 시간은</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>뿐입니다. 약 오분의 일이 살아남습니다. 그림에서는 뮤온 ${M.MU.n}개가 내려오기 시작합니다. 왼쪽에서는 각각 지상 시계로 자신의 수명만큼 살고, 오른쪽에서는 γ배만큼 더 오래 삽니다. ${M.MU.n}개 중 ${M.MU_REACH}개가 지상에 도달합니다.</p>
      <p>1963년 프리슈와 스미스는 워싱턴 산 정상과 해수면에서 뮤온을 세는 이 실험을 했습니다. 뮤온의 수명으로는 불가능할 만큼 많은 뮤온이 내려오는 동안 살아남았으며, 그 비율은 시간 지연이 예측한 값과 같았습니다. 입자 가속기에서도 매일 같은 일이 관측됩니다. 빠르게 움직이는 불안정한 입자는 γ배 더 오래 삽니다.</p>
    `,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "10 km의 공기를 통과하는 뮤온: 시간 지연이 없을 때와 있을 때",
  },
  {
    kicker: '1.4', title: "길이 수축", sub: "움직이는 물체는 운동 방향으로 더 짧다",
    body: `
      <p class="lede">뮤온의 관점에서는 뮤온이 정지해 있고 지면이 ${M.MU.beta}<i>c</i>로 달려옵니다. 뮤온은 평소와 같은 ${f(M.MU.tau * 1e6, 2)} μs를 삽니다. 그래도 지면에 닿으려면 뮤온의 좌표계에서는 대기가 더 얇아야 합니다. ${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m이며, 이를 ${us(M.MU_TP)} μs에 지나갑니다.</p>
      <p>일반적으로 <b>고유 길이</b> <i>L</i><sub>0</sub>, 곧 정지해 있는 좌표계에서의 길이를 가진 물체는, <i>v</i>로 움직이는 좌표계에서는 더 짧은 길이를 가집니다.</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>운동 방향의 길이만 수축합니다. 운동에 수직인 길이는 두 관측자에게 같습니다. 그렇지 않다면 누가 움직이는지 알 수 있게 되어 첫 번째 가정에 어긋납니다.</p>
      <p><b>예제.</b> 정지했을 때 길이가 ${M.LEN.L0} m인 우주선이 ${M.EX4.beta}<i>c</i>(γ = ${f(M.gamma(M.EX4.beta), 3)})로 지나갑니다. 지상에서 재면 길이는 ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m입니다.</p>
      <p>움직이는 물체의 길이를 잰다는 것은 양 끝을 같은 시각에 표시한다는 뜻입니다. 그림에서는 우주선의 속력이 ${M.LEN.bmax}<i>c</i>까지 올라갔다가 다시 내려오며, 지상의 자 위에서 우주선의 길이는 γ에 따라 줄었다가 회복됩니다.</p>
    `,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "운동 방향으로 수축한 100 m 우주선",
  },
  {
    kicker: '1.5', title: "동시성의 상대성", sub: "“같은 시각”은 좌표계에 따라 다르다",
    body: `
      <p class="lede">움직이는 기차의 양 끝에 번개가 칩니다. 한가운데에 서 있는 지상의 관측자는 두 섬광이 함께 도착하는 것을 봅니다. 각 섬광의 빛이 같은 거리를 같은 속력으로 왔으므로, 두 번개가 <b>동시</b>에 쳤다고 결론짓습니다.</p>
      <p>기차 한가운데에 있는 승객은 앞쪽 섬광을 향해 움직이고 뒤쪽 섬광에서는 멀어집니다. 그녀는 앞쪽 섬광을 먼저 만납니다. 그녀의 좌표계에서도 그녀는 두 번개의 한가운데에 있고 각 빛은 <i>c</i>로 움직이므로, 그녀 역시 똑같이 옳게 앞쪽이 먼저 맞았다고 결론짓습니다.</p>
      <p>두 사람 모두 옳습니다. 한 좌표계에서 동시인 서로 다른 장소의 두 사건은, 두 사건을 잇는 선을 따라 움직이는 좌표계에서는 동시가 아닙니다. 그 좌표계가 향해 가는 쪽인 앞쪽의 사건이 먼저이며, 그 차이는</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>입니다. 여기서 Δ<i>x</i>는 두 사건이 동시인 좌표계에서 잰 두 사건 사이의 거리입니다.</p>
      <p><b>예제.</b> 지상에서 두 번개의 간격은 ${M.EX5.L} m이고 기차는 ${M.EX5.beta}<i>c</i>(γ = ${f(M.EX5_G, 2)})로 움직입니다. 기차의 좌표계에서는 앞쪽 번개가 다음만큼 먼저입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>이것이 1.2절의 수수께끼를 풀어 줍니다. 상대의 시계가 느리다는 각 관측자의 주장은 두 시계를 “같은 시각”에 읽는다는 데 기대고 있는데, 두 관측자는 그 순간이 언제인지에 대해 의견이 다릅니다.</p>
    `,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "지상에서는 동시이고, 기차에서는 동시가 아니다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "정지한 빛시계: 두 거울 사이를 오가는 빛 펄스. 왕복 한 번이 똑딱 한 번이며, 고유 시간은 2L/c이다.", facts: s => [["이번 반복의 똑딱 수", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["그림의 똑딱", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "0.6c로 움직이는 같은 시계. 지상에서 보면 펄스가 같은 속력으로 더 긴 빗변을 달리므로, 똑딱 한 번이 γ배 더 걸린다.", facts: s => [['γ', f(M.LC_G, 2)], ["그림의 똑딱", `${f(M.LC_PM, 1)} s`], ["이번 반복의 똑딱 수", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "지상에서 본 움직이는 펄스의 경로. 똑딱 절반은 직각삼각형이다. 위로 L, 옆으로 vΔt/2, 빗변이 cΔt/2.", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "수은 위에 뜬 돌판 위의 마이컬슨–몰리 간섭계(1887). 무늬를 보면서 부드럽게 돌릴 수 있었다.", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["팔 하나의 빛 경로", `약 ${M.MM.L} m`]] },
  wind: { text: "지구의 공전 속도. 빛이 에테르를 통해 전달된다면, 이것은 장치를 가로지르는 에테르 바람이 된다.", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "장치를 돌릴 때 에테르 바람이 만들어 낼 무늬 이동(회색)과 실제로 관측된 것(빨간색): 없음.", facts: s => [["기대값, 봉우리에서 봉우리까지", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "0.02 미만"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "시간이 지연되지 않는다면, 뮤온은 지상 시계로 약 2.2 μs를 살고 약 660 m만 이동합니다. 지상에 닿는 뮤온은 거의 없을 것입니다.", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["수명 하나 동안의 이동 거리", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "실제 측정값: 각 뮤온의 시계는 γ ≈ 10만큼 느리게 가므로, 지상의 좌표계에서 뮤온은 열 배 더 오래 살고 약 오분의 일이 지상에 닿는다.", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["도착할 것으로 기대되는 수", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "정지 길이 100 m인 우주선을 지상에서 잰 모습: 운동 방향으로는 1/γ만큼 짧아지고, 수직 방향으로는 변하지 않는다.", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "우주선의 고유 길이: 우주선이 정지해 있는 좌표계에서의 길이. 다른 모든 관측자는 이보다 짧게 잰다.", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "로런츠 인자 γ = 1/√(1 − v²/c²). 약 0.1c보다 낮으면 1에서 퍼센트의 절반 이내이므로, 일상에서는 이런 효과가 보이지 않는다.", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "번개가 친 두 곳의 한가운데 지상에 서 있는 관측자. 두 섬광이 그녀에게 함께 도착하므로, 그녀에게는 두 번개가 동시였다.", facts: () => [["섬광 도착", `둘 다 ${f(M.TR_MID, 2)} s 뒤(그림)`]] },
  train: { text: "기차와 그 한가운데 있는 승객, 0.6c로 오른쪽으로 이동 중. 뒤쪽 섬광이 따라잡기 전에 그녀는 앞쪽 섬광과 만난다.", facts: () => [["앞쪽 섬광은 다음 뒤", `${f(M.TR_FRONT, 2)} s (그림)`], ["뒤쪽 섬광은 다음 뒤", `${f(M.TR_BACK, 2)} s (그림)`]] },
  flashes: { text: "각 번개에서 나온 빛은 모든 좌표계에서 c로 진행한다. 기차에게는 앞쪽 번개가 먼저였다.", facts: () => [["예제의 Δt′", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
