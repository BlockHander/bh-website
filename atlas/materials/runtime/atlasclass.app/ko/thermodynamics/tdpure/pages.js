// The chapter, page by page (engineering thermodynamics, chapter 2: pure substances): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js (and through
// it from props.js's IAPWS-95 steam data).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.ATM, Q = M.Q2;

export const PAGES = [
  {
    kicker: "2장", title: "순수 물질", sub: "물, 증기, 그리고 물성표",
    body: `
      <p class="lede">세상 전기의 대부분은 물을 끓여서 얻습니다. 석탄, 가스, 원자력, 태양열 발전소 모두 증기가 터빈을 돌립니다. 이런 발전소를 설계하려면 물이 거치는 모든 상태, 즉 액체, 끓음, 증기에서의 물성을 알아야 합니다.</p>
      <p><b>순물질</b>은 어디서나 화학적 조성이 같은 물질입니다. 물, 질소, 헬륨, 이산화 탄소가 그 예입니다. 액체 물과 증기가 섞인 것도 여전히 순물질이며, 기체로 남아 조성이 변하지 않는 한 공기도 순물질입니다.</p>
      <p>실린더 안의 ${M.HEAT.T1} °C 물이 1 atm을 유지하는 피스톤 아래에서 가열됩니다. 물은 데워지다가 ${f(A.T, 2)} °C에서 끓기 시작해 완전히 증기가 되고, 이어서 과열 증기로 ${M.HEAT.T5} °C까지 계속 가열됩니다. 선도에서 그 상태는 돔의 왼쪽 가장자리를 올라가 한 온도에서 돔을 가로지르고 오른쪽으로 빠져나옵니다.</p>
      <p>이 단원은 그 선도와 그 뒤에 있는 표를 읽는 법을 다룹니다. 상, 포화, 증기 돔, 건도, 그리고 기체를 이상 기체로 다룰 수 있는 때입니다.</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "1 atm에서 가열되는 물",
  },
  {
    kicker: '2.1', title: "일정한 압력에서의 상변화", sub: "1 atm에서 물의 다섯 가지 상태",
    body: `
      <p class="lede">실린더 안의 물이 거치는 다섯 가지 상태를 따라가 봅시다. 모두 101.325 kPa입니다.</p>
      <ol><li><b>압축(과냉각) 액체</b>, ${M.HEAT.T1} °C. 끓을 기미가 없습니다. 가열하면 온도가 오르고 부피는 거의 변하지 않습니다: <i>v</i> = ${f(M.V20, 6)} m³/kg.</li>
      <li><b>포화 액체</b>, ${f(A.T, 2)} °C. 막 끓으려는 상태입니다. 열을 조금만 더해도 증발이 시작됩니다.</li>
      <li><b>포화 액체-증기 혼합물.</b> 끓는 중입니다. 열이 액체를 증기로 바꾸는 데 쓰이는 동안 온도는 ${f(A.T, 2)} °C로 머무르고, 부피는 엄청나게 커집니다.</li>
      <li><b>포화 증기</b>, ${f(A.T, 2)} °C. 마지막 한 방울이 막 증발했습니다: <i>v</i> = ${f(A.vg, 4)} m³/kg로, 액체 부피의 ${f(M.EXPAND, 0)}배입니다. 열을 조금만 빼도 응축이 시작됩니다.</li>
      <li><b>과열 증기</b>, ${M.HEAT.T5} °C. 응축될 기미가 없고, 가열하면 온도가 다시 오릅니다(<i>v</i> = ${f(M.HOT.v, 4)} m³/kg).</li></ol>
      <p>1 atm에서 1 kg을 끓이는 데는 ${f(M.HFG_ATM, 1)} kJ이 듭니다. 이것이 <b>증발 엔탈피</b> <i>h</i><sub>fg</sub>(잠열)이며, ${M.HEAT.T1} °C에서 끓는점까지 데우는 데 든 ${f(M.WARM, 1)} kJ(<i>h</i><sub>f</sub>는 ${M.HF20}에서 ${A.hf} kJ/kg으로 오릅니다)의 거의 일곱 배입니다. 식히면 같은 경로를 거꾸로 갑니다. 증기는 ${f(A.T, 2)} °C에서 응축되며 그 에너지를 돌려줍니다.</p>
      <p>선도는 <i>v</i>를 로그 눈금으로 그렸습니다. 선형 눈금이라면 액체 영역 전체가 왼쪽 축에 붙은 머리카락처럼 가는 선이 될 것입니다.</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "하나의 등압선 위의 다섯 상태",
  },
  {
    kicker: '2.2', title: "포화 온도와 포화 압력", sub: "물이 끓는 곳",
    body: `
      <p class="lede">주어진 압력에서 순물질은 한 온도에서 끓으며, 이를 <b>포화 온도</b> <i>T</i><sub>sat</sub>라 합니다. 주어진 온도에서는 한 압력에서 끓으며, 이를 <b>포화 압력</b> <i>P</i><sub>sat</sub>라 합니다. 둘은 포화 곡선으로 이어져 있습니다.</p>
      <p>압력을 낮추면 물은 더 낮은 온도에서 끓고, 압력을 높이면 더 높은 온도에서 끓습니다.</p>
      <table class="data"><tr><th>장소</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(산의 압력은 1609 m와 8849 m에서의 표준 대기압 값이며, 날씨에 따라 몇 kPa 달라집니다.) 덴버에서는 물이 약 ${f(M.PLACES[1].T, 0)} °C 이상으로 올라가지 못해 파스타가 더 오래 익습니다. 압력솥은 반대로 대기압보다 약 100 kPa 높아서 물이 ${f(M.PLACES[3].T, 0)} °C에 이릅니다.</p>
      <p>공학자들은 같은 물리를 일부러 이용합니다. 증기 발전소의 응축기는 몇 kPa에서 작동하므로 증기가 40에서 50 °C에서 응축되어 강이나 냉각탑으로 열을 버릴 수 있습니다. 냉장고의 증발기는 냉매를 낮은 압력에서 작동시켜 어는점 아래에서 끓게 합니다(7장).</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "포화 곡선",
  },
  {
    kicker: '2.3', title: "T–v 선도와 증기 돔", sub: "물의 모든 상태를 한 그림에",
    body: `
      <p class="lede">더 높은 압력에서 가열을 되풀이하고 포화 상태들을 이어 봅시다. 포화 액체 상태들은 <b>돔</b>의 왼쪽 면을, 포화 증기 상태들은 오른쪽 면을 이룹니다.</p>
      <ul><li>돔의 왼쪽: <b>압축 액체</b>. 돔 안쪽: <b>포화 액체-증기 혼합물</b>. 돔의 오른쪽: <b>과열 증기</b>.</li>
      <li>각 <b>등압선</b>은 자기 포화 온도에서 돔을 평평하게 가로지릅니다: ${M.ISOBARS.map(b => `${f(b.Ts, 2)} °C에서의 ${b.name}`).join(', ')}.</li>
      <li>압력이 높을수록 그 평평한 구간이 짧아집니다. 돔 꼭대기에서는 한 점으로 줄어드는데, 이것이 <b>임계점</b>이며 물은 ${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa입니다. 그 위에서는 뚜렷한 끓음이 없습니다. 액체가 평평한 구간도, 상 사이의 경계면도 없이 매끄럽게 증기로 바뀝니다.</li></ul>
      <p>같은 돔이 (등압선 대신 등온선이 있는) <i>P</i>–<i>v</i> 선도와 6장의 <i>T</i>–<i>s</i> 선도에도 나타납니다. 모든 물질에 돔이 있고, 냉매는 돔이 놓인 위치를 보고 고릅니다.</p>
      <p>삼중점(물은 0.01 °C, 0.6117 kPa) 아래에서는 액체가 아예 존재할 수 없습니다. 춥고 건조한 날 서리가 녹지 않고 사라지듯 얼음이 곧바로 증기로 바뀝니다.</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "돔을 가로지르는 세 등압선",
  },
  {
    kicker: '2.4', title: "건도와 물성표", sub: "혼합물 중 증기의 비율",
    body: `
      <p class="lede">돔 안에서는 온도와 압력이 서로 독립이 아니라서(하나가 다른 하나를 정합니다) 이 둘만으로는 상태를 정할 수 없습니다. 추가로 필요한 물성이 <b>건도</b>, 곧 증기인 질량 분율입니다.</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0은 포화 액체, <i>x</i> = 1은 포화 증기입니다. 혼합물의 모든 비물성은 두 포화값의 질량 가중 평균이며, 표에는 액체는 아래 첨자 f, 증기는 g, 그 차이는 fg로 실려 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>고쳐 쓰면 <i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>입니다. 상태는 <i>v</i><sub>f</sub>에서 <i>v</i><sub>g</sub>까지의 분율 <i>x</i>만큼 간 곳에 있으며, 이것이 <b>지렛대 규칙</b>입니다.</p>
      <p><b>예제.</b> 단단한 탱크에 200 kPa의 물 ${f(M.QUAL.m, 2)} kg이 건도 ${f(M.QUAL.x, 2)}로 들어 있습니다. 표에서 <i>T</i><sub>sat</sub> = ${Q.T} °C, <i>v</i><sub>f</sub> = ${Q.vf}, <i>v</i><sub>g</sub> = ${Q.vg} m³/kg, <i>h</i><sub>f</sub> = ${Q.hf}, <i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>거꾸로 해 봅시다. 200 kPa, ${f(M.INV.V, 3)} m³ 탱크에 ${f(M.INV.m, 2)} kg이 있으면 <i>v</i> = ${f(M.INV_v, 4)} m³/kg로 <i>v</i><sub>f</sub>와 <i>v</i><sub>g</sub> 사이에 있으므로 혼합물이고, <i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}입니다.</p>
      <p>돔 밖에서는 <i>T</i>와 <i>P</i>가 함께 상태를 정하며, <b>과열 증기</b>표에 각 쌍마다 <i>v</i>, <i>u</i>, <i>h</i>, <i>s</i>가 실려 있습니다. 값이 표의 항목 사이에 있으면 선형으로 보간합니다. 압축 액체는 자세히 표로 만들어 두는 일이 드뭅니다. 같은 온도에서의 포화 액체 값을 쓰세요(<i>v</i> ≈ <i>v</i><sub>f@T</sub>, <i>u</i> ≈ <i>u</i><sub>f@T</sub>).</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "혼합물과 그 지렛대",
  },
  {
    kicker: '2.5', title: "이상 기체와 압축성", sub: "Pv = RT로 충분할 때",
    body: `
      <p class="lede">돔에서 멀리 떨어진 낮은 밀도에서는 기체가 <b>이상 기체 상태 방정식</b>을 따릅니다.</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K)는 보편 기체 상수이고 <i>M</i>은 몰 질량이므로, 기체마다 자기 <i>R</i>이 있습니다. 공기는 ${M.TIRE.R} kJ/(kg·K), 수증기는 ${f(M.R_WATER, 4)}입니다. <i>P</i>와 <i>T</i>는 절대값입니다.</p>
      <p><b>예제.</b> 자동차 타이어에 절대 압력 ${M.TIRE.P} kPa, ${M.TIRE.T} °C의 공기가 ${f(M.TIRE.V, 3)} m³ 들어 있습니다. <i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg.</p>
      <p>실제 기체가 얼마나 벗어나는지는 <b>압축성 인자</b>로 잴 수 있습니다.</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p>이상 기체에서는 <i>Z</i> = 1입니다. 실온의 공기는 임계 온도보다 훨씬 높고 임계 압력보다 훨씬 낮아서 <i>Z</i>가 1에서 퍼센트의 몇 분의 일 이내입니다. 발전소의 증기는 사정이 다릅니다.</p>
      <p><b>예제.</b> ${f(M.ZEX.P / 1000, 0)} MPa, ${M.ZEX.T} °C의 증기. 이상 기체 방정식은 <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg을 줍니다. 과열 증기표는 ${f(M.ZEX_TABLE, 5)} m³/kg을 주므로 이상 기체 값은 ${f(100 * M.ZEX_ERR, 1)}% 너무 높고 <i>Z</i> = ${f(M.ZEX_Z, 3)}입니다.</p>
      <p>규칙은 이렇습니다. 압력이 임계 압력에 비해 작거나 온도가 임계 온도보다 훨씬 높을 때(대략 두 배보다 크게) 기체를 이상 기체로 다룹니다. 돔 가까이에 있는 증기와 냉매에는 표를 쓰세요.</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "증기는 얼마나 이상적인가?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "압력을 1 atm으로 유지한 물 킬로그램. 열은 물의 온도나 상을 바꾸며, 둘을 동시에 바꾸는 일은 없습니다.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["건도 x", q.x.toFixed(2)]])]; } },
  piston: { text: "무게추가 물에 가하는 압력을 줄곧 101.325 kPa로 유지합니다. 물이 팽창하면 피스톤이 올라갑니다. 증기의 부피는 액체의 약 1600배이므로 로그 눈금으로 그렸습니다.", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "물이 데워지고 끓고 과열되는 동안 들어가고, 돌아오며 식고 응축되는 동안 나가는 열.", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "포화 액체선(왼쪽)과 포화 증기선(오른쪽)은 임계점에서 만납니다. 그 사이에서는 액체와 증기가 공존합니다.", facts: () => [["임계점", `${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "1 atm에서 물이 거치는 모든 상태: 액체에서는 거의 수직, 돔에서는 평평, 과열 영역에서는 오름.", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "지금 물의 상태. 돔 안에서는 압력이 온도를 정하고, 건도가 얼마나 건너왔는지를 알려 줍니다.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "온도에 따른 포화 압력. 곡선 위에서는 액체와 증기가 공존하고, 그 위쪽은 액체, 아래쪽은 증기입니다.", facts: () => [["100 °C에서", `${f(M.psat(100), 1)} kPa`], ["120 °C에서", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "네 곳에서의 물의 끓는점. 고도가 오르면 기압이 떨어지고 끓는점도 떨어집니다.", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "압력과, 포화 곡선에서 읽은 그 압력에서 물이 끓는 온도.", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "T–v 선도 위의 증기 돔, v는 로그 눈금. 꼭대기가 임계점입니다.", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "등압선들. 각각 자기 포화 온도에서 돔을 평평하게 가로지르며, 압력이 오를수록 평평한 구간이 짧아집니다.", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "차가운 액체에서 돔을 거쳐 과열 증기로 하나의 등압선을 따라 움직이는 상태.", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "200 kPa의 단단한 탱크 속 포화 액체와 증기. 질량 대부분이 액체여도 액체가 차지하는 부피는 얇은 조각에 불과합니다.", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["부피에서 액체가 차지하는 비율", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "액체와 증기로 나눈 혼합물의 질량. 건도는 증기의 몫입니다.", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "혼합물의 v는 v_f에서 v_g로 가는 선 위에서 분율 x만큼 간 곳에 있습니다. u, h, s에도 같은 규칙이 성립합니다.", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "400 °C 증기의 압축성 인자. 낮은 압력에서는 1에 가깝고, 압력이 임계 압력에 다가가면 그보다 훨씬 낮아집니다.", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "이상 기체는 모든 압력에서 Z = 1입니다. 분자가 공간을 차지하지 않고 서로 끌어당기지도 않기 때문입니다.", facts: () => [['Z', '1']] },
  zNow: { text: "표시된 압력에서의 Z: 1보다 낮으면 분자들이 서로 끌어당기므로 증기가 이상 기체보다 더 조밀합니다.", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
