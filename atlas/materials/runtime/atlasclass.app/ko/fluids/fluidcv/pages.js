// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: "5장", title: "검사체적", sub: "흐르는 유체에 대한 보존 법칙",
    body: `
      <p class="lede">뉴턴의 법칙은 <b>계</b>, 즉 고정된 물질 덩어리에 대해 쓰여 있습니다. 하지만 물은 가만히 있지 않습니다. 펌프, 노즐, 제트 엔진에는 유체가 계속 드나들고, 엔지니어가 알고 싶은 것은 장치에 작용하는 힘이나 필요한 동력입니다.</p>
      <p>그래서 <b>검사체적</b>을 그립니다. 장치를 포함하면서 공간에 고정된 영역입니다. 그 안의 물은 순간순간 바뀝니다. <b>레이놀즈 수송 정리</b>는 계에 대한 법칙을 검사체적에 대한 법칙으로 바꿔 줍니다. 유체가 나르는 임의의 양 <i>B</i>와 단위 질량당 값 <i>b</i> = <i>B</i>에 대해,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>계의 변화량은 상자 안에 저장된 양의 변화에, 표면을 통해 빠져나가는 순수한 양을 더한 것과 같습니다. 그림에서 계인 빨간 물은 처음에 상자를 정확히 채우고 있습니다. 잠시 뒤 그 일부는 오른쪽 면으로 빠져나갔고, 새 물이 왼쪽 면으로 들어왔습니다.</p>
      <p><i>B</i>를 질량, 운동량, 에너지로 놓으면 이 장의 세 방정식이 나옵니다.</p>`,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "계와 검사체적",
  },
  {
    kicker: '5.1', title: "질량 보존", sub: "들어오고, 머물고, 나가는 것",
    body: `
      <p class="lede"><i>B</i> = 질량이면 <i>dm</i><sub>sys</sub>/<i>dt</i> = 0이므로, 이 정리에 따라 검사체적 안의 질량은 표면을 가로지르는 양만큼만 변합니다.</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>4장의 노즐은 정상 상태의 경우였습니다. 저장되는 양이 없으니 들어오는 양 = 나가는 양입니다. 차오르는 탱크는 비정상 상태의 경우입니다. 검사체적은 탱크이고, 바닥 넓이 ${T.A} m²에 ${f(T.Qin * 1000, 0)} L/s가 들어오고 ${f(T.Qout * 1000, 0)} L/s가 나갑니다.</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>${T.T} s 동안 수위는 ${f(T.h0, 1)} m에서 ${f(M.tankH(1), 1)} m로 ${f(M.dhdt() * T.T, 2)} m 올라갑니다. 숫자를 서로 바꾸면 탱크는 비워지고, 두 값을 같게 하면 아무리 많이 흘러 지나가도 수위는 그대로입니다.</p>`,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "차오르는 탱크",
  },
  {
    kicker: '5.2', title: "운동량 방정식", sub: "운동량 유량의 변화로 구하는 힘",
    body: `
      <p class="lede"><i>B</i> = 운동량이면 뉴턴의 제2법칙은 이렇게 됩니다. 검사체적 안에 있는 것에 작용하는 힘은, 운동량이 나가는 비율에서 들어오는 비율을 뺀 값과 같습니다(저장된 양의 변화가 있다면 그것도 더하며, 정상 유동에서는 0입니다).</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>힘에는 표면에 작용하는 압력과, 표면이 잘라 내는 고체가 미는 힘이 포함됩니다. 이것은 벡터 방정식이므로 한 방향씩 풀어야 합니다.</p>
      <p>지름 ${f(J.D * 100, 0)} cm의 제트가 ${J.V} m/s로 흐르면 ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s의 질량을 나릅니다. 이 제트가 평평한 판에 수직으로 부딪혀 옆으로 퍼지면, 나갈 때 <i>x</i>방향 속도는 전혀 남지 않습니다. 자유 제트는 어디서나 대기압이므로 물에 작용하는 <i>x</i>방향 힘은 판이 주는 힘뿐입니다.</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>힘은 <i>V</i>²에 비례합니다. 그림의 제트가 6에서 12 m/s로 빨라지면 힘은 ${f(M.plateF(6), 0)}에서 ${f(M.plateF(12), 0)} N으로 커집니다.</p>`,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "평판에 부딪히는 제트",
  },
  {
    kicker: '5.3', title: "제트의 방향 바꾸기", sub: "베인과 날개",
    body: `
      <p class="lede">매끄러운 곡면 베인은 제트를 느리게 하지 않고 방향만 바꿉니다(마찰을 무시하면, 대기압에서의 베르누이 식이 속력을 유지해 줍니다). 바뀌는 것은 방향뿐이지만, 그러려면 힘이 필요합니다.</p>
      <p>제트는 <i>x</i>방향으로 들어와 각도 θ로 나갑니다. 각 방향의 운동량 방정식이 베인에 작용하는 힘을 줍니다.</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>제트를 정반대로 되돌리면(θ = 180°) 힘은 평판의 두 배가 됩니다. 운동량이 멈추는 데 그치지 않고 뒤집히기 때문입니다. 모든 터빈 날개와 펠턴 수차의 갈라진 버킷에 깔린 원리가 바로 이것입니다.</p>`,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "베인에 꺾이는 제트",
  },
  {
    kicker: '5.4', title: "움직이는 베인", sub: "제트에서 얻는 동력",
    body: `
      <p class="lede">제트에서 동력을 얻으려면 베인이 움직여야 합니다. 가만히 있는 물체에 작용하는 힘은 일을 하지 않기 때문입니다. 베인을 제트에서 멀어지는 속력 <i>U</i>의 수레에 싣고, 유동이 정상인 수레의 좌표계에서 생각합시다.</p>
      <p>수레에 대해 물은 <i>V</i> − <i>U</i>로 도달하고, 매초 베인에 닿는 물의 양도 ρ<i>A</i>(<i>V</i> − <i>U</i>)로 줄어듭니다. 따라서</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p><i>U</i> = 0이면 힘은 있지만 동력은 없고, <i>U</i> = <i>V</i>이면 제트가 베인을 따라잡지 못합니다. 그 사이에서 <i>dP</i>/<i>dU</i> = 0이 최적 속력 <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s를 줍니다. 이때 힘은 ${f(M.movF(M.MOV_U), 0)} N, 동력은 ${f(M.movP(M.MOV_U), 0)} W로, 제트가 가진 ${f(M.jetPower(), 0)} W의 ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}%입니다.</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s)", ylabel: "동력 (W)", label: "베인 속력에 따른 동력: 베인 하나는 제트 속력의 3분의 1에서, 버킷이 달린 수차는 2분의 1에서 최대가 된다", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "베인 하나"] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "수차"] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p><b>펠턴 수차</b>는 더 낫습니다. 버킷이 차례로 제트를 받으므로 제트 전체가 잡히고, ṁ = ρ<i>AV</i>가 됩니다. 최적 속력은 <i>V</i>/2이며, 이때 물은 정지한 채 버킷을 떠나고 ${f(M.jetPower(), 0)} W 전부를 얻습니다(마찰을 무시할 때).</p>`,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "수레 위의 베인",
  },
  {
    kicker: '5.5', title: "관과 노즐에 작용하는 힘", sub: "압력도 고려해야 한다",
    body: `
      <p class="lede">관 끝의 노즐은 물을 빠르게 하므로 물을 앞으로 밀어야 합니다. 노즐 안의 물을 둘러싸는 검사체적을 그리고 <i>x</i>방향 힘을 더해 봅시다. 입구 면의 압력 <i>p</i><sub>1</sub>, 노즐이 미는 힘 <i>F<sub>x</sub></i>, 출구의 대기압(게이지압 0)이 있습니다.</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>4장의 노즐(${f(N.D1 * 100, 0)}에서 ${f(N.D2 * 100, 0)} cm로, ${f(N.V1, 0)}에서 ${f(M.nozV2(), 0)} m/s로)에 대해, 자유 제트까지 베르누이 식을 쓰면 <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa입니다. 운동량 변화는 ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N이고 압력에 의한 힘은 <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N이므로,</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>부호가 뜻밖입니다. 노즐이 물을 <i>뒤로</i> 밉니다. 물 뒤쪽의 압력이 물을 가속하는 데 필요한 것보다 크기 때문입니다. 그 대신 물은 노즐을 하류 방향으로 ${f(M.nozBolts(), 0)} N의 힘으로 밀고, 플랜지 볼트가 그 힘을 인장으로 버텨야 합니다. 소방 호스가 튀는 것도 같은 이유입니다.</p>`,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "관에 볼트로 고정된 노즐",
  },
  {
    kicker: '5.6', title: "에너지 방정식", sub: "펌프와 수두 손실",
    body: `
      <p class="lede"><i>B</i> = 에너지이면, 입구 1과 출구 2 사이 정상 유동에 대한 열역학 제1법칙을 수두로 쓴 식은 베르누이 식에 새 항 두 개가 더해진 꼴입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i>는 펌프가 더하는 수두, <i>h<sub>T</sub></i>는 터빈이 가져가는 수두, <i>h<sub>L</sub></i>은 마찰로 열이 되어 잃는 수두입니다. <i>h<sub>L</sub></i>은 6장에서 계산합니다.</p>
      <p>마찰로 ${P.hL} m를 잃으면서 ${P.dz} m 떨어진 두 저수지 사이로 ${f(P.Q * 1000, 0)} L/s를 퍼 올립니다. 수면에서 수면까지 <i>p</i> = 0이고 <i>V</i> ≈ 0이므로,</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>이것이 물이 받는 동력입니다. 효율이 ${f(P.eta * 100, 0)}%이면 모터는 ${kW(M.pumpShaft(), 1)}을 공급해야 합니다. EGL은 이 수지를 보여 줍니다. 저수지에서는 평평하고, 펌프에서 <i>h<sub>p</sub></i>만큼 뛰어오르고, 이후 마찰이 ${P.hL} m를 가져가면서 아래로 기웁니다.</p>`,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "물을 위로 퍼 올리는 펌프",
  },
  {
    kicker: '5.7', title: "터빈", sub: "떨어지는 물에서 동력 얻기",
    body: `
      <p class="lede">터빈은 에너지 방정식을 반대로 적용합니다. 물이 수두를 내놓으면 터빈이 그것을 축 일로 바꿉니다.</p>
      <p>물이 저수지에서 댐 아래 강으로 ${TU.dz} m 떨어지고, 유량은 ${f(TU.Q, 0)} m³/s이며, 수압관에서 마찰로 ${TU.hL} m를 잃습니다. 수면에서 수면까지,</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["손실이 없다면: γQ Δz", kW(M.turbIdeal(), 0)], ["터빈으로: γQ h_T", kW(M.turbPower(), 0)], [`축으로 (η = ${TU.eta})`, kW(M.turbShaft(), 0)]])}
      <p>동력은 γ<i>Q</i>에 수두를 곱한 값이므로, 수력 발전소에는 아주 많은 물이나 아주 큰 높이가 필요합니다. 큰 강의 유입식 발전소나 낙차가 긴 산악 발전소가 그런 예입니다. 대형 발전소에서 90%를 넘는 터빈 효율은 모든 기계 중에서도 가장 높은 축에 속합니다.</p>`,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "댐 아래의 터빈",
  },
];

export const PLATES = {
  cv: { text: "검사체적: 공간에 고정된 상자. 물은 왼쪽 면으로 들어와 오른쪽 면으로 나간다. 내용물은 바뀌지만 상자는 바뀌지 않는다.", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["유입 = 유출", "정상 유동"]] },
  system: { text: "계: 어느 한순간 상자를 채우고 있던 물을, 움직여 가는 대로 따라간 것. 뉴턴의 법칙은 이것에 적용된다.", facts: s => [["빠져나감", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["아직 상자 안에", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "검사체적은 탱크 전체다. 안에 있는 질량은 ρ(Q_in − Q_out)의 비율로 늘어난다.", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "물이 탱크 표면을 지나는 두 곳. 수위에는 둘의 차이만 영향을 준다.", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s 유입`]] },
  jetp: { text: "자유 제트: 안쪽이 대기압이므로 x방향으로 압력의 힘이 작용하지 않는다. 운동량을 ṁV의 비율로 나른다.", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "판은 제트의 x방향 운동량을 멈춘다. 판이 받는 힘은 없애는 운동량 유량, 즉 ρAV²이다.", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["10 m/s일 때", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "베인으로 들어가고 나오는 제트: 속력은 같고 방향은 새롭다.", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "베인에 작용하는 힘: 제트 방향으로는 ṁV(1 − cos θ), 제트와 수직으로는 ṁV sin θ이며 제트가 온 쪽을 향한다.", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "고정된 노즐. 물은 수레에 대해 V − U로 수레를 따라잡고, 수레에 대해 V − U의 속력으로 베인에서 뒤로 빠져나간다.", facts: () => [['V', `${J.V} m/s`], ["V − U", `${f(J.V - M.MOV_U, 2)} m/s`], ["지면에서 본 이탈", `뒤로 ${f(J.V - 2 * M.MOV_U, 2)} m/s`]] },
  cart: { text: "베인은 물을 180° 꺾고 F = ρA(V − U)²(1 − cos θ)로 앞으로 밀린다. U = V/3일 때 동력 FU가 가장 크다.", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU", `${f(M.movP(M.MOV_U), 0)} W`], ["제트의 동력", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "검사체적은 노즐 속의 물을 담고 있다. 압력이 물을 입구로 밀어 넣고, 물은 출구로 더 빠르게 나간다.", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁)", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "물이 노즐을 하류 방향으로 민다. 볼트 여섯 개가 노즐을 붙잡고 있고, 볼트에는 인장이 작용한다.", facts: () => [["노즐에 작용하는 힘", `${f(M.nozBolts(), 1)} N`], ["볼트 하나당", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "두 표면 모두 대기압이고 거의 정지해 있으므로, 수두는 높이와 같다.", facts: () => [["Δz", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "임펠러가 회전하며 물을 바깥으로 던져 압력을 높인다: h_p m의 수두.", facts: () => [['h_p', `${M.pumpHead()} m`], ["물에", kW(M.pumpPower(), 2)], [`축 (η = ${P.eta})`, kW(M.pumpShaft(), 2)]] },
  pline: { text: "EGL: 아래 저수지에서는 평평하고, 펌프에서 h_p만큼 올라가며, 관을 따라 h_L만큼 내려가 위 저수지의 수면에 이른다.", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz", `${P.dz} m`]] },
  dam: { text: `저수지 수면과 방류 수면은 ${TU.dz} m 떨어져 있고, 둘 다 대기압이다.`, facts: () => [["Δz", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "물이 러너를 지나면서 러너가 돌고, 위의 발전기를 구동한다. 물은 h_T만큼 수두를 잃고 나간다.", facts: () => [['h_T', `${M.turbHead()} m`], ["터빈으로", kW(M.turbPower(), 0)], [`축으로 (η = ${TU.eta})`, kW(M.turbShaft(), 0)]] },
  tline: { text: "EGL은 수압관에서 h_L만큼 기울어 내려가고, 터빈에서 h_T만큼 떨어져 방류 수면에 이른다.", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};
