// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: "5장", title: "소리보다 빠르게", sub: "마하 원뿔",
    body: `
      <p class="lede">비행기가 교란하는 모든 공기는 음속 <i>a</i>로 압력파를 내보냅니다. 마하 1 미만에서는 이 파가 앞서 나가 앞쪽 공기에 알려 주고, 공기는 날개가 오기 전에 옆으로 비키기 시작합니다.</p>
      <p>마하 1을 넘으면 비행기는 자신의 파를 앞지릅니다. 파는 기수에서 뒤로 뻗는 원뿔, 곧 <b>마하 원뿔</b>에 쌓이고, 앞쪽 공기는 아무 신호도 받지 못합니다. 비행기가 <i>V t</i>만큼 나는 동안 파는 <i>a t</i>만큼 퍼지므로, 원뿔의 반각이 <b>마하각</b>입니다.</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>마하 2에서는 μ = ${f(M.machAngle(2) / M.DEG, 0)}°입니다. 1장에서는 <i>M</i>으로 흐름을 분류했고, 이 장은 공기가 움직이면서 밀도가 변하는 약 0.3 이상의 영역을 다룹니다.</p>
      <p class="hintline">파란 고리: 음파이며, 앞의 고리가 나간 지 반 초 뒤에 다음 고리가 나갑니다. 비행기는 마하 ${f(M.CONE.lo, 1)}에서 ${f(M.CONE.hi, 1)}까지 가속했다가 되돌아옵니다.</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "움직이는 음원에서 나오는 파",
  },
  {
    kicker: '5.1', title: "정체와 등엔트로피 관계식", sub: "공기가 얼마나 압축되는가",
    body: `
      <p class="lede">움직이는 공기를 매끄럽게 멈추면 운동 에너지가 열로 바뀝니다. 그때 도달하는 온도가 <b>정체 온도</b> <i>T</i><sub>0</sub>입니다.</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>열 손실도 마찰도 없으면(<b>등엔트로피</b> 과정) 압력과 밀도는 이 비의 거듭제곱으로 따라 나오며, 공기에서는 γ = 1.4입니다.</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p><i>M</i> = 0.3에서 밀도는 정체값의 ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% 이내이고, 그래서 이보다 느린 흐름은 비압축성으로 다룹니다. <i>M</i> = 1에서는 <i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}입니다.</p>
      <p>11 km 상공의 마하 2에서 공기는 ${f(NS.T, 0)} K이고, 기수에서 멈춘 공기는 ${f(NS.T0, 0)} K(${f(NS.T0 - 273.15, 0)} °C)입니다. 콩코드의 기수가 순항 중 뜨거워진 이유가 이 가열입니다.</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "마하수에 따른 정체값에 대한 정적값",
  },
  {
    kicker: '5.2', title: "수직 충격파", sub: "한 번에 초음속에서 아음속으로",
    body: `
      <p class="lede">초음속 공기는 신호도 없이 느려져야 할 때 한꺼번에 느려지는데, 분자 평균 자유 행로 몇 개 두께(해수면에서 1 마이크로미터 미만)의 <b>충격파</b> 안에서 일어납니다.</p>
      <p>질량, 운동량, 에너지는 <b>수직 충격파</b>(흐름에 수직)를 그대로 통과합니다. 이 세 가지 균형을 풀면 뒤쪽의 모든 값이 <i>M</i><sub>1</sub>만으로 정해집니다.</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>뒤쪽 흐름은 언제나 아음속입니다. 마지막 열이 그 대가입니다. 정체 압력이 줄어들고, 충격파는 <b>조파 항력</b>의 원인이 됩니다. 약한 충격파는 거의 잃지 않지만, 마하 3에서는 삼분의 이 넘게 사라집니다.</p>
      <p class="hintline">점은 공기보다 ${f(1 / N.k, 0)}배 느리게 그렸습니다. 마하 2에서 공기는 ${f(N.u1, 0)} m/s로 들어와 ${f(N.u2, 0)} m/s로 나가며, 점 간격은 ${f(N.s.r, 2)}배 좁아집니다.</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "마하 2의 수직 충격파",
  },
  {
    kicker: '5.3', title: "수축-확대 노즐", sub: "로켓이 초음속이 되는 방법",
    body: `
      <p class="lede">아음속 흐름에서는 <a href="/atlas/atlas/ko/physics/fluids/">유체</a>에서처럼 좁아지는 관이 공기를 빠르게 합니다. 초음속 흐름에서는 반대입니다. 공기가 너무 빨리 팽창하므로 넓어지는 관이 공기를 빠르게 합니다.</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>그래서 초음속이 되려면 공기가 가장 좁은 곳, 곧 <b>목</b> <i>A</i>*를 정확히 마하 1로 지난 뒤 넓어져야 합니다. 각 위치의 마하수는 그곳의 면적만으로 정해집니다.</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>면적비마다 답이 둘 있습니다. 하나는 아음속, 하나는 초음속입니다. 이 노즐은 출구에서 ${f(Z.exit, 1)} <i>A</i>*로 열립니다. ${Z.T0} K의 저장 탱크에서 나온 공기는 마하 ${f(Z.Me, 2)}, ${f(Z.ue, 0)} m/s로 나가고, ${f(Z.Te, 0)} K로 식으며, 압력은 탱크의 ${f(Z.pe * 100, 1)}%가 됩니다. 로켓 엔진과 초음속 풍동이 이렇게 작동합니다.</p>
      <p class="hintline">점은 400배 느리게 그렸습니다. 파랑: 아음속, 빨강: 초음속.</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "아음속으로 들어가 목에서 음속, 초음속으로 나간다",
  },
  {
    kicker: '5.4', title: "경사 충격파", sub: "초음속 흐름을 꺾는다",
    body: `
      <p class="lede">쐐기를 만난 초음속 흐름은 뒤로 기운 충격파를 지나며 쐐기각 θ만큼 꺾입니다. 충격파가 이루는 각이 <b>충격파각</b> β입니다. 충격파에 수직인 흐름 성분 <i>M</i><sub>1</sub> sin β만 수직 충격파를 지나고, 충격파를 따른 성분은 그대로 지나갑니다.</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>, θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>뒤쪽 흐름은 계속 초음속이고, 수직 충격파보다 손실이 훨씬 작습니다. 흐름이 빠를수록 충격파는 마하각에 가깝게 기웁니다. 흐름을 너무 많이 꺾으면(마하 1.6에서 ${f(14.65, 1)}° 넘게) 붙은 충격파가 성립하지 않고, 기수 앞에 떨어져 곡선의 <b>활 충격파</b>가 됩니다. 초음속 비행기의 기수가 뾰족하고 날개가 얇은 이유입니다.</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "10° 쐐기의 경사 충격파",
  },
];

export const PLATES = {
  cone: { text: `고리 하나하나는 음속으로 퍼지면서 지나가는 공기에 뒤로 실려 가는 압력파입니다. 마하 1 미만에서는 고리가 서로 안에 들어 있고, 마하 1을 넘으면 두 선, 곧 원뿔을 따라 겹치며, 그 바깥의 공기는 아직 아무 소리도 듣지 못했습니다.`,
    facts: s => { const Mn = M.coneM(s.c); return [["마하수", f(Mn, 2)], ["마하각 μ = asin(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "없음 (아음속)"], ["마하 2에서", '30°']]; } },
  isentropic: { text: `각 곡선은 정체값에 대한 정적값입니다. 움직이는 공기가 가진 값이, 매끄럽게 멈추었을 때 가질 값의 몇 분의 몇인지입니다. 온도가 가장 적게, 밀도가 더, 압력이 가장 많이 떨어집니다.`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `충격파는 도약입니다. 공기는 그려진 것보다 훨씬 얇은 층에서 압축되고, 가열되고, 느려집니다. 질량이 그대로 지나가므로 ρu는 양쪽이 같고, 점들은 밀도비만큼 촘촘해집니다.`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["정체 압력 유지", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `목이 음속이 되면, 면적만으로 모든 위치의 마하수가 정해집니다. 칠판에는 면적-마하수 관계의 두 가지 가지가 모두 그려져 있고, 노즐은 들어올 때는 아음속 가지를, 나갈 때는 초음속 가지를 따릅니다.`,
    facts: () => [['inlet', `3 A*, M ${f(Z.Mi, 3)}`], ['throat', "A*, M 1"], ['exit', `${f(Z.exit, 1)} A*, M ${f(Z.Me, 3)}`], ["출구 속도", `${f(Z.ue, 0)} m/s`], ["출구 온도", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `충격파의 상류에서 공기는 쐐기를 전혀 모르고, 충격파에서 단번에 θ만큼 꺾여 표면과 나란히 흐릅니다.`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["마하각", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
