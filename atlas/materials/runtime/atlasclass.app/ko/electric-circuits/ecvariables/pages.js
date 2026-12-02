// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: "1장", title: "회로 변수와 소자", sub: "전하, 전류, 전압, 전력, 그리고 이것을 쓰는 부품",
    body: `
      <p class="lede">회로는 전하가 지나가는 닫힌 경로입니다. 전원은 전하를 밀어 돌리고, 다른 소자들은 전하가 가진 에너지를 사용합니다. 회로 해석은 모든 소자에서 두 가지 값을 구합니다. 소자에 걸리는 <b>전압</b>과 소자를 지나는 <b>전류</b>입니다.</p>
      <p>그림은 가장 작은 회로입니다. ${M.OPEN.V} V 전원과 ${M.OPEN.R} Ω 저항이 있습니다. 전원은 위쪽 단자를 아래쪽 단자보다 ${M.OPEN.V} V 높게 유지합니다. 저항에는 ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b>가 흐르고, 저항은 ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b>를 열로 바꿉니다.</p>
      <p>이 장은 이 과정 나머지 부분에서 쓸 언어를 마련합니다.</p>
      <ul class="rules">
        <li><b>전하와 전류</b>, 그리고 전류의 방향을 어느 쪽으로 세는지</li>
        <li><b>전압과 전력</b>, 그리고 소자가 전력을 흡수하는지 공급하는지를 알려 주는 부호 규약</li>
        <li><b>에너지</b>, 곧 전력의 적분</li>
        <li><b>이상적인 전원</b>, 독립 전원과 종속 전원</li>
        <li><b>저항</b>과 옴의 법칙</li>
        <li><b>전력 평형</b>: 어떤 회로에서든 전력의 합은 0입니다.</li>
      </ul>
      <p>이 과정은 전기공학이나 컴퓨터공학 학위의 첫 회로 수업(흔히 회로 해석 또는 전기회로 I이라고 부릅니다)이며, 보통 미적분과 미분방정식을 함께 듣습니다.</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "전원, 저항, 전류",
  },
  {
    kicker: '1.1', title: "전하와 전류", sub: "전류는 전하가 흐르는 비율입니다",
    body: `
      <p class="lede">전기 <b>전하</b> <i>q</i>의 단위는 쿨롬(C)입니다. 전자는 −<i>e</i>를 띠며, <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C(정확한 값)입니다.</p>
      <p><b>전류</b>는 한 점을 지나가는 전하의 비율이며, 단위는 암페어(A)입니다. 1 A = 1 C/s입니다.</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>한 암페어는 초당 1/<i>e</i> ≈ ${sci(M.PER_AMP)}개의 전자입니다. 왼쪽 도선에는 ${M.WIRE_I} A가 흐르므로, 빨간 단면을 매초 약 ${sci(M.WIRE_N)}개의 전자가 지나갑니다.</p>
      <p>금속에서 움직이는 전하는 전자이며, 전자는 −에서 +로 이동합니다. 그러나 관례상 전류는 <b>양</b>전하의 흐름으로 세며, 방향은 그 반대입니다. 이 과정에서 <i>i</i>라고 적힌 모든 화살표는 <b>기준 방향</b>입니다. 실제 전류가 반대로 흐르면 <i>i</i>는 음수가 됩니다.</p>
      <p>그래프에서 ${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC입니다. 기울기가 전류이며 ${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA입니다. <i>t</i> = ${M.T1} s에서 <i>q</i> = ${f(M.q1(M.T1))} mC, <i>i</i> = ${f(M.i1(M.T1))} mA입니다. 전하는 계속 늘어나지만 점점 더 천천히 늘어납니다.</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "도선을 지난 전하와 그 비율",
  },
  {
    kicker: '1.2', title: "전압과 전력", sub: "수동 부호 규약",
    body: `
      <p class="lede"><b>전압</b>은 두 점 사이에서 단위 전하가 얻거나 잃는 에너지이며, 단위는 볼트(V)입니다. 1 V = 1 J/C입니다. 전압은 항상 소자의 <i>양단</i>, 곧 + 단자에서 − 단자까지로 측정합니다.</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p><b>전력</b>은 에너지가 쓰이는 비율이며, 단위는 와트(W)입니다. 1 W = 1 J/s = 1 V·A입니다. <i>vi</i>가 흡수한 전력인지 공급한 전력인지는 기준 화살표와 + 기호를 어떻게 놓았느냐에 따라 달라지므로, 이 과정에서는 규칙을 하나 정해 둡니다.</p>
      <p><b>수동 부호 규약.</b> 기준 전류가 소자의 + 단자로 들어가면 <i>p</i> = <i>vi</i>는 소자가 <b>흡수하는</b> 전력입니다. − 단자로 들어가면 <i>p</i> = −<i>vi</i>를 씁니다.</p>
      <ul class="rules">
        <li>소자 A: 전류가 +로 들어가므로 <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>입니다. 양수이므로 저항이나 충전 중인 배터리처럼 전력을 흡수합니다.</li>
        <li>소자 B: 전류가 +에서 나오므로 <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>입니다. 흡수한 전력이 음수라는 것은 전력을 <b>공급한다</b>는 뜻이며, B는 전원으로 작용합니다.</li>
      </ul>
      <p>같은 소자가 두 가지를 다 할 수 있습니다. 휴대폰 배터리는 충전할 때는 전력을 흡수하고, 휴대폰이 작동할 때는 전력을 공급합니다. 바뀌는 것은 전류의 방향뿐입니다.</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "흡수와 공급",
  },
  {
    kicker: '1.3', title: "에너지", sub: "전력 곡선 아래의 넓이",
    body: `
      <p class="lede">전력은 에너지의 비율이고, 에너지는 시간에 따라 쌓인 전력입니다.</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>왼쪽은 히터(가상)가 쓰는 전력입니다. 첫 시간에는 ${M.HI3} kW, 둘째 시간에는 ${M.LO3} kW입니다. <i>p</i> 아래의 빨간 넓이가 사용한 에너지입니다. 오른쪽에서는 <i>w</i>(<i>t</i>)가 기울기 <i>p</i>로 올라갑니다.</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>전력 회사는 <b>킬로와트시</b>로 요금을 매깁니다. 1 kWh = (1000 J/s)(3600 s) = 3.6 MJ이므로 히터는 ${g(M.MJ3, 1)} MJ을 썼습니다. 가격이 kWh당 $${M.PRICE3.toFixed(2)}(가상)라면 요금은 $${(M.W3 * M.PRICE3).toFixed(2)}입니다.</p>
      <p>전력이 매끄럽게 변할 때는 적분합니다. <i>v</i> = ${M.V3B} V이고 <i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A인 소자는 ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W를 흡수하며, 모든 시간에 걸쳐</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "전력, 그리고 그것이 쌓여 이루는 에너지",
  },
  {
    kicker: '1.4', title: "이상적인 전원", sub: "독립 전원과 종속 전원",
    body: `
      <p class="lede"><b>이상적인 전압원</b>은 흐르는 전류와 관계없이 단자 사이에 정해진 전압을 유지합니다. <b>이상적인 전류원</b>은 필요한 전압이 얼마든 정해진 전류를 흘려 보냅니다.</p>
      <p>그래프에서 각각은 <i>i</i>–<i>v</i> 평면 위의 직선입니다. ${M.VS4} V 전원(빨간색)은 수평이며, 어떤 <i>i</i>에서도 <i>v</i> = ${M.VS4} V입니다. ${M.IS4} A 전원(파란색)은 수직입니다. 부하 저항 <i>R</i>을 연결하면 회로는 전원의 직선이 부하 직선 <i>v</i> = <i>Ri</i>와 만나는 곳에 놓입니다. <i>R</i>이 바뀌면 전압원의 점은 자기 직선을 따라 미끄러지고(부하가 전류를 정합니다), 전류원의 점은 자기 직선을 따라 위아래로 미끄러집니다(부하가 전압을 정합니다).</p>
      <p>마름모로 그리는 <b>종속</b>(제어) 전원은 회로의 다른 곳에 있는 전압 <i>v<sub>x</sub></i>나 전류 <i>i<sub>x</sub></i>에 의해 정해집니다. 네 종류가 있습니다.</p>
      <ul class="rules">
        <li>전압 제어 전압원: <i>v</i> = <i>μv<sub>x</sub></i> (<i>μ</i>의 단위는 V/V)</li>
        <li>전류 제어 전압원: <i>v</i> = <i>ri<sub>x</sub></i> (<i>r</i>의 단위는 Ω)</li>
        <li>전압 제어 전류원: <i>i</i> = <i>gv<sub>x</sub></i> (<i>g</i>의 단위는 지멘스, S = A/V)</li>
        <li>전류 제어 전류원: <i>i</i> = <i>βi<sub>x</sub></i> (<i>β</i>의 단위는 A/A)</li>
      </ul>
      <p>종속 전원은 트랜지스터와 증폭기를 모형화합니다. 예를 들어 바이폴라 트랜지스터는 <i>β</i>가 ${M.DEP4.beta}에서 수백 정도인 전류 제어 전류원과 매우 비슷하게 동작합니다.</p>
      <p>다음 두 연결은 절대 허용되지 않습니다. 값이 다른 이상적인 전압원을 병렬로 연결하는 것과, 값이 다른 이상적인 전류원을 직렬로 연결하는 것입니다. 둘 다 스스로 모순이 됩니다.</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "전원 기호와 그 직선",
  },
  {
    kicker: '1.5', title: "저항과 옴의 법칙", sub: "v = iR",
    body: `
      <p class="lede"><b>저항</b>은 전류를 방해합니다. 이상적인(선형) 저항에서는 <b>옴의 법칙</b>에 따라 전압이 전류에 비례합니다.</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i>의 단위는 옴(Ω = V/A)이고, <b>컨덕턴스</b> <i>G</i>의 단위는 지멘스(S)입니다. 그래프에서 각 저항은 원점을 지나고 기울기가 <i>G</i>인 직선입니다. ${M.RS5[0]} Ω 직선이 가장 가파르고 ${M.RS5[2]} Ω 직선이 가장 완만합니다. 전압이 반대가 되면 전류도 반대가 됩니다.</p>
      <p>자주 나오는 두 극한이 있습니다. <b>단락 회로</b>(<i>R</i> = 0이므로 어떤 전류에서도 <i>v</i> = 0)와 <b>개방 회로</b>(<i>R</i> = ∞이므로 어떤 전압에서도 <i>i</i> = 0)입니다.</p>
      <p>도선의 저항은 길이 <i>L</i>에 따라 커지고 단면적 <i>A</i>에 따라 작아집니다. <i>R</i> = <i>ρL</i>/<i>A</i>입니다. 20 °C에서 구리의 비저항은 ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m이므로, 지름 ${M.WIRE5.d * 1e3}.0 mm인 도선 ${M.WIRE5.L} m의 저항은</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>입니다. 저항이 흡수하는 전력은 <i>p</i> = <i>vi</i>에서 나옵니다.</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>이 값은 절대 음수가 되지 않습니다. 저항은 전력을 흡수해서 열로 바꿀 수만 있습니다.</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "세 저항의 i–v 직선",
  },
  {
    kicker: '1.6', title: "전력 평형", sub: "회로에서 전력의 합은 0",
    body: `
      <p class="lede">에너지는 보존되므로, 회로에서 공급된 전력은 언제나 흡수된 전력과 같습니다. 수동 부호 규약을 쓰면 이것은 하나의 식이 됩니다.</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>그림에는 ${M.BAL.V} V 전원과 ${M.BAL.R1} Ω, ${M.BAL.R2} Ω 저항이 있습니다. 두 저항은 같은 두 <b>마디</b>, 곧 위쪽 도선과 아래쪽 도선 사이에 연결되어 있으므로, 각각에 ${M.BAL.V} V 전체가 걸립니다.</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A, <i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W</li>
        <li>${M.BAL.R2} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A, <i>p</i> = ${M.P62} W</li>
        <li>전원이 둘 다 공급합니다. + 단자에서 ${M.IS6} A가 나갑니다. + 단자로 들어가는 기준 전류는 −${M.IS6} A이므로 <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W입니다.</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>전력의 합이 0인지 확인하는 것은 해석을 마친 뒤의 표준 점검입니다. 부호 실수나 틀린 전류는 거의 언제나 평형을 깨뜨립니다.</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "공급되는 전력과 흡수되는 전력",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "이상적인 전압원: 원의 긴 쪽이 +입니다. 단자 사이를 12 V로 유지합니다.", facts: () => [['v', `${M.OPEN.V} V`], ["+에서 나가는 i", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "옴의 법칙이 전류를 정합니다: i = v/R.", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "빨간 점은 전류를 세는 방향으로 움직이는 양전하입니다. 전원의 + 단자에서 나와 저항을 지나 −로 돌아옵니다.", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "전류는 빨간 단면을 매초 얼마나 많은 전하가 지나가는가입니다.", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "전자 하나는 −1.602 × 10⁻¹⁹ C을 띠고, 관례상의 전류와 반대로 + 쪽으로 이동합니다.", facts: () => [['charge', '−e']] },
  cuArrow: { text: "관례상의 전류: 양전하가 움직일 방향입니다. 화살표는 기준일 뿐이며, 음수 값은 반대 방향을 뜻합니다.", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC: 지나간 전체 전하.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "움직이는 시각에서 q에 그은 접선. mC/s로 나타낸 기울기는 mA로 나타낸 전류와 같습니다.", facts: s => { const t = M.t1(s.c); return [["q의 기울기", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "기준 전류가 + 단자로 들어갑니다: 수동 규약이므로 p = vi입니다.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W (흡수)`]] },
  pwB: { text: "기준 전류가 + 단자에서 나가므로 p = −vi입니다. 흡수한 전력이 음수라는 것은 B가 공급한다는 뜻입니다.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W (공급)`]] },
  enP: { text: "히터의 전력: 첫 시간이 지나면 계단처럼 내려갑니다.", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "0에서 t까지 p 아래의 넓이: 지금까지 사용한 에너지.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt. 기울기가 전력이며, 히터가 강으로 켜져 있을 때 더 가팔라집니다.", facts: () => [['total', `${M.W3} kWh`], ["단위: 줄", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "두 그래프의 현재 순간.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "독립 전원: 값이 전원 자체로 정해집니다.", facts: () => [["전압원", `${M.VS4} V`], ["전류원", `${M.IS4} A`]] },
  srcDep: { text: "종속 전원: 값이 회로의 다른 곳에 있는 전압이나 전류의 배수입니다.", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "모든 전류에서 v = 6 V: 전압원의 특성.", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "모든 전압에서 i = 2 A: 전류원의 특성.", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "저항의 직선 v = Ri. 회로는 이 직선이 전원의 직선과 만나는 곳에 놓입니다.", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["6 V일 때", `${r(M.VS4 / R)} A`], ["2 A일 때", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "가장 가파른 직선: 같은 전압에서 전류가 가장 큽니다.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4: 볼트마다 사분의 일 A.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "가장 완만한 직선: 저항이 가장 큽니다.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "전원은 두 저항이 쓰는 전력을 공급합니다.", facts: () => [["+에서 나가는 i", `${M.IS6} A`], ["p (흡수)", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "4 Ω에 걸리는 12 V.", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "6 Ω에 걸리는 12 V.", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "도선 하나가 마디 하나입니다. 이상적인 도선으로 이어진 것은 모두 같은 전압입니다.", facts: () => [["마디 전압", `${M.BAL.V} V`]] },
  balBars: { text: "각 소자가 흡수하는 전력. 전원의 막대는 음수입니다: 전력을 공급합니다.", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};
