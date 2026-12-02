// Chapter 4, page by page: machines and surges in water systems (hydropower, turbines, pumps, cavitation at the
// inlet, water hammer). Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const PL = M.PLANT, PE = M.PELTON, OP = M.OP, NP = M.NPSH, HM = M.HAMMER;

export const PAGES = [
  {
    kicker: "4장", title: "펌프, 터빈, 서지", sub: "수두를 주고받는 기계",
    body: `
      <p class="lede">물 시스템은 <b>수두</b>로 움직인다. 수두는 단위 무게당 에너지이며 물기둥의 높이(m)로 나타낸다. 터빈은 흐름에서 수두를 빼내 축 일로 바꾸고, 펌프는 수두를 더해 준다. 둘 다 ‘유체’ 단원의 에너지 방정식을 따르며, 기계 항이 하나 더 붙을 뿐이다.</p>
      <p>그림은 수력 발전소다. 방수면보다 ${PL.H} m 높은 저수지에서 수압관이 ${f(PL.Q, 0)} m³/s의 물을 터빈과 발전기로 내려보낸다.</p>
      <p>이 단원에서는 이 발전소의 출력을 계산하고, 수두에 맞는 터빈을 고르고, 펌프가 관로에서 어느 점에서 운전되는지 찾고, 펌프 입구에서 물이 끓지 않게 하는 방법을 다루며, 밸브를 쾅 닫으면 왜 관이 터질 수 있는지 보여 준다.</p>`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: "저수지, 수압관, 터빈",
  },
  {
    kicker: '4.1', title: "수력", sub: "P = ηρgQH",
    body: `
      <p class="lede">매초 질량 ρ<i>Q</i>의 물이 수두 <i>H</i>만큼 떨어지며 위치 에너지 ρ<i>gQH</i>를 내놓는다. 터빈과 발전기는 그중 η의 비율을 전기로 바꾼다.</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p><i>H</i> = ${PL.H} m, <i>Q</i> = ${f(PL.Q, 0)} m³/s, η = ${PL.eta}일 때 물이 내놓는 동력은 ${f(PL.Pin / 1e6, 2)} MW이고 발전소가 실제로 내는 동력은 ${f(PL.P / 1e6, 2)} MW이다. 1년 내내 가동하면 약 ${f(PL.year / 1000, 1)} GWh가 된다.</p>
      <p>수두와 유량은 서로 맞바꿀 수 있다. 같은 동력을 ${f(PL.Q / 2, 0)} m³/s를 ${PL.H * 2} m로 내려보내서도, ${PL.Q * 10} m³/s를 ${PL.H / 10} m로 내려보내서도 얻는다. 큰 현대식 터빈은 효율이 90%를 넘는다.</p>
      <p>엄밀히 <i>H</i>는 <b>유효 수두</b>, 즉 총 낙차에서 수압관의 마찰 손실(유체 단원의 다르시–바이스바흐 식)을 뺀 값이다. 설계자는 이 손실을 몇 퍼센트 이내로 억제한다.</p>`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: "터빈이 이용하는 수두",
  },
  {
    kicker: '4.2', title: "터빈과 수두", sub: "펠턴, 프랜시스, 카플란",
    body: `
      <p class="lede">수두가 높으면 제트는 빠르고 유량은 적으며, 수두가 낮으면 흐름은 느리지만 엄청나게 많다. 각각 다른 러너가 필요하다.</p>
      <table class="data"><tr><th></th><th>적합한 조건</th><th>방식</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p><b>펠턴 수차</b>는 수두를 자유 제트로 바꾼다. ${PE.H} m의 수두 아래에서 제트는 ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s로 나온다. 각 버킷은 제트를 거의 되돌려 보내므로 버킷이 받는 힘은 <i>v</i> − <i>u</i>에 비례하고 동력은 <i>u</i>(<i>v</i> − <i>u</i>)에 비례하는데, 버킷이 제트 속력의 절반으로 움직일 때 가장 커진다.</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>이때 물은 거의 속력 없이 버킷을 떠나며, 에너지가 모두 버킷에 남은 셈이다. 반지름 ${PE.R} m에서는 ${f(PE.rpm, 0)} rpm이다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: "버킷 속력 u / 제트 속력 v", ylabel: "동력, u(v − u) / v²", label: "버킷 속력에 따른 버킷의 동력: 제트 속력의 절반에서 정점인 포물선", h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, "u = v/2", 6, -6]] })}</div>
      <p class="hintline">수차는 아주 느리게 돌도록 그렸다.</p>`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: "펠턴 수차를 돌리는 제트",
  },
  {
    kicker: '4.3', title: "펌프와 시스템", sub: "곡선이 만나는 곳",
    body: `
      <p class="lede">원심 펌프는 많이 보낼수록 수두를 덜 준다. 그래서 <b>펌프 곡선</b>은 체절 수두에서 내려간다. 반대로 관로 시스템은 많이 흘릴수록 더 많은 수두가 필요하다. 실양정에 마찰 손실과 부속품 손실이 더해지며, 이 손실은 <i>Q</i>²에 비례해 커진다.</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>펌프는 두 곡선이 만나는 점, 즉 <b>운전점</b>에서 작동한다. <i>H</i> = ${f(OP.H, 1)} m에서 <i>Q</i> = ${f(OP.Q, 3)} m³/s이다. 다른 점은 불가능하다. 다른 유량이라면 펌프가 주는 수두가 관이 필요로 하는 수두보다 많거나 적을 것이고, 둘이 일치할 때까지 유량이 바뀐다.</p>
      <p>밸브를 조금 닫으면 손실이 늘어 시스템 곡선이 가팔라지고, 운전점이 위쪽 왼쪽으로 미끄러진다. 유량은 줄고 수두는 커진다. 이것이 유량을 조절(교축)하는 방법이며, 에너지를 낭비하는 이유이기도 하다.</p>
      <p class="hintline">밸브가 조금 닫혔다가 다시 열린다.</p>`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: "펌프 곡선, 시스템 곡선, 그리고 둘이 만나는 점",
  },
  {
    kicker: '4.4', title: "입구에서의 캐비테이션", sub: "유효 흡입 수두",
    body: `
      <p class="lede">아래쪽에서 물을 빨아올리는 펌프는 자기 입구의 압력을 낮춘다. 압력이 증기압까지 떨어지면 그곳에서 물이 끓고 펌프에 캐비테이션이 생겨, 수두를 잃고 임펠러를 갉아 먹는다(3장). 입구에서 증기압 위로 남아 있는 수두가 <b>NPSH</b>이다.</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>대기는 물 ${f(NP.atm)} m만큼을 받쳐 주고, 20 °C에서 증기압이 ${f(NP.vap, 3)} m를 가져간다. 펌프가 흡수정보다 ${NP.lift} m 높고 흡입 손실이 ${NP.loss} m이면 NPSH<sub>A</sub> = ${f(NP.avail)} m이다. 제작사는 이 펌프에 NPSH<sub>R</sub> = ${f(NP.req, 1)} m가 필요하다고 하므로 안전하지만, 흡입 높이가 ${f(NP.maxLift)} m까지일 때만 그렇다.</p>
      <p>아무리 강한 흡입 펌프도 찬물을 약 ${f(NP.atm - NP.vap, 0)} m보다 높이 끌어올릴 수 없다. 미는 쪽이 대기이기 때문이다. 깊은 우물에서는 펌프를 바닥에 둔다.</p>`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: "흡입 높이와 그 수두 수지",
  },
  {
    kicker: '4.5', title: "수격 현상", sub: "물기둥을 멈추기",
    body: `
      <p class="lede">긴 관 끝의 밸브를 순간적으로 닫으면 밸브에 닿은 물이 그 자리에서 멈춘다. 이 정지는 관의 나머지 부분에 한꺼번에 전해지지 못하고, 관 속 음속 <i>a</i>로 압력파가 되어 상류로 퍼지며 <b>주코프스키</b> 상승만큼 압력을 높인다.</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>물이 ${HM.V} m/s로 흐르는 강철 주관에서 <i>a</i> ≈ ${HM.a} m/s이면(관벽이 늘어나므로 물만의 ${HM.aWater} m/s보다 작다) Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa이며, 약 ${f(HM.atm, 0)}기압, 수두로는 ${f(HM.dH, 0)} m이다.</p>
      <p>이 파는 <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s 뒤에 저수지에 닿아 압력 강하로 반사되어 되돌아온다. 마찰이 감쇠시킬 때까지 압력은 주기 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s로 진동한다. 2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s보다 천천히 닫으면 밸브가 완전히 닫히기 전에 감압파가 돌아오므로 서지가 작아진다. 큰 밸브를 천천히 닫는 이유, 그리고 시스템에 서지 탱크를 두는 이유가 이것이다.</p>
      <p class="hintline">마찰 없이, ${HM.slow}배 느리게 보여 준다.</p>`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: "주관을 따라 오르내리는 압력 서지",
  },
];

export const PLATES = {
  plant: { text: `물은 저수지에서 수압관을 지나 터빈으로 떨어지고, 이어서 방수면으로 나간다. 발전기는 터빈 축에 달려 있다.`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `수두는 한 자유 수면에서 다른 자유 수면까지의 낙차이다. 1 m마다 물 1 입방미터당 ρg = ${f(PL.rho * M.G, 0)} J의 가치가 있다.`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ["× η", `${f(PL.P / 1e6, 2)} MW`], ["최대 출력으로 1년", `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `버킷은 제트를 둘로 가르고 각 절반을 되돌려 보내는 능선으로 나뉘어 있다.`,
    facts: () => [['buckets', PE.buckets], ["버킷 속력 u", `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `노즐은 수두 전부를 속력으로 바꾼다(작은 손실은 무시).`,
    facts: () => [['H', `${PE.H} m`], ["v = √(2gH)", `${f(PE.v, 2)} m/s`], ["½v² = gH", `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `이 펌프의 곡선: 각 유량에서 펌프가 내는 수두.`,
    facts: () => [["체절 수두", `${M.PUMP.H0} m`], ["0.05 m³/s에서", `${f(M.pumpH(0.05), 1)} m`], ["0.10 m³/s에서", `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `관이 필요로 하는 수두: 위쪽 탱크까지의 양정에 Q²에 따라 커지는 손실을 더한 값.`,
    facts: () => [["실양정", `${M.SYS.z} m`], ["k (밸브 열림)", M.SYS.k], ["0.10 m³/s에서", `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `펌프와 시스템이 일치하는 곳. 교축하면 펌프 곡선을 따라 위로 올라간다.`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ["k = 3000일 때", `${f(M.operating(3000).Q, 3)} m³/s, ${f(M.operating(3000).H, 1)} m에서`]] },
  suction: { text: `펌프는 흡수정보다 위에 있고, 대기가 물을 흡입관을 따라 펌프까지 밀어 올린다.`,
    facts: () => [["흡입 높이 (본문)", `${NP.lift} m`], ["흡입 손실", `${NP.loss} m`]] },
  margin: { text: `파란 막대는 유효 NPSH이고, 빨간 선은 펌프가 필요로 하는 값이다. 펌프를 올리면 막대가 줄어들다가 캐비테이션이 생긴다.`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ["4 m에서의 NPSH_A", `${f(NP.avail, 2)} m`], ["안전한 최대 흡입 높이", `${f(NP.maxLift, 2)} m`]] },
  main: { text: `저수지에서 밸브까지 이어진 긴 강철 주관. 밸브가 닫히기 전에 물은 ${HM.V} m/s로 흐른다.`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `빨간 선은 관을 따른 수두의 변화이다. 각 파면 뒤에서 물은 멈췄거나(또는 역류하며), 파면은 그 소식을 속력 a로 전한다.`,
    facts: () => [["ΔH = aV/g", `${f(HM.dH, 1)} m`], ["Δp = ρaV", `${f(HM.dp / 1e6, 3)} MPa`], ["주기 4L/a", `${f(HM.period, 1)} s`]] },
};
