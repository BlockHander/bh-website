// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: "3장", title: "에너지와 열역학 제1법칙", sub: "열, 일, 닫힌계",
    body: `
      <p class="lede">에너지는 만들어지거나 사라지지 않고 위치와 형태만 바뀝니다. 계에서는 이것이 하나의 장부로 표현됩니다. 들어온 에너지에서 나간 에너지를 뺀 것이 계가 얻은 에너지입니다. 이것이 <b>열역학 제1법칙</b>입니다.</p>
      <p>실린더 속 공기 ${f(P.m, 3)} kg이 추가 달린 피스톤 아래에서 ${P.T1} K에서 ${P.T2} K로 가열되며, 피스톤이 압력을 ${P.P} kPa로 유지합니다. 열 ${f(M.Q12, 1)} kJ이 들어갑니다. 그중 ${f(M.DU12, 1)} kJ은 더 빨라진 분자로 남아 공기의 내부 에너지가 늘어납니다. 나머지 ${f(M.W12, 1)} kJ은 피스톤을 들어 올리는 일이 되어 다시 나갑니다. <i>P</i>–<i>V</i> 선도에서 이 일은 경로 아래의 넓이입니다.</p>
      <p>이 단원에서는 <b>닫힌계</b>(질량이 일정한 계)의 장부를 세웁니다. 에너지가 취하는 형태, 경계를 넘는 두 가지 방식, 경계 일을 계산하는 법, 그리고 온도 변화를 에너지 변화로 바꿔 주는 비열을 다룹니다.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "들어오는 열, 나가는 일, 저장되는 에너지",
  },
  {
    kicker: '3.1', title: "에너지의 형태", sub: "운동, 위치, 내부",
    body: `
      <p class="lede">계의 전체 에너지 <i>E</i>에는 눈에 보이는 부분, 즉 계 전체의 운동과 높이가 있고, 눈에 보이지 않는 부분, 즉 분자들의 에너지가 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p><b>내부 에너지</b> <i>U</i>는 모든 미시적 형태의 합입니다. 분자의 병진, 회전, 진동(현열 에너지), 상변화가 극복하는 분자 사이의 힘(잠열 에너지), 그리고 화학 결합과 핵 결합입니다. 단위 질량당으로는 <i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>입니다. (이 책에서 <i>V</i>는 운동 에너지 항에서는 속도, 다른 곳에서는 부피입니다. 문맥으로 구분합니다.)</p>
      <p><b>예제.</b> 물 ${f(M.FORM.m, 1)} kg에 일어나는 세 가지 변화를 비교해 봅시다.</p>
      <ul><li>${M.FORM.V} m/s로 빠르게 하기: KE = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ</li>
      <li>${M.FORM.z} m 들어 올리기: PE = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ</li>
      <li>${M.FORM.dT} K 데우기: Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ</li></ul>
      <p>경주용 자동차만큼 빠른 ${M.FORM.V} m/s로 움직여도 물이 지닌 에너지는 ${f(M.KE_dT, 1)} K 데울 때 더해지는 양과 같을 뿐입니다. 그래서 공학 해석에서는 노즐과 제트 엔진처럼 속력이 큰 경우를 빼고는 운동 에너지와 위치 에너지의 변화를 보통 무시합니다(4장).</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "세 가지 에너지의 양",
  },
  {
    kicker: '3.2', title: "열과 일", sub: "닫힌 경계를 넘는 에너지의 유일한 방식",
    body: `
      <p class="lede">닫힌계에서 에너지가 경계를 넘는 방식은 정확히 두 가지입니다. <b>열</b> <i>Q</i>는 온도 차 때문에 전달되는 에너지입니다. <b>일</b> <i>W</i>는 그 밖의 모든 전달입니다. 힘이 어떤 거리만큼 작용하는 것, 돌아가는 축, 전류가 그 예입니다.</p>
      <p>둘 다 <b>경계 현상</b>입니다. 경계를 넘는 동안에만 존재합니다. 계는 에너지를 지니고 있을 뿐, '열'이나 '일'을 지니지는 않습니다. 둘 다 <b>경로 함수</b>이기도 합니다. 넘어가는 양은 처음과 끝 상태만이 아니라 과정에 따라 달라지므로, 그 작은 양은 d<i>Q</i>, d<i>W</i>가 아니라 δ<i>Q</i>, δ<i>W</i>로 씁니다.</p>
      <p>여기서 쓰는 부호 규약은 대부분의 공학 교재와 같습니다. <i>Q</i>는 계로 <i>들어갈</i> 때 양수이고 <i>W</i>는 계가 <i>한</i> 일일 때 양수입니다. (물리 과목에서는 흔히 <i>W</i>를 계에 <i>한</i> 일로 잡지만, 물리는 같습니다.) 실제로는 전달마다 방향을 붙여 <i>Q</i><sub>in</sub>, <i>W</i><sub>out</sub>처럼 쓰고 양수로 두는 것이 가장 간단합니다.</p>
      <p>일의 흔한 형태로는 경계 일(다음 쪽), 토크 <i>T</i>로 <i>n</i>회전하는 축 일 <i>W</i><sub>sh</sub> = 2π<i>nT</i>, 그리고 전기 일 <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>가 있습니다. 탱크 안의 가열기는 계에 전기 일을 합니다. 가열기가 경계 바깥에 있을 때만 열로 칩니다.</p>
      <p><b>예제.</b> 공기가 든 단단한 탱크에 ${M.TANK.heater} kW 전기 가열기와 ${M.TANK.paddle * 1000} W로 구동되는 패들 휠이 있습니다. ${M.TANK.t}분 동안</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>한편 안쪽 공기가 방보다 더워지므로 벽을 통해 열 ${M.TANK.Qout} kJ이 새어 나갑니다. 벽은 움직이지 않으므로 경계 일은 없습니다.</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "경계를 넘는 열과 일",
  },
  {
    kicker: '3.3', title: "경계 일", sub: "과정 곡선 아래의 넓이",
    body: `
      <p class="lede">기체가 압력 <i>P</i>에 맞서 피스톤을 d<i>V</i>만큼 밀어내면 일 δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>를 합니다. 준평형 과정 전체에 대해서는</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>이며, 이는 <i>P</i>–<i>V</i> 선도에서 과정 곡선 아래의 넓이입니다. 팽창(기체가 한 일)에서는 양수이고 압축에서는 음수입니다. 같은 두 상태 사이라도 경로가 다르면 둘러싼 넓이가 다르며, 일이 경로 함수인 이유가 이것입니다.</p>
      <p>실제 팽창과 압축 중 많은 것이 <b>다변</b> 과정 <i>PV</i><sup><i>n</i></sup> = 상수를 따르며, 적분은 한 번만 계산해 두면 됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1은 일정한 온도의 이상 기체입니다(<i>PV</i> = <i>mRT</i>).</p>
      <p><b>예제.</b> ${M.BW.P1} kPa, ${f(M.BW.V1, 2)} m³의 기체가 ${f(M.BW.V2, 2)} m³로 팽창합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>시작도 같고 나중 부피도 같습니다. 경로가 평평할수록 일이 많습니다. (kPa·m³ = kJ.)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "세 경로, 세 넓이",
  },
  {
    kicker: '3.4', title: "닫힌계의 제1법칙", sub: "Q − W = ΔE",
    body: `
      <p class="lede">경계를 넘는 알짜 에너지는 계의 에너지 변화와 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>여기서 <i>Q</i>는 들어온 알짜 열이고 <i>W</i>는 나간 알짜 일입니다. 정지한 계에서는 ΔKE = ΔPE = 0이어서 법칙은 <i>Q</i> − <i>W</i> = Δ<i>U</i>가 됩니다. 사이클에서는 계가 출발한 곳으로 돌아오므로 Δ<i>E</i> = 0이고 <i>Q</i><sub>net</sub> = <i>W</i><sub>net</sub>입니다.</p>
      <p><b>예제 1.</b> 앞 쪽의 탱크: 일 ${M.W_ELEC} + ${M.W_SHAFT} kJ이 들어가고 열 ${M.TANK.Qout} kJ이 나가므로 Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ입니다.</p>
      <p><b>예제 2.</b> 실린더: 공기 ${f(P.m, 3)} kg이 일정한 ${P.P} kPa에서 ${P.T1} K → ${P.T2} K, <i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K), <i>R</i> = ${A.R}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>압력이 일정하면 Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>이며, 이는 <b>엔탈피</b> <i>H</i> = <i>U</i> + <i>PV</i>의 변화입니다. 따라서 열은 곧 <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ이고, 한 단계로 같은 답이 나옵니다.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "한 과정의 장부",
  },
  {
    kicker: '3.5', title: "비열", sub: "c_v, c_p, 그리고 이상 기체의 u와 h",
    body: `
      <p class="lede"><b>비열</b>은 1 kg의 온도를 1 K 올리는 데 필요한 에너지이며, 가열하는 방식에 따라 달라집니다. 부피가 일정하면 모든 에너지가 물질 안에 남으므로 <i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>입니다. 압력이 일정하면 물질이 팽창하며 일도 하므로 더 많이 필요하고 <i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>입니다.</p>
      <p><b>이상 기체</b>에서는 <i>u</i>와 <i>h</i>가 온도에만 의존하며</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(비열이 변할 때는 평균 온도에서의 값을 씁니다.) 300 K에서의 값은 kJ/(kg·K) 단위로 다음과 같습니다.</p>
      <table class="data"><tr><th>기체</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>같은 공기 ${f(P.m, 3)} kg을 ${P.T1} K에서 ${P.T2} K로 두 방식으로 데워 봅시다. 단단한 탱크에서는 <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ이 필요하고, 실린더에서는 <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ이 필요합니다. 그 차이 ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>가 경계 일입니다. <i>u</i>는 <i>T</i>에만 의존하므로 두 경우 모두 Δ<i>U</i>는 같습니다.</p>
      <p>단원자 기체인 헬륨은 에너지를 병진 운동으로만 저장하므로 <i>k</i>가 5/3입니다. 공기의 분자는 회전도 하므로 <i>k</i>가 1.4입니다.</p>
      <p><b>액체와 고체</b>는 거의 <b>비압축성</b>입니다. <i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>이고, Δ<i>u</i> = <i>c</i>Δ<i>T</i>, Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>입니다. 물의 <i>c</i>는 ${M.C_WATER} kJ/(kg·K)입니다.</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "정적 가열과 정압 가열의 비교",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `공기 ${f(P.m, 3)} kg: 닫힌계. 내부 에너지는 온도에만 의존합니다.`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `무게추가 얹힌 피스톤이 공기를 ${P.P} kPa로 유지합니다. 공기가 팽창하며 피스톤을 들어 올립니다: 나가는 일.`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "버너가 공기보다 뜨거우므로 열이 실린더 바닥을 통해 들어옵니다(되돌아갈 때는 차가우므로 반대로).", facts: s => [["지금까지의 Q", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "공기에 대한 제1법칙, 상태 1에서부터: 들어온 열 빼기 나간 일이 내부 에너지의 변화입니다.", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "일정한 압력: 평평한 경로. 공기가 팽창하며 따뜻해지면 상태가 오른쪽으로 미끄러집니다.", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "경로 아래의 넓이가 경계 일이며, 여기서는 P(V − V₁)입니다.", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `${M.FORM.V} m/s로 움직이는 물 킬로그램.`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "질량 전체의 운동 에너지와 위치 에너지는 가열이 일으키는 내부 에너지 변화에 비하면 작습니다.", facts: () => [["100 m/s에서의 KE", `${f(M.KE, 2)} kJ`], ["100 m 위에서의 PE", `${f(M.PE, 2)} kJ`], ["10 K에 대한 ΔU", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "공기가 든 단단한 탱크. 벽이 움직이지 않으므로 경계 일은 없지만, 축이나 전선으로는 여전히 일이 들어올 수 있습니다.", facts: () => [["10 min 동안의 ΔU", `${M.DU_TANK} kJ`]] },
  paddle: { text: "공기를 휘젓는 패들 휠: 들어오는 축 일이며, 마찰이 이를 내부 에너지로 바꿉니다.", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["10 min 동안", `${M.W_SHAFT} kJ`]] },
  heater: { text: "경계 안의 저항 가열기: 경계를 넘는 전류는 열이 아니라 전기 일입니다.", facts: () => [['power', `${M.TANK.heater} kW`], ["10 min 동안", `${M.W_ELEC} kJ`]] },
  works: { text: "두 화살표 모두 경계를 넘어 계로 들어오는 일입니다.", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "벽을 통해 더 차가운 방으로 빠져나가는 열.", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "열 분 동안 들어온 에너지 빼기 나간 에너지: 공기의 내부 에너지 변화.", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "같은 상태에서 같은 나중 부피까지 가는 세 팽창 과정: n = 0(평평), n = 1, n = 1.3(더 가파름). 각각 다른 압력에서 끝납니다.", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "진행 중인 경로와 지금까지의 넓이.", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["지금까지의 W_b", kJ(M.bwWork(p, M.bwU(s.c)))], ["전체 W_b", kJ(p.W)]]; } },
  rigid: { text: "단단한 탱크에서 데워지는 공기: 일이 없으므로 열이 모두 내부 에너지로 갑니다.", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "자유 피스톤 아래에서 데워지는 공기: 내부 에너지는 같은 만큼 오르고, 피스톤을 밀어 올리는 일이 더해집니다.", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "무게추가 압력을 일정하게 유지합니다.", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "둘 다 300 K에서 같은 온도까지 올리는 데 각각 필요한 열.", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "각각이 필요로 하는 열. 정압 막대는 한 일 mRΔT만큼 더 큽니다.", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
