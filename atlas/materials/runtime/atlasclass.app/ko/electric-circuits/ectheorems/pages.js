// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "4장", title: "회로 정리", sub: "중첩, 테브난, 노턴, 최대 전력",
    body: `
      <p class="lede">회로에서 중요한 부분이 한 곳뿐일 때가 많습니다. 회로 끝에 있는 부하, 회로에 꽂은 기기가 그렇습니다. 회로 정리를 쓰면 나머지 전부를, 단자에서 보기에는 똑같이 동작하는 훨씬 간단한 것으로 바꿀 수 있습니다.</p>
      <p>왼쪽에서는 ${TH.Vs} V 전원과 저항 세 개가 단자 a, b를 통해 부하를 구동합니다. 오른쪽에서는 ${g(M.VTH)} V 전원이 저항 하나 ${g(M.RTH)} Ω 뒤에 있습니다. 같은 ${M.RL_EX} Ω 부하를 어느 쪽에 연결해도 같은 ${g(M.iLoad(M.RL_EX))} A가 흐릅니다. 단자에서 보면 둘을 구별할 수 없습니다. 오른쪽이 왼쪽의 <b>테브난 등가 회로</b>입니다.</p>
      <p>이 모든 것은 <b>선형성</b>에 바탕을 둡니다. 저항, 선형 종속 전원, 독립 전원으로 이루어진 회로의 출력은 전원에 대해 선형이고, 그래서 다음이 성립합니다.</p>
      <ul class="rules">
        <li><b>중첩</b>: 전원 하나가 낸 효과를 따로 구해서 더합니다.</li>
        <li><b>전원 변환</b>: 전압원과 직렬 저항을 전류원과 병렬 저항으로 바꿉니다.</li>
        <li><b>테브난 정리</b>와 <b>노턴 정리</b>: 선형 두 단자 회로망은 전원 하나와 저항 하나로 나타낼 수 있습니다.</li>
        <li><b>최대 전력 전달</b>: 회로망에서 가장 큰 전력을 얻는 부하.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "회로망과 그 등가 회로",
  },
  {
    kicker: '4.1', title: "중첩", sub: "한 번에 전원 하나씩",
    body: `
      <p class="lede">선형 회로에서 어떤 전압이나 전류든, 각 독립 전원이 혼자 작용할 때의 기여를 모두 더한 것입니다.</p>
      <p>전원 하나만 작용하게 하려면 나머지를 <b>끕니다</b>. 0 V로 놓은 전압원은 <b>단락 회로</b>이고, 0 A로 놓은 전류원은 <b>개방 회로</b>입니다. 종속 전원은 절대 끄지 않습니다. 종속 전원은 그대로 남아, 자신이 의존하는 값에 따라 제어됩니다.</p>
      <p>이 회로에는 ${SP.Vs} V 전원과 ${SP.Is} A 전원이 있습니다. ${SP.R2} Ω에 걸리는 전압 <i>v</i>는 다음과 같이 구합니다.</p>
      <ul class="rules">
        <li>${SP.Vs} V만 작용할 때(${SP.Is} A 전원은 개방): 분압으로 <i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V입니다.</li>
        <li>${SP.Is} A만 작용할 때(${SP.Vs} V 전원은 단락): ${SP.Is} A가 ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω에 흐르므로 <i>v</i>″ = ${g(M.V_IS)} V입니다.</li>
        <li>함께 작용할 때: <i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>입니다.</li>
      </ul>
      <p>마디 해석으로 확인하면, ${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)}에서 <i>v</i> = ${g(M.V_BOTH)} V를 얻습니다.</p>
      <p><b>전력은 중첩되지 않습니다.</b> 전력은 전압이나 전류의 제곱에 비례하기 때문입니다. ${SP.R2} Ω 저항이 흡수하는 전력은 ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W이며, ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W가 아닙니다. 먼저 전압이나 전류를 더한 다음에 전력을 구하세요.</p>
      <p>전원의 종류가 서로 다를 때 중첩이 진가를 발휘합니다. 증폭기의 직류 바이어스에 작은 신호가 더해진 경우나, 서로 다른 주파수의 전원이 있는 경우(8장)가 그렇습니다.</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "각 전원만, 그리고 둘 다",
  },
  {
    kicker: '4.2', title: "전원 변환", sub: "직렬 전압원 ⇄ 병렬 전류원",
    body: `
      <p class="lede">저항 <i>R</i>과 직렬인 전압원 <i>v<sub>s</sub></i>는 같은 <i>R</i>과 병렬인 전류원 <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i>로 바꿀 수 있고, 반대로도 바꿀 수 있습니다. 바깥에서는 차이를 알 수 없습니다.</p>
      <p>이유는 이렇습니다. 부하 <i>R<sub>L</sub></i>을 연결해 봅니다. 왼쪽에서는 부하 전압이 분압으로 ${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}입니다. 오른쪽에서는 ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)}이며, 같은 값입니다. 그림에서는 ${ST.R} Ω 뒤의 ${ST.Vs} V가 ${ST.R} Ω 옆의 ${g(M.ST_I)} A로 바뀝니다. <i>R<sub>L</sub></i> = 3 Ω일 때 둘 다 ${g(M.vLoadV(3))} V를 줍니다.</p>
      <p>주의할 점은 다음과 같습니다.</p>
      <ul class="rules">
        <li>전류원의 화살표는 전압원의 + 단자 쪽을 향합니다.</li>
        <li>같은 것은 바깥에서 본 모습뿐입니다. 안쪽에서는 두 회로가 소비하는 전력이 다릅니다(아무것도 연결하지 않으면 왼쪽 회로는 전력을 소비하지 않고, 오른쪽 회로는 저항에서 ${g(M.ST_I ** 2 * ST.R)} W를 소비합니다).</li>
        <li>저항이 없는 이상적인 전원(<i>R</i> = 0 또는 ∞)은 변환할 수 없습니다.</li>
      </ul>
      <p>변환을 거듭하면 전원과 저항으로 된 사다리 회로를 전원 하나로 줄일 수 있고, 마디 방정식을 쓰는 것보다 빠를 때가 많습니다.</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "등가인 두 전원",
  },
  {
    kicker: '4.3', title: "테브난 정리", sub: "선형 회로망은 모두 저항 뒤의 전원 하나",
    body: `
      <p class="lede">두 단자에서 보면, 선형 회로망은 모두 전압원 <i>V</i><sub>Th</sub>와 저항 <i>R</i><sub>Th</sub>가 직렬로 이어진 것과 등가입니다(레옹 샤를 테브난, 1883).</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b>는 단자의 <b>개방 전압</b>입니다. 아무것도 연결하지 않으면 ${TH.R3} Ω에 전류가 흐르지 않으므로, <i>V</i><sub>Th</sub>는 분압 전압입니다. ${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>.</li>
        <li><b><i>R</i><sub>Th</sub></b>는 모든 독립 전원을 끈 상태에서 단자에서 본 저항입니다. ${TH.Vs} V 전원을 단락하면 ${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>입니다.</li>
      </ul>
      <p>세 번째 측정이 둘을 이어 줍니다. 단자를 단락하면 <b>단락 전류</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A가 흐르므로 <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω입니다. 셋 중 두 가지만 알면 나머지 하나가 나옵니다.</p>
      <p>그래프는 전원 하나와 저항 하나로 충분한 이유를 보여 줍니다. 어떤 부하를 연결하든 단자 전압과 전류는 개방 지점에서 단락 지점까지 이어진 한 직선 ${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)} 위에 놓입니다. 선형 회로망은 직선만 만들 수 있고, 직선은 두 수로 정해집니다. 절편(<i>V</i><sub>Th</sub>)과 기울기(−<i>R</i><sub>Th</sub>)입니다. 부하는 자신의 직선 <i>v</i> = <i>R<sub>L</sub>i</i>가 만나는 지점, 즉 동작점을 정합니다.</p>
      <p>${M.RL_EX} Ω 부하를 달면 <i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A이며, 회로망을 다시 풀 필요가 없습니다.</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "회로망과 그 단자 직선",
  },
  {
    kicker: '4.4', title: "노턴 정리", sub: "또는 저항 옆의 전류원",
    body: `
      <p class="lede">같은 회로망은 전류원 <i>i</i><sub>N</sub>과 저항 <i>R</i><sub>N</sub>이 병렬로 이어진 것으로도 똑같이 나타낼 수 있습니다(에드워드 노턴, 1926). 이것은 테브난 등가 회로를 전원 변환한 것입니다.</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>노턴 전류는 단자를 단락했을 때 흐르는 전류입니다. 그림에서 각 형태에 단락을 연결하면 ${g(M.ISC)} A가 흐릅니다. 테브난 형태에서는 직렬 저항이 전류를 제한하고, 노턴 형태에서는 단락이 전원의 전류를 모두 가져가서 옆에 있는 ${g(M.RTH)} Ω에는 전류가 흐르지 않습니다.</p>
      <p>어느 것을 쓸지는 편의의 문제입니다. 테브난은 직렬 부하와 전압원의 관점(배터리, 증폭기의 출력)에 알맞고, 노턴은 병렬 부하와 전류원의 관점(트랜지스터의 컬렉터, 포토다이오드)에 알맞습니다.</p>
      <p>어느 쪽을 구하든 <i>v</i><sub>oc</sub>, <i>i</i><sub>sc</sub>, <i>R</i><sub>Th</sub> 가운데 가장 구하기 쉬운 두 가지를 쓰세요. 전원을 끄는 방법은 모든 전원이 독립 전원일 때만 쓸 수 있고, 종속 전원이 있는 경우는 다음 페이지에서 다룹니다.</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "테브난 형태와 노턴 형태",
  },
  {
    kicker: '4.5', title: "종속 전원이 있는 등가 회로", sub: "시험 전원 방법",
    body: `
      <p class="lede">종속 전원은 값이 회로의 나머지 부분과 얽혀 있으므로 끌 수 없습니다. <i>R</i><sub>Th</sub>를 구하려면 독립 전원만 끈 다음, 단자에 <b>시험 전원</b>을 연결하고 응답을 측정합니다.</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>그림의 회로망은 ${DS.R} Ω 저항 옆에 전류 제어 전류원이 있고, 이 전류원이 ${DS.beta}<i>i<sub>x</sub></i>를 단자 a로 되돌려 보냅니다. <i>v<sub>T</sub></i> = ${DS.vT} V를 가하면 다음과 같습니다.</p>
      <ul class="rules">
        <li>저항에는 <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A가 흐릅니다.</li>
        <li>종속 전원이 그 가운데 ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A를 스스로 공급합니다.</li>
        <li>나머지는 시험 전원이 공급합니다. <i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A.</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>${DS.R} Ω 저항이 바깥에서는 ${g(M.DS_RTH)} Ω으로 보입니다. 종속 전원이 그 일의 절반을 해 주는 셈입니다. 종속 전원을 통한 되먹임은 저항을 더 크게, 더 작게, 심지어 음수로까지 보이게 할 수 있으며, 증폭기가 자신의 임피던스를 다듬는 방식이 이것입니다. 내부에 독립 전원이 없으면 <i>V</i><sub>Th</sub> = 0입니다.</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "종속 회로망에 연결한 시험 전원",
  },
  {
    kicker: '4.6', title: "최대 전력 전달", sub: "가장 많은 전력을 얻는 부하",
    body: `
      <p class="lede">테브난 등가 회로가 <i>V</i><sub>Th</sub>, <i>R</i><sub>Th</sub>인 회로망이 부하 <i>R<sub>L</sub></i>에 공급하는 전력은</p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>입니다. 아주 작은 부하는 전류는 크지만 전압이 거의 걸리지 않고, 아주 큰 부하는 전압은 크지만 전류가 거의 흐르지 않습니다. 그 사이에 최댓값이 있습니다. <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0으로 놓으면</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>를 얻습니다. 이 장의 회로망에서 가장 많은 전력을 얻는 부하는 <b>${g(M.RTH)} Ω</b>이고, 그때 ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>를 얻습니다. 이보다 크든 작든 전력은 줄어듭니다. 2 Ω에서는 ${g(M.pLoad(2), 2)} W, 32 Ω에서는 ${g(M.pLoad(32), 2)} W입니다.</p>
      <p>최댓값에서 부하와 <i>R</i><sub>Th</sub>에는 같은 전류가 흐르고 저항도 같으므로 전력도 같습니다. 전원 전력의 <b>절반</b>만 부하에 도달합니다. 신호가 약해서 마이크로와트 하나하나가 중요한 곳(안테나와 수신기, 오디오 단)에서는 정합이 옳지만, 전력 공급에서는 옳지 않습니다. 전력망은 부하의 저항을 전원의 저항보다 훨씬 높게 하여 대부분의 전력이 도착하게 합니다(효율은 <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>)이며, 여기서 32 Ω일 때 ${g(100 * M.eff(32), 1)}%입니다).</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "부하 저항에 따른 부하 전력",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "회로망: 전원 하나와 저항 세 개. 단자 a와 b만 접근할 수 있습니다.", facts: () => [["개방 전압 v", `${g(M.VTH)} V`], ["단락 전류 i", `${g(M.ISC)} A`]] },
  opThev: { text: "전원 하나와 저항 하나, 단자에서 똑같이 동작합니다.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "각각에 같은 부하: 같은 전류가 흐릅니다.", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "두 전원이 모두 작용합니다.", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "전압원만: 전류원은 개방 회로입니다.", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "전류원만: 전압원은 단락 회로입니다.", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "직렬 저항 뒤의 전압원.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "변환된 전원: 같은 R 옆의 v_s/R.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "모든 R_L에서 양쪽의 부하 전압이 같습니다.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "바꿀 회로망.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "0.6 Ω에서 60 Ω까지 바꾸는 부하.", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "모든 단자 (i, v) 쌍이 이 직선 위에 있습니다. 절편은 V_Th, 기울기는 −R_Th입니다.", facts: () => [["i = 0일 때의 v", `${g(M.VTH)} V`], ["v = 0일 때의 i", `${g(M.ISC)} A`]] },
  thOp: { text: "부하 직선이 단자 직선과 여기서 만납니다.", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "테브난 형태.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "노턴 형태: 전류원이 단락 전류와 같습니다.", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "단자를 단락하면 두 형태에서 같은 전류가 흐릅니다.", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "저항 하나와 전류 제어 전류원, 독립 전원 없음.", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "1 V 시험 전원: 이 전원이 공급하는 전류가 R_Th를 줍니다.", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "저항을 지나는 제어 전류.", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "테브난 등가 회로로 줄인 회로망.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "바꾸는 부하 저항.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "R_L에 따른 p_L: 양쪽에서 작고, 부하가 R_Th와 같아지는 곳에서 최대입니다.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "최댓값: R_L = R_Th이며, 전력의 절반은 전원 내부에서 사라집니다.", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};
