// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "2장", title: "에어포일과 양력", sub: "날개 단면의 모양",
    body: `
      <p class="lede">날개를 앞에서 뒤로 자르면 그 단면이 <b>에어포일</b>입니다. 둥근 <b>앞전</b>, 뾰족한 <b>뒷전</b>, 그 사이에 조금 두껍고 조금 휜 모양이 있습니다.</p>
      <p><b>시위선</b>은 앞전과 뒷전을 잇는 선이고, 그 길이가 시위 <i>c</i>입니다. 윗면과 아랫면의 한가운데를 지나는 선이 <b>평균 캠버선</b>이고, 이 선이 시위선 위로 얼마나 휘었는지가 <b>캠버</b>입니다. <b>받음각</b> α는 상대풍에서 시위선까지 잰 각입니다.</p>
      <p>NACA(NASA의 전신)는 에어포일을 숫자로 분류했습니다. 4자리 계열에서 NACA ${M.NACA.name}의 뜻은 다음과 같습니다.</p>
      <table class="data">
        <tr><td>2</td><td>최대 캠버는 시위의 ${f(M.NACA.m * 100, 0)}%</td></tr>
        <tr><td>4</td><td>앞전에서 시위의 ${f(M.NACA.p * 100, 0)}% 위치</td></tr>
        <tr><td>12</td><td>최대 두께는 시위의 ${f(M.NACA.t * 100, 0)}%(여기서는 ${f(M.TMAX.x * 100, 0)}% 위치)</td></tr>
      </table>
      <p>대칭 단면(NACA 0012)은 캠버가 없어서 α = 0에서 양력이 생기지 않습니다. 캠버가 있으면 받음각이 0이어도 양력이 생깁니다. 박익 이론에 따르면 2412의 <b>영양력 받음각</b>은 α<sub>L0</sub> = ${f(d(M.AL0), 2)}°입니다.</p>
      <p class="hintline">이 단면은 ${6}°입니다. 클릭하면 수치를 볼 수 있습니다.</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "NACA 2412",
  },
  {
    kicker: '2.1', title: "표면의 압력", sub: "양력이 생기는 곳",
    body: `
      <p class="lede">공기가 날개를 미는 방법은 두 가지뿐입니다. 표면에 수직으로 미는 압력과 표면을 따라 미는 마찰입니다. 양력에서는 압력이 거의 전부입니다.</p>
      <p>압력은 <b>압력 계수</b>로 나타냅니다. 자유류 압력과의 차를 자유류 동압을 단위로 쓴 값입니다.</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(둘째 꼴은 저속 흐름에 대한 베르누이 식입니다.) 공기가 멈추는 곳에서 <i>C<sub>p</sub></i> = 1이고, 공기가 자유류보다 빠른 곳에서는 음수입니다. ${d(M.JOUK.alpha).toFixed(0)}°의 이 단면에서 공기는 앞전과 윗면을 따라 빠르게 흘러 <i>C<sub>p</sub></i>가 ${f(M.CP_MIN, 2)}까지 떨어집니다. 아랫면에서는 공기가 느려져 조금 위로 밉니다.</p>
      <p>양력은 대부분 윗면의 <b>흡입</b>입니다. 표면 둘레의 <i>C<sub>p</sub></i>를 모두 더하면 양력 계수는 ${f(M.liftFromPressure().cl, 3)}입니다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp (위쪽이 흡입)", label: "시위를 따른 압력 계수: 윗면 앞전 근처에 큰 흡입 최고점, 아랫면에는 작은 양의 압력", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">빨간 화살표는 바깥으로 당기고(흡입), 검은 화살표는 안으로 밉니다. 화살표 길이는 |<i>C<sub>p</sub></i>|입니다.</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "위는 흡입, 아래는 압력",
  },
  {
    kicker: '2.2', title: "공기를 꺾는다", sub: "내리흐름, 그리고 앞서 가는 윗면",
    body: `
      <p class="lede">빨간 타임라인을 보세요. 날개 훨씬 앞에서 함께 출발한 공기 덩어리의 줄입니다. 날개에서 이 줄이 갈라집니다. 윗면을 지나는 덩어리는 아랫면의 덩어리를 따라잡는 정도가 아니라 뒷전에 <b>먼저</b> 도착하고, 옛 이웃을 다시는 만나지 못합니다.</p>
      <p>그러니 윗면의 공기가 뒷전에서 아랫면의 공기와 다시 만나야 하므로 더 빨리 가야 한다는 흔한 설명은 틀렸습니다. 둘이 만나야 할 이유는 없습니다. 윗면에서 공기가 빠른 것은 단면이 흐름을 휘기 때문이고, 흐름을 휘게 하는 압력장이 곧 양력을 만드는 압력장입니다.</p>
      <p>날개 뒤에서 유선은 아래로 기웁니다. 날개가 공기에 아래 방향 운동량을 주었기 때문이고, 이것이 <b>내리흐름</b>입니다. 뉴턴의 제3법칙에 따라 공기가 날개를 위로 밉니다. 압력으로 보는 설명과 운동량으로 보는 설명은 같은 양력을 두 가지 방식으로 센 것입니다.</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "날개에서 갈라지는 타임라인",
  },
  {
    kicker: '2.3', title: "순환", sub: "쿠타-주코프스키 정리",
    body: `
      <p class="lede">흐름 속에서 원기둥을 돌리면 공기가 따라 돕니다. 한쪽 흐름은 빨라지고 반대쪽은 느려집니다. 이 압력 차가 원기둥을 옆으로 미는데, 이것이 회전하는 공을 휘게 하는 <b>마그누스 효과</b>입니다.</p>
      <p>소용돌이의 양이 <b>순환</b> Γ이며, 물체를 둘러싼 임의의 닫힌 곡선을 따라 속도를 선적분한 값입니다. <b>쿠타-주코프스키 정리</b>에 따르면, 이상 흐름 속의 <i>어떤</i> 2차원 물체든 단위 길이당 양력은 Γ만으로 정해집니다.</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>날개 단면이 양력을 내는 것은 둘레의 흐름에 순환이 있기 때문입니다. 실제 예로, 해수면에서 시위 ${M.KJ.c} m인 날개가 ${M.KJ.V} m/s로 <i>c<sub>l</sub></i> = ${M.KJ.cl}일 때 <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = 스팬 1 m당 ${f(M.KJ.L, 0)} N이고, 따라서 Γ = ${f(M.KJ.gamma, 0)} m²/s입니다.</p>
      <p>같은 이상 이론은 <b>항력이 전혀 없다</b>고 예측합니다(달랑베르의 역설). 항력에는 점성이 필요합니다. 3장을 보세요.</p>
      <p class="hintline">빨간 점 두 개는 원기둥에서 공기가 멈추는 곳입니다. 회전이 둘을 모두 아래로 끌어당깁니다.</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "흐름 속에서 회전하는 원기둥",
  },
  {
    kicker: '2.4', title: "쿠타 조건", sub: "날개가 순환을 정하는 방법",
    body: `
      <p class="lede">이상 흐름에서는 단면이 어떤 순환이든 가질 수 있습니다. 순환이 없으면(왼쪽) 아랫면을 따라 오던 공기가 뾰족한 뒷전을 휘감아 윗면의 정체점에 이릅니다. 그렇게 꺾이려면 속도가 무한대여야 하는데, 조금이라도 점성이 있는 실제 공기는 그렇게 하지 못합니다.</p>
      <p>대신 흐름은 뾰족한 뒷전을 두 표면에서 매끄럽게 떠나도록 자리 잡습니다. 이것이 <b>쿠타 조건</b>이고, Γ를 정합니다.</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>${d(M.JOUK.alpha).toFixed(0)}°의 이 단면에서는 <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}입니다. 날개가 움직이기 시작할 때는 잠깐 흐름이 뒷전을 휘감아 <b>출발 와류</b>를 떨어뜨리고, 이 와류는 하류로 흘러가며, 크기가 같고 방향이 반대인 순환이 날개에 묶여 남습니다.</p>
      <p class="hintline">왼쪽: Γ = 0, 양력 없음. 오른쪽: 쿠타 순환. 빨간 점: 정체점.</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "쿠타 조건이 없을 때와 있을 때",
  },
  {
    kicker: '2.5', title: "양력 곡선", sub: "받음각에 따른 양력 계수",
    body: `
      <p class="lede">단위 길이당 양력은 계수에 동압과 시위를 곱해서 씁니다.</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p><b>박익 이론</b>은 이 직선을 줍니다. 얇은 단면이면 모두 기울기가 라디안당 2π, 곧 도당 ${f(2 * Math.PI * M.DEG, 3)}이고, 절편은 캠버로 정해집니다. 2412에서는 α = 0일 때 <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)}이고 5°에서 ${f(M.clThin(5 * M.DEG), 3)}입니다.</p>
      <p>실제 단면은 이 직선을 따르다가, 큰 받음각에서 공기가 윗면을 더는 따라가지 못하고 떨어져 나가는데, 이것이 <b>실속</b>입니다. 양력은 더 오르지 않고 줄며 항력은 급격히 커집니다. 흔한 에어포일은 모양과 레이놀즈 수에 따라 대략 12°에서 18° 사이에서 <i>c<sub>l</sub></i> 1.2에서 1.8 근처로 실속합니다.</p>
      <p class="hintline">굵은 곡선은 예시입니다. 이론 직선은 ${d(M.LIFT.a1).toFixed(0)}°까지, 이어서 둥글어져 ${d(M.LIFT.aS).toFixed(0)}°에서 <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)}이고, 그 뒤는 실속입니다.</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "받음각에 따른 양력",
  },
  {
    kicker: '2.6', title: "모멘트와 압력 중심", sub: "양력이 작용하는 곳",
    body: `
      <p class="lede">압력은 단면을 비틀기도 합니다. 양력 화살표는 어디에 그려야 할까요? 모멘트를 함께 붙인다면 어디든 됩니다. 가장 간단한 선택은 모멘트가 α에 따라 변하지 않는 점으로, <b>공기역학 중심</b>입니다. 박익 이론에서는 <b>1/4 시위점</b>입니다.</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>2412에서 이론값은 ${f(M.CM4, 3)}입니다. 어떤 받음각에서도 작은 머리 숙임 비틀림이 있다는 뜻입니다. (대칭 단면에는 없습니다.)</p>
      <p>양력 하나만으로 올바른 모멘트가 되는 점, 곧 <b>압력 중심</b>은 움직입니다.</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>2°에서는 ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>, 8°에서는 ${f(M.xcp(8 * M.DEG), 3)}<i>c</i>에 있습니다. 양력이 커지면 앞으로 가고, 양력이 영으로 줄면 멀리 뒤로 갑니다. 설계자가 공기역학 중심을 쓰는 이유입니다.</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "c/4에서의 양력과 움직이는 압력 중심",
  },
];

export const PLATES = {
  naca: { text: `NACA 2412의 윤곽은 캠버선과, 그 위에 직각으로 얹은 표준 두께 분포로 만들어집니다. 박익 이론은 영양력 받음각과 모멘트를 구하는 데 캠버선만 있으면 됩니다.`,
    facts: () => [["최대 캠버", `c의 ${f(M.NACA.m * 100, 0)}%, c의 ${f(M.NACA.p * 100, 0)}% 위치`], ["최대 두께", `c의 ${f(M.TMAX.t * 100, 1)}%, c의 ${f(M.TMAX.x * 100, 0)}% 위치`], ["영양력 받음각 α_L0", `${f(d(M.AL0), 2)}°`], ["c/4에 대한 c_m", f(M.CM4, 3)]] },
  pressure: { text: `화살표 하나하나는 한 점에서 표면에 수직인 압력 계수입니다. 이를 바람에 수직인 방향으로 합하면 양력이 되고, 바람 방향으로는 이상 유동에서 정확히 상쇄되어 항력이 없습니다.`,
    facts: () => { const r = M.liftFromPressure(); return [["받음각", `${d(M.JOUK.alpha).toFixed(0)}°`], ["흡입 최고점 C_p", f(M.CP_MIN, 2)], ["압력으로 구한 c_l", f(r.cl, 4)], ["2Γ/(V∞c)로 구한 c_l", f(M.J.cl, 4)], ["압력으로 구한 c_d", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `빨간 덩어리는 수직 줄로 놓아 보냈습니다. 윗면에서는 앞서 가고 아랫면에서는 뒤처지며, 단면 뒤에서 유선은 아래로 기웁니다. 날개가 공기에 준 운동량을 실어 나르는 내리흐름입니다.`,
    facts: () => [["받음각", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["윗면과 아랫면의 덩어리는 다시 만나는가?", 'no']] },
  cylinder: { text: `회전이 공기를 끌고 돕니다. 위는 빠르고 아래는 느리므로 위쪽 압력이 낮습니다. 정체점은 원기둥을 따라 아래로 미끄러집니다. 양력은 ρVΓ이고, 바람과 90°를 이루며, 회전이 흐름과 같은 방향인 쪽을 향합니다.`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["정체점", `축 아래 ${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}°`], ["지름 기준 양력 계수", f(M.CYL_CL, 2)]] },
  kutta: { text: `왼쪽에서는 Γ = 0이고, 정체점이 뒷전 가까운 윗면에 있어서 아래에서 오는 흐름이 뾰족한 뒷전을 돌아 거기에 닿아야 합니다. 오른쪽에서는 순환이 그 점을 뒷전 자체로 옮겨 놓았습니다.`,
    facts: () => [["왼쪽: Γ", "0, 그래서 c_l = 0"], ["오른쪽: Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["오른쪽: c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `점선 이론 직선은 라디안당 2π로 끝없이 올라가지만, 실제 단면의 곡선은 둥글어지다가 흐름이 윗면에서 떨어지는 실속에서 떨어집니다.`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["박익 이론 c_l", f(M.clThin(a), 3)], ["예시 c_l", f(M.clModel(a), 3)], ['c_l,max', `${d(M.LIFT.aS).toFixed(0)}°에서 ${f(M.CL_MAX, 2)}`]]; } },
  moment: { text: `검은 화살표는 1/4 시위점에 놓은 양력이고, 일정한 머리 숙임 모멘트가 붙어 있습니다. 빨간 화살표는 같은 양력을 압력 중심에만 놓은 것으로, 그것만으로 같은 모멘트가 됩니다.`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};
