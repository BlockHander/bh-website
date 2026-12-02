// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "7장", title: "입자와 우주", sub: "가장 작은 것과 가장 큰 것",
    body: `
      <p class="lede">1930년대에는 물질이 단순해 보였습니다. 양성자, 중성자, 전자, 광자뿐이었습니다. 그러다 우주선과 가속기에서 수백 개의 새 입자가 나타났습니다. 1960년부터 1975년 사이에 밝혀진 그 뒤의 질서가 <b>표준 모형</b>입니다. 물질 입자 열두 개, 힘 매개 입자 네 종류, 그리고 힉스 보손으로 이루어집니다.</p>
      <p>그림은 이를 표로 펼쳐 보여 줍니다. 쿼크(위쪽)는 결합하여 양성자와 중성자를 이루고, 렙톤(아래쪽)에는 전자와 중성미자가 있으며, 힘 매개 입자(오른쪽)는 밀고 당기는 일을 합니다. 각 열은 하나의 <b>세대</b>로, 첫 번째 세대의 더 무거운 복사본입니다. 우리 주변의 모든 것은 첫 번째 열로 만들어져 있습니다.</p>
      <p>이 단원은 반대편 극단에서 끝납니다. 표준 모형이 다루지 않고 아인슈타인의 일반 상대성이론이 설명하는 중력, 그리고 중력이 지배하는 팽창하는 우주입니다.</p>
    `,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: "표준 모형",
  },
  {
    kicker: '7.1', title: "표준 모형", sub: "쿼크, 렙톤, 힘 매개 입자",
    body: `
      <p class="lede">물질은 두 가족의 입자로 이루어져 있습니다. <b>쿼크</b>는 여섯 가지 맛깔이 있으며 전하는 +2/3 <i>e</i>(업, 참, 톱) 또는 −1/3 <i>e</i>(다운, 스트레인지, 보텀)입니다. 쿼크는 홀로 관측되지 않고, 셋씩 묶이거나(양성자, 중성자) 쿼크와 반쿼크 쌍으로 묶여 있습니다(파이온). <b>렙톤</b>은 전자, 더 무거운 뮤온과 타우, 그리고 질량이 거의 없는 세 가지 중성미자입니다. 모든 입자에는 반입자가 있습니다.</p>
      <p>힘은 <b>보손</b>을 주고받으며 작용합니다. 전자기력은 광자, 쿼크를 묶는 강한 핵력은 글루온, 베타 붕괴의 바탕이 되는 약한 핵력은 W와 Z입니다. 2012년 CERN에서 발견된 <b>힉스 보손</b>은 W, Z, 쿼크, 전하를 띤 렙톤에 질량을 주는 장이 존재한다는 신호입니다.</p>
      <p><b>예제.</b> 양성자는 uud입니다. 전하는 2/3 + 2/3 − 1/3 = +1입니다. 중성자는 udd입니다. 2/3 − 1/3 − 1/3 = 0입니다. 쿼크 세 개의 질량을 합해도 약 ${f(M.P_QUARKS, 0)} MeV로, 양성자 938 MeV의 ${f(M.P_FRAC * 100, 0)}%에 불과합니다. 나머지는 글루온 장의 에너지와 쿼크의 운동 에너지입니다. 우리 질량의 대부분은 양성자와 중성자 안에 묶여 있는 에너지의 <i>E</i>/<i>c</i><sup>2</sup>입니다.</p>
    `,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: "양성자는 uud이다",
  },
  {
    kicker: '7.2', title: "보존 법칙", sub: "모든 반응이 맞춰야 하는 것",
    body: `
      <p class="lede">어떤 반응이 일어나는지는 대체로 무엇이 보존되어야 하는지에 따라 정해집니다. 에너지, 운동량, 전하 외에도, 지금까지 관측된 모든 반응에서 다음이 성립합니다.</p>
      <p><b>중입자수</b>: 양성자, 중성자, 그 밖의 쿼크 세 개짜리 입자마다 +1, 반중입자마다 −1입니다. <b>렙톤수</b>: 렙톤마다 +1, 반렙톤마다 −1입니다(중성미자가 진동하는 경우를 제외하면 실제로는 전자형, 뮤온형, 타우형을 따로 셉니다).</p>
      <p><b>예제.</b> 자유 중성자의 수명은 약 ${M.N_LIFE} s이며, 그 뒤 붕괴합니다.</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>전하: 0 → +1 − 1 + 0. 중입자수: 1 → 1. 렙톤수: 0 → 0 + 1 − 1이므로, 중성미자는 <i>반</i>중성미자여야 합니다.</p>
      <p>양성자가 전하와 에너지를 보존하면서 양전자와 파이온으로 바뀌어 에너지를 내놓을 수도 있을 것입니다. 하지만 중입자수가 깨지므로 지금까지 관측된 적이 없습니다. 물탱크를 수년간 관찰한 결과 양성자의 수명은 ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup>년보다 깁니다.</p>
    `,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: "중성자가 붕괴하며, 모든 수가 균형을 이룬다",
  },
  {
    kicker: '7.3', title: "약한 핵력", sub: "쿼크가 맛깔을 바꾸는 방법",
    body: `
      <p class="lede">베타 붕괴는 약한 핵력이 작용하는 현상입니다. 중성자 안에서 다운 쿼크 하나가 W<sup>−</sup> 보손을 내놓으며 업 쿼크로 바뀌고, 이 보손은 곧바로 전자와 반중성미자가 됩니다.</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>중성자(udd)가 양성자(uud)가 되었습니다. 쿼크의 맛깔을 바꿀 수 있는 것은 약한 핵력뿐입니다.</p>
      <p>왜 “약하다”고 할까요? W는 질량이 ${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>로 양성자 질량의 약 86배입니다. 질량 <i>m</i>인 입자가 매개하는 힘은 약 ħ/<i>mc</i>까지만 미칩니다. 에너지 <i>mc</i><sup>2</sup>을 빌리는 것이 아주 짧은 시간 동안만 허용되기 때문입니다. W의 경우:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>이는 양성자 너비의 천분의 일입니다. 두 입자가 거의 맞닿아야 하므로 약한 핵력에 의한 과정은 드물고 느립니다. 중성자의 수명이 15분인 것도 그 때문입니다. 1935년 유카와는 같은 추론으로 핵력의 도달 거리 약 1.4 fm에서 파이온을 예측했습니다. ħ<i>c</i>/1.4 fm ≈ 140 MeV가 파이온의 질량입니다.</p>
    `,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: "다운 쿼크가 업 쿼크가 된다",
  },
  {
    kicker: '7.4', title: "중력과 시간", sub: "측정으로 확인한 일반 상대성이론",
    body: `
      <p class="lede">아인슈타인의 <b>등가 원리</b>는 이렇습니다. 작은 닫힌 방 안에서는 중력 속에 정지해 있는지, 빈 공간에서 가속하는지 구별할 수 없습니다. 그러므로 가속하는 로켓이 빛에 하는 일은 무엇이든 중력도 해야 합니다. 빛은 질량 근처에서 휘어야 하고(1919년 일식에서 관측된 태양 가장자리의 1.75초각), 중력이 더 센 곳에 있는 시계는 더 느리게 가야 합니다.</p>
      <p>지구 표면 근처에서 높이 <i>h</i>만큼 높은 곳의 시계는 다음 비율만큼 빠르게 갑니다.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>예제.</b> 1959년 파운드와 레브카는 높이 ${M.PR.h} m의 하버드 탑 위로 감마선을 보냈습니다. <i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>입니다. 이들은 10% 이내의 오차로 이를 측정했습니다.</p>
      <p>GPS는 매일 두 가지 상대성이론을 모두 필요로 합니다. 20,200 km 상공에 있는 위성의 시계는 중력이 더 약해서 하루에 ${f(M.GPS_GR, 1)} μs 빠르게 가고, ${f(M.GPS_V / 1000, 2)} km/s로 움직이기 때문에 ${f(-M.GPS_SR, 1)} μs 느리게 갑니다(1장). 합하면 하루에 +${f(M.GPS_NET, 1)} μs입니다. 보정하지 않으면 위치가 하루에 약 ${f(M.GPS_KM, 0)} km씩 더 어긋나므로, 시계는 이를 상쇄하도록 느리게 가게 만들어져 있습니다.</p>
    `,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: "높은 곳의 시계가 더 빨리 간다",
  },
  {
    kicker: '7.5', title: "팽창하는 우주", sub: "허블의 법칙과 우주 배경 복사",
    body: `
      <p class="lede">1929년 에드윈 허블은 먼 은하들이 모두 멀어지고 있으며, 멀수록 더 빠르게 멀어진다는 것을 발견했습니다.</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 메가파섹 = 3.26백만 광년.) 공간 자체가 팽창하고 있습니다. 모든 거리가 같은 비율로 늘어나므로 어느 은하에서 보든 다른 은하들이 멀어지고, 중심은 없습니다.</p>
      <p><b>예제.</b> ${M.EX5.d} Mpc 떨어진 은하는 (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s로 멀어지며, 적색 이동은 <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}입니다. 이 비율로 팽창을 거꾸로 돌리면 1/<i>H</i><sub>0</sub> = ${f(M.HUBBLE_T, 1)}십억 년 전에 모든 것이 한곳에 모여 있었으며, 이는 측정된 나이 13.8십억 년에 가깝습니다. 이것이 <b>빅뱅</b>입니다.</p>
      <p>뜨거웠던 초기 우주는 빛을 남겼습니다. 빅뱅 약 380,000년 뒤, 약 3000 K에서 우주가 투명해졌고, 그 빛은 이후 약 ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")}배로 늘어났습니다. 오늘날 이 빛은 <b>우주 마이크로파 배경 복사</b>로 도착합니다. ${M.CMB_T} K의 거의 완벽한 흑체이며 ${f(M.CMB_PEAK, 2)} mm에서 봉우리를 이루고(4장의 빈의 법칙), 1965년에 발견되었습니다.</p>
      <p>팽창이 드러내는 사실은 우리를 겸손하게 만듭니다. 보통 물질은 우주 에너지의 약 5%, 암흑 물질은 약 27%이고, 약 68%는 팽창을 가속하는 “암흑 에너지”입니다. 이들이 무엇인지는 아직 알려지지 않았습니다.</p>
    `,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: "두 배 멀면, 두 배 빠르다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: "여섯 가지 쿼크: 업과 다운(첫 번째 세대), 참과 스트레인지, 톱과 보텀.", facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: "여섯 가지 렙톤: 전자, 뮤온, 타우와 그 중성미자.", facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: "힘 매개 입자와 힉스 보손.", facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: "양성자: 업 쿼크 둘과 다운 쿼크 하나가 글루온(빨간색)을 주고받는다. 쿼크는 홀로 발견되지 않는다.", facts: () => [['charge', '+1'], ["쿼크 질량", `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', "938.3 MeV"]] },
  neutron: { text: "자유 중성자. 안정한 원자핵 안에서는 영원히 존재할 수 있지만, 홀로 있으면 붕괴한다.", facts: () => [["평균 수명", `${M.N_LIFE} s`]] },
  products: { text: "중성자가 변해 생기는 양성자, 전자, 반중성미자.", facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: "붕괴 전후의 전하, 중입자수, 렙톤수: 모두 균형을 이룬다.", facts: () => [] },
  forbidden: { text: "양성자가 양전자와 파이온으로 붕괴하는 반응: 전하와 에너지로는 허용되지만 중입자수 때문에 금지되며, 관측된 적이 없다.", facts: () => [["양성자의 수명", `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ y`]] },
  hadron: { text: "중성자의 쿼크 세 개. 다운 쿼크 하나(바뀔 때 밝아짐)가 업 쿼크로 바뀐다.", facts: s => [['now', M.wkU(s.c) > M.WK.hit ? "uud: 양성자" : "udd: 중성자"]] },
  diagram: { text: "붕괴의 파인만 도형. 시간은 위로 흐르며, 모든 꼭짓점에서 전하가 보존된다.", facts: () => [] },
  wboson: { text: "쿼크에서 전자와 반중성미자로 전하 −1을 나르는 W⁻ 보손.", facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: "탑 위로 보낸 감마선은 gh/c²만큼 낮은 진동수로 도착한다. 늘어난 정도를 10¹⁴배 크게 그렸다.", facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: "GPS 궤도와 같은 축척으로 그린 지구.", facts: () => [['radius', "6371 km"]] },
  orbit: { text: "GPS 위성의 궤도, 지구 중심에서 26,560 km.", facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: "GPS 시계가 지상 시계보다 하루에 얼마나 빨라지는가.", facts: () => [["중력(일반 상대성이론)", `+${M.GPS_GR.toFixed(1)} μs`], ["속력(특수 상대성이론)", `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: "공간이 팽창하면서 모두 서로 멀어지는 은하들. 어느 은하에서 보아도 같은 모습이다.", facts: s => [["척도 인자", M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: "우리에게서 멀어지는 속도, 각각 거리에 비례한다.", facts: () => [] },
  hubble: { text: "허블의 법칙: 거리에 따른 후퇴 속도, 기울기가 H₀인 직선.", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} Gyr`], ["100 Mpc에서", `${M.EX5_V} km/s`]] },
};
