// Chapter 4, page by page: fluid in motion, described as a field, held together by conservation of mass, and
// traded between pressure, speed and height by Bernoulli. Text on the left page; on the right, the camera, the one
// lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const B = M.BERN, N = M.NOZ, J = M.JET, E = M.EGL;
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

export const PAGES = [
  {
    kicker: "4장", title: "유동장과 베르누이", sub: "움직이는 유체",
    body: `
      <p class="lede">움직이는 유체는 속도가 하나인 하나의 물체가 아닙니다. 유체의 모든 점이 저마다의 속도를 가지므로, 유체역학은 흐름을 <b>속도장</b>, 즉 모든 점과 모든 순간의 속도로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>그림은 벽을 향해 곧장 흘러와 옆으로 꺾이는 물입니다. <i>u</i> = <i>kx</i>, <i>v</i> = −<i>ky</i>이고 <i>k</i> = ${M.K} s⁻¹입니다. 원점에서는 속도가 0이며, 이를 <b>정체점</b>이라고 합니다. 시간에 따라 변하는 것이 없으므로 이 흐름은 <b>정상 유동</b>입니다.</p>
      <p><b>유선</b>은 모든 점에서 속도에 접하는 선입니다. 유선을 따라 d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>이고, 이를 적분하면</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>쌍곡선들의 족이 나옵니다. 정상 유동에서는 유선이 곧 입자가 따라가는 경로이기도 합니다. 파란 점들은 유선을 타고 들어와 벽 가까이에서 느려졌다가 옆으로 빠르게 빠져나갑니다.</p>`,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "벽을 향한 흐름",
  },
  {
    kicker: '4.1', title: "입자를 따라가기", sub: "라그랑주 관점과 오일러 관점",
    body: `
      <p class="lede">흐름을 관찰하는 방법은 두 가지입니다. 입자 하나를 따라가며 그에게 일어나는 일을 기록하는 방법(<b>라그랑주</b> 관점)과, 한 점에 서서 지나가는 것을 기록하는 방법(<b>오일러</b> 관점)입니다. 유체역학은 대부분 두 번째를 씁니다. 측정할 수 있는 것이 장이기 때문입니다.</p>
      <p>(2, 1)에 놓은 탐침은 영원히 같은 속도를 읽습니다. 흐름이 정상이기 때문입니다. 그런데도 (${M.P41.x0}, ${M.P41.y0})에서 놓은 입자는 ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s에서 느려졌다가 방향을 틀고 다시 빨라집니다. 속도가 다른 곳으로 <i>이동하기</i> 때문에 가속되는 것입니다. 입자의 가속도는 장의 <b>물질 도함수</b>입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>여기서는 국소항이 0이고 대류항은 0이 아닙니다.</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>탐침에서 |<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²입니다. 정상 유동이라고 해서 가속이 없는 흐름은 아닙니다.</p>`,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "입자 하나와 탐침",
  },
  {
    kicker: '4.2', title: "질량 보존", sub: "들어간 만큼 나온다",
    body: `
      <p class="lede">질량은 생기지도 사라지지도 않으므로, 관을 지나는 정상 유동에서는 매초 모든 단면을 지나는 질량이 같습니다. 밀도가 변하지 않는 액체라면 부피 유량도 같습니다.</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>여기서 <i>V</i>는 단면 전체의 평균 속도입니다. 물이 지름 ${f(N.D1 * 100, 0)} cm의 관을 통해 ${f(N.V1, 0)} m/s로 노즐에 들어갑니다.</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>지름이 절반이 되면 넓이는 4분의 1이 되므로 물은 네 배 빨라져야 합니다. 질량 유량 ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s는 모든 단면에서 같습니다.</p>
      <p>점들을 보세요. 두 점 사이의 물 조각은 부피가 같으므로, 좁은 쪽으로 들어가면서 늘어납니다. 호스를 엄지로 막으면 물이 멀리 뻗어 나가는 이유가 이것입니다.</p>`,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "노즐을 지나는 물",
  },
  {
    kicker: '4.3', title: "베르누이 방정식", sub: "압력, 속력, 높이의 맞바꿈",
    body: `
      <p class="lede">마찰이 없을 때 유선을 따라 움직이는 입자에 뉴턴의 제2법칙을 적용하면, 힘은 압력과 무게뿐입니다. 유선을 따라 적분하면, 정상 비압축성 유동에서</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>이 유선을 따라 성립합니다. γ로 나누면 각 항은 높이, 곧 <b>수두</b>가 됩니다. 압력 수두 <i>p</i>/γ, 속도 수두 <i>V</i>²/2<i>g</i>, 위치 수두 <i>z</i>입니다. 이들의 합인 전수두는 일정하게 유지됩니다.</p>
      <p>관은 ${B.z2} m 올라가면서 ${f(B.D1 * 100, 0)} cm에서 ${f(B.D2 * 100, 0)} cm로 좁아집니다. 1에서 <i>p</i> = ${kPa(B.p1, 0)}, <i>V</i> = ${B.V1} m/s이고, 연속 방정식에서 <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s이며, 베르누이 식은</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>이고 그 값은 ${kPa(M.bernP2(), 1)}입니다. 수두로 나타내면 다음과 같습니다.</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>압력이 ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa 떨어지는 가운데, ${f(M.GAMMA * B.z2 / 1000, 1)} kPa은 올라가는 데, ${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa은 빨라지는 데 쓰입니다. 베르누이 식은 가정이 맞는 만큼만 유효합니다. 정상, 비압축성, 비점성, 그리고 하나의 유선을 따라서라는 가정입니다.</p>`,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "올라가며 좁아지는 관",
  },
  {
    kicker: '4.4', title: "정압, 동압, 정체압", sub: "관으로 속력 재기",
    body: `
      <p class="lede">유선이 물체의 앞끝에 닿는 곳에서 유체는 멈춥니다. 같은 높이에서 상류의 한 점과 이 정체점 사이에 베르누이 식을 쓰면</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p><b>피토 정압관</b>은 둘을 모두 잽니다. 앞끝의 구멍 3은 흐름을 마주 보아 정체압을 받고, 옆면의 구멍 4는 흐름과 나란해서 정압을 받습니다. 둘의 차이가 속력을 줍니다.</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>공기가 ${M.PITOT.V} m/s(ρ = ${M.RHO_AIR} kg/m³)로 흐르면 ½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa이고, 이는 물 마노미터를 ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm 들어 올립니다. 눈금은 <i>V</i>²에 비례합니다. ${f(M.PITOT.V / 2, 1)} m/s에서는 높이가 4분의 1입니다. 모든 여객기는 대기 속도를 재기 위해 피토관을 갖추고 있습니다.</p>
      ${rows(['airspeed', '½ρV²', "물기둥"], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa`, `${f(M.manoH(v) * 1000, 1)} mm`]))}`,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "공기 흐름 속의 피토 정압관",
  },
  {
    kicker: '4.5', title: "자유 제트", sub: "토리첼리와 수축부",
    body: `
      <p class="lede">물이 탱크 수면보다 ${J.h} m 아래의 작은 구멍으로 나옵니다. 수면(정지, 대기압)에서 제트(대기압)까지 유선을 잡으면 압력이 사라지고 높이가 속력이 됩니다.</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>같은 높이에서 떨어뜨린 돌의 속력과 같습니다(토리첼리, 1643). 밖으로 나온 제트는 어디서나 대기압이므로 물방울은 각각 포물체가 됩니다. ${J.yh} m 높이에서 ${f(M.jetFlight(), 3)} s 동안 떨어지고 ${f(M.jetRange(), 2)} m 떨어진 곳에 닿습니다. 2√(<i>hy</i>)입니다.</p>
      <p>유량은 구멍의 넓이에 <i>V</i>를 곱한 값이 아닙니다. 날카로운 모서리의 구멍에서는 유선이 급하게 꺾일 수 없으므로, 제트는 구멍 바로 바깥에서 계속 좁아져 구멍 넓이의 약 ${f(J.Cc * 100, 0)}%인 <b>수축부(베나 콘트락타)</b>가 됩니다. <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s이고 <i>C<sub>c</sub></i> = ${J.Cc}이면</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div>`,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "탱크에서 나오는 제트",
  },
  {
    kicker: '4.6', title: "유량계", sub: "벤투리 유량계",
    body: `
      <p class="lede">관을 매끄럽게 목까지 조였다가 다시 넓힙니다. 물은 목에서 빨라지므로 압력이 떨어집니다. 이 압력 강하를 재면 연속 방정식과 베르누이 식으로 유량을 구할 수 있습니다(β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>).</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>이 유량계는 ${f(M.VEN.D1 * 100, 0)} cm에서 목 ${f(M.VEN.D2 * 100, 1)} cm로 좁아집니다(β = ${f(M.beta(), 1)}). 압력 강하가 ${kPa(M.VEN.dp, 0)}이면</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>가 목에서의 속력이므로 <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s입니다. 유량계 양쪽에 수은 U자관을 연결하면 압력 강하가 Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm로 나타납니다. 압력 강하는 <i>Q</i>²에 비례하므로 유량이 절반이면 압력 강하는 4분의 1을 가리킵니다.</p>
      <p>실제 유량계는 마찰을 무시한 탓에 값이 조금 높게 읽힙니다. 0.98 가까운 유량 계수로 보정합니다. 목 뒤의 매끄러운 확대관은 압력 대부분을 회복시키므로, 벤투리관은 단순한 오리피스 판보다 에너지를 훨씬 덜 낭비합니다.</p>`,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "수은 U자관이 달린 벤투리 유량계",
  },
  {
    kicker: '4.7', title: "에너지선과 수력 구배선", sub: "그림으로 그린 베르누이",
    body: `
      <p class="lede">관을 따라 전수두를 그리면 <b>에너지선</b>(EGL)이 됩니다. 속도 수두를 빼면 <b>수력 구배선</b>(HGL)이 됩니다. 관에 연결한 가는 관 속에서 물이 올라가는 높이입니다.</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>마찰이 없으면 EGL은 저수지 수면 ${E.H} m에서 평평합니다. 그 아래 ${f(E.H - E.z, 0)} m에 있는 노즐이 속력을 정합니다. <i>V</i><sub>jet</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s이므로 지름 ${f(E.D * 100, 0)} cm의 관에서 <i>V</i> = ${f(M.eglVpipe(), 2)} m/s이고</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>관을 따라 세운 가는 관들은 모두 이 선까지 찹니다. 노즐 출구에서는 압력이 대기압이므로 HGL은 제트 자체로 떨어집니다.</p>
      <p>관이 HGL 위로 솟은 곳에서는 안쪽 압력이 대기압보다 낮습니다. 충분히 높이 솟으면 증기압(20 °C에서 ${f(M.PV / 1000, 2)} kPa)에 이르러 물이 끓습니다. 이것이 <b>공동 현상</b>(캐비테이션)입니다. 여기서는 기준면 위 ${f(M.liftLimit(), 1)} m, 곧 HGL 위 ${f(M.liftLimit() - M.hglPipe(), 1)} m의 언덕이면 그렇게 됩니다. 6장에서는 마찰을 더하는데, 마찰은 두 선을 모두 아래로 기울입니다.</p>`,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "노즐로 물이 빠지는 저수지",
  },
];

export const PLATES = {
  flow: { text: "u = kx, v = −ky의 유선: 쌍곡선 xy = C. 유선이 몰려 있는 곳에서는 흐름이 빠르고, 정체점 근처에서는 유선이 퍼지며 흐름이 느려진다.", facts: () => [['k', `${M.K} s⁻¹`], ["(2, 1)에서의 속력", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["(0, 0)에서의 속력", "0(정체)"]] },
  vfield: { text: "장의 모든 점마다 화살표가 있다. 방향은 속도의 방향, 길이는 속력이다. 어느 한 입자가 아니라 장이 곧 서술이다.", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²)"]] },
  particle: { text: "입자의 속도(파랑)와 가속도(빨강). 흐름이 정상이므로 입자의 경로는 유선이다.", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "장 안의 고정된 한 점. 그곳을 지나가는 것은 입자마다 달라지지만 속도의 측정값은 변하지 않는다: ∂V/∂t = 0.", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s`], ['∂V/∂t', '0'], ["지나가는 것의 a", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "모든 단면을 초당 같은 부피가 지나므로 속력은 1/D²에 비례한다. 그림은 실물의 6배로 그렸다.", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "관은 3 m 올라가고(실제 비율) 지름은 절반이 된다(3배로 그림). 속력은 4배가 되고, 압력은 이 둘의 값을 치르며 떨어진다.", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "각 막대는 위치 수두(어두운 부분), 압력 수두(종이색), 속도 수두(파랑)를 쌓은 것이다. 막대는 서로 다르지만 윗부분은 하나의 빨간 선 위에 놓인다.", facts: () => [["1에서의 전수두", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["2에서의 전수두", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["2에서의 V²/2g", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "공기는 앞끝(빨강)에서 멈춘다. 그곳의 압력은 정압에 ½ρV²을 더한 값이다. 옆면 구멍은 정압으로 스쳐 지나가는 공기를 느낀다.", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa`], ["공기의 ρ", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "마노미터는 구멍 3과 4에 연결되어 있다. 정압 쪽의 물이 h만큼 더 높이 서며, γh = p₃ − p₄이다. 물기둥은 5배로 그렸다.", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄", `${f(M.dynP(V), 0)} Pa`], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ)", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "수면은 정지해 있고 대기압이다. 구멍 위 h인 전수두가 모두 구멍에서의 속력이 된다.", facts: () => [["수두 h", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["구멍 높이", `${J.yh} m`]] },
  jet: { text: "자유 제트: 안팎이 모두 대기압이므로 각 물방울에는 중력만 작용하고 제트는 포물선이 된다.", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["비행 시간", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61)", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "매끄럽게 목까지 좁아졌다가 천천히 다시 넓어진다. 목에서 흐름은 4배 빨라지고(β = 0.5), 그곳의 압력은 떨어진다.", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "물 아래의 수은(어두운 부분): 목 쪽 관의 수은이 더 높이 선다. 목의 압력이 더 낮기 때문이다. 높이는 3배로 그렸다.", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂", kPa(M.venDp(Q), 1)], ["수은의 Δh", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["수은의 비중", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `지름 ${f(E.D * 100, 0)} cm의 관이 지름 ${f(E.d * 100, 0)} cm의 노즐로 끝난다. 관에 연결한 가는 관은 피에조미터이며, 각각 그 지점 관의 압력 수두까지 찬다.`, facts: () => [["관 속의 V", `${f(M.eglVpipe(), 2)} m/s`], ["노즐에서의 V", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "EGL(빨강)은 전수두이고, HGL(파랑)은 그보다 V²/2g만큼 아래에 있다. 관에서 흐름이 빨라지는 곳은 둘 사이의 간격이 커진다.", facts: () => [['EGL', `${E.H} m`], ["관 속의 HGL", `${f(M.hglPipe(), 2)} m`], ["관 속의 압력 수두", `${f(M.hglPipe() - E.z, 2)} m`], ["이 위에서는 캐비테이션", `${f(M.liftLimit(), 1)} m`]] },
};
